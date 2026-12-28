// The screen and the interrupted payment a reader can try. Both imitate a recorded run.
function startScreen(demo: HTMLElement): void {
  const create = demo.querySelector<HTMLButtonElement>("[data-new]")!;
  const form = demo.querySelector("form")!;
  const problem = demo.querySelector<HTMLElement>("[data-problem]")!;
  const body = demo.querySelector("tbody")!;
  const field = (name: string) => form.elements.namedItem(name) as HTMLInputElement;

  const open = (state: boolean) => {
    form.hidden = !state;
    create.setAttribute("aria-expanded", String(state));
    if (state) field("employee").focus();
  };
  create.addEventListener("click", () => open(form.hidden));
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const [employee, reason, amount] = ["employee", "reason", "amount"].map((name) => field(name).value.trim());
    if (!employee || !reason) {
      problem.textContent = `${employee ? "Reason" : "Employee"} is required.`;
      return;
    }
    if (!/^[1-9]\d*$/.test(amount)) {
      problem.textContent = "Amount must be a whole number, 1 or more.";
      return;
    }
    problem.textContent = "";
    const row = body.insertRow();
    for (const value of [employee, reason, amount, "submitted"]) row.insertCell().textContent = value;
    form.reset();
    open(false);
    create.focus();
  });
}

function startCrash(demo: HTMLElement): void {
  const steps = [...demo.querySelectorAll<HTMLElement>(".run li")];
  const state = demo.querySelector<HTMLElement>("[data-app-state]")!;
  const log = demo.querySelector<HTMLElement>("[data-log]")!;
  const [approve, kill, restart] = ["approve", "kill", "restart"].map(
    (name) => demo.querySelector<HTMLButtonElement>(`[data-${name}]`)!,
  );
  let timer = 0;

  const set = (step: number, value: string, text: string) => {
    steps[step].dataset.state = value;
    steps[step].querySelector("span")!.textContent = text;
  };
  const enable = (approving: boolean, killing: boolean, restarting: boolean) => {
    approve.disabled = !approving;
    kill.disabled = !killing;
    restart.disabled = !restarting;
  };
  /** The focused button may just have been disabled: keep the reader's place on the next one. */
  const moveTo = (button: HTMLButtonElement) => {
    if (document.activeElement === document.body || demo.contains(document.activeElement)) button.focus({ preventScroll: true });
  };

  function transfer(again: boolean): void {
    set(1, "running", again ? "running again" : "running");
    enable(false, true, false);
    timer = window.setTimeout(
      () => {
        set(1, "done", "recorded");
        set(2, "done", "recorded");
        const held = document.activeElement === kill;
        enable(true, false, false);
        approve.textContent = "Try it again";
        if (held) approve.focus({ preventScroll: true });
        log.textContent = again
          ? "Paid. approve was not repeated, and the interrupted transfer ran again."
          : "Paid without a crash. Try again, and kill the app during the transfer.";
      },
      again ? 3500 : 8000,
    );
  }

  approve.addEventListener("click", () => {
    approve.textContent = "Approve";
    set(0, "done", "recorded");
    set(2, "", "waiting");
    log.textContent = "Approved. The transfer takes 8 seconds, so there is time to kill the app.";
    transfer(false);
    moveTo(kill);
  });
  kill.addEventListener("click", () => {
    clearTimeout(timer);
    set(1, "lost", "interrupted");
    state.textContent = "The app is gone";
    state.classList.add("off");
    enable(false, false, true);
    log.textContent = "kill -9. The record on disk holds approve as finished and no result for the transfer.";
    moveTo(restart);
  });
  restart.addEventListener("click", () => {
    state.textContent = "The app is running";
    state.classList.remove("off");
    set(0, "done", "from the record");
    log.textContent = "Restarted. The run continues at the step that never finished.";
    transfer(true);
    moveTo(kill);
  });
}

export function startDemos(): void {
  const screen = document.querySelector<HTMLElement>("[data-screen-demo]");
  if (screen) startScreen(screen);
  const crash = document.querySelector<HTMLElement>("[data-crash-demo]");
  if (crash) startCrash(crash);
}
