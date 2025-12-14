import health from "../pictures/health.png";
import household from "../pictures/household.png";
import entertainment from "../pictures/entertainment.png";
import personalDev from "../pictures/personalDev.png";
import day from "../pictures/calendars/day.svg";
import week from "../pictures/calendars/week.svg";
import month from "../pictures/calendars/month.svg";

export const FIELD_ITEMS = [
  {
    id: 0,
    image: health,
    text: "Sveikata ir sportas",
    value: "Sports",
  },
  {
    id: 1,
    image: household,
    text: "Namų ruoša",
    value: "Home",
  },
  {
    id: 2,
    image: entertainment,
    text: "Pramogos",
    value: "Entertainment",
  },
  {
    id: 3,
    image: personalDev,
    text: "Asmeninis tobulėjimas",
    value: "Personal",
  },
];

export const TIMING_ITEMS = [
  {
    id: 0,
    image: month,
    text: "Mėnesinės užduotys",
    description: "Sunkios",
  },
  {
    id: 1,
    image: week,
    text: "Savaitinės užduotys",
    description: "Vidutinės",
  },
  {
    id: 2,
    image: day,
    text: "Kasdieninės užduotys",
    description: "Lengvos",
  },
];
