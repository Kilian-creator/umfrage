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
    text: "Wurdest du weiblich oder männlich sozialisiert?",
    options: ["männlich", "weiblich"],
  },
  {
    id: "q2",
    type: "single",
    text: "Wurdest du schonmal im öffentlichen Raum offensichtlich sexualisiert?",
    options: ["gar nicht", "selten", "manachmal", "oft", "sehr oft"],
  },
  {
    id: "q3",
    type: "single",
    text: "Hast du schonmal jemanden im öffenltichen Raum offensichtlich sexualiesiert?",
    options: ["ja", "nein"],
  },
  {
    id: "q4",
    type: "single",
    text: "Warst du schonmal Opfer von sexualisierter Gewalt?",
    options: ["ja", "nein"],
  },
  {
    id: "q5",
    type: "single",
    text: "Hast du schonmal sexualisierte Gewalt ausgeübt?",
    options: ["ja", "nein"],
  },
  {
    id: "q6",
    type: "single",
    text: "Wie oft von 10 Mal Sex, kommst du?",
    options: ["0 Mal", "1 - 2 Mal", "3 - 4 Mal", "5 - 6 Mal", "7 - 8 Mal", "9 - 10 Mal"],
  },
  {
    id: "q7",
    type: "single",
    text: "Hattest du in deiner jetzigen/einer Beziehung schonmal Sex, obwohl du keine Lust hattest?",
    options: ["Ja", "Nein"],
  },
  {
    id: "q8",
    type: "multi",
    text: "Was magst du an deinem Partner/deiner Partnertin?",
    options: [
      "beruflicher Erfolg", 
      "Verständnis", 
      "Ehrlichkeit",
      "Zuverlässigkeit",
      "Humor",
      "Sexualität",
      "Intelligenz",
      "Freundlichkeit",
      "körperliche Attraktivität", 
      "Kreativität",
      "Empathie",
      "Leidenschaft",
      "Abenteuerlust",
      "Selbstbewusstsein",
      "Verantwortungsbewusstsein",
      "Familienorientierung",
      "Romantik",
      "Kommunikationsfähigkeit",
      "Treuheit",
      "Hilfsbereitschaft",
      "finanzielle Stabilität"
    ],
  },
  {
    id: "q9",
    type: "multi",
    text: "Was ist deine Sprache der Liebe?",
    options: [
      "Words of Affirmation", 
      "Receiving Gifts", 
      "Quality Time", 
      "Service Acts", 
      "Physical Touch"
    ],
  },
  {
    id: "q10",
    type: "text",
    text: "Gibt es noch etwas, das du loswerden möchtest?",
    placeholder: "Optional – bitte keine Angaben, an denen man dich erkennen könnte.",
  },
];