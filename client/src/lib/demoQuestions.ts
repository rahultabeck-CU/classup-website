// The five Year 5 numeracy questions of the website practice simulator. These are real rows from the
// ClassUp question bank. The ORDER must match DEMO_QUESTION_IDS in the app (lib/voice/demo-persona.ts):
// the server loads the coach's question by position, so what a parent sees is what the coach has.
export interface DemoQuestion {
  skill: string;
  text: string;
  options: { letter: "A" | "B" | "C" | "D"; text: string }[];
  correct: "A" | "B" | "C" | "D";
  /** Shown after a wrong answer: what usually goes wrong. */
  mistake: string;
  /** Shown after any answer: the method, in one or two lines. */
  method: string;
  /** Prompts a child who doesn't know the vocabulary might say. The coach builds the basic idea, never the answer. */
  basics: string[];
}

export const DEMO_QUESTIONS: DemoQuestion[] = [
  {
    skill: "Number · rounding money",
    text: "At a supermarket, bread and milk come to $7.67. Ruby pays with cash, so the total is rounded to the nearest five cents. How much does Ruby pay?",
    options: [
      { letter: "A", text: "$8.00" },
      { letter: "B", text: "$7.65" },
      { letter: "C", text: "$7.60" },
      { letter: "D", text: "$7.70" },
    ],
    correct: "B",
    mistake:
      "A common slip is to round to the nearest ten cents or the nearest dollar, or to cut off the last digit. Cash totals go to the closest amount ending in 0 or 5 cents.",
    method:
      "The five-cent amounts either side of $7.67 are $7.65 and $7.70. $7.67 is 2 cents above $7.65 and 3 cents below $7.70, so $7.65 is closer.",
    basics: ['What does "rounded" mean?', "What is the nearest five cents?", 'What does "total" mean?'],
  },
  {
    skill: "Algebra · working backwards",
    text: "Aisha thinks of a number. She adds 14 to it, and the result is 52. What was her original number?",
    options: [
      { letter: "A", text: "36" },
      { letter: "B", text: "42" },
      { letter: "C", text: "66" },
      { letter: "D", text: "38" },
    ],
    correct: "D",
    mistake:
      "Many children add 14 again instead of undoing it, or slip while subtracting. To find where she started, use the opposite operation.",
    method: "Use the inverse operation. She added 14 to reach 52, so subtract 14 from 52 to get 38.",
    basics: ['What does "original number" mean?', 'What does "adds 14" do to a number?', "How do I undo an addition?"],
  },
  {
    skill: "Measurement · area",
    text: "A rectangular classroom rug is 9 metres long and 5 metres wide. What is the area of the rug?",
    options: [
      { letter: "A", text: "28" },
      { letter: "B", text: "14" },
      { letter: "C", text: "45" },
      { letter: "D", text: "95" },
    ],
    correct: "C",
    mistake:
      "Area and perimeter get mixed up all the time. Adding the sides gives 14, and going round the edge gives 28. Area asks how much floor the rug covers.",
    method: "Area is length multiplied by width. 9 multiplied by 5 is 45 square metres.",
    basics: ["What is a rectangle?", "What is area?", 'What does "square metres" mean?'],
  },
  {
    skill: "Measurement · converting units",
    text: "A student packs 4 water bottles for a school camp. Each bottle holds 350 millilitres. What is the total volume of water in litres?",
    options: [
      { letter: "A", text: "14" },
      { letter: "B", text: "1.4" },
      { letter: "C", text: "0.14" },
      { letter: "D", text: "140" },
    ],
    correct: "B",
    mistake:
      "The multiplying is usually fine. The slip is in the conversion: moving the decimal point the wrong number of places when changing millilitres to litres.",
    method: "4 bottles of 350 millilitres is 1,400 millilitres. Divide by 1,000 to change to litres: 1.4 L.",
    basics: ["What is a millilitre?", "What is a litre?", "How many millilitres are in a litre?"],
  },
  {
    skill: "Number · comparing decimals",
    text: "Four walking tracks in a national park have these lengths: 4.54 km, 4.5 km, 4.508 km and 3.98 km. Which track is the longest?",
    options: [
      { letter: "A", text: "4.54 km" },
      { letter: "B", text: "4.5 km" },
      { letter: "C", text: "4.508 km" },
      { letter: "D", text: "3.98 km" },
    ],
    correct: "A",
    mistake:
      "A common slip is to judge a decimal by how many digits follow the point, or to look at the tenths before the ones. Compare the ones first, then the tenths, then the hundredths.",
    method:
      "Write every number with three decimal places: 4.540, 4.500, 4.508 and 3.980. 3.980 has only 3 ones, so it is smallest. The rest tie on ones and tenths, and 4.540 has the biggest hundredths. So 4.54 km is longest.",
    basics: ["What is a decimal?", "What does the number after the point mean?", 'What does "longest" mean here?'],
  },
];
