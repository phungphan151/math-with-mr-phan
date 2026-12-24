/*
  WHAT THE CHARACTERS SAY on the Quick Lessons and Everyday Math Adventures pages.

  text:   the words in the bubble. Two lines in [brackets] are a riddle and its answer: the next tap gives the answer.
  speak:  how to read it aloud, when that differs from the text (numbers and signs as words).
  id:     the sound file, assets/voices/<id>.mp3

  After changing words, make the sounds again (see "Character voices" in README.md),
  or the voice will still say the old words. A line without a sound file shows only its bubble.
*/
window.CAST_LINES = {
  "mr-phan": [
    { id: "phan-welcome", text: "Welcome! Pick an episode and press play." },
    { id: "phan-pause", text: "Pause the video and guess first. That's how you learn!" },
    { id: "phan-ten", text: "To find 10% of a number, divide it by 10. 10% of 80 is 8.", speak: "To find ten percent of a number, divide it by ten. Ten percent of eighty is eight." },
    { id: "phan-half", text: "Half of 80 is 40. So 50% OFF is not free. Trust me.", speak: "Half of eighty is forty. So fifty percent off is not free. Trust me." },
    { id: "phan-mistakes", text: "Mistakes are fine. I make one in every episode!" }
  ],
  "mr-calculator": [
    { id: "calc-math", text: "I did the math. You have time for one more episode." },
    { id: "calc-order", text: "Multiply first, then add. 2 + 3 × 4 is 14. Not 20.", speak: "Multiply first, then add. Two plus three times four is fourteen. Not twenty." },
    { id: "calc-5678", text: "5, 6, 7, 8. So 56 = 7 × 8. You're welcome.", speak: "Five, six, seven, eight. So fifty-six equals seven times eight. You're welcome." },
    { id: "calc-accurate", text: "I'm not grumpy. I'm accurate." },
    { id: "calc-hat", text: "Hat: 1. Patience: 0.", speak: "Hat, one. Patience, zero." }
  ],
  "math-monster": [
    [
      { id: "monster-zero-q", text: "What is −3 + 3?", speak: "What is negative three plus three?" },
      { id: "monster-zero-a", text: "Zero! They canceled out. Poof!" }
    ],
    [
      { id: "monster-seven-q", text: "Why was 6 afraid of 7?", speak: "Why was six afraid of seven?" },
      { id: "monster-seven-a", text: "Because 7, 8, 9! I only watched. I promise.", speak: "Because seven ate nine! I only watched. I promise." }
    ],
    [
      { id: "monster-double-q", text: "My snacks double: 1, 2, 4, 8. What comes next?", speak: "My snacks double. One, two, four, eight. What comes next?" },
      { id: "monster-double-a", text: "16! Burp.", speak: "Sixteen! Burp." }
    ],
    [
      { id: "monster-pizza-q", text: "I ate 3 of 8 pizza slices. How many are left?", speak: "I ate three of eight pizza slices. How many are left?" },
      { id: "monster-pizza-a", text: "5 out of 8. Wait... now it's 4.", speak: "Five out of eight. Wait... now it's four." }
    ]
  ]
};
// Lines the page itself starts.
window.CAST_EVENTS = {
  notFound: { who: "math-monster", how: "wow", id: "monster-oops", text: "Oops. Did I eat that episode?" },
  lastEpisode: { who: "mr-phan", how: "wave", id: "phan-last", text: "That was the last episode. Which one was your favorite?" },
  // The cartoon Mr. Phan on the About me page. The words in the bubble are in about.html.
  aboutHello: { who: "mr-phan", how: "wave", id: "phan-about", text: "Hi, I'm Mr. Phan too! See you in Learn Math by Videos!", speak: "Hi, I'm Mr. Fahn too! See you in, Learn Math by Videos!" }
};
// The Quick Lessons page says these instead of the lines named on the left.
window.CAST_LESSON_LINES = {
  "phan-welcome": { who: "mr-phan", id: "phan-lesson-welcome", text: "Welcome! Pick a lesson. Each one takes less than a minute." },
  "phan-mistakes": { who: "mr-phan", id: "phan-lesson-mistakes", text: "Mistakes are fine. They show you what to practice next." },
  "phan-last": { who: "mr-phan", id: "phan-lesson-last", text: "That was the last lesson. Now try a simulation!" },
  "calc-math": { who: "mr-calculator", id: "calc-lesson-math", text: "I did the math. You have time for one more lesson." },
  "monster-oops": { who: "math-monster", id: "monster-lesson-oops", text: "Oops. Did I eat that lesson?" }
};
