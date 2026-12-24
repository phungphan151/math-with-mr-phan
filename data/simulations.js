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
  keywords: optional. Extra words students may type in the search box that are not in the title or description.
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
  },
  {
    title: "Pythagorean Theorem: See Why It Works",
    description: "Drag a right triangle and watch the squares on its legs slide together to fill the square on the hypotenuse, then find a missing side step by step. Five languages.",
    topic: "Geometry",
    grades: "Grade 8",
    path: "sims/pythagorean-theorem/index.html",
    thumbnail: "assets/thumbs/pythagorean-theorem.svg",
    thumbnailAlt: "A right triangle with a square drawn on each of its three sides",
    featured: true
  },
  {
    title: "Scientific Notation: Hop the Decimal Point",
    description: "Hop the decimal point to change numbers between standard form and scientific notation, and see why the exponent is positive, negative or 0. Five languages.",
    topic: "Expressions & Equations",
    grades: "Grade 8",
    path: "sims/scientific-notation/index.html",
    thumbnail: "assets/thumbs/scientific-notation.svg",
    thumbnailAlt: "Digit tiles 4, 5, 0, 0, 0 with four orange hops moving the decimal point left, above the equation 45,000 equals 4.5 times 10 to the 4th power",
    featured: true
  },
  {
    title: "Triangle Angle Sum: Why 180°?",
    description: "Drag any triangle, tear off its three corners and watch them form a straight line, then see why, find missing angles and practice. Five languages.",
    topic: "Geometry",
    grades: "Grades 7–8",
    path: "sims/triangle-angle-sum/index.html",
    thumbnail: "assets/thumbs/triangle-angle-sum.svg",
    thumbnailAlt: "A triangle with three colored corners next to the same three corners forming a straight line",
    featured: true
  },
  {
    title: "Angle Relationships",
    description: "Turn a line and see why angles are equal or add up to 90° or 180°, then find missing angles step by step. Five languages.",
    topic: "Geometry",
    grades: "Grades 7–8",
    path: "sims/angle-relationships/index.html",
    thumbnail: "assets/thumbs/angle-relationships.svg",
    thumbnailAlt: "A slanted line crossing two parallel lines with colored angles",
    featured: true
  },
  {
    title: "Exponents: See the Rules in Tiles",
    description: "See a power as a row of equal tiles, then join, cancel and count tiles to build all eight exponent rules, practice and learn the words. Five languages.",
    topic: "Expressions & Equations",
    grades: "Grade 8",
    path: "sims/exponents/index.html",
    thumbnail: "assets/thumbs/exponents.svg",
    thumbnailAlt: "Three tiles and two tiles, each with the number 2, above the equation 2 to the 3rd times 2 to the 2nd equals 2 to the 5th",
    featured: true
  },
  {
    title: "Transformations: Slide, Turn, Flip",
    description: "Slide, turn and flip a triangle on the coordinate plane, see the rule for every move, then practice and learn the vocabulary. Five languages.",
    topic: "Geometry",
    grades: "Grade 8",
    path: "sims/transformations/index.html",
    thumbnail: "assets/thumbs/transformations.svg",
    thumbnailAlt: "A dashed triangle on a coordinate plane with its three images: flipped across each axis and turned 180 degrees around the origin",
    featured: true
  },
  {
    title: "Area of 2D Shapes",
    description: "Cut, turn and slide shapes to see where every area formula comes from, then find areas step by step, practice and learn the words. Five languages.",
    topic: "Geometry",
    grades: "Grades 6–7",
    path: "sims/area/index.html",
    thumbnail: "assets/thumbs/area.svg",
    thumbnailAlt: "A parallelogram with a right triangle cut off one side and moved to the other, making a rectangle, with the formula A = b × h",
    featured: true
  },
  {
    title: "Volume of 3D Shapes: Fill, Stack and Pour",
    description: "Turn 3D shapes any way you like, fill them with unit cubes, stack the layers, and pour cones, pyramids and spheres to see how volume formulas work, then find volumes step by step, practice and learn the words. Five languages.",
    topic: "Geometry",
    grades: "Grades 6–8",
    path: "sims/volume/index.html",
    thumbnail: "assets/thumbs/volume.svg",
    thumbnailAlt: "A box built from three layers of unit cubes with a green bottom layer, next to a cylinder, a triangular prism and the formula V equals B h",
    featured: true
  },
  {
    title: "3D Shapes and Nets: Open, Close and Turn",
    description: "Open boxes, prisms, pyramids and cylinders into flat nets, fold them back and turn them any way you like. Count faces, edges and vertices, find all 11 cube nets, print a net to cut and glue, and practice. Five languages.",
    topic: "Geometry",
    grades: "Grades 5–8",
    path: "sims/shapes-3d/index.html",
    thumbnail: "assets/thumbs/shapes-3d.svg",
    thumbnailAlt: "A colorful box, half open, next to a square pyramid and a flat cube net",
    featured: true
  },
  {
    title: "Terminating and Repeating Decimals",
    description: "Turn a fraction into a decimal with long division, one step at a time. Watch the remainder reach 0 or come back again, learn a quick test, and practice. Five languages.",
    topic: "Number Sense",
    grades: "Grades 7–8",
    path: "sims/decimals/index.html",
    thumbnail: "assets/thumbs/decimals.svg",
    thumbnailAlt: "Long division of 1 by 3 with the answer 0.333, next to the fraction one third",
    keywords: "fraction to decimal, remainder, quotient, rational number, bar",
    featured: true
  },
  {
    title: "Square Root",
    description: "Build squares from small tiles to see what a square root means. Find perfect squares, estimate the ones in between, and practice. Five languages.",
    topic: "Number Sense",
    grades: "Grade 8",
    path: "sims/square-root/index.html",
    thumbnail: "assets/thumbs/square-root.svg",
    thumbnailAlt: "A square made of nine tiles with side 3, and the square root of 9 equals 3",
    keywords: "radical, perfect square, irrational, estimate, exponent, roots",
    featured: true
  },
  {
    title: "Cube Root",
    description: "Build cubes from small blocks, turn them and see through them to learn what a cube root means. Find perfect cubes, estimate the ones in between, try negative numbers, and practice. Five languages.",
    topic: "Number Sense",
    grades: "Grade 8",
    path: "sims/cube-root/index.html",
    thumbnail: "assets/thumbs/cube-root.svg",
    thumbnailAlt: "A cube made of eight blocks with edge 2, and the cube root of 8 equals 2",
    keywords: "radical, perfect cube, irrational, estimate, exponent, roots, volume",
    featured: true
  },
  {
    title: "Linear Equations: y = mx + b",
    description: "Start at b, then use rise over run to draw the line. Drag the points, find the equation from two points, and practice with graphs, tables and stories. Five languages.",
    topic: "Expressions & Equations",
    grades: "Grade 8",
    path: "sims/linear-equations/index.html",
    thumbnail: "assets/thumbs/linear-equations.svg",
    thumbnailAlt: "The line y = 2x + 1 on a graph, with an orange y-intercept and a rise and run triangle",
    keywords: "slope intercept form, y-intercept, graphing lines, linear function, gradient",
    featured: true
  },
  {
    title: "Scale Drawing",
    description: "Read a floor plan and find real sizes with a scale. Make shapes bigger and smaller with a scale factor, draw to scale on a grid, and practice. Five languages.",
    topic: "Geometry",
    grades: "Grade 7",
    path: "sims/scale-drawing/index.html",
    thumbnail: "assets/thumbs/scale-drawing.svg",
    thumbnailAlt: "A small house and a bigger copy of the same house, with the scale 1 cm = 3 ft",
    keywords: "map, blueprint, scale factor, enlargement, reduction, similar figures, proportional, floor plan",
    featured: true
  },
  {
    title: "Coordinate Plane: Points and Quadrants",
    description: "Drag a dot to see what a point (x, y) means, explore Quadrants I to IV, plot points and practice. Five languages.",
    topic: "Number Sense",
    grades: "Grades 5–8",
    path: "sims/coordinate-plane/index.html",
    thumbnail: "assets/thumbs/coordinate-plane.svg",
    thumbnailAlt: "A coordinate plane with four colored quadrants and a walk from the origin to the point (3, 3)",
    keywords: "ordered pair, x-axis, y-axis, origin, plotting points, graph, grid, coordinates, quadrant",
    featured: true
  },
  {
    title: "Systems of Linear Equations",
    description: "Move two lines and see where they cross, take blocks away to find x and y, and solve any system by substitution or elimination, step by step. Five languages.",
    topic: "Expressions & Equations",
    grades: "Grade 8",
    path: "sims/systems/index.html",
    thumbnail: "assets/thumbs/systems.svg",
    thumbnailAlt: "Two lines on a graph that cross at the point (1, 2)",
    keywords: "simultaneous equations, substitution, elimination, intersection, no solution, infinitely many solutions, two variables",
    featured: true
  },
  {
    title: "Prime Number Explorer",
    description: "Build rectangles to see what a prime number is, cross out multiples to find every prime up to 100, grow factor trees, and practice. Five languages.",
    topic: "Number Sense",
    grades: "Grades 4–6",
    path: "sims/prime-number-explorer/index.html",
    thumbnail: "assets/thumbs/prime-number-explorer.svg",
    thumbnailAlt: "The numbers 1 to 30 in a grid with the prime numbers colored purple",
    keywords: "composite, factors, multiples, factor tree, sieve of Eratosthenes, prime factorization, divisibility",
    featured: true
  },
  {
    title: "Greatest Common Divisor and LCM",
    description: "Sort prime factors in a Venn diagram, cover a rectangle with the biggest squares, and watch a frog and a rabbit meet on a number line. Then practice. Five languages.",
    topic: "Number Sense",
    grades: "Grade 6",
    path: "sims/gcd-lcm/index.html",
    thumbnail: "assets/thumbs/gcd-lcm.svg",
    thumbnailAlt: "A Venn diagram of the prime factors of 12 and 18 with 2 and 3 in the middle",
    keywords: "GCF, greatest common factor, least common multiple, highest common factor, HCF, prime factorization, relatively prime, Venn diagram",
    featured: true
  },
  {
    title: "Congruence vs Similarity",
    description: "Turn, flip, resize and stretch a shape, then lay it on top of the original. Learn SSS, SAS, ASA, AAS, HL and AA, find a tree's height from its shadow, and practice. Five languages.",
    topic: "Geometry",
    grades: "Grades 8–10",
    path: "sims/congruence-similarity/index.html",
    thumbnail: "assets/thumbs/congruence-similarity.svg",
    thumbnailAlt: "Two triangles of the same size with the congruent sign, next to a small and a big triangle with the similar sign",
    keywords: "congruent, similar triangles, SSS, SAS, ASA, AAS, HL, AA, proportional sides, corresponding angles, scale factor, shadow",
    featured: true
  },
  {
    title: "Dilation",
    description: "Drag a triangle and the center of dilation, change the scale factor and watch every point move along its ray. Learn the rule (x, y) → (kx, ky), solve matching puzzles, and practice. Five languages.",
    topic: "Geometry",
    grades: "Grade 8",
    path: "sims/dilation/index.html",
    thumbnail: "assets/thumbs/dilation.svg",
    thumbnailAlt: "A small blue triangle and a green one twice as big, joined by rays from the center of dilation",
    keywords: "transformation, scale factor, center of dilation, enlargement, reduction, similar figures, coordinate plane",
    featured: true
  },
  {
    title: "Radians",
    description: "Unroll the arc of a circle onto a ruler to see what a radian is. Change degrees to radians and back, find arc length and sector area, and practice. Five languages.",
    topic: "Geometry",
    grades: "Grades 9–12",
    path: "sims/radians/index.html",
    thumbnail: "assets/thumbs/radians.svg",
    thumbnailAlt: "A circle under a ruler with an arc as long as the radius, marked 1 radian",
    keywords: "radian, degrees, pi, arc length, sector area, unit circle, central angle, trigonometry",
    featured: true
  }
];
