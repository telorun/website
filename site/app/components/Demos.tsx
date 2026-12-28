// What the reader can try: both imitate a recorded run of the app and send nothing.
export function ScreenDemo() {
  return (
    <figure className="window" data-screen-demo>
      <div className="address">localhost:8080</div>
      <div className="inside">
        <div className="window-head">
          <b>Expenses</b>
          <button type="button" className="button primary small needs-js" data-new aria-expanded="false">
            Create
          </button>
        </div>
        <form className="record-form" hidden noValidate>
          <div className="fields">
            <label>
              Employee
              <input name="employee" autoComplete="off" />
            </label>
            <label>
              Reason
              <input name="reason" autoComplete="off" />
            </label>
            <label>
              Amount
              <input name="amount" inputMode="numeric" autoComplete="off" />
            </label>
          </div>
          <div>
            <button className="button small">Save</button> <span className="problem" role="status" data-problem />
          </div>
        </form>
        <table>
          <thead>
            <tr>
              <th>Employee</th>
              <th>Reason</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Ada</td>
              <td>Train to Berlin</td>
              <td>180</td>
              <td>submitted</td>
            </tr>
            <tr>
              <td>Grace</td>
              <td>Conference ticket</td>
              <td>420</td>
              <td>submitted</td>
            </tr>
          </tbody>
        </table>
      </div>
      <figcaption>The screen, imitated on this page. Nothing you type is sent.</figcaption>
    </figure>
  );
}

const RUN = ["approve", "bankTransfer", "markPaid"];

export function CrashDemo() {
  return (
    <figure className="window" data-crash-demo>
      <div className="inside">
        <p className="app-state needs-js" data-app-state>
          The app is running
        </p>
        <ol className="run">
          {RUN.map((step) => (
            <li key={step} data-state="">
              <i aria-hidden />
              <code>{step}</code>
              <span className="needs-js">waiting</span>
            </li>
          ))}
        </ol>
        <div className="row needs-js">
          <button type="button" className="button primary small" data-approve>
            Approve
          </button>
          <button type="button" className="button small" data-kill disabled>
            Kill the app
          </button>
          <button type="button" className="button small" data-restart disabled>
            Start it again
          </button>
        </div>
        <p className="run-log needs-js" role="status" data-log>
          Nothing has been approved yet.
        </p>
        <p className="run-log no-js-only">
          Kill the app during the transfer and the record on disk holds <code>approve</code> as finished and no result
          for the transfer.
          Started again, the run continues at the step that never finished, and <code>approve</code> is not repeated.
        </p>
      </div>
      <figcaption>The run, imitated on this page.</figcaption>
    </figure>
  );
}
