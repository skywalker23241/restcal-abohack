const {app, BrowserWindow} = require('electron');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {startDevServer} = require('./lib/dev-server');
const {buildMobileWeb} = require('./build-mobile-web.cjs');

app.whenReady().then(async () => {
    buildMobileWeb('android');
    assert.match(fs.readFileSync(path.join(__dirname, '../mobile/index.html'), 'utf8'), /class="android-shell"/);
    buildMobileWeb('ios');
    assert.match(fs.readFileSync(path.join(__dirname, '../mobile/index.html'), 'utf8'), /class="ios-shell"/);
    assert.throws(() => buildMobileWeb('../invalid'));
    const {origin} = await startDevServer();
    const win = new BrowserWindow({width: 390, height: 844, show: false, webPreferences: {contextIsolation: true, partition: 'verify-ios'}});
    const errors = [];
    win.webContents.on('render-process-gone', (_, info) => errors.push(info.reason));
    await win.loadURL(`${origin}/app.html`);
    await win.webContents.executeJavaScript(`
        document.documentElement.classList.add('ios-shell');
        document.querySelectorAll('.modal-backdrop, .onboarding-backdrop').forEach(el => el.classList.remove('open'));
        window.Capacitor = {isNativePlatform: () => true, Plugins: {RestCalFiles: {share: async payload => {window.lastExport = payload; return {completed: true};}}}};
        void 0;
    `);
    for (const width of [320, 390, 430, 844]) {
        win.setContentSize(width, 844);
        for (const palette of ['paper', 'forest', 'ocean', 'plum']) {
            for (const theme of ['light', 'dark']) {
                const audit = await win.webContents.executeJavaScript(`(() => {
                    document.documentElement.dataset.palette = ${JSON.stringify(palette)};
                    document.documentElement.dataset.theme = ${JSON.stringify(theme)};
                    const nav = document.querySelector('.bottom-nav');
                    return {overflow: document.documentElement.scrollWidth > innerWidth,
                        labels: [...document.querySelectorAll('.bottom-nav-label')].map(el => el.textContent),
                        height: nav.getBoundingClientRect().height};
                })()`);
                assert.equal(audit.overflow, false, `${width}/${palette}/${theme} overflows`);
                assert.equal(audit.labels.length, 3);
                if (width <= 768) assert.equal(audit.height, 72);
            }
        }
    }
    const exports = await win.webContents.executeJavaScript(`(async () => {
        await exportCsv();
        const csv = window.lastExport;
        await exportIcsFile(currentYear);
        return {csv, ics: window.lastExport, validDate: parseRestcalDateLink('restcal://day/2026-11-26'), invalidDate: parseRestcalDateLink('restcal://day/2026-02-30')};
    })()`);
    assert.match(exports.csv.filename, /\.csv$/);
    assert.match(exports.ics.content, /BEGIN:VCALENDAR/);
    assert.equal(exports.validDate, '2026-11-26');
    assert.equal(exports.invalidDate, '');
    await win.webContents.executeJavaScript(`RestCalI18n.setLanguage('en')`);
    const labels = await win.webContents.executeJavaScript(`[...document.querySelectorAll('.bottom-nav-label')].map(el => el.textContent)`);
    assert.ok(labels.every(label => !/[\u3400-\u9fff]/.test(label)), labels.join(','));
    win.setContentSize(390, 844);
    await win.webContents.executeJavaScript(`document.documentElement.dataset.palette = 'paper'; document.documentElement.dataset.theme = 'light'; RestCalI18n.setLanguage('zh');`);
    const shots = path.join(__dirname, 'shots');
    fs.mkdirSync(shots, {recursive: true});
    fs.writeFileSync(path.join(shots, 'ios-calendar.png'), (await win.webContents.capturePage()).toPNG());
    assert.deepEqual(errors, []);
    console.log('iOS web checks passed: resource preparation, themes, widths, labels, exports and date links.');
    app.exit(0);
}).catch(error => { console.error(error); app.exit(1); });
