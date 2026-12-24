/*
  THE LIST OF FILMS on the Torch of Numbers page, in order. The page shows one film at a time;
  with two films or more, a slider appears to choose the film.

  To add a film, copy one { ... } block, paste it after the last one, and edit it. Keep the comma between blocks.

  id:         the end of the video's address, for example  youtube.com/watch?v=_FhPbHbNSSk
  person:     optional, whose life and work to show under the film: a name from data/biographies.js
  keywords:   optional, extra words for the search box, not shown on the page
  picture:    a 16:9 picture in assets/films
  premiere:   optional, when the film starts on YouTube, in UTC time (the Z at the end), for example 11:00 AM
              in California in winter is 19:00 UTC: "2026-12-24T19:00:00Z". Until then the page shows
              "Premieres Dec 24, 11:00 AM" in the visitor's own time. If you change the time on YouTube, change it here too.
  simulation: optional, a link to the simulation that practices the same skill

  While a video is private on YouTube, its film shows "Coming soon".
  The play button appears by itself when the video is public or unlisted and its premiere has started.
*/
window.FILMS = [
  {
    id: "_FhPbHbNSSk",
    person: "eratosthenes",
    label: "Film 1: The Story of Eratosthenes",
    title: "How a Stick and a Shadow Measured the Earth",
    about: "More than 2,000 years ago, people called Eratosthenes “Number Two.” Then he used a stick, a shadow, and one multiplication to find the size of the whole Earth.",
    keywords: "Greek Greece Alexandria library prime numbers sieve circumference angle circle",
    picture: "assets/films/eratosthenes.webp",
    premiere: "2026-12-24T19:00:00Z",
    simulation: { title: "Proportional Relationships", path: "sims/proportional-relationships/index.html" }
  },
  {
    id: "xyZp70XoQos",
    person: "archimedes",
    label: "Film 2: The Story of Archimedes",
    title: "How Archimedes Trapped Pi Between Two Walls",
    about: "How long is the line around a circle? Archimedes could not catch the exact answer, so he built a trap for it: straight lines inside the circle, straight lines outside, and pi in between.",
    keywords: "Greek Greece Syracuse circle circumference polygon sides wheel Eureka lever ship π",
    picture: "assets/films/archimedes.webp",
    premiere: "2026-12-31T19:00:00Z",
    simulation: { title: "Proportional Relationships", path: "sims/proportional-relationships/index.html" }
  },
  {
    id: "jhXQXIk252I",
    person: "hypatia",
    label: "Film 3: The Story of Hypatia of Alexandria",
    title: "The Woman Who Checked Everything",
    about: "A boy copies a moon table perfectly, and a ship still sails into the dark on the wrong night. Hypatia shows him how to find the one wrong row, using a number that hides in every other row.",
    keywords: "Egypt teacher moon table degrees mistake error constant of proportionality unit rate women",
    picture: "assets/films/hypatia.webp",
    premiere: "2027-01-07T19:00:00Z",
    simulation: { title: "Proportional Relationships", path: "sims/proportional-relationships/index.html" }
  },
  {
    id: "sjayjrhKA0U",
    person: "brahmagupta",
    label: "Film 4: The Story of Brahmagupta",
    title: "The Man Who Said Nothing Is a Number",
    about: "In the year 628, in India, Brahmagupta wrote down rules for zero as a number. In this story, a girl who sells cumin uses his idea to show why a price in the market is wrong.",
    keywords: "zero negative numbers debts fortunes spice market goat price origin rule of three",
    picture: "assets/films/brahmagupta.webp",
    premiere: "2027-01-14T19:00:00Z",
    simulation: { title: "Proportional Relationships", path: "sims/proportional-relationships/index.html" }
  },
  {
    id: "fJmYMdolyIA",
    person: "luong-the-vinh",
    label: "Film 5: The Story of Lương Thế Vinh",
    title: "How Do You Weigh an Elephant With a Boat?",
    about: "No scale was strong enough to weigh an elephant. In 15th-century Vietnam, the story goes, Lương Thế Vinh did it with a boat, a line on the wood, and baskets of stones.",
    keywords: "Vietnamese Trạng Lường weight stones buffalo horse paper pomelo unit rate",
    picture: "assets/films/luong-the-vinh.webp",
    premiere: "2027-01-21T19:00:00Z",
    simulation: { title: "Proportional Relationships", path: "sims/proportional-relationships/index.html" }
  }
];
