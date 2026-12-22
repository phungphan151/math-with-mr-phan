/*
  WHAT THE MATHEMATICIANS SAY on the Torch of Numbers page when a student taps them.
  The names on the left are the picture names: assets/mathematicians/<name>.webp (standing still)
  and <name>-poses.webp (6 poses: smile, blink, 4 times talking). The voices are assets/voices/hello-<name>.mp3.

  text:   the words in the bubble
  speak:  how to read it aloud, when that differs from the text

  After changing words, make the sound again (see "Character voices" in README.md),
  or the voice will still say the old words.
*/
window.MATHEMATICIANS = {
  "pythagoras": { text: "Hi, my name is Pythagoras. I am a mathematician from Greece. I am famous for the rule about right triangles: a² + b² = c².",
    speak: "Hi, my name is Pythagoras. I am a mathematician from Greece. I am famous for the rule about right triangles. LetterA squared, plus LetterB squared, equals LetterC squared." },
  "archimedes": { text: "Hi, my name is Archimedes. I am a mathematician from Syracuse. I trapped the number π between two fractions.",
    speak: "Hi, my name is Archimedes. I am a mathematician from Syracuse. I trapped the number pie between two fractions." },
  "eratosthenes": { text: "Hi, my name is Eratosthenes. I am a mathematician at the Library of Alexandria. I measured the whole Earth with a stick and a shadow." },
  "hypatia": { text: "Hi, my name is Hypatia. I am a mathematician in Alexandria. I teach math and the stars, and I help students understand hard books." },
  "brahmagupta": { text: "Hi, my name is Brahmagupta. I am a mathematician from India. I wrote rules for using zero as a number." },
  "luong-the-vinh": { text: "Hi, my name is Lương Thế Vinh. I am a mathematician from Vietnam. I wrote a book of practical math, like how to measure land." }
};
