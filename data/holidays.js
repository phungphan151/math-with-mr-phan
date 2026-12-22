/*
  THE HOLIDAY CALENDAR. The website decorates itself 7 days before each holiday,
  and the decorations go away at midnight at the end of the holiday, every year.
  It follows the date on the visitor's own device.

  To see a holiday at any time, add ?holiday= and its id to the address, for example
  index.html?holiday=christmas

  id:       the name of its pictures in assets/holidays, and of its colors in css/holidays.css
  greeting: the words on the sign at the bottom of the page. {year} becomes the year of the holiday.
  note:     optional, a second line on the sign
  date:     the day of the holiday in a given year, written as [month, day]

  When two holidays are less than 8 days apart, the page shows the one that comes first,
  then changes to the next one the day after. To turn a holiday off, delete its line.
*/
(() => {
  // The nth weekday of a month. Sunday is 0. For example nth(2025, 11, 4, 4) is the 4th Thursday of November.
  const nth = (year, month, weekday, n) =>
    [month, 1 + (weekday - new Date(year, month - 1, 1).getDay() + 7) % 7 + (n - 1) * 7];

  // Easter Sunday (the Meeus/Jones/Butcher rule).
  function easter(year) {
    const a = year % 19, b = Math.floor(year / 100), c = year % 100;
    const g = Math.floor((8 * b + 13) / 25);
    const h = (19 * a + b - Math.floor(b / 4) - g + 15) % 30;
    const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - c % 4) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const day = h + l - 7 * m + 114;
    return [Math.floor(day / 31), day % 31 + 1];
  }

  // The first day of Tết (Vietnamese calendar), from 2026 to 2075. The moon decides it, so it is a list.
  const TET = ("2-17 2-6 1-26 2-13 2-2 1-23 2-11 1-31 2-19 2-8 1-28 2-15 2-4 1-24 2-12 2-1 1-22 2-10 1-30 2-17 2-6 1-26 2-14 2-2 1-23 "
    + "2-11 2-1 2-18 2-8 1-28 2-15 2-4 1-24 2-12 2-2 1-21 2-9 1-29 2-17 2-5 1-26 2-14 2-3 1-23 2-11 1-31 2-19 2-7 1-27 2-15").split(" ");
  const tet = (year) => TET[year - 2026] && TET[year - 2026].split("-").map(Number);

  window.HOLIDAYS = [
    { id: "new-year", greeting: "Happy New Year {year}!", date: () => [1, 1] },
    { id: "lunar-new-year", greeting: "Happy Lunar New Year!", note: "Chúc Mừng Năm Mới {year}", date: tet },
    { id: "valentines-day", greeting: "Happy Valentine's Day!", date: () => [2, 14] },
    { id: "easter", greeting: "Happy Easter!", date: easter },
    { id: "mothers-day", greeting: "Happy Mother's Day!", date: (year) => nth(year, 5, 0, 2) },
    { id: "fathers-day", greeting: "Happy Father's Day!", date: (year) => nth(year, 6, 0, 3) },
    { id: "july-4th", greeting: "Happy 4th of July!", date: () => [7, 4] },
    { id: "halloween", greeting: "Happy Halloween!", date: () => [10, 31] },
    { id: "thanksgiving", greeting: "Happy Thanksgiving!", date: (year) => nth(year, 11, 4, 4) },
    { id: "christmas", greeting: "Merry Christmas!", date: () => [12, 25] }
  ];

  const DAYS_BEFORE = 7;

  // The holiday to show at a given time, or undefined.
  window.holidayAt = (now) => {
    const year = now.getFullYear();
    return [year, year + 1].flatMap((y) => window.HOLIDAYS.map((holiday) => {
      const date = holiday.date(y);
      return date && { ...holiday, year: y,
        day: new Date(y, date[0] - 1, date[1]),
        start: new Date(y, date[0] - 1, date[1] - DAYS_BEFORE),
        end: new Date(y, date[0] - 1, date[1] + 1) };
    })).filter((h) => h && now >= h.start && now < h.end).sort((a, b) => a.day - b.day)[0];
  };
})();
