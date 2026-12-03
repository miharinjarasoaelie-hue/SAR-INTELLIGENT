
// SAR INTELLIGENT
// Base de references VL extraite du tableau Excel

export const TIMEFRAMES = {
  Mn: { minutes: 316800, excel: "MN" },
  W:  { minutes: 7200,   excel: "W1" },
  D:  { minutes: 1440,   excel: "D1" },
  H4: { minutes: 240,    excel: "H4" },
  H1: { minutes: 60,     excel: "H1" },
  M30:{ minutes: 30,     excel: "M30" },
  M15:{ minutes: 15,     excel: "M15" },
  M5: { minutes: 5,      excel: "M5" },
  M1: { minutes: 1,      excel: "M1" }
};

export const REFERENCES = {
  USD: {
    M1:  { tendance: 60, tendanceFond: 28, renversement: null },
    M5:  { tendance: 1200, tendanceFond: 150, renversement: 2000 },
    M15: { tendance: 923.1, tendanceFond: 750, renversement: 1500 },
    M30: { tendance: 4000, tendanceFond: 4500, renversement: 4500 },
    H1:  { tendance: 3800, tendanceFond: 3400, renversement: 3600 },
    H4:  { tendance: 34400, tendanceFond: 35500, renversement: 41100 },
    D:   { tendance: 349700, tendanceFond: 147900, renversement: 1100000 },
    W:   { tendance: 1000000, tendanceFond: 960900, renversement: 1000000 },
    Mn:  { tendance: 3700000, tendanceFond: 5500000, renversement: 2100000 }
  },

  EUR: {
    M1:  { tendance: 1900, tendanceFond: 1100, renversement: null },
    M5:  { tendance: 31700, tendanceFond: 11600, renversement: 4500 },
    M15: { tendance: 33600, tendanceFond: 38400, renversement: 52500 },
    M30: { tendance: 58100, tendanceFond: 56300, renversement: 58300 },
    H1:  { tendance: 187900, tendanceFond: 130400, renversement: 210000 },
    H4:  { tendance: 428600, tendanceFond: 480000, renversement: 436400 },
    D:   { tendance: 3800000, tendanceFond: 4100000, renversement: 4300000 },
    W:   { tendance: 13000000, tendanceFond: 13600000, renversement: 12000000 },
    Mn:  { tendance: 89400000, tendanceFond: 100400000, renversement: 158400000 }
  },

  GBP: {
    M1:  { tendance: 1300, tendanceFond: 1100, renversement: null },
    M5:  { tendance: 31700, tendanceFond: 10500, renversement: 4500 },
    M15: { tendance: 29200, tendanceFond: 36700, renversement: 52500 },
    M30: { tendance: 58100, tendanceFond: 56300, renversement: 58300 },
    H1:  { tendance: 178500, tendanceFond: 146300, renversement: 210000 },
    H4:  { tendance: 428600, tendanceFond: 480000, renversement: 436400 },
    D:   { tendance: 3700000, tendanceFond: 1600000, renversement: 3900000 },
    W:   { tendance: 13000000, tendanceFond: 13600000, renversement: 12000000 },
    Mn:  { tendance: 89400000, tendanceFond: 43800000, renversement: 79200000 }
  },

  CHF: {
    M1:  { tendance: 1300, tendanceFond: 1100, renversement: null },
    M5:  { tendance: 23800, tendanceFond: 10500, renversement: 4500 },
    M15: { tendance: 27300, tendanceFond: 36700, renversement: 52500 },
    M30: { tendance: 58100, tendanceFond: 56300, renversement: 58300 },
    H1:  { tendance: 170000, tendanceFond: 146300, renversement: 150000 },
    H4:  { tendance: 428600, tendanceFond: 480000, renversement: 436400 },
    D:   { tendance: 3600000, tendanceFond: 2400000, renversement: 2900000 },
    W:   { tendance: 13000000, tendanceFond: 13600000, renversement: 12000000 },
    Mn:  { tendance: 65800000, tendanceFond: 41200000, renversement: 76600000 }
  },

  CAD: {
    M1:  { tendance: 1300, tendanceFond: 1100, renversement: null },
    M5:  { tendance: 23800, tendanceFond: 10500, renversement: 4500 },
    M15: { tendance: 29200, tendanceFond: 36700, renversement: 52500 },
    M30: { tendance: 58100, tendanceFond: 56300, renversement: 58300 },
    H1:  { tendance: 178500, tendanceFond: 146300, renversement: 175000 },
    H4:  { tendance: 428600, tendanceFond: 480000, renversement: 436400 },
    D:   { tendance: 4000000, tendanceFond: 2400000, renversement: 2500000 },
    W:   { tendance: 13000000, tendanceFond: 13600000, renversement: 12000000 },
    Mn:  { tendance: 67000000, tendanceFond: 41200000, renversement: 62900000 }
  },

  AUD: {
    M1:  { tendance: 1300, tendanceFond: 1100, renversement: null },
    M5:  { tendance: 23800, tendanceFond: 10500, renversement: 4500 },
    M15: { tendance: 29200, tendanceFond: 36700, renversement: 52500 },
    M30: { tendance: 58100, tendanceFond: 56300, renversement: 58300 },
    H1:  { tendance: 178500, tendanceFond: 146300, renversement: 175000 },
    H4:  { tendance: 428600, tendanceFond: 480000, renversement: 436400 },
    D:   { tendance: 4500000, tendanceFond: 2400000, renversement: 2800000 },
    W:   { tendance: 13000000, tendanceFond: 13600000, renversement: 12000000 },
    Mn:  { tendance: 71100000, tendanceFond: 58800000, renversement: 79200000 }
  },

  NZD: {
    M1:  { tendance: 1300, tendanceFond: 1100, renversement: null },
    M5:  { tendance: 23800, tendanceFond: 10500, renversement: 4500 },
    M15: { tendance: 29200, tendanceFond: 36700, renversement: 52500 },
    M30: { tendance: 58100, tendanceFond: 56300, renversement: 58300 },
    H1:  { tendance: 178500, tendanceFond: 146300, renversement: 175000 },
    H4:  { tendance: 428600, tendanceFond: 480000, renversement: 436400 },
    D:   { tendance: 5100000, tendanceFond: 2400000, renversement: 2800000 },
    W:   { tendance: 13000000, tendanceFond: 13600000, renversement: 12000000 },
    Mn:  { tendance: 77400000, tendanceFond: 58800000, renversement: 73100000 }
  }
};
