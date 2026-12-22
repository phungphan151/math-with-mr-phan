/*
  THE LIST OF LESSONS on the Quick Lessons page (quick-lessons.html), in the order they play.
  The videos are in this playlist: https://www.youtube.com/playlist?list=PLcLcXPHjnjAI

  To add a new lesson, copy one { ... } block, paste it after the last one, and edit it.
  Keep the comma between blocks. Only the id is required; the notes at the top of
  data/videos.js explain each part, and work the same way here.
*/
window.VIDEOS = [
  {
    id: "Z9EF__vGi-Y",
    label: "Lesson 1",
    title: "What Does y = kx Mean?",
    lesson: "In y = kx, k is the number you multiply x by to get y. It is called the constant of proportionality.",
    simulation: { title: "Proportional Relationships", path: "sims/proportional-relationships/index.html" }
  },
  {
    id: "t1MxDa1BX_g",
    label: "Lesson 2",
    title: "Is It Proportional?",
    lesson: "Check two things on a graph: the points form a straight line, and the line goes through the origin (0, 0). Then divide y by x to find k, the unit rate.",
    simulation: { title: "Proportional Relationships", path: "sims/proportional-relationships/index.html" }
  },
  {
    id: "IjKARgZAHXY",
    label: "Lesson 3",
    title: "What Does Percent Mean?",
    lesson: "Percent means out of 100. See 25% on a grid of 100 squares, write it as a decimal, and find 25% of 40.",
    simulation: { title: "Percentage", path: "sims/percentage/index.html" }
  },
  {
    id: "o2wXKA2arRM",
    label: "Lesson 4",
    title: "Adding and Subtracting Integers",
    lesson: "Two ways to work with negative numbers: cancel zero pairs with yellow and red chips, or jump left and right on a number line.",
    simulation: { title: "Negative Numbers", path: "sims/negative-numbers/index.html" }
  },
  {
    id: "tuPOPU0ZaME",
    label: "Lesson 5",
    title: "What Is Slope?",
    lesson: "Slope is rise over run: how far a line goes up or down, divided by how far it goes to the right.",
    simulation: { title: "Slope", path: "sims/slope/index.html" }
  },
  {
    id: "Jr-uA87b6J4",
    label: "Lesson 6",
    title: "The Slope Formula",
    lesson: "Find the slope from two points: subtract the y values, subtract the x values, then divide. Keep the same order on the top and the bottom.",
    simulation: { title: "Slope", path: "sims/slope/index.html" }
  },
  {
    id: "6JUq7j7thdY",
    label: "Lesson 7",
    title: "Adding Fractions: 1/2 + 1/3",
    lesson: "Why 1/2 + 1/3 is not 2/5. Cut both bars into sixths, so the pieces are the same size, and then add them.",
    simulation: { title: "Fractions", path: "sims/fractions/index.html" }
  },
  {
    id: "7fW7qITNzdo",
    label: "Lesson 8",
    title: "Dividing Fractions: 3/4 ÷ 1/8",
    lesson: "Keep, change, flip: keep the first fraction, change divide to multiply, and flip the second fraction. Then check the answer by counting eighths.",
    simulation: { title: "Fractions", path: "sims/fractions/index.html" }
  }
];
