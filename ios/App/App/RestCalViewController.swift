import Capacitor
import EventKit
import EventKitUI
import UIKit

class RestCalViewController: CAPBridgeViewController {
    override func capacitorDidLoad() {
        bridge?.registerPluginInstance(RestCalCalendarPlugin())
        bridge?.registerPluginInstance(RestCalFilesPlugin())
    }
}

@objc(RestCalCalendarPlugin)
class RestCalCalendarPlugin: CAPPlugin, CAPBridgedPlugin, EKEventEditViewDelegate {
    let identifier = "RestCalCalendarPlugin"
    let jsName = "Calendar"
    let pluginMethods: [CAPPluginMethod] = [CAPPluginMethod(name: "addEvent", returnType: CAPPluginReturnPromise)]
    private let store = EKEventStore()

    @objc func addEvent(_ call: CAPPluginCall) {
        guard let start = call.getDouble("startTime"), let end = call.getDouble("endTime"),
              start.isFinite, end.isFinite, end > start else {
            call.reject("Invalid calendar event dates")
            return
        }
        DispatchQueue.main.async {
            guard let host = self.bridge?.viewController, host.presentedViewController == nil else {
                call.reject("Another system panel is open")
                return
            }
            let event = EKEvent(eventStore: self.store)
            event.title = call.getString("summary") ?? "RestCal"
            event.notes = call.getString("description") ?? ""
            event.isAllDay = call.getBool("allDay") ?? true
            // All-day dates come from the selected local calendar day, not UTC midnight.
            let formatter = DateFormatter()
            formatter.locale = Locale(identifier: "en_US_POSIX")
            formatter.calendar = Calendar(identifier: .gregorian)
            formatter.dateFormat = "yyyy-MM-dd"
            formatter.isLenient = false
            if event.isAllDay, let day = call.getString("date"), let date = formatter.date(from: day) {
                event.startDate = date
                event.endDate = formatter.calendar.date(byAdding: .day, value: 1, to: date)
            } else {
                event.startDate = Date(timeIntervalSince1970: start / 1000)
                event.endDate = Date(timeIntervalSince1970: end / 1000)
            }
            if let link = call.getString("url"), let url = URL(string: link), url.scheme == "restcal" {
                event.url = url
            }
            let editor = EKEventEditViewController()
            editor.eventStore = self.store
            editor.event = event
            editor.editViewDelegate = self
            host.present(editor, animated: true) { call.resolve(["opened": true]) }
        }
    }

    func eventEditViewController(_ controller: EKEventEditViewController, didCompleteWith action: EKEventEditViewAction) {
        controller.dismiss(animated: true)
    }
}

@objc(RestCalFilesPlugin)
class RestCalFilesPlugin: CAPPlugin, CAPBridgedPlugin {
    let identifier = "RestCalFilesPlugin"
    let jsName = "RestCalFiles"
    let pluginMethods: [CAPPluginMethod] = [CAPPluginMethod(name: "share", returnType: CAPPluginReturnPromise)]

    @objc func share(_ call: CAPPluginCall) {
        guard let name = call.getString("filename"), !name.isEmpty,
              name == (name as NSString).lastPathComponent,
              ["csv", "ics", "png"].contains((name as NSString).pathExtension.lowercased()),
              let content = call.getString("content") else {
            call.reject("Invalid export file")
            return
        }
        let data: Data?
        if call.getBool("base64") == true { data = Data(base64Encoded: content) }
        else { data = content.data(using: .utf8) }
        guard let data = data, data.count <= 20 * 1024 * 1024 else {
            call.reject("Invalid or oversized export")
            return
        }
        DispatchQueue.main.async {
            guard let host = self.bridge?.viewController, host.presentedViewController == nil else {
                call.reject("Another system panel is open")
                return
            }
            let directory = FileManager.default.temporaryDirectory.appendingPathComponent(UUID().uuidString)
            do {
                try FileManager.default.createDirectory(at: directory, withIntermediateDirectories: true)
                let file = directory.appendingPathComponent(name)
                try data.write(to: file, options: [.atomic, .completeFileProtection])
                let sheet = UIActivityViewController(activityItems: [file], applicationActivities: nil)
                sheet.popoverPresentationController?.sourceView = host.view
                sheet.popoverPresentationController?.sourceRect = CGRect(x: host.view.bounds.midX, y: host.view.bounds.midY, width: 1, height: 1)
                sheet.completionWithItemsHandler = { _, completed, _, error in
                    try? FileManager.default.removeItem(at: directory)
                    if let error = error { call.reject(error.localizedDescription) }
                    else { call.resolve(["completed": completed]) }
                }
                host.present(sheet, animated: true)
            } catch {
                try? FileManager.default.removeItem(at: directory)
                call.reject(error.localizedDescription)
            }
        }
    }
}
