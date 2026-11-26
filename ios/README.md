# 休历 iOS

共用 `public/`，使用 Capacitor 6 / WKWebView；最低系统版本为 iOS 17。
该下限允许通过系统事件编辑器新增日历事项，无需读取用户日历权限。

## 在 Mac 上运行

安装 Node、Xcode 和 CocoaPods 后，在仓库根目录执行：

```sh
npm ci
npm run prepare:ios
npm run open:ios
```

在 Xcode 的 App target 中选择自己的签名 Team，确认 Bundle Identifier，
选择模拟器或真机运行。`prepare:ios` 只复制共用静态资源并同步原生依赖，
没有前端编译过程。修改 `public/` 后需要再次执行。

不要直接运行 `cap sync ios`：`mobile/` 可能是上一次 Android 生成的资源。
切回 Android 时使用原有 `npm run build:android`，会重新注入正确的平台类。

## 本次接入

- iOS 工程、品牌图标、`restcal://day/YYYY-MM-DD` URL scheme。
- 底部导航文字、44pt 操作热区、表单字体防自动放大、减少动态效果。
- `Calendar.addEvent`：系统事件编辑器，用户决定保存或取消；全天事件按本地日期处理。
- `RestCalFiles.share`：CSV 完整备份、ICS 导出、工资单 PNG 系统分享；可以保存到“文件”。
- 原有文件选择器用于 CSV 恢复；本地数据结构与其他平台保持兼容。
- 原生容器不注册 Service Worker；每日一言保留离线语料，不请求不存在的同源代理。

`npm run verify:ios` 使用 Electron 验证 Web 层的视口、八套主题组合、双语导航、
导出调用和日期链接，并生成 `scripts/shots/ios-calendar.png`。
它不能代替 WebKit 或 Swift 编译与真机测试。

## 尚未完成的原生能力

- WebDAV 原生网络与 Keychain 凭据存储：当前 iOS 提示暂不可用，可用 CSV 备份恢复。
- 本地通知调度与通知权限界面：目前购票提醒可导出到系统日历，尚不发送 App 本地通知。
- WidgetKit 小组件、Google 日历授权、App Store 发布与签名。

## 发布前必须在 Mac 验证

1. Xcode 编译和签名；根据提交时的 Apple 要求核对 Capacitor / SDK 兼容性。
2. 冷启动与运行中日期深链、不同系统时区的全天事件日期、编辑器保存和取消。
3. 中文及英文、四套主题与深浅模式、字体放大、VoiceOver、键盘和横屏安全区。
4. CSV 导出到“文件”再恢复，ICS 与 PNG 分享、分享取消，升级后本地数据保留。
5. 离线首次启动、前后台切换；核对 App 隐私声明及依赖隐私清单。

参考：[Capacitor 6 iOS](https://capacitorjs.com/docs/v6/ios)、
[Apple EventKit 访问级别](https://developer.apple.com/documentation/technotes/tn3152-migrating-to-the-latest-calendar-access-levels)。
