// What the reader can try: both imitate a recorded run of the app and send nothing.
import { useMessages } from "../i18n/messages.tsx";

export function ScreenDemo() {
  const { t } = useMessages("home");
  const { t: app } = useMessages("app");
  return (
    <figure className="window" data-screen-demo>
      <div className="address">localhost:8080</div>
      <div className="inside">
        <div className="window-head">
          <b>{app("text.expenses")}</b>
          <button type="button" className="button primary small needs-js" data-new aria-expanded="false">
            {app("create")}
          </button>
        </div>
        <form className="record-form" hidden noValidate>
          <div className="fields">
            <label>
              {app("text.employee")}
              <input name="employee" autoComplete="off" />
            </label>
            <label>
              {app("text.reason")}
              <input name="reason" autoComplete="off" />
            </label>
            <label>
              {app("text.amount")}
              <input name="amount" inputMode="numeric" autoComplete="off" />
            </label>
          </div>
          <div>
            <button className="button small">{app("save")}</button> <span className="problem" role="status" data-problem />
          </div>
        </form>
        <table>
          <thead>
            <tr>
              <th>{app("text.employee")}</th>
              <th>{app("text.reason")}</th>
              <th>{app("text.amount")}</th>
              <th>{app("text.status")}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Ada</td>
              <td>{app("record.train")}</td>
              <td>180</td>
              <td>{app("value.submitted")}</td>
            </tr>
            <tr>
              <td>Grace</td>
              <td>{app("record.ticket")}</td>
              <td>420</td>
              <td>{app("value.submitted")}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <figcaption>{t("screen.caption")}</figcaption>
    </figure>
  );
}

const RUN = ["approve", "bankTransfer", "markPaid"];

export function CrashDemo() {
  const { t, rich } = useMessages("home");
  const { t: live } = useMessages("client");
  return (
    <figure className="window" data-crash-demo>
      <div className="inside">
        <p className="app-state needs-js" data-app-state>
          {live("app.running")}
        </p>
        <ol className="run">
          {RUN.map((step) => (
            <li key={step} data-state="">
              <i aria-hidden />
              <code>{step}</code>
              <span className="needs-js">{live("run.waiting")}</span>
            </li>
          ))}
        </ol>
        <div className="row needs-js">
          <button type="button" className="button primary small" data-approve>
            {live("approve")}
          </button>
          <button type="button" className="button small" data-kill disabled>
            {t("crash.kill")}
          </button>
          <button type="button" className="button small" data-restart disabled>
            {t("crash.restart")}
          </button>
        </div>
        <p className="run-log needs-js" role="status" data-log>
          {t("crash.idle")}
        </p>
        <p className="run-log no-js-only">{rich("crash.still")}</p>
      </div>
      <figcaption>{t("crash.caption")}</figcaption>
    </figure>
  );
}
