import { message } from "./messages.ts";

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
      problem.textContent = message("error.required", { field: message(employee ? "text.reason" : "text.employee") });
      return;
    }
    if (!/^[1-9]\d*$/.test(amount)) {
      problem.textContent = message("error.amount");
      return;
    }
    problem.textContent = "";
    const row = body.insertRow();
    for (const value of [employee, reason, amount, message("value.submitted")]) row.insertCell().textContent = value;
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
    set(1, "running", message(again ? "run.running-again" : "run.running"));
    enable(false, true, false);
    timer = window.setTimeout(
      () => {
        set(1, "done", message("run.recorded"));
        set(2, "done", message("run.recorded"));
        const held = document.activeElement === kill;
        enable(true, false, false);
        approve.textContent = message("approve.again");
        if (held) approve.focus({ preventScroll: true });
        log.textContent = message(again ? "log.paid-after-crash" : "log.paid");
      },
      again ? 3500 : 8000,
    );
  }

  approve.addEventListener("click", () => {
    approve.textContent = message("approve");
    set(0, "done", message("run.recorded"));
    set(2, "", message("run.waiting"));
    log.textContent = message("log.approved");
    transfer(false);
    moveTo(kill);
  });
  kill.addEventListener("click", () => {
    clearTimeout(timer);
    set(1, "lost", message("run.interrupted"));
    state.textContent = message("app.gone");
    state.classList.add("off");
    enable(false, false, true);
    log.textContent = message("log.killed");
    moveTo(restart);
  });
  restart.addEventListener("click", () => {
    state.textContent = message("app.running");
    state.classList.remove("off");
    set(0, "done", message("run.from-record"));
    log.textContent = message("log.restarted");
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
