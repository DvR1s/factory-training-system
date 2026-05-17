const machines = [
  {
    id: "gardina-painting-machine",

    name: {
      en: "Painting and Drying Machine - Gardina",
      lt: "Dažymo ir Džiovinimo Įrenginys - Gardina",
    },

    description: {
      en: "Glass painting and drying production machine.",
      lt: "Stiklo dažymo ir džiovinimo gamybinis įrenginys.",
    },

    trainings: [
      {
        id: "pc-startup",
        type: "training",

        title: {
          en: "PC Start-Up",
          lt: "PC Paleidimas",
        },
      },

      {
        id: "machine-startup",
        type: "training",

        title: {
          en: "Machine Start-Up",
          lt: "Įrenginio Paleidimas",
        },
      },

      {
        id: "clean-down",
        type: "training",

        title: {
          en: "Machine Clean Down",
          lt: "Įrenginio Valymas",
        },
      },

      {
        id: "roller-check",
        type: "check",

        title: {
          en: "Rubber Roller Replacement Check",
          lt: "Guminių Volelių Patikra",
        },
      },

      {
        id: "ral-calculator",
        type: "tool",

        title: {
          en: "RAL Calculator",
          lt: "RAL Skaičiuoklė",
        },
      },
    ],
  },
];

export default machines;