# Math with Mr. Phan

A free website of interactive math simulations. It is plain HTML, CSS and JavaScript, so there is nothing to install or build. The one exception is the Proportional Relationships simulation (see below).

To look at it on your computer, double-click `index.html`.

## Add a new simulation

1. Put the simulation in its own folder inside `sims/`, for example `sims/geometry/index.html`.
2. Put a thumbnail in `assets/thumbs/`, for example `assets/thumbs/geometry.svg`. A 400 × 220 picture fits best.
3. Open `data/simulations.js`, copy one `{ ... }` block, paste it after the last one, and change the details.
4. Add 1 to the number after `data/simulations.js?v=` in `index.html` and `simulations.html`, so browsers load the new list.

The card, tags and topic filter appear by themselves. The cards show in the order of the list. Set `featured: true` to show the card in the Home page slider too. The slider moves every 5 seconds; to change that, edit `SECONDS` in `js/main.js`.

To give the new simulation the website's header menu and footer, add these lines just before `</head>`:

```html
<link rel="stylesheet" href="../../css/app-shell.css">
<script src="../../js/app-shell.js" defer></script>
<script src="../../js/sim-kit.js"></script>
```

Then put `<site-header></site-header>` right after `<body>` and `<site-footer></site-footer>` right before `</body>`.

### Buttons that look the same in every simulation

`js/sim-kit.js` holds the icons every simulation shares (Lucide shapes) and reads English words aloud. It also plays the short notes for sound effects: `SimKit.note(pitch, length, wait, soundOn)`. Its styles are at the bottom of `css/app-shell.css`.

- Back link: `<a class="site-back" href="../../simulations.html" aria-label="Back to all simulations"><i data-icon="back"></i>Back<span class="more">to all simulations</span></a>`. The words "to all simulations" hide on narrow screens.
- Icons in HTML: `<i data-icon="help"></i>`. In JavaScript: `SimKit.icon("soundOn")`. The names are `back`, `prev`, `next`, `up`, `down`, `play`, `pause`, `replay`, `help`, `soundOn` and `soundOff`.
- Put the buttons above the lesson in this order: tabs, Back, Guide, sound, language. Give the sound button `class="ico-only"`.
- Speaker button for a word in Vocabulary: `SimKit.sayButton("Numerator", "Hear “Numerator”")`. It plays the recording `assets/words/numerator.mp3`. A word without a recording uses the device's own voice. Put it in `<h3 class="vterm"><span>word</span>…</h3>` to place it on the right.

The Proportional Relationships simulation uses the same icons from `lucide-react`, and the same classes.

`js/lesson.js` and `css/lesson.css` build the rest of a simulation: the tabs, the step-by-step player, the arrow boxes, Practice with 10 questions, Vocabulary and the Guide. Decimals, Square Root, Cube Root and Linear Equations use them. To start a new simulation the quick way, copy `sims/linear-equations`: its math is in `math.js`, its words in `words.js`, and its own pictures in `line.js`. Cube Root has only an `index.html`; it uses the files in `sims/square-root`.

`js/plane.js` and `css/plane.css` draw a coordinate plane with dots and lines to drag. Coordinate Plane and Systems of Linear Equations use them.

The search box on the Simulations page looks in the title, description, topic, grades and `keywords` in `data/simulations.js`.

The menu and footer for all simulations are in `js/app-shell.js`. The seven website pages have their own copy, so if you add or rename a page, change both.

## The Quick Lessons and Everyday Math Adventures pages

Both pages use the same player, `js/videos.js`. Quick Lessons is `quick-lessons.html`, and its list is `data/lessons.js`. To add a lesson, follow the steps below with those two files.

To add an episode, open `data/videos.js` and add a line like `{ id: "ZTVlih_yDI4" }` after the last one. The page gets the title from YouTube. A private video stays hidden and appears by itself when you make it public. You can also write a title, a lesson summary and a practice link; the notes in that file show how. The page plays the episodes in that order.

Then add 1 to the number after `data/videos.js?v=` in `videos.html`, so browsers load the new list instead of an old saved copy.

- The list shows 3 episodes at a time. To change that, edit `PER_PAGE` in `js/videos.js`.
- What Mr. Phan, Math Monster and Mr. Calculator say when you tap them: `data/cast-lines.js`. A few lines are different on the Quick Lessons page. Their voices are in `assets/voices/`.
- Vocabulary voices: add new English words to `apps-src/character-voices/words.json`, then run `node apps-src/character-voices/make-word-voices.mjs` in this folder. It makes only the missing ones. You can also record a word yourself and save it as `assets/words/scale-factor.mp3` (small letters, `-` for spaces). When you replace a recording, add 1 to `.mp3?v=` in `js/sim-kit.js` and in `apps-src/proportional-relationships/src/lib/sound.ts` (then build that app again), and to `js/sim-kit.js?v=` in the simulations.
- Character voices: after changing words, run `node apps-src/character-voices/make-voices.mjs` in this folder. It makes the sounds with the cartoon voices and needs the `videos/mrphan-promo-reel` project and ffmpeg. Then add 1 to `?v=` after `.mp3` in `js/cast.js`.
- Their pictures: `assets/characters/`, drawn with the same code as the cartoons. Each file is a strip of 6 poses. `peek.webp` is Mr. Phan, who walks out from behind his photo on the About me page and waves (10 poses). His words are in `about.html`, under `peek-says`. His voice is `aboutHello` in `data/cast-lines.js`: change both, run `node apps-src/character-voices/make-voices.mjs phan-about`, then add 1 to `?v=` after `phan-about.mp3` in `js/main.js`.
- "Meet the characters", at the bottom of Everyday Math Adventures: the words are in `videos.html`.
- Their holiday clothes: `assets/characters/<holiday>/`. To change them, edit `apps-src/character-art/costumes.js`, then run `node apps-src/character-art/make-characters.mjs` in this folder. It needs the `videos/everyday-math-adventures` project, Google Chrome and ffmpeg. Then add 1 to `VERSION` in `js/holidays.js`, and add 1 to its `?v=` in all seven pages.

The page doesn't embed the YouTube playlist itself, because YouTube often shows "Video unavailable" for a playlist of Shorts on another website.

YouTube's player loads when a student first presses play. Until then the page shows the first episode's picture, so the page opens quickly.

YouTube videos don't play when you open the file by double-clicking. To test this page, run `python3 -m http.server` in this folder and open `http://localhost:8000/videos.html`.

## Life and work, under the films on the Torch of Numbers page

Under each film, students can read a short biography in English, Vietnamese or Spanish, with pictures and sources. The browser remembers the language.

- The words, pictures and sources are in `data/biographies.js`. Every text is a list: English, Vietnamese, Spanish.
- Pictures are optional: leave out `portrait` or `work` when there is no free picture. Always write the credit, link and license.
- For a new film, add a block there, put its two pictures in `assets/biographies/`, and write the same name after `person:` in `data/films.js`. Without `person`, the film shows no biography.
- Use only pictures that are free to share (public domain, CC0 or Creative Commons), and keep the credit and the link.
- Then add 1 to the `?v=` of the files you changed in `torch-of-numbers.html`.

## Films on the Torch of Numbers page

The films are tall (9:16). The list is `data/films.js`, and the notes at its top explain each part.

The films are sorted by time in history: Ancient, Medieval, Renaissance, Modern. The four buttons come from `window.ERAS` in the same file, and `era:` puts a film under its button. The page opens on the newest film that is already out.

- When a film is on YouTube, add its `id`. Until then the page shows "Coming soon" or its `release` day.
- Its picture is a 720×1280 frame of the film in `assets/films/`. Without one, the page shows the person from the banner.
- Then add 1 to the `?v=` of `data/films.js` in `torch-of-numbers.html`.

## The mathematicians on the Torch of Numbers page

Tap one, and they introduce themselves. The words are in `data/mathematicians.js`, and the code is `js/mathematicians.js`.

- After changing words, make the voice again: `node apps-src/character-voices/make-mathematician-voices.mjs hypatia` (with the name you changed). It uses the voices of the films.
- Their pictures: `node apps-src/mathematician-art/make-poses.mjs`. It needs the `videos/torch-of-numbers` project.
- Then add 1 to `VERSION` in `js/mathematicians.js`, and add 1 to the `?v=` of the files you changed in `torch-of-numbers.html`.

## Change the Proportional Relationships simulation

This one is written in React and TypeScript. Its source is in `apps-src/proportional-relationships/`, and the finished copy is in `sims/proportional-relationships/`. Don't edit the finished copy, because the next build replaces it.

You need [Node.js](https://nodejs.org). Then, in `apps-src/proportional-relationships/`:

```bash
npm install      # first time only
npm run dev      # preview while you edit
npm test         # check the math
npm run build    # update sims/proportional-relationships
```

- Practice questions: `src/lib/questions.ts`
- Lesson tabs: `src/tabs/`
- Translations: `src/i18n/dict.ts` (one block per sentence: English, Tiếng Việt, Español, ខ្មែរ, Hmoob). `npm test` tells you if one is missing.
- Version number: `VERSION` in `src/App.tsx`. The copyright year goes up by itself.
- Colors: the top of `src/index.css`

## Change the Ratios simulation

It is plain JavaScript in `sims/ratios/`:

- Words in five languages: `words.js`
- The math and the practice questions: `math.js`
- The page, the paint and the step-by-step solutions: `ratios.js`
- Colors: the top of `ratios.css`

After a change, add 1 to that file's `?v=` in `sims/ratios/index.html`. The version number is in the footer of the same file.

## Change the Subtracting Integers simulation

It is plain JavaScript in `sims/integer-subtraction/`:

- Words in five languages: `words.js`
- The math, the practice questions and which hint a wrong answer gets: `math.js`. The number line goes from −8 to 8; to change that, edit `MAX` there.
- The number line with its two points and arrow: `line.js`
- The page, the steps and the solutions: `integers.js`
- Colors: the top of `integers.css`

After a change, add 1 to that file's `?v=` in `sims/integer-subtraction/index.html`. The version number is in the footer of the same file.

## Change the Percentage simulation

It is plain HTML, CSS and JavaScript in `sims/percentage/`, so there is nothing to build: edit and refresh.

- Lesson text, knowledge-check questions, examples, word problems and vocabulary: `js/content.js`. Every piece of text is a list in five languages: English, Vietnamese, Spanish, Khmer, Hmong.
- Buttons, hints, the guide and other short sentences, in the same five languages: `js/i18n.js`
- How the lessons, practice and word problems work: `js/app.js`
- The 100-grid, decimal-point animation, bar, circle, classroom and converter: `js/widgets.js`
- The math (exact, no rounding errors): `js/numbers.js`
- Colors: the top of `percentage.css`
- Version number: `version` at the top of `js/content.js`. Put the same number after `?v=` in the file links of `index.html`, so browsers load the new files instead of an old saved copy.

## Visual mode and captions (for Deaf and hard of hearing students)

The ear button in the header, also in the footer, turns on Visual mode on every page and in every simulation. The browser remembers it. The code is `js/visual-mode.js`.

- The site makes no sound, and the speaker buttons go away. Videos keep their sound.
- A glowing border with a sign replaces the sounds that mean something: a check for right, a round arrow for try again, a star for finished. Some phones also vibrate; iPhones can't.
- **A new simulation** gets this by itself if it plays its notes with `SimKit.note(pitch, length, wait, soundOn)` and uses the same tunes as the others. The tunes are in `TUNES` in `js/sim-kit.js`. With its own sound code, call `VisualMode.cue("yes")`, `"no"` or `"done"`, and play nothing while `VisualMode.on` is true.
- After changing `js/visual-mode.js`, add 1 to its `?v=` in the seven website pages and in `js/app-shell.js`.

With Visual mode on, "Read the words" under the Quick Lessons and Everyday Math Adventures player shows what is said, who says it and the sounds. The line being said turns yellow, and a click on a line goes to that moment. With Visual mode off, it isn't on the page.

- **A new video:** add one line to `LESSONS` or `EPISODES` in `apps-src/captions/make-captions.mjs`, then run `node apps-src/captions/make-captions.mjs` in this folder. It reads the script and the times from the `videos` folder, and says if the script and the video don't match. Then add 1 to `?v=` after `data/transcripts.js` in `videos.html` and `quick-lessons.html`.
- The same command makes the caption files for YouTube: Quick Lessons in `videos/youtube-captions/`, episodes in `videos/everyday-math-adventures/captions/`. In YouTube Studio: Subtitles, choose the video, Add, Upload file, With timing.
- The videos already have the words printed on the picture, so the site does not turn on YouTube's own captions: the words would show twice.

## Holiday decorations

The seven website pages decorate themselves for 10 holidays: New Year, Lunar New Year, Valentine's Day, Easter, Mother's Day, Father's Day, July 4th, Halloween, Thanksgiving and Christmas. The simulations stay plain, so students can focus.

The decorations start 7 days before the holiday and end at midnight at the end of the holiday, every year, by the date on the visitor's device. When two holidays are close, the page shows the earlier one first. Christmas, for example, ends on December 25, and New Year starts on December 26.

- **See a holiday now:** add `?holiday=` and its id to the address, for example `index.html?holiday=christmas`. The ids are `new-year`, `lunar-new-year`, `valentines-day`, `easter`, `mothers-day`, `fathers-day`, `july-4th`, `halloween`, `thanksgiving` and `christmas`.
- **Dates, greetings, and turning a holiday off:** `data/holidays.js`. The Lunar New Year dates follow the Vietnamese calendar and are listed up to 2075.
- **What falls, fireworks, and how it all works:** `js/holidays.js`. **Colors and the snow on the buttons:** `css/holidays.css`.
- **The logo:** it is decorated differently on each holiday, for example with a Santa hat at Christmas. These are the `-logo.svg` pictures, which lie on top of `logo-small.webp`. If you change the logo, move the decorations in `make-art.mjs` too.
- **Pictures:** `assets/holidays/`. They are drawn by code: edit `apps-src/holiday-art/make-art.mjs`, then run `node apps-src/holiday-art/make-art.mjs` in this folder.
- After a change to the colors or pictures, add 1 to `VERSION` in `js/holidays.js`. After a change to either `holidays.js` file, add 1 to its `?v=` in all seven pages.
- **The characters:** Mr. Phan, Math Monster and Mr. Calculator change clothes too. See "Their holiday clothes" above.

Visitors can press "Turn off holiday effects" at the bottom of the page, and the website remembers it. Nothing moves for people who ask their device for less motion.

## Seasons on the video banners

The banner on Quick Lessons and Everyday Math Adventures changes with the season: snow and a snowman in winter (December to February), pink trees in spring (March to May), sun and sunflowers in summer (June to August), and orange leaves in fall (September to November). It is on all year, and the holiday decorations go on top of it.

- **See a season now:** add `?season=winter`, `spring`, `summer` or `fall` to the address, for example `quick-lessons.html?season=fall`.
- **Pictures and what falls:** `js/seasons.js`. **Colors:** `css/style.css`, under "Seasons". After a change to `js/seasons.js`, add 1 to its `?v=` in `quick-lessons.html` and `videos.html`.

## Numbers that update by themselves

- The number of simulations, next to "Featured simulations" on Home and on the topic buttons on Simulations, comes from `data/simulations.js`.
- The copyright year goes up every January 1. In a new simulation, write it as `<span class="year">2026</span>`.
- "8 years teaching" on the About page goes up every July 1 (9 from July 1, 2027).

The code is in `js/main.js` for the website pages and `js/app-shell.js` for the simulations.

## Count visits

`js/visits.js` counts visits to every page and simulation with [GoatCounter](https://www.goatcounter.com). It is free, uses no cookies and stores no personal data. Only you see the numbers.

The code of the GoatCounter account is `mathwithmrphan`, in `const CODE` in `js/visits.js`. If you make a new account, change it there, add 1 to `js/visits.js?v=` in all seven pages and in `js/app-shell.js`, then push.

See the numbers at `https://mathwithmrphan.goatcounter.com`: visits per page, countries, devices, and the websites visitors came from. Visits on your own computer (`localhost`) are never counted. To leave out your own visits to the real site, open `https://mathwithmrphan.com/#toggle-goatcounter` once in each browser you use. Ad blockers hide some visitors, so the real number is a little higher.

The Home page shows the total under its two buttons once it reaches 1,000 visits. To change that number, edit `SHOW_FROM` in `js/visits.js`. For the total to show, turn on **Allow adding visitor counts on your website** in GoatCounter's settings. While it is off, the line stays hidden. To remove the line, delete `<p class="visits" ...>` in `index.html`.

## Change the contact form ID

The Formspree ID is `mkjbbvrj`. It is in one place, the `<form>` tag in `contact.html`:

```html
action="https://formspree.io/f/mkjbbvrj"
```

Replace only the last part if you make a new form. Messages go to the email address on your Formspree account.

## Contact form robot check

Visitors must pass Google reCAPTCHA before a message can be sent. It needs two keys:

1. At https://www.google.com/recaptcha/admin/create choose **Challenge (v2)**, then **"I'm not a robot" Checkbox**. Add the domains `mathwithmrphan.com` and `localhost`.
2. Paste the **site key** in `contact.html`, in `data-sitekey=""`. This key is public.
3. In Formspree, open the form, then **Settings**. Turn on **CAPTCHA**, click **Adjust settings**, choose **Custom reCAPTCHA** and paste the **secret key**. Never put the secret key in this folder.

Step 3 matters most: without it, a bot can skip the page and post straight to Formspree. While `data-sitekey` is empty, the form can't send anything.

## Put it on GitHub Pages

This is already done: the site is at https://mathwithmrphan.com/. The steps are here in case you need to do it again.

1. Sign in to GitHub and create a new **public** repository, for example `math-with-mr-phan`. Leave it empty (no README).
2. Open a terminal in this folder and run these commands, with your username in the address:

   ```bash
   git init
   git add .
   git commit -m "Math with Mr. Phan website"
   git branch -M main
   git remote add origin https://github.com/phungphan151/math-with-mr-phan.git
   git push -u origin main
   ```

3. On GitHub, open the repository and go to **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, then branch **main** and folder **/ (root)**. Press **Save**.
5. After a minute or two the site is live at `https://mathwithmrphan.com/`.

The domain `mathwithmrphan.com` was bought at GoDaddy. It is connected in two places:

- GitHub: **Settings → Pages → Custom domain**. This is also the `CNAME` file here, so do not delete that file.
- GoDaddy, in the domain's **DNS** page: four `A` records named `@` with the values `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`, and one `CNAME` record named `www` with the value `phungphan151.github.io`.

The old address, `phungphan151.github.io/math-with-mr-phan/`, sends visitors to the domain.

To update the site later, change the files, then run `git add .`, `git commit -m "Update"` and `git push`.

### Link previews

The preview picture for shared links uses the site's full address, in the `og:image` line near the top of all seven pages. If the address changes, update that line.

## Pictures

- `assets/logo.png` is the original logo.
- `assets/logo-small.webp` (page header), `assets/favicon.png` (browser tab) and `assets/share.jpg` (preview picture for shared links) are small copies made from it so pages load quickly. If you change the logo, replace these too.
- `assets/me.jpg` is the photo on the About page. If it is missing, the page shows the initials "MP".
