export type ChoiceQuestion = {
  id: string;
  type: "single" | "multi";
  text: string;
  options: string[];
};

export type TextQuestion = {
  id: string;
  type: "text";
  text: string;
  placeholder?: string;
};

export type Question = ChoiceQuestion | TextQuestion;

export const questions: Question[] = [
  {
    id: "q1",
    type: "single",
    text: "Wie zufrieden bist du insgesamt mit dem Projekt?",
    options: ["Sehr zufrieden", "Eher zufrieden", "Eher unzufrieden", "Sehr unzufrieden"],
  },
  {
    id: "q2",
    type: "multi",
    text: "Welche Bereiche sollten wir als Nächstes verbessern?",
    options: ["Kommunikation", "Organisation", "Tools & Technik", "Zeitplanung", "Teamklima"],
  },
  {
    id: "q3",
    type: "single",
    text: "Wie oft würdest du ein Treffen dieser Art wiederholen wollen?",
    options: ["Wöchentlich", "Monatlich", "Quartalsweise", "Gar nicht"],
  },
  {
    id: "q4",
    type: "multi",
    text: "Welche Formate findest du hilfreich?",
    options: ["Workshops", "Kurze Updates", "Einzelgespräche", "Schriftliche Berichte"],
  },
  {
    id: "q5",
    type: "text",
    text: "Gibt es noch etwas, das du loswerden möchtest?",
    placeholder: "Optional – bitte keine Angaben, an denen man dich erkennen könnte.",
  },
];