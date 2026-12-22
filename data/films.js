/*
  THE LIST OF FILMS on the Torch of Numbers page, in order. The page shows one film at a time;
  with two films or more, a slider appears to choose the film.

  To add a film, copy one { ... } block, paste it after the last one, and edit it. Keep the comma between blocks.

  id:         the end of the video's address, for example  youtube.com/watch?v=OkEFHOJ-xRk
  keywords:   optional, extra words for the search box, not shown on the page
  picture:    a 16:9 picture in assets/films
  simulation: optional, a link to the simulation that practices the same skill

  While a video is private on YouTube, its film shows "Coming soon".
  The play button appears by itself when the video becomes public or unlisted.
*/
window.FILMS = [
  {
    id: "OkEFHOJ-xRk",
    label: "Film 1: The Story of Eratosthenes",
    title: "How a Stick and a Shadow Measured the Earth",
    about: "More than 2,000 years ago, people called Eratosthenes “Number Two.” Then he used a stick, a shadow, and one multiplication to find the size of the whole Earth.",
    keywords: "Greek Greece Alexandria library prime numbers sieve circumference angle circle",
    picture: "assets/films/eratosthenes.webp",
    simulation: { title: "Proportional Relationships", path: "sims/proportional-relationships/index.html" }
  }
];
