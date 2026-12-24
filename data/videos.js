/*
  THE LIST OF EPISODES on the Everyday Math Adventures page (videos.html), in the order they play.

  To add a new episode, copy one { ... } block, paste it after the last one, and edit it.
  Keep the comma between blocks. Only the id is required:

    { id: "ZTVlih_yDI4" }

  id:         the end of the video's address, for example  youtube.com/shorts/yR-DJykaybI
  label and
  title:      optional. Without a title, the page asks YouTube for it, and hides the episode
              while the video is private. It appears by itself when the video becomes public.
  lesson:     optional, one or two sentences about the math (the search box looks here too)
  simulation: optional, a link to the simulation that practices the same skill
*/
window.VIDEOS = [
  {
    id: "yR-DJykaybI",
    label: "Episode 1",
    title: "The 50 Percent OFF Disaster!",
    lesson: "Mr. Phan finds a blender at 50% OFF and thinks it is almost free. See what 50% of a price really means, and how much you still pay.",
    simulation: { title: "Percentage", path: "sims/percentage/index.html" }
  },
  {
    id: "Ne7HJn0iMWA",
    label: "Episode 2",
    title: "Negative Number Attack! 🥶 Adding Integers with Mr. Phan",
    lesson: "Math Monster freezes the room to −5°. Use a thermometer as a number line to add integers: a negative goes down, a positive goes up.",
    simulation: { title: "Negative Numbers", path: "sims/negative-numbers/index.html" }
  },
  {
    id: "ZTVlih_yDI4",
    label: "Episode 3",
    title: "The Birdhouse Ladder 🐦 How steep is too steep?",
    lesson: "Mr. Phan leans a ladder on a tree, and it keeps falling. Use slope, rise over run, to find how far from the tree a safe ladder should stand.",
    simulation: { title: "Slope", path: "sims/slope/index.html" }
  },
  {
    id: "5CgF1lN2_CU",
    label: "Episode 4",
    title: "Who Ate My Pizza? 🍕 Adding and Subtracting Fractions",
    lesson: "Mr. Phan's pizza has 8 slices, and 5 are gone. Add and subtract fractions with the same denominator to find out who ate them.",
    simulation: { title: "Fractions", path: "sims/fractions/index.html" }
  },
  {
    id: "k04Gp-nM7k4",
    label: "Episode 5",
    title: "The Mysterious Balance! ⚖️ Solving Equations: 2x + 3 = 13",
    lesson: "A magic scale tips every time Mr. Phan changes only one side. Do the same thing to both sides to solve 2x + 3 = 13.",
    simulation: { title: "Solving Equations", path: "sims/equations/index.html" }
  }
];
