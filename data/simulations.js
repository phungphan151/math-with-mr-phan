/*
  THE LIST OF SIMULATIONS. The whole website reads from this file.

  To add a new simulation:
    1. Put its folder in /sims, for example  sims/geometry/index.html
    2. Put a thumbnail in /assets/thumbs, for example  assets/thumbs/geometry.svg
       (wide picture, 400 x 220 works best)
    3. Copy one { ... } block below, paste it after the last one, and edit it.
       Keep the comma between blocks.

  That's all. The card, its tags and the topic filter appear by themselves.
  The cards show in this order. After a change, add 1 to the number after data/simulations.js?v=
  in index.html and simulations.html, so browsers load the new list.

  topic:    reuse a topic's exact spelling to group simulations together,
            or write a new topic and it gets its own filter button.
  featured: true shows the card on the Home page too.
*/
window.SIMULATIONS = [
  {
    title: "Ratios",
    description: "Mix blue and yellow paint to see what a ratio means, find equivalent ratios and unit rates, and practice on three levels. Five languages.",
    topic: "Ratios & Proportions",
    grades: "Grades 6–7",
    path: "sims/ratios/index.html",
    thumbnail: "assets/thumbs/ratios.svg",
    thumbnailAlt: "Three blue cups and two yellow cups of paint next to a bucket of green paint labeled 3 to 2",
    featured: true
  },
  {
    title: "Operations of Fractions",
    description: "Simplify, add, subtract, multiply and divide fractions and mixed numbers, step by step.",
    topic: "Number Sense",
    grades: "Grades 6–8",
    path: "sims/fractions/index.html",
    thumbnail: "assets/thumbs/fractions.svg",
    thumbnailAlt: "A circle and a bar, each with three of four equal parts shaded",
    featured: true
  },
  {
    title: "Solving Equations with One Variable",
    description: "Balance the scale to solve linear equations and see why each step works.",
    topic: "Expressions & Equations",
    grades: "Grades 7–8",
    path: "sims/equations/index.html",
    thumbnail: "assets/thumbs/equations.svg",
    thumbnailAlt: "A balanced scale with two x blocks and a 1 on the left and five 1s on the right",
    featured: true
  },
  {
    title: "Addition and Subtraction of Negative Numbers",
    description: "Add and subtract negative numbers step by step with a number line, integer chips or absolute value.",
    topic: "Number Sense",
    grades: "Grades 6–8",
    path: "sims/negative-numbers/index.html",
    thumbnail: "assets/thumbs/negative-numbers.svg",
    thumbnailAlt: "A number line with five hops to the right from a negative number to a positive one, under a minus chip and a plus chip",
    featured: true
  },
  {
    title: "Subtracting Integers: Distance and Direction",
    description: "Drag two numbers on a number line to see subtraction as an arrow, compare difference and distance, and find subtractions with the same difference. Five languages.",
    topic: "Number Sense",
    grades: "Grades 6–8",
    path: "sims/integer-subtraction/index.html",
    thumbnail: "assets/thumbs/integer-subtraction.svg",
    thumbnailAlt: "A green arrow above a number line from negative 2 to 3, with the equation 3 minus negative 2 equals 5",
    featured: true
  },
  {
    title: "Slope Calculator: Rise Over Run",
    description: "Enter two points and watch the rise, the run and the slope of the line build up step by step.",
    topic: "Expressions & Equations",
    grades: "Grades 6–8",
    path: "sims/slope/index.html",
    thumbnail: "assets/thumbs/slope.svg",
    thumbnailAlt: "A line through two points with a blue arrow going up for the rise and an orange arrow going right for the run",
    featured: true
  },
  {
    title: "Proportional Relationships",
    description: "See how one number, k, connects an equation, a table and a graph, then test yourself on three levels. Five languages.",
    topic: "Ratios & Proportions",
    grades: "Grades 6–8",
    path: "sims/proportional-relationships/index.html",
    thumbnail: "assets/thumbs/proportional-relationships.svg",
    thumbnailAlt: "The equation y = 3x next to its table and a line that starts at the origin",
    featured: true
  },
  {
    title: "Percentage",
    description: "See what percent means on a 100-grid, watch the decimal point move, find a percent of a number and solve word problems. Five languages.",
    topic: "Ratios & Proportions",
    grades: "Grades 6–8",
    path: "sims/percentage/index.html",
    thumbnail: "assets/thumbs/percentage.svg",
    thumbnailAlt: "A 100-grid with 35 squares shaded yellow next to a large percent sign",
    featured: true
  }
];
