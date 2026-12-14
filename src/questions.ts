export type ChoiceQuestion = {
  id: string;
  type: "single" | "multi";
  text: string;
  description?: string;
  options: string[];
};

export type TextQuestion = {
  id: string;
  type: "text";
  text: string;
  description?: string;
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
    description: "Zum Beispiel: Anmachen, Anglotzen, Anfassen, etc.",
    options: ["gar nicht", "selten", "manachmal", "oft", "sehr oft"],
  },
  {
    id: "q3",
    type: "single",
    text: "Hast du schonmal jemanden im öffenltichen Raum offensichtlich sexualisiert?",
    description: "Zum Beispiel: Anmachen, Anglotzen, Anfassen, etc.",
    options: ["ja", "nein"],
  },
  {
    id: "q4",
    type: "single",
    text: "Warst du schonmal Opfer von sexualisierter Gewalt?",
    description: "Ein sexueller Übergriff, der gegen deinen Willen geschah. Was ein Übergriff ist, ist individuell. Du entscheidest, was für dich ein Übergriff ist.",
    options: ["ja", "nein"],
  },
  {
    id: "q5",
    type: "single",
    text: "Hast du schonmal sexualisierte Gewalt ausgeübt?",
    description: "sexualisierte Gewalt: Verhalten, das du selbst als sexualisierte Gewalt empfindest oder das dir als sexualisierte Gewalt rückgemeldet wurde.",
    options: ["ja", "nein"],
  },
  {
    id: "q6",
    type: "single",
    text: "Wie oft von 10 Mal Sex, kommst du?",
    description: "Beim Sex geht es nicht nur um den Orgasmus, die Frage zielt darauf ab, strukturelle Dynamiken aufzudecken.",
    options: ["0 Mal", "1 - 2 Mal", "3 - 4 Mal", "5 - 6 Mal", "7 - 8 Mal", "9 - 10 Mal"],
  },
  {
    id: "q7",
    type: "single",
    text: "Hattest du in deiner jetzigen/deiner letzten Beziehung schonmal Sex, obwohl du keine Lust hattest?",
    description: "Menschen in Beziehung, bitte die Frage zur jetzigen Beziehung beantworten. Menschen, die nicht in Beziehung sind, bitte die Frage zur letzten Beziehung beantworten.",
    options: ["Ja", "Nein"],
  },
  {
    id: "q8",
    type: "multi",
    text: "Was magst du an deinem Partner/deiner Partnerin?",
    description: "Wähle die fünf Optionen aus, die dir am wichtigsten sind. Wenn du keine Partnerin oder Partner hast, dann wähle die fünf Optionen aus, die dir bei einer potentiellen Partnerin oder einem potentiellen Partner am wichtigsten sind.",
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
    description: "Die Sprachen der Liebe bezeichnen, wie Liebe in einer Beziehung ausgedrückt wird. Die Frage bezieht sich auf das Empfangen von Liebe. Wähle höchstens zwei Optionen aus.",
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