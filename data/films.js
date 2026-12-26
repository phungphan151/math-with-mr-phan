/*
  THE LIST OF FILMS on the Torch of Numbers page, in order. The films are tall (9:16), like YouTube Shorts.
  The page shows one film at a time, with small pictures to choose another.

  To add a film, copy one { ... } block, paste it after the last one, and edit it. Keep the comma between blocks.

  id:         the end of the video's address, for example  youtube.com/shorts/yR-DJykaybI  ->  "yR-DJykaybI"
              Leave it out until the film is on YouTube: the page then shows "Coming soon", or the day it comes out.
  name:       the short name under the small picture
  person:     optional, whose picture, life and work to show: a name from data/biographies.js
  era:        "ancient", "medieval", "renaissance" or "modern": the button above the small pictures that shows this film
  keywords:   optional, extra words for the search box, not shown on the page
  picture:    optional, a tall 9:16 picture in assets/films. Without it, the page shows the person from the banner.
  release:    optional, when the film comes out, in UTC time (the Z at the end), for example 11:00 AM
              in California in winter is 19:00 UTC: "2027-01-04T19:00:00Z". Until then the page shows
              "Coming Jan 4, 11:00 AM" in the visitor's own time. If you change the time in Buffer, change it here too.
  simulation: optional, a link to the simulation that practices the same skill

  While a video is private on YouTube, its film shows "Coming soon".
*/
window.ERAS = [
  { id: "ancient", name: "Ancient", years: "before 600" },
  { id: "medieval", name: "Medieval", years: "600 – 1450" },
  { id: "renaissance", name: "Renaissance", years: "1450 – 1620" },
  { id: "modern", name: "Modern", years: "after 1620" }
];
window.FILMS = [
  {
    name: "Eratosthenes",
    person: "eratosthenes",
    era: "ancient",
    label: "Film 1: Eratosthenes",
    title: "The Stick That Measured the Earth",
    about: "More than 2,000 years ago, people called Eratosthenes “Number Two.” Then he used a stick, a shadow, and one multiplication to find the size of the whole Earth.",
    keywords: "Greek Greece Alexandria library prime numbers sieve circumference angle circle",
    picture: "assets/films/eratosthenes-tall.webp",
    release: "2027-01-04T19:00:00Z",
    simulation: { title: "Angle Relationships", path: "sims/angle-relationships/index.html" }
  },
  {
    name: "Archimedes",
    person: "archimedes",
    era: "ancient",
    label: "Film 2: Archimedes",
    title: "The Ball and the Can on a Genius’s Grave",
    about: "Archimedes built war machines, but he asked for a ball inside a can on his tomb.",
    keywords: "Greek Syracuse sphere cylinder cone volume",
    picture: "assets/films/film-02.webp",
    release: "2027-01-11T19:00:00Z",
    simulation: { title: "Volume of 3D Shapes", path: "sims/volume/index.html" }
  },
  {
    name: "Ahmes",
    person: "ahmes",
    era: "ancient",
    label: "Film 3: Ahmes",
    title: "This 3,500-Year-Old Homework Has a Typo",
    about: "A scribe named Ahmes copied this problem onto a papyrus about 3,500 years ago. Seven houses, seven cats in each, seven mice for each cat...",
    keywords: "Egypt papyrus powers cats mice exponents",
    picture: "assets/films/film-03.webp",
    release: "2027-01-18T19:00:00Z",
    simulation: { title: "Exponents", path: "sims/exponents/index.html" }
  },
  {
    name: "Hypatia",
    person: "hypatia",
    era: "ancient",
    label: "Film 4: Hypatia",
    title: "Her Books Are Lost. One Line Survived.",
    about: "Hypatia taught math and astronomy in Alexandria about 1,600 years ago. None of her own books survive under her name.",
    keywords: "Egypt Alexandria women stars sun unit rate",
    picture: "assets/films/film-04.webp",
    release: "2027-01-25T19:00:00Z",
    simulation: { title: "Proportional Relationships", path: "sims/proportional-relationships/index.html" }
  },
  {
    name: "Thales",
    person: "thales",
    era: "ancient",
    label: "Film 5: Thales",
    title: "He Measured the Great Pyramid With His Own Shadow",
    about: "The story says Thales measured the Great Pyramid without climbing it. He waited until his shadow was exactly as long as he was tall.",
    keywords: "Greek pyramid shadow height proportion",
    picture: "assets/films/film-05.webp",
    release: "2027-02-01T19:00:00Z",
    simulation: { title: "Proportional Relationships", path: "sims/proportional-relationships/index.html" }
  },
  {
    name: "Diophantus",
    person: "diophantus",
    era: "ancient",
    label: "Film 6: Diophantus",
    title: "Can You Solve the Riddle on His Grave?",
    about: "An old riddle hides the age of Diophantus in fractions of his life. Pause and try it.",
    keywords: "Greek fractions age riddle algebra",
    picture: "assets/films/film-06.webp",
    release: "2027-02-08T19:00:00Z",
    simulation: { title: "Operations of Fractions", path: "sims/fractions/index.html" }
  },
  {
    name: "Aryabhata",
    person: "aryabhata",
    era: "ancient",
    label: "Film 7: Aryabhata",
    title: "At 23, He Said the Earth Spins",
    about: "Aryabhata was 23 when he wrote that the Earth spins, around the year 499. He compared us to people in a moving boat.",
    keywords: "India Earth spin rotation day",
    picture: "assets/films/film-07.webp",
    release: "2027-02-15T19:00:00Z",
    simulation: { title: "Proportional Relationships", path: "sims/proportional-relationships/index.html" }
  },
  {
    name: "Hipparchus",
    person: "hipparchus",
    era: "ancient",
    label: "Film 8: Hipparchus",
    title: "He Caught the Whole Sky Moving",
    about: "Hipparchus compared his star measurements with notes more than 150 years old. They didn’t match, and nobody was wrong.",
    keywords: "Greek stars precession degrees",
    picture: "assets/films/film-08.webp",
    release: "2027-02-22T19:00:00Z",
    simulation: { title: "Angle Relationships", path: "sims/angle-relationships/index.html" }
  },
  {
    name: "Liu Hui",
    person: "liu-hui",
    era: "ancient",
    label: "Film 9: Liu Hui",
    title: "This Old Book Said Pi Is 3. He Checked.",
    about: "An ancient Chinese math book used 3 for pi. In the year 263, Liu Hui showed why that can’t be right.",
    keywords: "Chinese China Lưu Huy pi hexagon polygon circle",
    picture: "assets/films/film-09.webp",
    release: "2027-03-01T19:00:00Z",
    simulation: { title: "Area of 2D Shapes", path: "sims/area/index.html" }
  },
  {
    name: "Zu Chongzhi",
    person: "zu-chongzhi",
    era: "ancient",
    label: "Film 10: Zu Chongzhi",
    title: "Write 113355. Cut It in Half. That’s Pi.",
    about: "Write 1, 1, 3, 3, 5, 5. Cut it in the middle and put the second half on top: 355/113. That is pi, almost perfectly. Zu Chongzhi found it about 1,500 years ago.",
    keywords: "Chinese China Tổ Xung Chi pi fraction 355/113",
    picture: "assets/films/film-10.webp",
    release: "2027-03-08T19:00:00Z",
    simulation: { title: "Terminating and Repeating Decimals", path: "sims/decimals/index.html" }
  },
  {
    name: "Pythagoras",
    person: "pythagoras",
    era: "ancient",
    label: "Film 11: Pythagoras",
    title: "Does the Most Famous Rule in Math Have the Wrong Name?",
    about: "A small clay tablet from Babylon shows a square with its diagonals, and a number that is correct to five decimal places: 1.41421.",
    keywords: "Greek right triangle Babylon tablet square root theorem",
    picture: "assets/films/film-11.webp",
    release: "2027-03-15T18:00:00Z",
    simulation: { title: "Pythagorean Theorem", path: "sims/pythagorean-theorem/index.html" }
  },
  {
    name: "Euclid",
    person: "euclid",
    era: "ancient",
    label: "Film 12: Euclid",
    title: "A King Wanted a Math Shortcut. He Said No.",
    about: "A king asked Euclid for a faster way to learn geometry. The answer: there is no royal road.",
    keywords: "Greek geometry equilateral triangle Elements",
    picture: "assets/films/film-12.webp",
    release: "2027-03-22T18:00:00Z",
    simulation: { title: "Triangle Angle Sum", path: "sims/triangle-angle-sum/index.html" }
  },
  {
    name: "Apollonius",
    person: "apollonius",
    era: "ancient",
    label: "Film 13: Apollonius",
    title: "He Sliced a Cone and Found the Path of the Planets",
    about: "Around 200 BC, Apollonius wrote eight books about the curves you get by slicing a cone. About 1,800 years later, Kepler needed one of them for Mars.",
    keywords: "Greek cone ellipse parabola hyperbola Kepler",
    picture: "assets/films/film-13.webp",
    release: "2027-03-29T18:00:00Z",
    simulation: { title: "3D Shapes and Nets", path: "sims/shapes-3d/index.html" }
  },
  {
    name: "Brahmagupta",
    person: "brahmagupta",
    era: "medieval",
    label: "Film 14: Brahmagupta",
    title: "He Wrote the Rules for Zero. One Was Wrong.",
    about: "In the year 628, Brahmagupta wrote down rules for zero as a real number. Almost all of them still work.",
    keywords: "India zero negative numbers integers",
    picture: "assets/films/film-14.webp",
    release: "2027-04-06T18:30:00Z",
    simulation: { title: "Negative Numbers", path: "sims/negative-numbers/index.html" }
  },
  {
    name: "Al-Tusi",
    person: "al-tusi",
    era: "medieval",
    label: "Film 15: Al-Tusi",
    title: "A Rolling Circle Draws... a Straight Line?!",
    about: "Roll a small circle inside a circle that is twice as wide, and watch one dot on its edge. It moves in a perfectly straight line.",
    keywords: "Persia Iran circle rolling circumference",
    picture: "assets/films/film-15.webp",
    release: "2027-04-13T18:30:00Z",
    simulation: { title: "Radians", path: "sims/radians/index.html" }
  },
  {
    name: "Fibonacci",
    person: "fibonacci",
    era: "medieval",
    label: "Film 16: Fibonacci",
    title: "Multiply XLVIII × XXVII. Quick!",
    about: "Try multiplying with Roman numerals. Then see why ten little shapes changed everything.",
    keywords: "Italy Roman numerals digits place value multiplication",
    picture: "assets/films/film-16.webp",
    release: "2027-04-20T18:30:00Z",
    simulation: { title: "Area of 2D Shapes", path: "sims/area/index.html" }
  },
  {
    name: "Al-Khwarizmi",
    person: "al-khwarizmi",
    era: "medieval",
    label: "Film 17: Al-Khwarizmi",
    title: "The Word “Algorithm” Is Really a Man’s Name",
    about: "Say al-Khwarizmi in Latin and you get Algoritmi. Then algorithm.",
    keywords: "Baghdad Iraq algebra algorithm equation",
    picture: "assets/films/film-17.webp",
    release: "2027-04-27T18:30:00Z",
    simulation: { title: "Square Root", path: "sims/square-root/index.html" }
  },
  {
    name: "Lương Thế Vinh",
    person: "luong-the-vinh",
    era: "medieval",
    label: "Film 18: Lương Thế Vinh",
    title: "How Do You Weigh an Elephant With a Tiny Scale?",
    about: "In Vietnam, people tell this story about the scholar Lương Thế Vinh. A visitor wanted him to weigh an elephant, and no scale was big enough.",
    keywords: "Vietnam Vietnamese Trạng Lường elephant boat weight",
    picture: "assets/films/film-18.webp",
    release: "2027-05-04T18:30:00Z",
    simulation: { title: "Ratios", path: "sims/ratios/index.html" }
  },
  {
    name: "Yang Hui",
    person: "yang-hui",
    era: "medieval",
    label: "Film 19: Yang Hui",
    title: "What’s Hiding Inside This Triangle of Numbers?",
    about: "Color only the odd numbers in this triangle. Triangles appear, inside triangles, inside triangles.",
    keywords: "Chinese China Dương Huy Pascal triangle pattern",
    picture: "assets/films/film-19.webp",
    release: "2027-05-11T18:30:00Z",
    simulation: { title: "Exponents", path: "sims/exponents/index.html" }
  },
  {
    name: "Al-Biruni",
    person: "al-biruni",
    era: "medieval",
    label: "Film 20: Al-Biruni",
    title: "He Measured the Whole Earth From One Mountain",
    about: "No long walk between cities. Just one mountain, one tiny angle and a right triangle.",
    keywords: "Persia Uzbekistan Earth radius mountain angle",
    picture: "assets/films/film-20.webp",
    release: "2027-05-18T18:30:00Z",
    simulation: { title: "Pythagorean Theorem", path: "sims/pythagorean-theorem/index.html" }
  },
  {
    name: "Ibn al-Haytham",
    person: "ibn-al-haytham",
    era: "medieval",
    label: "Film 21: Ibn al-Haytham",
    title: "Why This Room Turns the World Upside Down",
    about: "Make a tiny hole in a dark room, and the world outside shows up on the wall. Upside down.",
    keywords: "Iraq light camera optics similar",
    picture: "assets/films/film-21.webp",
    release: "2027-05-25T18:30:00Z",
    simulation: { title: "Scale Drawing", path: "sims/scale-drawing/index.html" }
  },
  {
    name: "Bhaskara",
    person: "bhaskara",
    era: "medieval",
    label: "Film 22: Bhaskara",
    title: "Where Did the Bamboo Break? Can You Solve It?",
    about: "The bamboo was 32 feet tall. The wind broke it, and now the tip touches the ground 16 feet away. How high is the break?",
    keywords: "India bamboo right triangle Pythagorean Lilavati",
    picture: "assets/films/film-22.webp",
    release: "2027-06-01T18:30:00Z",
    simulation: { title: "Pythagorean Theorem", path: "sims/pythagorean-theorem/index.html" }
  },
  {
    name: "Qin Jiushao",
    person: "qin-jiushao",
    era: "medieval",
    label: "Film 23: Qin Jiushao",
    title: "Guess My Number. You Only Get the Leftovers.",
    about: "Put them in groups of 3 and 2 are left. Groups of 5, and 3 are left. Groups of 7, and 2 are left. What is the smallest number that works?",
    keywords: "Chinese China Tần Cửu Thiều remainder division",
    picture: "assets/films/film-23.webp",
    release: "2027-06-08T18:30:00Z",
    simulation: { title: "Greatest Common Divisor & LCM", path: "sims/gcd-lcm/index.html" }
  },
  {
    name: "Omar Khayyam",
    person: "omar-khayyam",
    era: "medieval",
    label: "Film 24: Omar Khayyam",
    title: "This Famous Poet Also Helped Fix Time",
    about: "A year isn’t exactly 365 days. Forget the extra hours, and after 100 years your calendar is off by 24 days.",
    keywords: "Persia Iran calendar leap year decimals poet",
    picture: "assets/films/film-24.webp",
    release: "2027-06-15T18:30:00Z",
    simulation: { title: "Terminating and Repeating Decimals", path: "sims/decimals/index.html" }
  },
  {
    name: "Oresme",
    person: "oresme",
    era: "medieval",
    label: "Film 25: Oresme",
    title: "What Does Speed Look Like? He Drew It.",
    about: "Almost 700 years ago, Nicole Oresme drew speed as a shape. And the area of that shape is the distance.",
    keywords: "France speed distance graph area",
    picture: "assets/films/film-25.webp",
    release: "2027-06-22T18:30:00Z",
    simulation: { title: "Linear Equations", path: "sims/linear-equations/index.html" }
  },
  {
    name: "Madhava",
    person: "madhava",
    era: "medieval",
    label: "Film 26: Madhava",
    title: "Pi Is Hiding in the Odd Numbers. Watch.",
    about: "Start with 4. Take away 4/3. Add 4/5. Take away 4/7. Keep going with the odd numbers, and you get closer and closer to pi.",
    keywords: "India Kerala pi series odd numbers",
    picture: "assets/films/film-26.webp",
    release: "2027-06-29T18:30:00Z",
    simulation: { title: "Operations of Fractions", path: "sims/fractions/index.html" }
  },
  {
    name: "Al-Kashi",
    person: "al-kashi",
    era: "medieval",
    label: "Film 27: Al-Kashi",
    title: "Pi So Exact, the Universe Is Off by Less Than a Hair",
    about: "In 1424, al-Kashi wanted pi to be so exact that a circle around all the stars would be wrong by less than the width of a horse’s hair.",
    keywords: "Persia Samarkand pi decimal places polygon",
    picture: "assets/films/film-27.webp",
    release: "2027-07-06T18:30:00Z",
    simulation: { title: "Radians", path: "sims/radians/index.html" }
  },
  {
    name: "Regiomontanus",
    person: "regiomontanus",
    era: "renaissance",
    label: "Film 28: Regiomontanus",
    title: "Where Should You Stand to See It Best?",
    about: "Too close and the statue looks squished. Too far and it looks tiny. Math can find the best spot in between.",
    keywords: "Germany statue angle square root",
    picture: "assets/films/film-28.webp",
    release: "2027-07-13T18:30:00Z",
    simulation: { title: "Square Root", path: "sims/square-root/index.html" }
  },
  {
    name: "Vũ Hữu",
    person: "vu-huu",
    era: "renaissance",
    label: "Film 29: Vũ Hữu",
    title: "He Built a Giant Gate With Zero Bricks Left Over",
    about: "A story from Vietnam: the king asked Vũ Hữu to fix three gates of the capital. He measured first, and not one brick was missing or left over.",
    keywords: "Vietnam Vietnamese Trạng Toán bricks volume gate",
    picture: "assets/films/film-29.webp",
    release: "2027-07-20T18:30:00Z",
    simulation: { title: "Volume of 3D Shapes", path: "sims/volume/index.html" }
  },
  {
    name: "Pacioli",
    person: "pacioli",
    era: "renaissance",
    label: "Film 30: Pacioli",
    title: "How Fast Does Money Double? Use 72.",
    about: "Divide 72 by the interest rate. That’s about how many years it takes for money to double.",
    keywords: "Italy percent interest money 72 accounting",
    picture: "assets/films/film-30.webp",
    release: "2027-07-27T18:30:00Z",
    simulation: { title: "Percentage", path: "sims/percentage/index.html" }
  },
  {
    name: "Leonardo da Vinci",
    person: "leonardo",
    era: "renaissance",
    label: "Film 31: Leonardo da Vinci",
    title: "Leonardo da Vinci’s Secret Rule of Trees",
    about: "One branch is 3 inches wide. The other is 4. How wide is the trunk? Not 7!",
    keywords: "Italy tree branches area art painter",
    picture: "assets/films/film-31.webp",
    release: "2027-08-03T18:30:00Z",
    simulation: { title: "Area of 2D Shapes", path: "sims/area/index.html" }
  },
  {
    name: "Dürer",
    person: "durer",
    era: "renaissance",
    label: "Film 32: Dürer",
    title: "The Secret Hiding in a 500-Year-Old Picture",
    about: "Albrecht Dürer put a magic square in his picture Melencolia I. The more you look, the more you find.",
    keywords: "Germany Durer magic square art",
    picture: "assets/films/film-32.webp",
    release: "2027-08-10T18:30:00Z",
    simulation: { title: "Equations", path: "sims/equations/index.html" }
  },
  {
    name: "Tartaglia",
    person: "tartaglia",
    era: "renaissance",
    label: "Film 33: Tartaglia",
    title: "A Real Math Duel: 30 Problems, 1 Winner",
    about: "In 1535, two men in Italy sent each other 30 math problems. One solved all of them. The other solved none.",
    keywords: "Italy cubic equation duel cube",
    picture: "assets/films/film-33.webp",
    release: "2027-08-17T18:30:00Z",
    simulation: { title: "Cube Root", path: "sims/cube-root/index.html" }
  },
  {
    name: "Cardano",
    person: "cardano",
    era: "renaissance",
    label: "Film 34: Cardano",
    title: "Roll Two Dice. Which Total Wins?",
    about: "Two dice can make any total from 2 to 12. But the totals are not equally likely.",
    keywords: "Italy dice probability chance",
    picture: "assets/films/film-34.webp",
    release: "2027-08-24T18:30:00Z",
    simulation: { title: "Operations of Fractions", path: "sims/fractions/index.html" }
  },
  {
    name: "Recorde",
    person: "recorde",
    era: "renaissance",
    label: "Film 35: Recorde",
    title: "8 + 4 = ▢ + 5. Most People Say 12.",
    about: "The equals sign doesn’t mean “here comes the answer.” It means both sides are the same.",
    keywords: "Wales equals sign equation",
    picture: "assets/films/film-35.webp",
    release: "2027-08-31T18:30:00Z",
    simulation: { title: "Equations", path: "sims/equations/index.html" }
  },
  {
    name: "Mercator",
    person: "mercator",
    era: "renaissance",
    label: "Film 36: Mercator",
    title: "This Map Is Lying to You",
    about: "On many maps, Greenland looks as big as Africa. Africa is really about 14 times bigger. Gerardus Mercator’s map has a good reason to stretch things.",
    keywords: "Belgium Flanders map projection Greenland scale",
    picture: "assets/films/film-36.webp",
    release: "2027-09-07T18:30:00Z",
    simulation: { title: "Scale Drawing", path: "sims/scale-drawing/index.html" }
  },
  {
    name: "Viète",
    person: "viete",
    era: "renaissance",
    label: "Film 37: Viète",
    title: "He Broke a King’s Secret Code. Can You Crack This?",
    about: "NBUI. Move every letter one step back. What does it say?",
    keywords: "France Viete secret code algebra variables letters",
    picture: "assets/films/film-37.webp",
    release: "2027-09-14T18:30:00Z",
    simulation: { title: "Equations", path: "sims/equations/index.html" }
  },
  {
    name: "Stevin",
    person: "stevin",
    era: "renaissance",
    label: "Film 38: Stevin",
    title: "2¾ + 1⅗. There’s an Easier Way!",
    about: "Fourths and fifths don’t match, so adding them is slow. Decimals make it easy.",
    keywords: "Belgium Flanders decimals fractions",
    picture: "assets/films/film-38.webp",
    release: "2027-09-21T18:30:00Z",
    simulation: { title: "Terminating and Repeating Decimals", path: "sims/decimals/index.html" }
  },
  {
    name: "Cheng Dawei",
    person: "cheng-dawei",
    era: "renaissance",
    label: "Film 39: Cheng Dawei",
    title: "100 Monks, 100 Buns. Can You Solve It?",
    about: "One hundred monks share one hundred buns. Every big monk eats 3 buns. Three little monks share 1. How many big monks are there?",
    keywords: "Chinese China Trình Đại Vị monks buns abacus",
    picture: "assets/films/film-39.webp",
    release: "2027-09-28T18:30:00Z",
    simulation: { title: "Ratios", path: "sims/ratios/index.html" }
  },
  {
    name: "Galileo",
    person: "galileo",
    era: "renaissance",
    label: "Film 40: Galileo",
    title: "This Rolling Ball Knows the Odd Numbers",
    about: "Let a ball roll down a ramp and measure how far it goes in each second. You get 1, 3, 5, 7...",
    keywords: "Italy ball ramp square numbers gravity",
    picture: "assets/films/film-40.webp",
    release: "2027-10-05T18:30:00Z",
    simulation: { title: "Square Root", path: "sims/square-root/index.html" }
  },
  {
    name: "Napier",
    person: "napier",
    era: "renaissance",
    label: "Film 41: Napier",
    title: "This Rooster Could Catch a Thief",
    about: "John Napier had a clever trick for catching a thief, and an even better one for multiplying.",
    keywords: "Scotland logarithms powers of 2 exponents rooster",
    picture: "assets/films/film-41.webp",
    release: "2027-10-12T18:30:00Z",
    simulation: { title: "Exponents", path: "sims/exponents/index.html" }
  }
];
