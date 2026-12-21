/*
  THE LIST OF EPISODES on the Learn Math by Videos page, in the order they play.

  To add a new episode: copy one { ... } block, paste it after the last one, and edit it.
  Keep the comma between blocks.

  id:         the end of the video's address, for example  youtube.com/shorts/yR-DJykaybI
  lesson:     optional, one or two sentences about the math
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
  }
];
