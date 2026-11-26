const fs = require('node:fs');
const path = require('node:path');

function buildMobileWeb(platform) {
    if (!['android', 'ios'].includes(platform)) throw new Error('Expected android or ios');
    const root = path.resolve(__dirname, '..');
    const source = path.join(root, 'public');
    const target = path.join(root, 'mobile');
    if (path.dirname(target) !== root || path.basename(target) !== 'mobile') throw new Error('Unsafe output path');
    const html = fs.readFileSync(path.join(source, 'app.html'), 'utf8');
    if (!html.includes('<html lang="zh-CN">')) throw new Error('Missing app HTML language marker');
    fs.rmSync(target, {recursive: true, force: true});
    fs.mkdirSync(target, {recursive: true});
    fs.writeFileSync(path.join(target, 'index.html'), html.replace('<html lang="zh-CN">', `<html class="${platform}-shell" lang="zh-CN">`));
    for (const file of ['manifest.webmanifest', 'sw.js']) fs.copyFileSync(path.join(source, file), path.join(target, file));
    fs.cpSync(path.join(source, 'assets'), path.join(target, 'assets'), {recursive: true});
    console.log(`${platform} web assets prepared in mobile/`);
}

module.exports = {buildMobileWeb};
if (require.main === module) buildMobileWeb(process.argv[2]);
