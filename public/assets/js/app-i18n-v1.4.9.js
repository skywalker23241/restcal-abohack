/* RestCal application i18n. Keeps the existing Chinese source as the canonical copy. */
(function () {
    const STORAGE_KEY = "restcal-language";
    const textOriginals = new WeakMap();
    const attributeOriginals = new WeakMap();
    let language = "zh";
    let observer = null;

    const EN = {
        "网页版": "Web app", "浏览器打开即用，无需安装。": "Open in your browser. No installation needed.", "桌面客户端下载暂未开放。": "Desktop downloads are currently unavailable.", "Android 客户端下载暂未开放。": "Android downloads are currently unavailable.", "暂未开放": "Not available yet", "适用于 iPhone 和 iPad，正在开发中。": "An app for iPhone and iPad is in development.", "即将推出": "Coming soon", "航空公司官网": "Airline websites", "国航官网": "Air China", "南航官网": "China Southern", "iOS WebDAV 暂不可用，请使用 CSV 备份与恢复。": "WebDAV is not yet available on iOS. Use CSV backup and restore.", "手动填写": "Enter manually", "携带机场日期": "Includes airports and date",
        "机场与火车站分开保存。选择航空公司官网查询购票；无法自动填写时，可复制行程。机场名单为内地运输机场（截至 2025 年底）。": "Airports are saved separately. Search and book on airline websites; copy the itinerary when prefill is unavailable. Includes mainland airports as of end-2025.",
        "火车票": "Train tickets", "机票 · App": "Flights · App", "起售时间": "Sale times",
        "选择车站": "Choose a station", "选择出发站": "Choose origin station", "选择到达站": "Choose destination station",
        "选择中转站": "Choose transfer station", "中转站（按行程顺序）": "Transfer stations (in travel order)", "添加中转站": "Add transfer station",
        "机票往返机场": "Round-trip flight airports", "出发机场": "Origin airport", "到达机场": "Destination airport",
        "选择出发机场": "Choose origin airport", "选择到达机场": "Choose destination airport", "内地机场": "Mainland airports",
        "搜索机场": "Search airports", "搜索机场、城市、拼音或首字母": "Search airports, cities, pinyin or initials",
        "按拼音首字母浏览内地机场，或搜索机场和城市。": "Browse mainland airports by pinyin initial, or search airports and cities.",
        "未找到机场，试试城市或拼音。": "No airports found. Try a city or pinyin.", "查询机票": "Search flights", "复制机票行程": "Copy flight itinerary",
        "机场与火车站分开保存。机场名单为民航局公布的内地运输机场（截至 2025 年底）。12306 机票需在 App 中填写，可先复制机场和出行日期。": "Airports are saved separately from train stations. Includes CAAC mainland transport airports as of end-2025. Enter flight details in the 12306 app; copy airports and dates here first.",
        "机票 / 空铁联运": "Flights / air-rail travel", "机票需进入 12306 App 选择城市或机场，不沿用火车票开售提醒。": "Open the 12306 app to choose flight cities or airports. Train ticket sale reminders do not apply to flights.",
        "上移": "Move up", "下移": "Move down", "未设置中转站，按直达路线查询。": "No transfer stations. Search direct trains.",
        "逐段查询": "Search each leg", "中转换乘方案": "12306 transfer options", "复制行程": "Copy itinerary", "行程已复制": "Itinerary copied",
        "复制失败，请手动复制路线": "Copy failed. Please copy the route manually.",
        "逐段查询会填写车站和出行日期；返程自动反转整条路线。跨日换乘请调整后续车段日期，预售期以 12306 为准。": "Each leg opens with stations and date filled in. The return route reverses all stops. Adjust later dates for overnight transfers; the 12306 sales window applies.",
        "换乘查询可能需登录并手动填写中转站；多次中转请逐段查询，跨日请调整日期。": "Transfer search may require login and manual station entry. For multiple transfers, search each leg and adjust dates for overnight travel.",
        "按拼音首字母浏览，或搜索站名和拼音。": "Browse by initial, or search by station name and pinyin.",
        "搜索站名、拼音或首字母": "Station name, pinyin or initials", "搜索车站": "Search stations", "拼音索引": "Pinyin index",
        "全部站点": "Stations", "清除选择": "Clear selection", "未找到车站，试试站名或拼音。": "No stations found. Try a name or pinyin.",
        "往返路线": "Round-trip route", "返程自动对调": "Reversed for return", "出发地 / 车站": "Origin / station", "目的地 / 车站": "Destination / station",
        "例如：北京南": "e.g. 北京南", "例如：上海虹桥": "e.g. 上海虹桥", "设置往返地": "Set route",
        "请选择列表中的车站名称": "Choose a station from the list",
        "选择车站后，购票链接会带上路线和出行日期；返程自动交换两站。超出预售期的日期以 12306 页面为准。": "Choose stations to prefill the route and travel date on 12306. Return trips reverse the stations. Dates outside the booking window follow 12306's rules.",
        "日历文件导出": "Export calendar file", "我的记录": "My records", "假期与提醒": "Holidays and reminders",
        "导出当前年": "Export current year", "导出全部记录": "Export all records",
        "配色风格": "Color palette",
        "每套配色均支持浅色与深色，点击即可切换。": "Each palette supports light and dark mode. Select one to apply it.",
        "朱砂纸笺": "Cinnabar paper", "竹影": "Bamboo", "晴海": "Open sea", "暮紫": "Dusk violet",
        "暖纸与朱红，经典日历": "Warm paper and cinnabar",
        "雾白与竹绿，清静自然": "Mist white and bamboo green",
        "云白与海蓝，明净清爽": "Cloud white and ocean blue",
        "浅杏与藤紫，柔和沉静": "Soft ivory and wisteria violet",
        "提前安排开售与出发，让假期从容一点。": "Plan ticket sales and departures for a smoother holiday.",
        "开售日按假期首日出发前 14 天推算，具体时间与余票以 12306 为准。": "Sale dates assume departure on the first holiday day and open 14 days earlier. Check 12306 for times and availability.",
        "开售日按出发前 14 天推算，提醒默认 09:00；具体时间与余票以 12306 为准。": "Sales open 14 days before departure. Reminders default to 09:00; check 12306 for times and availability.",
        "假期班次": "Holiday departures", "班次": "Service",
        "出行小贴士": "Before you travel",
        "预售期为 15 天（含当天），开售日期为出发前 14 天。以下以假期首日出发为例，不代表实时余票。": "The 15-day booking window includes today: sales open 14 days before departure. These plans assume departure on the first holiday day; they do not show live availability.",
        "具体起售时刻以出发站及车次为准；返程车票请按返程日期另行安排。": "Sale times depend on the departure station and train. Plan return tickets separately using your return date.",
        "查询车站起售时间 ↗": "Check station sale times ↗", "查询起售时间": "Check sale times", "打开设置": "Open settings",
        "前往 12306 ↗": "Open 12306 ↗", "前往 12306": "Open 12306",
        "提醒默认 09:00，实际起售时间以 12306 为准。": "Reminder defaults to 09:00. Check 12306 for the actual sale time.",
        "开售日期": "Sales open",
        "出行日期": "Travel date", "导出提醒": "Export reminders", "去程": "Outbound", "返程": "Return", "往返提醒": "Round trip", "已结束": "Ended",
        "假期首日出发": "Depart on the first holiday day", "假期前一天晚上出发": "Depart the evening before the holiday", "假期最后一天返程": "Return on the last holiday day", "假期结束后一天返程": "Return one day after the holiday",
        "购票提醒偏好": "Ticket reminder preferences", "按你的出行习惯计算出发日和开售日。": "Calculate departure and sale dates around your travel habits.", "按你的出行习惯计算去程、返程和开售日。": "Calculate outbound, return, and sale dates around your travel habits.",
        "计划出发时间": "Planned departure", "计划返程时间": "Planned return", "火车票提前售卖天数": "Advance ticket-sale days", "购票提醒时间": "Reminder time",
        "将按计划出发日倒推开售日期；实际起售时间以 12306 为准。": "The sale date is calculated from your planned departure. Check 12306 for the actual sale time.", "将分别按计划出发日和返程日倒推开售日期；实际起售时间以 12306 为准。": "Sale dates are calculated from the planned outbound and return dates. Check 12306 for the actual sale time.",
        "提前售卖天数应为 1–60": "Advance ticket-sale days must be between 1 and 60",
        "出发日已过": "Departure passed",
        "今天开售": "Sales open today",
        "已到开售日": "Booking window open",
        "导出此提醒": "Export reminder",
        "日历提醒默认北京时间 09:00，可在导入后调整。": "Reminder set to 09:00 China time; adjust after importing.",
        "提醒文件已导出，请导入系统日历": "Reminder exported. Import it into your calendar.",
        "添加到日历": "Add to calendar", "添加到系统日历": "Add to system calendar",
        "已打开系统日历，请确认保存": "Calendar opened. Confirm to save the event.",
        "已交给默认日历应用打开": "Opened in the default calendar app.",
        "日历文件已下载，请在系统日历中打开": "Calendar file downloaded. Open it in your calendar app.",
        "假期出行计划": "Holiday travel plans",
        "本年度行程已结束": "This year's departures have passed",
        "先记下开售日，再安排出行。": "Save the sale date and plan your trip.",
        "已进入预售期，可前往 12306 查询。": "The booking window is open. Check 12306 for tickets.",
        "可切换日历年份，查看其他年度的出行计划。": "Change the calendar year to view other holiday plans.",
        "天后开售": "days until sales open",
        "已结束的出行": "Past departures",
        "休历": "RestCal",
        "返回今天的日视图": "Go to today's day view",
        "请假、出行日程规划 & 工资核算": "Leave, travel planning & payroll",
        "正在加载日历数据": "Loading calendar data",
        "本地中国日历数据已就绪": "Chinese calendar data ready",
        "部分年份使用本地中国日历数据": "Some years use bundled Chinese calendar data",
        "正在使用本地备用日历数据": "Using local fallback calendar data",
        "首次设置模块暂不可用，请刷新后重试": "Setup is temporarily unavailable. Refresh and try again.",
        "远程日历暂不可用，正在使用本地备用数据": "Remote calendar unavailable; using local data",
        "部分年份使用远程数据，部分年份使用本地备用数据": "Some years use remote data; others use local data",
        "待发布": "Pending",
        "Chinese Days 发布该年度数据后，联网刷新页面即可自动获取。为避免误导，当前不计算该年度的出勤、工资和购票提醒。": "Once Chinese Days publishes data for this year, refresh while online to retrieve it automatically. To avoid misleading results, attendance, pay and ticket reminders are not calculated yet.",
        "今天": "Today", "上月": "Previous month", "下月": "Next month",
        "请假 / 出勤": "Leave / attendance", "请假每日扣款": "Daily leave deduction", "距下个节假日": "Next holiday in", "请假天数 / 已出勤天数": "Leave days / attended days", "按本月应出勤天数折算，实际按请假类型比例计算": "Based on this month's expected workdays; actual deduction varies by leave type",
        "扣款未设置": "Deduction not set", "节假日暂无数据": "No holiday data",
        "选择日期": "Pick a date", "清空": "Clear", "上一年": "Previous year", "下一年": "Next year",
        "年份": "Year", "月份": "Month", "年月选择": "Year and month", "月份导航": "Month navigation", "月份切换": "Change month", "工具操作": "Tools",
        "搜索与筛选": "Search and filters", "搜索记录并跳转日期": "Search records and jump to a date", "切换主题": "Switch theme", "设置": "Settings", "使用说明": "Help", "界面引导": "Interface tour", "CSV 备份与导入": "CSV backup and import",
        "主题：跟随系统": "Theme: System", "主题：浅色": "Theme: Light", "主题：深色": "Theme: Dark",
        "关闭": "Close", "完成": "Done", "取消": "Cancel", "保存": "Save", "删除": "Delete", "清除": "Clear", "展开": "Expand", "收起": "Collapse", "选择": "Select",
        "本月统计": "This month", "月度": "Monthly", "年度": "Yearly", "月度统计": "Monthly stats", "年度统计": "Yearly stats", "统计周期": "Statistics period", "购票提醒": "Ticket reminders", "假期额度": "Leave allowance", "票据与工具": "Receipts and tools",
        "RestCal · 今日概览": "RestCal · Today", "欢迎使用 RestCal": "Welcome to RestCal", "把请假、出勤、工资和节假日安排放在一个日历里。": "Keep leave, attendance, pay and holidays together in one calendar.", "补充工作与薪资信息": "Add work and pay details",
        "本月工作日": "Workdays", "已请假": "Leave taken", "剩余年假": "Annual leave left", "预计实发": "Estimated net pay", "下个节假日": "Next holiday", "最近请假": "Latest leave",
        "暂无记录": "No records yet", "暂无数据": "No data", "暂无安排": "None scheduled", "暂无": "None", "未设置": "Not set", "待设置": "Set up first", "未填写": "Not provided", "未标记": "Not marked",
        "核心状态": "Key status", "筛选": "Filter", "今日状态": "Today", "本月请假": "Leave this month", "本月出勤": "Attendance", "扣薪 / 实收": "Deduction / net", "已标记 / 应出勤": "Marked / expected", "按当前工资设置估算": "Estimated from current pay settings", "设置月薪后自动估算": "Set a monthly salary to estimate",
        "本月暂无请假": "No leave this month", "最近提醒": "Next reminder", "已开售": "On sale", "已开始": "Started",
        "应出勤": "Expected", "已出勤": "Attended", "总请假": "Total leave", "事假": "Personal leave", "病假": "Sick leave", "年假": "Annual leave", "调休": "Comp leave", "加班小时": "Overtime hours", "周末": "Weekend", "节假日": "Holiday", "工作日": "Workday", "出勤": "Present", "调休上班": "Make-up workday", "班": "Makeup",
        "设置": "Settings", "工资、假期额度和请假条默认内容会自动保存在本机浏览器。": "Pay, leave allowance and leave-note defaults are saved in this browser.",
        "个人与工作制度": "Profile and work schedule", "工资与扣款": "Pay and deductions", "假期额度": "Leave allowance", "请假条默认值": "Leave note defaults", "数据管理": "Data management", "WebDav 云备份": "WebDAV cloud backup",
        "姓名或昵称": "Name or nickname", "工作单位": "Company", "入职日期": "Start date", "每周工作天数": "Workdays per week", "每日标准工作时长": "Standard hours per day", "每日标准工作时长（小时）": "Standard hours per day", "小时": "hours", "工资计算方式": "Pay calculation", "默认休息日": "Default rest days",
        "按月薪计算": "Monthly salary", "按日薪计算": "Daily salary", "排班制": "Shift schedule", "选填": "optional",
        "月薪": "Monthly salary", "五险一金或固定扣除": "Insurance, housing fund or fixed deductions", "个税预估": "Estimated tax", "发薪日": "Payday",
        "事假扣款比例": "Personal leave deduction", "病假扣款比例": "Sick leave deduction", "年假扣款比例": "Annual leave deduction", "调休扣款比例": "Comp leave deduction",
        "这些数据仅保存在当前设备中，不会上传到服务器。": "This data stays on this device and is never uploaded to a server.",
        "年假额度": "Annual leave allowance", "调休额度": "Comp leave allowance", "申请人": "Applicant", "称呼": "Salutation", "事假默认理由": "Default personal leave reason", "病假默认理由": "Default sick leave reason", "工作安排说明": "Work handover notes",
        "重新运行首次引导": "Run onboarding again", "导出个人设置": "Export personal settings", "清除个人设置": "Clear personal settings", "清除所有本地数据": "Clear all local data", "CSV 导入导出": "CSV import/export", "WebDAV 云备份": "WebDAV cloud backup",
        "CSV 适合手动备份和迁移；WebDAV 适合跨设备保存云端备份。": "Use CSV for manual backup and migration, or WebDAV for cross-device cloud backups.",
        "服务器地址": "Server URL", "用户名": "Username", "密码": "Password", "账号 / 邮箱": "Account / email", "建议使用应用专用密码": "Use an app-specific password", "测试连接": "Test connection", "上传备份": "Upload backup", "从云端恢复": "Restore from cloud",
        "完成并进入 RestCal": "Finish and enter RestCal", "开始设置": "Start setup", "暂时跳过": "Skip for now", "稍后再设置": "Set up later", "返回": "Back", "下一步": "Next",
        "欢迎使用 RestCal": "Welcome to RestCal", "先认识一下你": "Tell us about yourself", "设置你的工作制度": "Set your work schedule", "工资信息": "Pay information", "设置完成": "Setup complete",
        "记录请假、统计出勤、计算工资，并在本地安全备份你的数据。": "Track leave and attendance, estimate pay, and back up your data locally.",
        "所有字段都可以留空，之后也能在设置里修改。": "Every field is optional and can be changed later in Settings.",
        "用默认值开始，或按单休、大小周和排班情况调整。": "Use the defaults or adjust them for single-rest-day, alternating-week or shift schedules.",
        "用于估算扣款和实发工资，不影响请假记录。": "Used only to estimate deductions and net pay; it does not change leave records.",
        "确认摘要后即可进入日历。": "Review your details, then enter the calendar.",
        "日历记录": "Calendar", "出勤统计": "Attendance", "工资估算": "Pay estimate", "数据备份": "Backup",
        "个人": "Profile", "工作制度": "Work schedule", "工资": "Pay",
        "使用说明": "Help", "知道了": "Got it", "搜索": "Search", "清空条件": "Clear filters", "确认筛选": "Apply filters",
        "快速上手": "Quick start", "用 2 分钟认识 RestCal": "Meet RestCal in 2 minutes", "跟随提示快速浏览主要功能。": "Follow the prompts for a quick tour of the main features.",
        "用 90 秒认识 RestCal": "Meet RestCal in 90 seconds", "只看最常用的操作，边看边试，不会保存演示记录。": "Try the essential actions as you go. No demo records will be saved.",
        "引导内容": "Tour topics", "记录与统计": "Records and insights", "工资与工具": "Pay and tools", "本地与备份": "Local data and backup",
        "跟随高亮提示认识日历记录、批量标记、统计、实用工具、外观设置和数据备份。": "Follow the highlights to learn calendar records, bulk marking, statistics, tools, appearance settings and backups.",
        "真实界面操作": "Try the real interface", "不会保存演示记录": "No demo record is saved", "随时可以退出": "Exit at any time",
        "暂不体验": "Not now", "开始引导": "Start tour", "退出界面引导": "Exit interface tour", "上一步": "Back",
        "点击高亮区域继续": "Select the highlighted area to continue",
        "日历工作台": "Calendar workspace", "记录": "Records", "工具箱": "Toolbox", "个性化": "Personalize", "安全与偏好": "Safety and preferences",
        "从时间开始安排": "Plan from the calendar",
        "这里可以切换日、周、月、年视图，也能用年份、月份和“今天”快速定位。下方概览会同步汇总当前月份。": "Switch between day, week, month and year views, or jump with the date controls and Today. The overview below follows the selected month.",
        "点一天，完成记录": "Pick a day and record it",
        "选择任意日期，就能记录出勤、请假、加班、备注和习惯打卡。现在点一下高亮的工作日试试。": "Pick any date to record attendance, leave, overtime, notes and habit check-ins. Select the highlighted workday to try it.",
        "状态、时长与批量标记": "Status, duration and bulk marking",
        "选择当天状态和时长；“更多选项”可一次标记一段日期，并自动跳过周末和法定节假日。引导不会保存这条演示记录。": "Choose a status and duration. More options can mark a date range while skipping weekends and public holidays. This tour will not save the demo record.",
        "让记录变成清晰统计": "Turn records into clear insights",
        "统计页汇总月度与年度出勤、各类请假和剩余额度。点击“统计”查看。": "Statistics summarizes monthly and yearly attendance, leave types and remaining allowances. Select Statistics to view it.",
        "把记录继续用起来": "Put your records to work",
        "点击“工具”，进入工资核算、请假条、购票提醒、习惯打卡和日历导出。": "Select Tools for payroll, leave notes, ticket reminders, habit tracking and calendar export.",
        "五个工具，覆盖高频场景": "Five tools for everyday needs",
        "出勤记录可直接核算工资、生成工资条和请假条；节假日可查看购票提醒，日常还能打卡并导出到系统日历。": "Use attendance records for payroll, payslips and leave notes; check holiday ticket reminders, track habits and export to your system calendar.",
        "先按你的工作方式设置": "Set it up for how you work",
        "在设置中填写工作制度、薪资、假期额度和购票习惯，统计与工资核算会据此自动调整。": "Add your schedule, pay, leave allowances and travel preferences. Statistics and payroll will adjust automatically.",
        "数据由你掌控": "Your data stays in your control",
        "数据默认保存在当前设备。你可以导出 CSV、同步 WebDAV，也能随时切换主题和中英文界面。到这里，核心功能就认识完了。": "Data stays on this device by default. Export CSV, sync with WebDAV, and switch theme or language anytime. You now know the essentials.",
        "切换日期范围": "Change the date range",
        "点击右箭头查看下一个月。旁边的年份、月份和“今天”也可以快速定位日期。": "Select the right arrow to view the next month. Use the year, month and Today controls to jump to a date.",
        "打开一天": "Open a day",
        "点击高亮的工作日，打开当天的出勤和请假记录。": "Select the highlighted workday to open its attendance and leave record.",
        "选择当天状态": "Choose the day status",
        "点击“年假”看看状态如何选择。引导不会替你保存这条演示记录。": "Select Annual leave to try choosing a status. The tour will not save this demo record.",
        "展开批量设置": "Open bulk settings",
        "点击“更多选项”，设置需要批量标记的日期范围。": "Select More options to set the date range you want to mark in bulk.",
        "选择多个日期": "Select multiple dates",
        "分别设置开始日期和结束日期。保存后，当前状态会应用到范围内所有工作日，并自动跳过周末和节假日。": "Set the start and end dates. When saved, the selected status is applied to every workday in the range, skipping weekends and public holidays.",
        "点击“统计”，查看月度出勤、请假天数和年度趋势。": "Select Statistics to see monthly attendance, leave totals and yearly trends.",
        "打开实用工具": "Open tools",
        "点击“工具”，这里可以生成工资条、请假条并查看购票提醒。": "Select Tools to generate payslips and leave notes or view ticket reminders.",
        "根据本月出勤和请假记录估算扣款、实发工资，并生成可下载的工资条。": "Estimate deductions and net pay from this month's attendance and leave records, then generate a downloadable payslip.",
        "根据所选月份的出勤和请假记录估算扣款、实发工资，并生成可下载的工资条。": "Estimate deductions and net pay from the selected month's attendance and leave records, then generate a downloadable payslip.",
        "填写日期、请假类型和理由，预览并下载规范的请假条。": "Enter dates, leave type and reason, then preview and download a formatted leave note.",
        "查看法定节假日火车票开售日期，提前安排假期出行。": "Check train-ticket sale dates for public holidays and plan your trip ahead.",
        "快速切换语言": "Quickly switch language",
        "右上角语言按钮可以在中文和 English 之间快速切换。": "Use the language button in the top-right to quickly switch between Chinese and English.",
        "进入设置": "Open Settings",
        "点击设置入口，管理工作制度、工资、假期额度和个人资料。": "Open Settings to manage your schedule, pay, leave allowances and profile.",
        "打开外观设置": "Open Appearance settings",
        "点击“外观”，设置主题和界面语言。": "Select Appearance to set the theme and interface language.",
        "选择显示主题": "Choose a display theme",
        "可以跟随系统，也可以固定使用浅色或深色主题。": "Follow the system theme, or keep the interface in light or dark mode.",
        "设置界面语言": "Set the interface language",
        "语言也可以在这里选择，设置会保存在当前设备。": "You can also choose the language here. The setting is saved on this device.",
        "找到数据与同步": "Find Data and sync",
        "点击“数据与同步”，进入备份、恢复和 WebDAV 配置。": "Select Data and sync for backups, restore and WebDAV configuration.",
        "记得备份数据": "Remember to back up",
        "RestCal 数据保存在当前设备。更换设备前，可以在这里导出 CSV 或配置 WebDAV。你已经完成界面引导。": "RestCal data stays on this device. Export CSV or configure WebDAV here before changing devices. You have completed the tour.",
        "界面引导模块暂不可用，请刷新后重试": "The interface tour is unavailable. Refresh and try again.",
        "已退出界面引导，可从右上角重新打开": "Tour closed. You can restart it from the top-right button.",
        "界面引导已完成": "Interface tour complete",
        "搜索日期、请假理由、备注、节假日": "Search date, leave reason, notes or holidays", "全部状态": "All statuses", "全部请假": "All leave", "开始日期": "Start date", "结束日期": "End date", "范围": "Range",
        "例如：小明": "e.g. Alex", "例如：RestCal 工作室": "e.g. RestCal Studio", "选填": "Optional",
        "请输入姓名": "Enter your name", "尊敬的领导": "Dear Manager", "个人事务": "Personal matters", "身体不适": "Illness",
        "请假期间我会提前安排好相关工作，确保不影响团队正常进度。": "I will arrange my work in advance to avoid disrupting the team's progress.",
        "账号 / 邮箱": "Account / email", "建议使用应用专用密码": "Use an app-specific password",
        "例如：个人事务、身体不适": "e.g. personal matters or illness", "选择请假类型时填写": "Enter after selecting a leave type", "可选": "Optional",
        "选择日期状态": "Choose day status", "请假理由": "Leave reason", "备注": "Notes", "更多选项": "More options", "生成请假条": "Generate leave note",
        "工资条": "Payslip", "请假条": "Leave note", "生成工资条": "Generate payslip", "请假合计": "Total leave", "请假扣款": "Leave deduction", "固定扣除": "Fixed deductions", "实际到手": "Net pay", "日薪": "Daily pay", "五险一金": "Insurance & housing fund", "个税预估": "Estimated tax", "仅供个人核算": "For personal estimates only",
        "日期": "Date", "状态": "Status", "请假类型": "Leave type", "是否节假日": "Holiday", "是否周末": "Weekend", "是": "Yes", "否": "No",
        "个人设置已导出": "Personal settings exported", "个人设置已清除": "Personal settings cleared", "设置已保存": "Settings saved", "设置已保存，欢迎来到 RestCal": "Settings saved. Welcome to RestCal.", "已跳过设置，之后可在设置中重新打开": "Setup skipped. You can run it again from Settings.",
        "CSV 数据": "CSV data", "导出 CSV": "Export CSV", "导入 CSV": "Import CSV", "CSV 已导出。": "CSV exported.",
        "导入前会校验字段和日期格式，校验失败不会覆盖现有数据。": "Fields and date formats are validated before import; invalid data will not overwrite existing records.",
        "事假 / 病假": "Personal / sick leave", "年假 / 调休": "Annual / comp leave",
        "查找请假、出勤、备注、农历和节假日，并跳转到日期。": "Find leave, attendance, notes, lunar dates and holidays, then jump to the date.",
        "关键词": "Keyword", "类型": "Type", "全部类型": "All types",
        "按下面步骤完成月份查看、请假管理、工资计算和数据备份。": "Follow these steps to browse months, manage leave, estimate pay and back up your data.",
        "切换月份": "Switch months",
        "使用顶部的年份、月份、上月、下月按钮查看不同月份。日历会自动标记周末、法定节假日、调休和农历信息。": "Use the year, month, previous and next controls at the top to browse the calendar. Weekends, public holidays, make-up workdays and lunar dates are marked automatically.",
        "标记单日状态": "Mark a day",
        "点击任意工作日，在弹窗中选择出勤、事假、病假、年假或调休。填写理由和备注后保存。": "Select any workday, choose attendance, personal, sick, annual or comp leave, then add an optional reason or note and save.",
        "批量请假或清除": "Mark or clear a date range",
        "在日期弹窗中设置开始日期和结束日期，再选择状态并保存。系统只会应用到工作日，自动跳过周末和法定节假日。": "Set a start and end date in the day dialog, choose a status and save. Only workdays are changed; weekends and public holidays are skipped automatically.",
        "查看统计": "View statistics",
        "左侧月度统计展示本月热力图和请假天数。右侧年度统计默认显示每月请假天数柱状图，也可以切换到全年每日热力图。": "Monthly statistics show a daily heatmap and leave totals. Yearly statistics show leave days by month and can switch to a full-year daily heatmap.",
        "设置额度和工资": "Set allowances and pay",
        "点击右上角设置按钮，统一填写年假、调休额度、月薪、固定扣除和各类请假扣款比例，即可得到请假扣款和实际收入。": "Open Settings to enter annual and comp leave allowances, monthly pay, fixed deductions and leave deduction rates, then RestCal will estimate deductions and net pay.",
        "在设置里维护申请人、称呼、默认理由和工作安排说明。点击日期后选择事假或病假，即可在弹窗里生成请假条。": "Save the applicant, salutation, default reasons and handover notes in Settings. Select personal or sick leave on a date to generate a leave note.",
        "备份和恢复": "Back up and restore",
        "在「设置 → 数据管理」中导出 CSV 备份（桌面端也可点击右上角的双向箭头图标）。更换浏览器或设备前建议先导出，之后可通过导入 CSV 恢复数据。": "Export a CSV backup from Settings → Data management (or use the two-arrow icon on desktop). Export before changing browsers or devices, then restore by importing the CSV.",
        "填好服务器地址、用户名和密码即可备份。建议地址末尾带一层子目录（如 /dav/xiuli/），程序会自动创建。": "Enter the server URL, username and password to back up. A dedicated subfolder such as /dav/xiuli/ is recommended and will be created automatically.",
        "恢复采用「合并」策略，不会删除本机已有记录。桌面版、本地服务及 Netlify 在线版均已绕过浏览器跨域限制。建议使用应用专用密码。": "Restore merges remote data without deleting existing local records. The desktop, local-server and Netlify versions handle browser cross-origin restrictions. Use an app-specific password.",
        "票据预览": "Receipt preview", "可下载为 PNG 图片": "Download as a PNG image", "打印/下载图片": "Print / download image", "下载图片": "Download image", "填写信息后生成": "Enter details to generate",
        "填写请假信息，实时预览小票。": "Enter leave details to preview the receipt.", "工作安排": "Work handover",
        "填写左侧信息后点击生成": "Complete the form, then select Generate", "下载小票图片": "Download receipt image",
        "清除状态": "Clear status", "更多请假类型": "More leave types", "日期范围与备注": "Date range and notes",
        "个性化欢迎": "Personalized welcome", "本月关键状态": "Key status this month", "年度统计显示方式": "Yearly statistics view",
        "月度每日状态热力图": "Monthly daily-status heatmap", "年度每日状态热力图": "Yearly daily-status heatmap",
        "请假条信息": "Leave-note details", "请假条小票预览": "Leave-note receipt preview",
        "正在获取节假日、调休和农历数据...": "Loading holidays, make-up workdays and lunar dates...", "如果网络不可用，将自动使用本地备用数据。": "If the network is unavailable, local fallback data will be used automatically.", "点击日期可查看或编辑当天记录": "Select a date to view or edit its record",
        "本月状态分布": "Monthly status distribution", "每个方块代表本月一天，按周排列完整展示。": "Each square is one day of the month, arranged by week.", "每个方块代表全年一天，按周从左到右排列。": "Each square is one day of the year, arranged by week.",
        "月": "Month", "天": "Day", "年": "Year", "上午好": "Good morning", "早上好": "Good morning", "下午好": "Good afternoon", "晚上好": "Good evening", "夜深了": "Good evening",
        "周日": "Sun", "周一": "Mon", "周二": "Tue", "周三": "Wed", "周四": "Thu", "周五": "Fri", "周六": "Sat",
        "暂无购票提醒": "No ticket reminders", "本月没有节假日火车票开售节点。": "No holiday train-ticket sale dates this month.", "设置后可自动计算已用和剩余额度。": "Set an allowance to calculate used and remaining days.",
        "每月请假天数": "Leave days by month", "横轴为月份，柱高表示当月请假天数；切换到“每一天”可查看全年每日状态热力图。": "The horizontal axis shows months and bar height shows leave days. Switch to Day to view the yearly heatmap.",
        "按当前月份居中预览，并下载为图片": "Preview the current month and download it as an image", "填写请假时间和理由，预览并下载为图片": "Enter leave dates and a reason, then preview and download an image",
        "日历": "Calendar", "统计": "Statistics", "工具": "Tools", "主导航": "Main navigation", "本月概览": "Month overview", "设置分类": "Settings sections",
        "日": "Day", "周": "Week", "日历视图": "Calendar view",
        "上一天": "Previous day", "下一天": "Next day", "上一周": "Previous week", "下一周": "Next week", "上一年": "Previous year", "下一年": "Next year",
        "点击编辑当天记录": "Tap to edit this day", "今天还没有记录": "No record for today yet",
        "元旦 · 新岁启封，万事顺意": "New Year's Day · New beginnings, bright possibilities",
        "春节 · 阖家团圆，新春安康": "Spring Festival · Reunion, warmth, and a joyful new year",
        "元宵 · 灯火可亲，喜乐团圆": "Lantern Festival · Warm lights, shared joy, and reunion",
        "龙抬头 · 春回大地，鸿运当头": "Dragon Heads-raising Day · Spring returns with rising fortune",
        "上巳 · 春日踏青，祓禊纳福": "Shangsi Festival · Welcome spring and gather good fortune",
        "寒食 · 春风寄思，清明在心": "Cold Food Festival · Remember loved ones in the spring breeze",
        "清明 · 慎终追远，踏青惜春": "Qingming Festival · Remember the past and welcome the spring",
        "劳动节 · 致敬奋斗，也别忘了休息": "Labour Day · Celebrate hard work—and take a well-earned rest",
        "端午 · 粽香安康，顺遂如意": "Dragon Boat Festival · May health and good fortune be with you",
        "七夕 · 星河为证，所愿皆成": "Qixi Festival · May every wish beneath the stars come true",
        "中元 · 缅怀先人，心怀敬意": "Ghost Festival · Remember those before us with respect",
        "中秋 · 月满人团圆，心安即归处": "Mid-Autumn Festival · Full moon, warm hearts, together again",
        "重阳 · 登高望远，敬老安康": "Double Ninth Festival · Climb high and wish our elders well",
        "寒衣 · 遥寄思念，愿岁寒有暖": "Winter Clothing Festival · Sending remembrance and warmth from afar",
        "下元 · 消灾解厄，平安顺遂": "Xiayuan Festival · May troubles pass and peace remain",
        "腊八 · 粥暖岁寒，静候新春": "Laba Festival · Warm porridge for winter, awaiting the spring",
        "小年 · 辞旧迎新，人间小团圆": "Little New Year · Farewell to the old and gather in warmth",
        "除夕 · 辞旧迎新，阖家守岁": "New Year's Eve · Welcome the new year together",
        "国庆 · 山河锦绣，假日愉快": "National Day · Celebrate the nation and enjoy the holiday",
        "胜利纪念日 · 铭记历史，珍爱和平": "Victory Day · Remember history and cherish peace",
        "假日 · 愿你自在从容，平安喜乐": "Holiday · Wishing you ease, peace, and joy",
        "周末 · 无需打卡": "Weekend · no check-in required",
        "1月": "Jan", "2月": "Feb", "3月": "Mar", "4月": "Apr", "5月": "May", "6月": "Jun", "7月": "Jul", "8月": "Aug", "9月": "Sep", "10月": "Oct", "11月": "Nov", "12月": "Dec",
        "本月与全年的出勤、请假和额度使用情况。": "Attendance, leave and allowance usage for this month and the year.",
        "票据生成、数据备份和出行提醒。": "Receipts, data backup and travel reminders.",
        "处理请假、工资核算和假期出行。": "Create leave notes, calculate pay and plan holiday travel.",
        "工资核算与工资条": "Pay calculation & payslip", "核算本月扣款与实发工资，预览并下载工资条": "Calculate this month's deductions and net pay, then preview and download a payslip.", "核算工资，生成工资条": "Calculate pay and create a payslip",
        "选择月份核算扣款与实发工资，预览并下载工资条": "Choose a month to calculate deductions and net pay, then preview and download a payslip.",
        "工资年份": "Pay year", "工资月份": "Pay period", "按该月出勤记录和当前工资设置估算": "Estimated from that month's attendance and current pay settings",
        "选择工资月份，预览并下载 PNG 图片": "Choose a pay period, then preview and download a PNG image",
        "上一个月": "Previous month", "下一个月": "Next month",
        "开始核算": "Calculate pay", "填写请假日期和理由，预览并下载请假条": "Enter leave dates and a reason, then preview and download a leave note.", "创建请假条": "Create leave note", "填写信息，生成请假条": "Enter details and create a leave note",
        "查看本年度法定节假日火车票开售时间": "View train-ticket sale dates for this year's public holidays.", "查看节假日火车票开售日": "View holiday ticket sale dates", "查看提醒": "View reminders", "收起提醒": "Hide reminders",
        "本年度暂无购票提醒": "No ticket reminders this year", "本年度购票提醒均已结束": "This year's ticket reminders have ended", "本年度暂无节假日火车票开售节点。": "No public-holiday train-ticket sale dates this year.",
        "年度趋势": "Yearly trend", "最近记录": "Recent records", "快速返回最近编辑的日期": "Jump back to recently edited dates", "设置额度": "Set allowance", "查看额度": "View allowance", "查看": "View", "去备份": "Back up", "撤销": "Undo",
        "还没有记录，点击日历中的日期开始标记。": "No records yet. Select a date in the calendar to start.",
        "完成初始设置": "Finish setting up", "填写工作制度、工资和假期额度，统计会更准确。": "Add your work schedule, pay and leave allowances for more accurate statistics.",
        "继续设置": "Continue setup", "暂不需要": "Not now",
        "今年的年假额度已用完": "This year's annual leave allowance is used up",
        "距上次云端备份已超过 30 天": "More than 30 days since the last cloud backup",
        "已配置 WebDAV，但还没有云端备份": "WebDAV is set up, but no cloud backup exists yet",
        "文档工具": "Documents", "数据工具": "Data", "出行工具": "Travel", "帮助": "Help",
        "生成请假条…": "Generate leave note…", "按当前月份预览，并下载为图片": "Preview the current month and download as an image",
        "下载全部记录和设置，用于备份或迁移": "Download all records and settings for backup or migration",
        "校验通过后与现有记录合并，不会覆盖数据": "Validated, then merged with existing records without overwriting",
        "跨设备备份和恢复数据": "Back up and restore data across devices",
        "法定节假日火车票开售提醒（按开售日前 15 天推算）。": "Train-ticket sale reminders for public holidays (sales open 15 days ahead).",
        "月份查看、请假管理、工资计算和数据备份": "Browse months, manage leave, estimate pay and back up data",
        "个人资料": "Profile", "薪资与扣款": "Pay and deductions", "请假条模板": "Leave note template", "账号与连接": "Accounts and connections", "数据与同步": "Data and sync", "外观": "Appearance", "高级设置": "Advanced",
        "把休历中的重要安排带到你日常使用的日历和邮箱。": "Bring important RestCal plans into the calendar and email apps you use every day.",
        "设置生成请假条时使用的默认收件邮箱。": "Set the default recipient used when generating leave notes.",
        "Google 日历": "Google Calendar", "单向同步到专属的「休历」日历，不改动其他日程": "One-way sync into a dedicated RestCal calendar; your other events are untouched", "未连接": "Not connected", "桌面版可用": "Desktop only", "暂不可用": "Unavailable", "开发中": "In development",
        "网页版暂不支持连接 Google 日历；仍可使用下方的日历文件导出。": "Google Calendar connection is unavailable on the web; you can still export a calendar file below.", "网页版暂不支持连接 Google 日历。": "Google Calendar connection is unavailable on the web.", "这项功能还在开发中，敬请期待。": "This feature is still in development. Stay tuned.",
        "断开 Google 日历？": "Disconnect Google Calendar?", "休历将停止后续同步；已经建好的「休历」日历及其中的事项会保留在 Google 账号里。": "RestCal will stop syncing. The RestCal calendar and its events stay in your Google account.",
        "记录变化后自动同步": "Sync automatically after changes", "请假与调休": "Leave and comp time", "普通出勤": "Regular attendance", "备注": "Notes", "连接 Google": "Connect Google", "立即同步": "Sync now", "断开": "Disconnect",
        "系统默认邮箱": "Default email app", "生成请假条后，可直接带着主题和正文打开邮件应用。": "After generating a leave note, open your email app with the subject and message filled in.", "可用": "Available",
        "默认收件邮箱": "Default recipient", "例如：manager@example.com": "e.g. manager@example.com", "休历只能管理由自己创建的日历事项，不读取其他 Google 日程。授权信息加密保存在本机。": "RestCal can only manage calendar events it created and does not read your other Google events. Authorization is encrypted on this device.", "功能开放前，休历不会请求 Google 授权，也不会向 Google 发送数据。": "Until this feature is released, RestCal will not request Google authorization or send data to Google.",
        "连接 Google 日历": "Connect Google Calendar", "使用系统浏览器完成安全授权": "Authorize securely in your system browser", "Google OAuth 客户端 ID": "Google OAuth client ID", "当前开发版本需要填写一次桌面应用类型的 OAuth 客户端 ID 与密钥。正式发行时可预置，普通用户无需看到此项。": "This development build needs a desktop OAuth client ID and secret once. Release builds can include them so regular users never see these fields.", "客户端密钥": "Client secret", "Google 的桌面应用客户端虽然使用 PKCE，换取令牌时仍然必须带上密钥，否则会失败。Google 自身也说明安装类应用无法保守秘密，所以它不等同于账号密码；即便如此，它也和授权令牌一样加密保存在本机，不会进入备份或同步。": "Google's desktop clients use PKCE but still require the client secret when exchanging the code, otherwise the exchange fails. Google itself notes that installed apps cannot keep secrets, so it is not an account password; even so, RestCal stores it encrypted on this device alongside the token, and it never enters backups or sync.",
        "如何创建客户端 ID": "How to create a client ID", "在 Google Cloud Console 启用 Google Calendar API，配置 OAuth 同意屏幕（把自己的账号加入测试用户），然后创建“桌面应用”类型的客户端，把生成的客户端 ID 和密钥一起填在上方。": "Enable the Google Calendar API in Google Cloud Console, configure the OAuth consent screen (add your own account as a test user), then create a Desktop app client and enter both the client ID and secret above.",
        "前往 Google 授权": "Continue to Google", "邮件发送": "Send by email",
        "日历与邮箱": "Calendar and email", "连接 Google、邮箱或导出日历": "Connect Google, email, or export a calendar", "导出日历文件": "Export calendar file",
        "‹ 设置": "‹ Settings", "返回设置目录": "Back to settings list", "关闭设置": "Close settings",
        "用于请假条署名和个性化显示，全部选填。": "Used for leave-note signatures and personalization. All fields are optional.",
        "决定日历中的应出勤天数和日薪折算。": "Determines expected workdays and the daily-pay conversion.",
        "用于估算请假扣款和实发工资，数据仅保存在本机。": "Used to estimate leave deductions and net pay. Data stays on this device.",
        "请假扣款比例（%）": "Leave deduction rates (%)",
        "设置每年可用的年假和调休天数，自动统计已用与剩余。": "Set yearly annual and comp leave allowances; used and remaining days are tracked automatically.",
        "生成请假条时的默认署名、称呼和理由。": "Default signature, salutation and reasons for generated leave notes.",
        "所有数据保存在本机浏览器，可通过 CSV 或 WebDAV 备份。": "All data lives in this browser and can be backed up via CSV or WebDAV.",
        "CSV 备份": "CSV backup",
        "适合手动备份和迁移。导入前会校验字段和日期格式，校验失败不会覆盖现有数据。": "Best for manual backup and migration. Fields and dates are validated before import; invalid files never overwrite existing data.",
        "手动备份或迁移，导入前会自动校验。": "For manual backup or migration; imports are validated automatically.",
        "主题与语言偏好保存在本机。": "Theme and language preferences are stored on this device.",
        "主题": "Theme", "深色模式会跟随此处设置": "Dark mode follows this setting", "跟随系统": "System", "浅色": "Light", "深色": "Dark", "语言": "Language", "界面显示语言": "Interface language",
        "引导、设置导出和数据清理。": "Onboarding, settings export and data cleanup.",
        "危险操作": "Danger zone",
        "重置资料、工作制度和工资配置，请假记录保留。": "Resets profile, schedule and pay settings. Leave records are kept.",
        "删除全部请假记录、设置和 WebDAV 配置，无法恢复。": "Deletes all leave records, settings and WebDAV config. This cannot be undone.",
        "全部清除": "Erase everything", "更改会自动保存在本机浏览器": "Changes are saved automatically in this browser",
        "年假额度（天 / 年）": "Annual leave allowance (days / year)", "调休额度（天 / 年）": "Comp leave allowance (days / year)",
        "填写上方额度后，会自动计算已用和剩余天数。": "Enter an allowance above to track used and remaining days automatically.",
        "未配置": "Not set up", "已配置": "Configured", "已连接": "Connected", "上次备份：暂无": "Last backup: none",
        "跨设备备份和恢复 RestCal 数据。": "Back up and restore RestCal data across devices.",
        "立即备份": "Back up now", "恢复数据": "Restore data", "配置 WebDAV": "Set up WebDAV", "管理配置": "Manage settings", "连接帮助": "Connection help", "连接坚果云、Nextcloud、群晖等 WebDAV 服务。": "Connect to Nutstore, Nextcloud, Synology, or another WebDAV service.", "填写连接信息后可先测试连接。": "Enter your connection details, then test the connection.",
        "建议地址末尾带一层子目录（如 /dav/xiuli/），首次备份会自动创建。坚果云等服务请使用「应用专用密码」，不要使用登录密码。": "Use a dedicated subfolder at the end of the URL (e.g. /dav/xiuli/); it is created on the first backup. For services like Jianguoyun, use an app-specific password instead of your login password.",
        "恢复采用「合并」策略，不会删除本机已有记录。桌面版、本地服务及 Netlify 在线版均已绕过浏览器跨域限制。": "Restore merges remote data without deleting local records. The desktop, local-server and Netlify versions handle browser cross-origin restrictions.",
        "请先填写服务器地址、用户名和密码。": "Enter the server URL, username and password first.",
        "正在测试连接…": "Testing connection…", "连接成功，可以备份。": "Connection successful. Ready to back up.",
        "连接正常，但目标目录还不存在，首次「立即备份」会自动创建。": "Connected, but the target folder does not exist yet. It will be created on the first backup.",
        "WebDAV 连接成功": "WebDAV connection successful", "WebDAV 连接失败，请检查配置": "WebDAV connection failed. Check your settings.",
        "正在上传备份…": "Uploading backup…", "云端备份成功": "Cloud backup successful", "云端备份失败，请查看状态说明": "Cloud backup failed. See the status message.",
        "正在从云端恢复…": "Restoring from the cloud…", "云端还没有备份文件，请先点「立即备份」。": "No backup file in the cloud yet. Use “Back up now” first.",
        "云端数据恢复成功": "Cloud data restored", "云端恢复失败，请查看状态说明": "Cloud restore failed. See the status message.",
        "云端恢复失败，文件格式无法识别": "Cloud restore failed: unrecognized file format", "云端恢复失败，文件缺少记录数据": "Cloud restore failed: the file has no record data",
        "从云端恢复数据？": "Restore data from the cloud?",
        "云端记录将与本机记录合并，同一天以较新的修改为准，不会删除本机已有记录。": "Cloud records merge with local records; for the same day the newer change wins. Nothing local is deleted.",
        "开始恢复": "Restore", "确认操作": "Confirm action", "确定": "OK",
        "清除个人设置？": "Clear personal settings?",
        "将重置个人资料、工作制度和工资配置。请假记录不会被删除。": "This resets your profile, work schedule and pay settings. Leave records are not deleted.",
        "清除所有本地数据？": "Clear all local data?",
        "将删除全部请假记录、个人与工资设置、主题与语言偏好以及 WebDAV 配置，且无法恢复。建议先导出 CSV 备份。": "This deletes all leave records, personal and pay settings, theme and language preferences, and the WebDAV config. It cannot be undone. Export a CSV backup first.",
        "记录已保存": "Record saved", "周末备注已保存": "Weekend note saved", "CSV 已导出": "CSV exported",
        "选择状态": "Choose status", "理由": "Reason", "仅自己可见": "Only visible to you", "清除记录": "Clear record", "请选择有效的日期范围": "Choose a valid date range",
        "选择范围后保存，会应用到范围内所有工作日，自动跳过周末和节假日。": "Saving with a range applies to every workday in it; weekends and holidays are skipped automatically.", "应用到范围内工作日，自动跳过周末和节假日。": "Applies to workdays in the range; weekends and holidays are skipped.",
        "应用到所选范围内的每一天，包括周末和节假日。": "Applies to every date in the selected range, including weekends and holidays.", "所选范围没有可记录的日期。": "The selected range contains no dates to record.",
        "周末可添加备注，状态不可标记": "Weekends support notes only; status marking is unavailable.", "周末只能添加备注，不能标记出勤状态。": "Weekends support notes only; attendance status cannot be marked.",
        "可选择多个周末，保存后会将同一条备注应用到所选周末。": "Select multiple weekends to apply the same note to them.", "所选范围没有周末日期。": "The selected range contains no weekends.",
        "元旦": "New Year's Day", "春节": "Spring Festival", "元宵节": "Lantern Festival", "龙抬头": "Dragon Heads-raising Day", "上巳节": "Shangsi Festival", "寒食节": "Cold Food Festival", "清明节": "Qingming Festival", "劳动节": "Labour Day", "端午节": "Dragon Boat Festival", "七夕节": "Qixi Festival", "中元节": "Ghost Festival", "中秋": "Mid-Autumn Festival", "中秋节": "Mid-Autumn Festival", "重阳节": "Double Ninth Festival", "寒衣节": "Winter Clothing Festival", "下元节": "Xiayuan Festival", "腊八节": "Laba Festival", "小年": "Little New Year", "除夕": "New Year's Eve", "国庆节": "National Day",
        "小寒": "Minor Cold", "大寒": "Major Cold", "立春": "Start of Spring", "雨水": "Rain Water", "惊蛰": "Awakening of Insects", "春分": "Spring Equinox", "清明": "Pure Brightness", "谷雨": "Grain Rain", "立夏": "Start of Summer", "小满": "Grain Buds", "芒种": "Grain in Ear", "夏至": "Summer Solstice", "小暑": "Minor Heat", "大暑": "Major Heat", "立秋": "Start of Autumn", "处暑": "End of Heat", "白露": "White Dew", "秋分": "Autumn Equinox", "寒露": "Cold Dew", "霜降": "Frost Descent", "立冬": "Start of Winter", "小雪": "Minor Snow", "大雪": "Major Snow", "冬至": "Winter Solstice",
        "加班": "Overtime", "加班工时": "Overtime hours", "加班工时（小时）": "Overtime hours", "调休换算倍率": "Comp rate", "加班事由": "Overtime reason", "批量应用到": "Apply range to",
        "仅工作日": "Workdays only", "仅休息日": "Rest days only", "全部日期": "All dates", "普通出勤": "Regular attendance", "仅备注": "Notes only", "法定节假日": "Public holidays", "调休补班": "Make-up workdays", "抢票提醒时间": "Ticket reminder time",
        "加班会作为附加记录保存，不会覆盖当天的出勤或请假状态。": "Overtime is saved alongside the day's attendance or leave status and does not replace it.", "加班不会覆盖当天状态。": "Overtime does not replace the day's status.", "导出": "Export", "开售": "Sale", "出发": "Departure", "暂无待出发行程": "No upcoming trips",
        "半天 (4 小时)": "Half day (4h)", "全天 (8 小时)": "Full day (8h)", "1.5 天 (12 小时)": "1.5 days (12h)", "2.0 天 (16 小时)": "2.0 days (16h)",
        "1.0x (1:1 调休)": "1.0x (1:1 comp)", "2.0x (双倍调休)": "2.0x (2x comp)", "3.0x (三倍调休)": "3.0x (3x comp)",
        "日历导出 (.ics)": "Calendar Export (.ics)", "日历文件导出 (.ics)": "iCalendar File Export (.ics)", "导出日历": "Export calendar", "同步事项到系统日历": "Sync events to your calendar",
        "习惯打卡": "Habit check-in", "新建习惯，记录每日完成": "Create habits and track daily progress", "新建习惯": "New habit", "习惯名称": "Habit name",
        "培养稳定节奏，记录每日进步": "Build a steady rhythm and track daily progress", "习惯概览": "Habit overview", "今日进度": "Today's progress", "连续打卡": "Current streak", "本月完成率": "Monthly completion",
        "选择习惯图标": "Choose a habit icon", "习惯图标": "Habit icons", "旗子": "Flag", "自然": "Nature", "坚持": "Consistency", "健康": "Health", "运动": "Exercise", "饮水": "Hydration", "睡眠": "Sleep", "早起": "Wake up", "音乐": "Music", "目标": "Goal", "学习": "Study",
        "我的习惯": "My habits", "按创建时间": "By creation time", "例如：阅读 20 分钟": "e.g. Read for 20 minutes", "例如：阅读 20 分钟 / 晚间散步": "e.g. Read for 20 minutes / Evening walk", "暂无习惯，输入名称后新建": "No habits yet. Enter a name to create one.",
        "今日打卡": "Check in today", "今日已打卡": "Checked in", "打卡": "Check in", "已打卡": "Checked in", "删除习惯": "Delete habit",
        "✓ 已打卡": "✓ Checked in",
        "习惯已创建": "Habit created", "习惯已删除": "Habit deleted", "这个习惯已经存在": "This habit already exists",
        "今日打卡完成": "Today's check-in completed", "已取消今日打卡": "Today's check-in removed", "删除习惯？": "Delete habit?",
        "导出当前年 (.ics)": "Export current year (.ics)", "导出当前年日历 (.ics)": "Export current year (.ics)", "导出全部记录 (.ics)": "Export all records (.ics)",
        "导出请假、节假日与抢票提醒至系统日历": "Export leave, holidays and ticket reminders to calendar apps",
        "将请假、出勤、节假日调休和抢票提醒导出为标准日历文件，支持导入 Apple 日历、Google 日历、飞书与企微。": "Export leave, attendance, holidays and ticket reminders as RFC 5545 .ics for Apple Calendar, Google Calendar, Feishu and WeCom.",
        "导出标准日历文件，可导入常用日历应用。": "Export a standard file for common calendar apps.",
        "个税计算模式": "Tax calculation mode", "固定个税预估": "Fixed tax estimate", "阶梯个税（自然年累计预扣）": "Progressive tax (PRC cumulative withholding)",
        "专项附加扣除（元 / 月）": "Special deductions (CNY/mo)", "专项扣除": "Special deductions",
        "年假有效期": "Annual leave validity", "调休有效期": "Comp leave validity",
        "次年 3 月 31 日清零 (推荐)": "Expires Mar 31 next year (Recommended)", "次年 3 月 31 日清零": "Expires Mar 31 next year", "次年 6 月 30 日清零": "Expires Jun 30 next year", "当年度 12 月 31 日清零": "Expires Dec 31 current year", "永久有效 / 不自动清零": "Never expires",
        "可添加备注或加班记录": "Notes and overtime can be marked", "去规划": "Plan leave",

        // 快捷概览自定义
        "快捷概览": "Quick overview", "自定义快捷概览": "Customize quick overview",
        "当前快捷概览": "Current quick overview", "当前布局": "Current layout", "可选模块": "Available modules",
        "选择最常查看的 1–3 个模块": "Pick the 1–3 modules you check most",
        "恢复默认": "Reset to default", "上移": "Move up", "下移": "Move down", "移除": "Remove", "添加": "Add",

        // 日历导出与 Google 同步的勾选项
        "日历导出内容": "Calendar export contents", "Google 日历同步内容": "Google Calendar sync contents",
        "请假": "Leave", "抢票提醒": "Ticket reminders",
        "自动同步目前支持休历桌面版；仍可使用下方日历文件导出": "Auto-sync is desktop-only; you can still export a calendar file below",
        "Google 自动同步目前支持休历桌面版": "Google auto-sync is available in the RestCal desktop app",

        // 节日简称（拼在 · 复合文本里出现）与占位示例
        "端午": "Dragon Boat Festival", "项目上线": "product launch",
        "请选择有效的开始日期和结束日期。": "Please select a valid start and end date.",
        "请选择有效的开始日期和结束日期": "Please select a valid start and end date",
        "假期首日": "First holiday day",
        "假期前一天晚上": "Evening before holiday",
        "假期最后一天": "Last holiday day",
        "假期结束后一天": "Day after holiday",
        "换算倍率": "Rate",
        "1.0x (常规)": "1.0x (Standard)",
        "1.5x (工作日加班)": "1.5x (Workday OT)",
        "2.0x (休息日加班)": "2.0x (Weekend OT)",
        "3.0x (法定节假日)": "3.0x (Holiday OT)",
        "结算方式": "Settlement",
        "折算调休": "Comp leave",
        "计入加班费": "Overtime pay",
        "加班不会覆盖当天状态；计入加班费时将按小时薪资与倍率计入本月工资。": "Overtime does not replace the day's status; paid overtime adds hourly pay × rate to this month's salary.",
        "请假时长": "Leave duration",
        "全天": "Full day",
        "上午 0.5天": "AM 0.5d",
        "下午 0.5天": "PM 0.5d",
        "上午 0.5 天": "AM 0.5d",
        "下午 0.5 天": "PM 0.5d",
        "上午": "AM",
        "下午": "PM",
        "按小时": "By hours",
        "请假工时": "Leave hours",
        "请假工时应为 0.5–24 小时": "Leave hours must be between 0.5 and 24",
        "请输入 0.5–24 小时": "Enter 0.5–24 hours",
        "加班费": "Overtime pay",
        "撤销": "Undo"
    };

    function translateCore(value) {
        const trimmed = value.trim();
        if (!trimmed) return value;
        let translated = EN[trimmed];
        if (!translated) {
            const lunarMonths = {"正月": 1, "一月": 1, "二月": 2, "三月": 3, "四月": 4, "五月": 5, "六月": 6, "七月": 7, "八月": 8, "九月": 9, "十月": 10, "冬月": 11, "十一月": 11, "腊月": 12, "十二月": 12};
            const lunarDays = ["初一", "初二", "初三", "初四", "初五", "初六", "初七", "初八", "初九", "初十", "十一", "十二", "十三", "十四", "十五", "十六", "十七", "十八", "十九", "二十", "廿一", "廿二", "廿三", "廿四", "廿五", "廿六", "廿七", "廿八", "廿九", "三十"];
            const lunar = trimmed.match(/^(闰)?(正月|一月|二月|三月|四月|五月|六月|七月|八月|九月|十月|冬月|十一月|腊月|十二月)(初一|初二|初三|初四|初五|初六|初七|初八|初九|初十|十一|十二|十三|十四|十五|十六|十七|十八|十九|二十|廿一|廿二|廿三|廿四|廿五|廿六|廿七|廿八|廿九|三十)$/);
            if (lunar) translated = `Lunar ${lunar[1] ? "leap " : ""}${lunarMonths[lunar[2]]}/${lunarDays.indexOf(lunar[3]) + 1}`;
            const datedLunar = trimmed.match(/^(\d{4}-\d{2}-\d{2}) · ((?:闰)?(?:正月|一月|二月|三月|四月|五月|六月|七月|八月|九月|十月|冬月|十一月|腊月|十二月)(?:初一|初二|初三|初四|初五|初六|初七|初八|初九|初十|十一|十二|十三|十四|十五|十六|十七|十八|十九|二十|廿一|廿二|廿三|廿四|廿五|廿六|廿七|廿八|廿九|三十))$/);
            if (datedLunar) translated = `${datedLunar[1]} · ${translateCore(datedLunar[2])}`;
        }
        if (!translated) {
            const allowance = trimmed.match(/^(年假|调休)额度未设置$/);
            if (allowance) translated = `${EN[allowance[1]]} allowance not set`;
            const setAllowance = trimmed.match(/^设置(年假|调休)额度$/);
            if (setAllowance) translated = `Set ${EN[setAllowance[1]].toLowerCase()} allowance`;
            const holidayDate = trimmed.match(/^(元旦|春节|元宵节|龙抬头|上巳节|寒食节|清明|清明节|劳动节|端午节|七夕节|中元节|中秋|中秋节|重阳节|寒衣节|下元节|腊八节|小年|除夕|国庆节) · (.+)$/);
            if (holidayDate) translated = `${EN[holidayDate[1]]} · ${EN[holidayDate[2]] || holidayDate[2]}`;
            const ticketToday = trimmed.match(/^(.+?)(去程|返程)?火车票今天开售，(?:假期首日|计划出行) (.+)$/);
            if (ticketToday) translated = `${EN[ticketToday[1]] || ticketToday[1]}${ticketToday[2] ? ` ${EN[ticketToday[2]].toLowerCase()}` : ""} train tickets go on sale today; travel date ${translateCore(ticketToday[3])}`;
            const ticketSoon = trimmed.match(/^(.+?)(去程|返程)?火车票 (\d+) 天后开售（(.+)）$/);
            if (ticketSoon) translated = `${EN[ticketSoon[1]] || ticketSoon[1]}${ticketSoon[2] ? ` ${EN[ticketSoon[2]].toLowerCase()}` : ""} train tickets go on sale in ${ticketSoon[3]} days (${translateCore(ticketSoon[4])})`;
            const ticketOnSale = trimmed.match(/^(.+?)(去程|返程)?火车票已开售，(?:假期首日|计划出行) (.+)$/);
            if (ticketOnSale) translated = `${EN[ticketOnSale[1]] || ticketOnSale[1]}${ticketOnSale[2] ? ` ${EN[ticketOnSale[2]].toLowerCase()}` : ""} train tickets are on sale; travel date ${translateCore(ticketOnSale[3])}`;
            const ticketGuide = trimmed.match(/^按(假期前一天晚上|假期首日)出发、提前 (\d+) 天计算，(\d{2}:\d{2}) 提醒；实际起售时间以 12306 为准。$/);
            if (ticketGuide) translated = `Depart ${ticketGuide[1] === "假期前一天晚上" ? "the evening before the holiday" : "on the first holiday day"}; sales are calculated ${ticketGuide[2]} days ahead with a ${ticketGuide[3]} reminder. Check 12306 for the actual sale time.`;
            const roundTripGuide = trimmed.match(/^去程按(假期前一天晚上|假期首日)、返程按(假期结束后一天|假期最后一天)计算，均提前 (\d+) 天售票，(\d{2}:\d{2}) 提醒；实际起售时间以 12306 为准。$/);
            if (roundTripGuide) translated = `Outbound: ${roundTripGuide[1] === "假期前一天晚上" ? "the evening before the holiday" : "the first holiday day"}; return: ${roundTripGuide[2] === "假期结束后一天" ? "one day after the holiday" : "the last holiday day"}. Sales open ${roundTripGuide[3]} days ahead with a ${roundTripGuide[4]} reminder. Check 12306 for the actual sale time.`;
            const weekdayToday = trimmed.match(/^(周[一二三四五六日]) · 今天$/);
            if (weekdayToday && EN[weekdayToday[1]]) translated = `${EN[weekdayToday[1]]} · Today`;
            const ticketSaleWeekday = trimmed.match(/^(周[一二三四五六日]|Sun|Mon|Tue|Wed|Thu|Fri|Sat) · 开售$/);
            if (ticketSaleWeekday) translated = `${EN[ticketSaleWeekday[1]] || ticketSaleWeekday[1]} · On sale`;
        }
        if (!translated && trimmed.includes(" · ")) {
            // 用 · 拼起来的复合文本（周几 · 农历 · 节日、节日 · 去程、节日 · 9月25日 …）逐段翻译。
            // 比给每一种组合写一条正则要稳：新的拼法自动就能翻。只有确实有段被翻译了
            // 才采用结果，否则保持原样，不掩盖真正的漏翻。
            const segments = trimmed.split(" · ");
            const translatedSegments = segments.map(segment => translateCore(segment));
            if (translatedSegments.some((value, index) => value !== segments[index])) {
                translated = translatedSegments.join(" · ");
            }
        }
        if (!translated) {
            const greeting = trimmed.match(/^(夜深了|早上好|上午好|下午好|晚上好)，(.+)$/);
            if (greeting) translated = `${EN[greeting[1]]}, ${greeting[2]}`;
            const welcomeMonth = trimmed.match(/^(\d{4}) 年 (\d{1,2}) 月，今天也把节奏安排好。$/);
            if (welcomeMonth) {
                const date = new Date(Date.UTC(Number(welcomeMonth[1]), Number(welcomeMonth[2]) - 1, 1));
                translated = `${new Intl.DateTimeFormat("en", {month: "long", year: "numeric", timeZone: "UTC"}).format(date)} — stay on top of your plans today.`;
            }
            const statusCount = trimmed.match(/^(已出勤|出勤|事假|病假|年假|调休|周末|节假日|工作日)\s+(\d+(?:\.\d+)?)(\s*天)?$/);
            if (statusCount) translated = `${EN[statusCount[1]]} ${statusCount[2]}${statusCount[3] ? " days" : ""}`;
            const monthlyLeave = trimmed.match(/^(\d{4}-\d{2}) 请假 (\d+(?:\.\d+)?) 天$/);
            if (monthlyLeave) translated = `${monthlyLeave[1]} Leave ${monthlyLeave[2]} days`;
            // 手机端月摘要（#monthSummary .overview-compact）的三条插值文案。
            const leaveAttendance = trimmed.match(/^(\d+(?:\.\d+)?) 请假 · (\d+(?:\.\d+)?) 出勤$/);
            if (leaveAttendance) translated = `${leaveAttendance[1]} leave · ${leaveAttendance[2]} attended`;
            const dailyDeduction = trimmed.match(/^扣款 (.+) \/ 天$/);
            if (dailyDeduction) translated = `Deduction ${dailyDeduction[1]}/day`;
            const holidayToday = trimmed.match(/^(.+?) · 今天$/);
            if (holidayToday) translated = `${EN[holidayToday[1]] || holidayToday[1]} · Today`;
            const holidayCountdown = trimmed.match(/^(.+?) · 还有 (\d+) 天$/);
            if (holidayCountdown) translated = `${EN[holidayCountdown[1]] || holidayCountdown[1]} · in ${holidayCountdown[2]} days`;
            const pendingItem = trimmed.match(/^(.+?) · 待发布$/);
            if (pendingItem) translated = `${EN[pendingItem[1]] || pendingItem[1]} · Pending`;
            const datedStatus = trimmed.match(/^(\d{4}-\d{2}-\d{2}) (工作日|周末|节假日|出勤|事假|病假|年假|调休)$/);
            if (datedStatus) translated = `${datedStatus[1]} ${EN[datedStatus[2]]}`;
            const statusOvertime = trimmed.match(/^(.+?) \+ 加班$/);
            if (statusOvertime) {
                const base = translateCore(statusOvertime[1]);
                if (base !== statusOvertime[1]) translated = `${base} + Overtime`;
            }
            const leaveWithDuration = trimmed.match(/^(事假|病假|年假|调休) (.+)$/);
            if (leaveWithDuration) {
                const suffix = leaveWithDuration[2];
                const part = translateCore(suffix);
                if (part !== suffix || /^\d+(?:\.\d+)?[hd]$/.test(suffix)) {
                    translated = `${EN[leaveWithDuration[1]]} ${part}`;
                }
            }
            const tripRule = trimmed.match(/^(去程|返程)：(假期首日|假期前一天晚上|假期最后一天|假期结束后一天)$/);
            if (tripRule) translated = `${EN[tripRule[1]]}: ${EN[tripRule[2]]}`;
        }
        if (!translated && trimmed.includes("，")) {
            const parts = trimmed.split("，");
            const localized = parts.map(part => translateCore(part));
            if (localized.some((part, index) => part !== parts[index])) translated = localized.join(", ");
        }
        if (!translated) {
            // 热力图格子的 title：日期 + 节日/调休说明。
            const datedTerm = trimmed.match(/^(\d{4}-\d{2}-\d{2}) (\S+)$/);
            if (datedTerm && EN[datedTerm[2]]) translated = `${datedTerm[1]} ${EN[datedTerm[2]]}`;
            // 快捷概览自定义里的上移/下移：后半截是已经翻过的模块名。
            const moveModule = trimmed.match(/^(上移|下移) (.+)$/);
            if (moveModule) translated = `${EN[moveModule[1]]} ${moveModule[2]}`;
            // “例如：X”的示例部分也要翻，否则会得到 “e.g. 项目上线” 这种中英夹杂。
            const example = trimmed.match(/^例如[：:]\s*(.+)$/);
            if (example) translated = `e.g. ${translateCore(example[1])}`;

            const rules = [
                [/^导入成功：(\d+) 条记录已合并，用户设置已恢复。$/, "Import successful: $1 records merged and user settings restored."],
                [/^已添加 (\d+) 个购票提醒$/, "$1 ticket reminders added"],
                [/^(\d{4}) 年官方节假日数据尚未发布$/, "Official holiday data for $1 has not been published"],
                [/^正在核算 (\d{4}) 年 (\d{1,2}) 月工资…$/, "Calculating pay for $1-$2…"],
                [/^已从 Chinese Days 获取 (\d{4}) 年数据$/, "Chinese Days data for $1 loaded"],
                [/^(\d{4}) 年官方节假日数据尚未发布，暂不计算统计。$/, "Official holiday data for $1 is unavailable; statistics are not calculated."],
                [/^(\d{4}) 年官方节假日数据尚未发布，暂不估算工资。$/, "Official holiday data for $1 is unavailable; pay is not estimated."],
                [/^(\d{4}) 年官方节假日数据尚未发布，暂不生成购票提醒。$/, "Official holiday data for $1 is unavailable; ticket reminders are not generated."],
                [/^上传成功：已备份 (\d+) 条记录和全部用户设置（(.+)）。$/, "Upload successful: $1 records and all user settings backed up ($2)."],
                [/^恢复成功：新增 (\d+) 条，更新 (\d+) 条，用户设置已恢复。$/, "Restore successful: $1 added, $2 updated, and user settings restored."],
                [/^例如[：:]?\s*(.+)$/, "e.g. $1"],
                [/^(\d{4})\s*年$/, "$1"],
                [/^(\d{1,2}) 月$/, "$1"],
                [/^(\d{1,2})月$/, "$1"],
                [/^(\d+(?:\.\d+)?) 天$/, "$1 days"],
                [/^(\d+(?:\.\d+)?) 小时 \((\d+(?:\.\d+)?) 天\)$/, "$1 h ($2 days)"],
                [/^(\d+)\s*\/\s*(\d+) 天$/, "$1 / $2 days"],
                [/^周末 (\d+)$/, "Weekend $1"],
                [/^(\d{4}-\d{2}-\d{2}) 周日$/, "$1 Sun"], [/^(\d{4}-\d{2}-\d{2}) 周一$/, "$1 Mon"], [/^(\d{4}-\d{2}-\d{2}) 周二$/, "$1 Tue"], [/^(\d{4}-\d{2}-\d{2}) 周三$/, "$1 Wed"], [/^(\d{4}-\d{2}-\d{2}) 周四$/, "$1 Thu"], [/^(\d{4}-\d{2}-\d{2}) 周五$/, "$1 Fri"], [/^(\d{4}-\d{2}-\d{2}) 周六$/, "$1 Sat"],
                [/^当前查看：(\d+)月$/, "Viewing: month $1"],
                [/^剩余年假 (.+)$/, "Annual leave left $1"],
                [/^每周 (.+) 天 · 每天 (.+) 小时$/, "$1 days/week · $2 hours/day"],
                [/^假期前一天晚上 · 提前 (\d+) 天 · (\d{2}:\d{2})$/, "Evening before holiday · $1 days ahead · $2"],
                [/^假期首日 · 提前 (\d+) 天 · (\d{2}:\d{2})$/, "First holiday day · $1 days ahead · $2"],
                [/^生成 (\d+) 月工资条$/, "Generate month $1 payslip"],
                [/^(\d+)\s*天后开售$/, "On sale in $1 days"],
                [/^还有 (\d+) 天$/, "$1 days"],
                [/^(\d{4})年(\d{1,2})月$/, "$2/$1"],
                [/^导入成功：(.+)$/, "Import successful: $1"],
                [/^导入失败：(.+)$/, "Import failed: $1"],
                [/^连接失败：(.+)$/, "Connection failed: $1"],
                [/^上传失败：(.+)$/, "Upload failed: $1"],
                [/^恢复失败：(.+)$/, "Restore failed: $1"],
                [/^上次备份：今天 (\d{2}:\d{2})$/, "Last backup: today $1"],
                [/^上次备份：(.+)$/, "Last backup: $1"],
                [/^已清除 (\d+) 条记录$/, "Cleared $1 records"],
                [/^已保存 (\d+) 天记录$/, "Saved records for $1 days"],
                [/^已保存 (\d+) 个周末备注$/, "Saved notes for $1 weekends"],
                [/^(\d+) 个习惯 · 今日 (\d+)\/(\d+)$/, "$1 habits · Today $2/$3"],
                [/^本月 (\d+) 次 · 连续 (\d+) 天$/, "$1 this month · $2-day streak"],
                [/^习惯 · (.+)$/, "Habits · $1"],
                [/^习惯已打卡：(.+)$/, "Habits checked in: $1"],
                [/^删除习惯 (.+)$/, "Delete habit $1"],
                [/^“(.+)”及其全部打卡记录都会被删除。$/, "“$1” and all its check-ins will be deleted."],
                [/^共 (\d+) 条记录$/, "$1 records"],
                [/^额度 (\d+(?:\.\d+)?) 天$/, "Allowance: $1 days"],
                [/^今天 (\d{2}:\d{2})$/, "Today $1"],
                [/^(\d{1,2})月(\d{1,2})日$/, "$1/$2"],
                [/^：已用 (\d+(?:\.\d+)?) 天 \/ 额度 (\d+(?:\.\d+)?) 天 \/ 剩余 (\d+(?:\.\d+)?) 天$/, ": $1 used / $2 total / $3 left"],
                [/^：已用 (\d+(?:\.\d+)?) 天 \/ 额度 (\d+(?:\.\d+)?) 天$/, ": $1 used / $2 total"],
                [/^\(含加班折算 \+(\d+(?:\.\d+)?) 天\)$/, "(incl. overtime credit +$1 days)"],
                [/^\(含上期结转 \+(\d+(?:\.\d+)?) 天\)$/, "(incl. carryover +$1 days)"],
                [/^\/ 剩余 (\d+(?:\.\d+)?) 天$/, "/ $1 left"],
                [/^加 (\d+(?:\.\d+)?)h$/, "OT $1h"],
                [/^加班 (\d+(?:\.\d+)?) 小时$/, "Overtime $1 h"],
                [/^折合 (\d+(?:\.\d+)?) 天$/, "Equals $1 d"],
                [/^(\d+(?:\.\d+)?)h$/, "$1h"],
                [/^(\d+(?:\.\d+)?)d$/, "$1d"],
                [/^提前 (\d+) 天$/, "$1 days ahead"],
                [/^(.+) \/ 月$/, "$1 / month"],
                [/^(\d+(?:\.\d+)?) 小时$/, "$1 h"]
            ];
            // 上面那些需要递归翻译的规则更具体，已经出结果就不要被这里的通用规则盖掉。
            if (!translated) {
                for (const [pattern, replacement] of rules) {
                    if (pattern.test(trimmed)) { translated = trimmed.replace(pattern, replacement); break; }
                }
            }
        }
        if (!translated) return value;
        const start = value.match(/^\s*/)?.[0] || "";
        const end = value.match(/\s*$/)?.[0] || "";
        return `${start}${translated}${end}`;
    }

    function translatedOriginal(value) {
        return language === "en" ? translateCore(value) : value;
    }

    function translateTextNode(node) {
        if (node.parentElement?.closest("script, style, svg")) return;
        let original = textOriginals.get(node);
        if (original === undefined) {
            original = node.data;
            textOriginals.set(node, original);
        } else {
            const expectedEnglish = translateCore(original);
            if (node.data !== original && node.data !== expectedEnglish) {
                original = node.data;
                textOriginals.set(node, original);
            }
        }
        const next = translatedOriginal(original);
        if (node.data !== next) node.data = next;
    }

    function translateElement(element) {
        if (element.matches?.("script, style, svg, symbol, path")) return;
        const names = ["title", "aria-label", "placeholder"];
        let originals = attributeOriginals.get(element);
        if (!originals) { originals = new Map(); attributeOriginals.set(element, originals); }
        names.forEach(name => {
            if (!element.hasAttribute(name)) return;
            const current = element.getAttribute(name) || "";
            let original = originals.get(name);
            if (original === undefined || (current !== original && current !== translateCore(original))) {
                original = current;
                originals.set(name, original);
            }
            const next = translatedOriginal(original);
            if (current !== next) element.setAttribute(name, next);
        });
    }

    function apply(root = document) {
        if (root.nodeType === Node.TEXT_NODE) translateTextNode(root);
        if (root.nodeType === Node.ELEMENT_NODE) translateElement(root);
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) {
            if (node.nodeType === Node.TEXT_NODE) translateTextNode(node);
            else translateElement(node);
        }
        if (root !== document) return;
        const documentLanguage = language === "en" ? "en" : "zh-CN";
        const documentTitle = language === "en" ? "RestCal - Leave, attendance and pay" : "休历 - 请假、出勤与购票提醒";
        if (document.documentElement.lang !== documentLanguage) document.documentElement.lang = documentLanguage;
        if (document.title !== documentTitle) document.title = documentTitle;
        const button = document.getElementById("languageToggle");
        if (button) {
            const buttonText = language === "en" ? "ZH" : "EN";
            const buttonLabel = language === "en" ? "Switch to Chinese" : "Switch to English";
            if (button.textContent !== buttonText) button.textContent = buttonText;
            if (button.title !== buttonLabel) button.title = buttonLabel;
            if (button.getAttribute("aria-label") !== buttonLabel) button.setAttribute("aria-label", buttonLabel);
        }
    }

    function setLanguage(next) {
        language = next === "en" ? "en" : "zh";
        try { localStorage.setItem(STORAGE_KEY, language); } catch { }
        apply(document);
        window.dispatchEvent(new CustomEvent("restcal:languagechange", {detail: {language}}));
    }

    function init() {
        try { language = localStorage.getItem(STORAGE_KEY) || (navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en"); }
        catch { language = "zh"; }
        const nativeConfirm = window.confirm.bind(window);
        window.confirm = message => nativeConfirm(language === "en" ? translateCore(String(message)) : message);
        apply(document);
        observer = new MutationObserver(records => {
            records.forEach(record => {
                if (record.type === "characterData") translateTextNode(record.target);
                record.addedNodes.forEach(node => apply(node));
                if (record.type === "attributes") translateElement(record.target);
            });
        });
        observer.observe(document.body, {subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["title", "aria-label", "placeholder"]});
    }

    window.RestCalI18n = Object.freeze({
        init,
        apply,
        t: value => language === "en" ? translateCore(String(value)) : String(value),
        getLanguage: () => language,
        toggle: () => setLanguage(language === "en" ? "zh" : "en"),
        setLanguage
    });
})();
