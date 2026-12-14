import "./style.css";
import { questions, type ChoiceQuestion } from "./questions";
import { supabase } from "./supabase";

type Answer = string | string[];

const DONE_KEY = "umfrage-abgeschlossen";
const app = document.querySelector<HTMLElement>("#app")!;
const answers: Record<string, Answer> = {};
let current = 0;

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className = "",
  text = "",
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function renderMessage(title: string, text: string) {
  const card = el("section", "card");
  card.append(el("h1", "", title), el("p", "", text));
  app.replaceChildren(card);
}

function renderChoices(q: ChoiceQuestion): HTMLElement {
  const list = el("div", "options");
  const selected = answers[q.id];

  for (const opt of q.options) {
    const label = el("label", "option");
    const input = el("input");
    input.type = q.type === "single" ? "radio" : "checkbox";
    input.name = q.id;
    input.value = opt;
    input.checked = Array.isArray(selected) ? selected.includes(opt) : selected === opt;

    input.addEventListener("change", () => {
      if (q.type === "single") {
        answers[q.id] = opt;
        return;
      }
      const checked = [...list.querySelectorAll<HTMLInputElement>("input:checked")].map(
        (i) => i.value,
      );
      if (checked.length) answers[q.id] = checked;
      else delete answers[q.id];
    });

    label.append(input, el("span", "", opt));
    list.append(label);
  }
  return list;
}

function render() {
  const q = questions[current];
  const isLast = current === questions.length - 1;
  const card = el("section", "card");

  const bar = el("div", "progress");
  const fill = el("div", "progress-fill");
  fill.style.width = `${((current + 1) / questions.length) * 100}%`;
  bar.append(fill);

  const hint =
    q.type === "multi"
      ? "Mehrfachauswahl möglich · freiwillig"
      : q.type === "single"
        ? "Eine Antwort · freiwillig"
        : "Freitext · freiwillig";

  card.append(
    bar,
    el("p", "step", `Frage ${current + 1} von ${questions.length}`),
    el("h1", "", q.text),
    ...(q.description ? [el("p", "description", q.description)] : []),
    el("p", "hint", hint),
  );

  if (q.type === "text") {
    const ta = el("textarea");
    ta.rows = 6;
    ta.maxLength = 1000;
    ta.placeholder = q.placeholder ?? "";
    const value = answers[q.id];
    if (typeof value === "string") ta.value = value;
    ta.addEventListener("input", () => {
      const t = ta.value.trim();
      if (t) answers[q.id] = t;
      else delete answers[q.id];
    });
    card.append(ta);
  } else {
    card.append(renderChoices(q));
    if (q.type === "single" && answers[q.id] !== undefined) {
      const reset = el("button", "link", "Auswahl zurücksetzen");
      reset.type = "button";
      reset.onclick = () => {
        delete answers[q.id];
        render();
      };
      card.append(reset);
    }
  }

  const nav = el("div", "nav");
  const back = el("button", "btn secondary", "Zurück");
  back.type = "button";
  back.disabled = current === 0;
  back.onclick = () => {
    current--;
    render();
  };

  const next = el("button", "btn", isLast ? "Absenden" : "Weiter");
  next.type = "button";
  next.onclick = isLast
    ? () => submit(next)
    : () => {
        current++;
        render();
      };

  nav.append(back, next);
  card.append(nav);
  app.replaceChildren(card);
}

async function submit(btn: HTMLButtonElement) {
  btn.disabled = true;
  btn.textContent = "Wird gesendet …";

  // Komplett leere Abgaben werden nicht gespeichert.
  if (Object.keys(answers).length > 0) {
    const { error } = await supabase.from("responses").insert({ answers });
    if (error) {
      btn.disabled = false;
      btn.textContent = "Absenden";
      alert("Senden fehlgeschlagen. Bitte versuche es erneut.");
      return;
    }
  }

  try {
    localStorage.setItem(DONE_KEY, "1");
  } catch {
    /* ignorieren */
  }
  renderMessage("Vielen Dank!", "Deine Antworten wurden anonym gespeichert.");
}

let alreadyDone = false;
try {
  alreadyDone = localStorage.getItem(DONE_KEY) === "1";
} catch {
  /* ignorieren */
}

if (alreadyDone) {
  renderMessage("Schon erledigt", "Mit diesem Browser wurde die Umfrage bereits abgeschickt.");
} else {
  render();
}