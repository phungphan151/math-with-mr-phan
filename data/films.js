/*
  THE LIST OF FILMS on the Torch of Numbers page, in order. The films are tall (9:16), like YouTube Shorts.
  The page shows one film at a time, with small pictures to choose another.

  To add a film, copy one { ... } block, paste it after the last one, and edit it. Keep the comma between blocks.

  id:         the end of the video's address, for example  youtube.com/shorts/yR-DJykaybI  ->  "yR-DJykaybI"
              Leave it out until the film is on YouTube: the page then shows "Coming soon", or the day it comes out.
  name:       the short name under the small picture
  person:     optional, whose picture, life and work to show: a name from data/biographies.js
  keywords:   optional, extra words for the search box, not shown on the page
  picture:    optional, a tall 9:16 picture in assets/films. Without it, the page shows the person from the banner.
  release:    optional, when the film comes out, in UTC time (the Z at the end), for example 11:00 AM
              in California in winter is 19:00 UTC: "2027-01-04T19:00:00Z". Until then the page shows
              "Coming Jan 4, 11:00 AM" in the visitor's own time. If you change the time in Buffer, change it here too.
  simulation: optional, a link to the simulation that practices the same skill

  While a video is private on YouTube, its film shows "Coming soon".
*/
window.FILMS = [
  {
    name: "Eratosthenes",
    person: "eratosthenes",
    label: "Film 1: The Story of Eratosthenes",
    title: "The Stick That Measured the Earth",
    about: "More than 2,000 years ago, people called Eratosthenes “Number Two.” Then he used a stick, a shadow, and one multiplication to find the size of the whole Earth.",
    keywords: "Greek Greece Alexandria library prime numbers sieve circumference angle circle",
    picture: "assets/films/eratosthenes-tall.webp",
    release: "2027-01-04T19:00:00Z",
    simulation: { title: "Proportional Relationships", path: "sims/proportional-relationships/index.html" }
  },
  {
    name: "Archimedes",
    person: "archimedes",
    label: "Film 2: The Story of Archimedes",
    title: "How Archimedes Trapped Pi Between Two Walls",
    about: "How long is the line around a circle? Archimedes could not catch the exact answer, so he built a trap for it: straight lines inside the circle, straight lines outside, and pi in between.",
    keywords: "Greek Greece Syracuse circle circumference polygon sides wheel Eureka lever ship π",
    simulation: { title: "Proportional Relationships", path: "sims/proportional-relationships/index.html" }
  },
  {
    name: "Hypatia",
    person: "hypatia",
    label: "Film 3: The Story of Hypatia of Alexandria",
    title: "The Woman Who Checked Everything",
    about: "A boy copies a moon table perfectly, and a ship still sails into the dark on the wrong night. Hypatia shows him how to find the one wrong row, using a number that hides in every other row.",
    keywords: "Egypt teacher moon table degrees mistake error constant of proportionality unit rate women",
    simulation: { title: "Proportional Relationships", path: "sims/proportional-relationships/index.html" }
  },
  {
    name: "Brahmagupta",
    person: "brahmagupta",
    label: "Film 4: The Story of Brahmagupta",
    title: "The Man Who Said Nothing Is a Number",
    about: "In the year 628, in India, Brahmagupta wrote down rules for zero as a number. In this story, a girl who sells cumin uses his idea to show why a price in the market is wrong.",
    keywords: "zero negative numbers debts fortunes spice market goat price origin rule of three",
    simulation: { title: "Proportional Relationships", path: "sims/proportional-relationships/index.html" }
  },
  {
    name: "Lương Thế Vinh",
    person: "luong-the-vinh",
    label: "Film 5: The Story of Lương Thế Vinh",
    title: "How Do You Weigh an Elephant With a Boat?",
    about: "No scale was strong enough to weigh an elephant. In 15th-century Vietnam, the story goes, Lương Thế Vinh did it with a boat, a line on the wood, and baskets of stones.",
    keywords: "Vietnamese Trạng Lường weight stones buffalo horse paper pomelo unit rate",
    simulation: { title: "Proportional Relationships", path: "sims/proportional-relationships/index.html" }
  }
];
