/* 日历组合记录回归：npm run verify:calendar-layout；截图写入 scripts/shots/。 */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const {app, BrowserWindow} = require("electron");
const {startDevServer} = require("./lib/dev-server.js");

const profile = fs.mkdtempSync(path.join(os.tmpdir(), "restcal-layout-"));
app.setPath("userData", profile);
const shots = path.join(__dirname, "shots");
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

async function run() {
    const {origin} = await startDevServer();
    const win = new BrowserWindow({show: false, useContentSize: true,
        webPreferences: {contextIsolation: true, backgroundThrottling: false, offscreen: true}});
    const js = source => win.webContents.executeJavaScript(source);
    await win.loadURL(`${origin}/app`);
    await wait(1200);
    await js(`(() => {
        skipOnboarding(); closeModal();
        today.setFullYear(2026, 11, 2);
        state.records = normalizeRecords({
            "2026-12-01": {status: "work", note: "Planning"},
            "2026-12-02": {status: "work", note: "Review", overtime: {hours: 2, rate: 1.5, reason: "Release"}},
            "2026-12-03": {status: "annual", note: "Full day"},
            "2026-12-04": {status: "annual", leavePeriod: "am", note: "Morning"},
            "2026-12-07": {status: "personal", leavePeriod: "hours", leaveHours: 2, note: "Appointment"},
            "2026-12-08": {status: "sick", note: "Recovery", overtime: {hours: 1.5, rate: 1, reason: "Handover"}},
            "2026-12-12": {overtime: {hours: 4, rate: 2, settlement: "pay", reason: "Support"}, note: "Weekend"},
            "2026-12-13": {note: "Project meeting and code review"},
            "2026-12-22": {status: "annual", leavePeriod: "pm", note: "Solstice", overtime: {hours: 1.5, rate: 1}}
        });
        state.habits = [{id: "audit", name: "Reading", icon: "ph-book-open"}];
        state.habitCheckins = {audit: Object.fromEntries(Object.keys(state.records).map(iso => [iso, true]))};
        currentYear = 2026; currentMonth = 12;
        selectedDate = "2026-12-02"; anchorDate = fromISO(selectedDate);
        window.layoutIssues = () => {
            const issues = [];
            const check = (ok, text) => { if (!ok) issues.push(text); };
            const rect = el => el.getBoundingClientRect();
            const visible = el => el && rect(el).width > 0 && rect(el).height > 0;
            const overlaps = (a, b) => {
                const x = rect(a), y = rect(b);
                return Math.min(x.right, y.right) - Math.max(x.left, y.left) > 0.5
                    && Math.min(x.bottom, y.bottom) - Math.max(x.top, y.top) > 0.5;
            };
            check(document.documentElement.scrollWidth <= innerWidth, "horizontal overflow");
            if (calendarMode === "month") {
                const card = iso => document.querySelector('.day-card[data-date="' + iso + '"]');
                for (const iso of Object.keys(state.records)) {
                    const el = card(iso);
                    const parts = [...el.querySelectorAll(".solar, .day-event-tag, .day-sub, .ot-badge, .note-marker, .habit-marker")].filter(visible);
                    for (let i = 0; i < parts.length; i++) {
                        const part = parts[i], p = rect(part), c = rect(el);
                        check(p.left >= c.left - 0.5 && p.right <= c.right + 0.5 && p.top >= c.top && p.bottom <= c.bottom, iso + " marker outside card: " + part.className);
                        if (!part.matches(".kind-lunar, .day-event-tag")) check(part.scrollWidth <= part.clientWidth + 1, iso + " truncated: " + part.className);
                        for (let j = i + 1; j < parts.length; j++) check(!overlaps(part, parts[j]), iso + " overlap: " + part.className + "/" + parts[j].className);
                    }
                    const note = el.querySelector(".note-marker"), n = rect(note);
                    if (n.top >= 0 && n.bottom <= innerHeight) {
                        const painted = [[0.6, 0.4], [0.7, 0.5], [0.8, 0.6]].some(([x, y]) => {
                            const hit = document.elementFromPoint(n.left + n.width * x, n.top + n.height * y);
                            return hit === note || note.contains(hit);
                        });
                        check(painted, iso + " clipped note");
                    }
                }
                check(card("2026-12-02").classList.contains("today"), "today fixture");
                for (const iso of ["2026-12-02", "2026-12-08", "2026-12-22"]) {
                    check(visible(card(iso).querySelector(".ot-badge")), iso + " overtime missing");
                }
                check(visible(card("2026-12-22").querySelector(".day-event-tag")), "solstice hidden");
                for (const [iso, cls] of [["04", "leave-am"], ["07", "leave-hours"], ["22", "leave-pm"]]) {
                    const el = card("2026-12-" + iso);
                    check(el.classList.contains(cls) && getComputedStyle(el).backgroundImage.includes("linear-gradient"), cls + " missing fill");
                }
                if (getLanguage() === "en") {
                    check(card("2026-12-07").querySelector(".day-sub").textContent === (innerWidth <= 768 ? "PL 2h" : "Personal leave 2h"), "hourly leave translation");
                }
            }
            if (calendarMode === "week") {
                const rows = [...document.querySelectorAll(".week-row")];
                if (innerWidth > 760) {
                    const starts = rows.map(el => rect(el.querySelector(".week-detail")).left);
                    check(Math.max(...starts) - Math.min(...starts) < 1, "week detail columns misaligned");
                }
                for (const el of rows) {
                    const status = el.querySelector(".week-status-cell"), detail = el.querySelector(".week-detail"), dow = el.querySelector(".week-dow-cell");
                    check(!overlaps(status, dow), "week status overlaps weekday");
                    check(!overlaps(detail, dow), "week detail overlaps weekday");
                    if (innerWidth <= 760 && detail.textContent.trim()) check(rect(detail).top >= rect(status).bottom, "week detail not on second row");
                    const note = el.querySelector(".week-note");
                    if (note && !el.querySelector(".week-meta")) check(getComputedStyle(note, "::before").content === "none", "orphan note separator");
                }
                const solstice = document.querySelector('.week-row[data-date="2026-12-22"]');
                if (solstice) check(solstice.querySelector(".week-meta").textContent.includes(getLanguage() === "en" ? "Winter Solstice" : "冬至"), "week solstice missing");
                if (getLanguage() === "en") check(!/[\\u4e00-\\u9fff]/.test(document.getElementById("calendarGrid").innerText), "week Chinese leak");
            }
            if (calendarMode === "day") {
                const tags = [...document.querySelectorAll(".day-page .tag")];
                const page = rect(document.querySelector(".day-page"));
                for (const tag of tags) {
                    const t = rect(tag);
                    check(t.left >= page.left && t.right <= page.right, "day tag outside page: " + tag.textContent + " " + JSON.stringify({tag: [t.left, t.right], page: [page.left, page.right]}));
                    check(getComputedStyle(tag).whiteSpace === "nowrap", "day tag wraps vertically");
                }
                const text = document.querySelector(".page-status").textContent;
                check(text.includes("1.5x") && text.includes("Release"), "day overtime rate/reason missing");
                if (innerWidth <= 760) {
                    const hint = rect(document.querySelector(".page-hint"));
                    const nav = rect(document.querySelector(".bottom-nav"));
                    check(hint.bottom <= nav.top, "day hint covered by navigation at scroll end");
                }
            }
            if (calendarMode === "year") {
                const mini = document.querySelector('[data-jump-month="12"]');
                const day = n => [...mini.querySelectorAll(".mini-day")].find(el => el.textContent === String(n));
                check(day(4).classList.contains("leave-am") && day(22).classList.contains("leave-pm") && day(7).classList.contains("leave-hours"), "year partial leave missing");
                check(getComputedStyle(day(13), "::before").content !== "none", "year note dot missing");
                check(getComputedStyle(day(8), "::after").content !== "none", "year overtime marker missing");
                check(document.querySelectorAll(".calendar-year-key > span").length === 5, "year legend missing");
            }
            return issues;
        };
    })()`);
    fs.mkdirSync(shots, {recursive: true});
    let cases = 0;
    for (const width of [320, 390, 768, 1440]) {
        win.setContentSize(width, 1000);
        for (const palette of ["paper", "forest", "ocean", "plum"]) {
            for (const theme of ["light", "dark"]) {
                for (const lang of ["zh", "en"]) {
                    await js(`setPalette("${palette}"); applyTheme("${theme}"); RestCalI18n.setLanguage("${lang}"); undefined`);
                    for (const mode of ["month", "week", "day", "year"]) {
                        const anchors = mode === "week" ? ["2026-12-02", "2026-12-08", "2026-12-22"] : ["2026-12-02"];
                        for (const iso of anchors) {
                            await js(`anchorDate = fromISO("${iso}"); setCalendarMode("${mode}");
                                document.getAnimations().forEach(a => { if (Number.isFinite(a.effect?.getComputedTiming().endTime)) a.finish(); });
                                RestCalI18n.apply(document.getElementById("calendarGrid"));
                                document.querySelector(".calendar-toolbar").scrollIntoView(); undefined`);
                            if (mode === "day") await js(`window.scrollTo(0, document.documentElement.scrollHeight); undefined`);
                            await wait(30);
                            const issues = await js("layoutIssues()");
                            if (issues.length) {
                                win.webContents.invalidate(); await wait(150);
                                fs.writeFileSync(path.join(shots, "calendar-layout-failure.png"), (await win.webContents.capturePage()).toPNG());
                            }
                            assert.deepEqual(issues, [], `${width}/${palette}/${theme}/${lang}/${mode}/${iso}: ${issues.join("; ")}`);
                            cases++;
                            if (palette === "paper" && [390, 1440].includes(width) && iso !== "2026-12-08") {
                                if (mode === "year") await js(`window.scrollTo(0, document.documentElement.scrollHeight); undefined`);
                                win.webContents.invalidate(); await wait(200);
                                fs.writeFileSync(path.join(shots, `calendar-layout-${width}-${theme}-${lang}-${mode}-${iso}.png`), (await win.webContents.capturePage()).toPNG());
                            }
                        }
                    }
                }
            }
        }
    }
    win.destroy();
    console.log(`Calendar layout passed: ${cases} combinations; month/week/day/year, partial leave, overtime, notes, habits, terms and English.`);
}

app.whenReady().then(run).then(() => app.exit(0)).catch(error => {console.error(error); app.exit(1);});
app.on("quit", () => {
    // Windows may retain Chromium cache handles until the process has exited.
    try { fs.rmSync(profile, {recursive: true, force: true}); } catch { }
});
