/* content.js - the only file you change to make this hub yours.
   Words, colors, lanes, contact and all made-up example data live here. The apps hold no data of their own.
   Every name, company, address and number below is invented. */
(function () {
  "use strict";
  /* a date n days from today, as YYYY-MM-DD, so the examples never look old */
  var day = function (n) { var d = new Date(); d.setDate(d.getDate() + n); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };

  window.CONTENT = {
    hub: { name: "App Hub", line: "Small apps that work together. Swipe through them, or take one on its own.", currency: "€" },

    /* the "Work with me" button. link: any https address (contact form, booking page, profile). */
    owner: {
      name: "Kareem Bullard",
      line: "I turn messy lists and spreadsheets into small tools people like to use: business analysis, Power BI and automation.",
      link: "https://github.com/kareembullard", linkText: "Open my GitHub profile"
    },

    /* color = main, light partner, deep night shade */
    colors: {
      red: ["#d92b3a", "#ff8a5c", "#3d0a14"], orange: ["#f0741a", "#ffc15a", "#3f1a04"], gold: ["#e0a100", "#ffe27a", "#3a2a00"], green: ["#1f9d55", "#9be7a0", "#06301a"],
      blue: ["#1f8fe0", "#8fd8ff", "#04243f"], indigo: ["#4b49d6", "#a5a8ff", "#0d0c3b"], violet: ["#9a3fd1", "#f0b3ff", "#270a3d"]
    },

    /* An app lives in one of two places:
         in this repo:       apps/<id>.html, no url needed. Its example data is under "demo" below.
         in its own repo:    give it a url. The hub shows it in a frame. Add hub-link.js to that app so swipes and dark mode work too.
       soon: true  = on the map as "On its way", not opened yet. Take it out when the app is live. */
    apps: [
      { id: "agency", name: "Agency Dashboard", emoji: "📊", color: "green", tag: "Every client project on one screen", solves: "Every project has its own list, and nobody sees the whole picture", url: "https://kareembullard.github.io/agency-dashboard/" },
      { id: "assets", name: "Asset Manager", emoji: "📦", color: "blue", tag: "What you own, who has it, when it needs care", solves: "Nobody knows where the laptop is" },
      { id: "property", name: "Property Risk", emoji: "🏘️", color: "orange", tag: "Which address needs a call this week, and why", solves: "Problems show up when the rent is already late" },
      { id: "sprint", name: "Sprint Manager", emoji: "🏃", color: "gold", tag: "A goal, a board and an honest burndown", solves: "The team is busy, but nobody sees if it will fit" },
      { id: "quiz", name: "Quiz Arcade", emoji: "🎮", color: "violet", tag: "Ten questions, a clock and a reason with every answer", solves: "Training gets read once and forgotten" },
      { id: "home", name: "Home Planner", emoji: "🏡", color: "red", tag: "Chores with points, meals and one shopping list", solves: "One person carries the whole list in their head" },
      { id: "night", name: "Night Sky", emoji: "🌙", color: "indigo", tag: "Six small rituals, then lights out", solves: "The day never really ends" }
    ],
    lanes: [
      { id: "business", name: "Run the business", line: "Clients, things and places", apps: ["agency", "assets", "property"] },
      { id: "team", name: "Move the team", line: "Work and skills", apps: ["sprint", "quiz"] },
      { id: "life", name: "Look after home", line: "Evenings and weekends", apps: ["home", "night"] }
    ],

    demo: {
      assets: function () {
        return {
          items: [
            { id: "a1", n: "Laptop 14 inch, no. 07", cat: "Computers", loc: "Studio", st: "out", who: "Noor", due: day(-4), buy: day(-410), cost: 1290, life: 4, svc: day(120) },
            { id: "a2", n: "Laptop 14 inch, no. 08", cat: "Computers", loc: "Studio", st: "in", who: "", due: "", buy: day(-410), cost: 1290, life: 4, svc: day(120) },
            { id: "a3", n: "Camera body", cat: "Photo and sound", loc: "Shelf B", st: "out", who: "Tomas", due: day(2), buy: day(-700), cost: 1840, life: 5, svc: day(9) },
            { id: "a4", n: "Tripod, large", cat: "Photo and sound", loc: "Shelf B", st: "in", who: "", due: "", buy: day(-900), cost: 210, life: 8, svc: "" },
            { id: "a5", n: "Wireless microphone set", cat: "Photo and sound", loc: "Shelf C", st: "fix", who: "Repair shop", due: day(6), buy: day(-520), cost: 460, life: 5, svc: day(-3) },
            { id: "a6", n: "Projector", cat: "Meeting room", loc: "Room 2", st: "in", who: "", due: "", buy: day(-1200), cost: 890, life: 5, svc: day(-12) },
            { id: "a7", n: "Standing desk", cat: "Furniture", loc: "Office", st: "in", who: "", due: "", buy: day(-300), cost: 540, life: 10, svc: "" },
            { id: "a8", n: "Cargo bike", cat: "Transport", loc: "Garage", st: "out", who: "Ivy", due: day(0), buy: day(-610), cost: 3950, life: 8, svc: day(18) },
            { id: "a9", n: "Label printer", cat: "Computers", loc: "Packing table", st: "in", who: "", due: "", buy: day(-150), cost: 175, life: 5, svc: "" }
          ],
          log: [{ d: day(-1), t: "Ivy took the Cargo bike" }, { d: day(-3), t: "Wireless microphone set went to the repair shop" }, { d: day(-5), t: "Tomas took the Camera body" }, { d: day(-8), t: "Label printer came back from the fair" }]
        };
      },
      property: function () {
        return {
          list: [
            { id: "p1", a: "Lindenhof 12", c: "Rivertown", ten: "M. Alder", rent: 1150, late: 0, hist: 0, lease: day(410), rep: 0, talk: day(-24) },
            { id: "p2", a: "Kiln Lane 3, first floor", c: "Rivertown", ten: "The Okafor family", rent: 1320, late: 18, hist: 3, lease: day(75), rep: 2, talk: day(-41) },
            { id: "p3", a: "Mill Square 8", c: "Eastbank", ten: "Studio Petrel", rent: 2100, late: 0, hist: 1, lease: day(52), rep: 1, talk: day(-66) },
            { id: "p4", a: "Harbour Row 27", c: "Eastbank", ten: "J. Marlow", rent: 980, late: 34, hist: 4, lease: day(200), rep: 3, talk: day(-80) },
            { id: "p5", a: "Orchard Way 5", c: "Rivertown", ten: "L. Finch", rent: 1240, late: 0, hist: 0, lease: day(300), rep: 1, talk: day(-12) }
          ],
          talks: [{ id: "t1", p: "p2", d: day(-41), t: "Called about the boiler. Plumber promised for next week." }, { id: "t2", p: "p5", d: day(-12), t: "Coffee on the doorstep. Happy, wants to paint the hallway." }, { id: "t3", p: "p1", d: day(-24), t: "Yearly check done. Smoke alarms work." }]
        };
      },
      sprint: function () {
        return {
          name: "Sprint 7", goal: "A customer can book a visit without calling us", start: day(-6), days: 10, wip: 3,
          team: [{ id: "m1", n: "Noor", cap: 10 }, { id: "m2", n: "Tomas", cap: 8 }, { id: "m3", n: "Ivy", cap: 9 }],
          st: [
            { id: "s1", t: "Show free time slots", p: 5, who: "Noor", col: "done", on: day(-4) }, { id: "s2", t: "Pick a slot on a phone", p: 3, who: "Noor", col: "done", on: day(-3) },
            { id: "s3", t: "Confirmation by email", p: 3, who: "Tomas", col: "done", on: day(-1) }, { id: "s4", t: "Change or cancel a visit", p: 5, who: "Ivy", col: "review", on: "" },
            { id: "s5", t: "Block public holidays", p: 2, who: "Tomas", col: "doing", on: "" }, { id: "s6", t: "Reminder one day before", p: 3, who: "Ivy", col: "doing", on: "" },
            { id: "s7", t: "Short thank you page", p: 1, who: "Noor", col: "todo", on: "" }, { id: "s8", t: "Count bookings per week", p: 3, who: "Tomas", col: "todo", on: "" },
            { id: "s9", t: "Pay a deposit online", p: 8, who: "", col: "backlog", on: "" }, { id: "s10", t: "Book for two people", p: 5, who: "", col: "backlog", on: "" }, { id: "s11", t: "Dutch and English texts", p: 3, who: "", col: "backlog", on: "" }
          ],
          past: [{ n: "Sprint 4", plan: 24, done: 17 }, { n: "Sprint 5", plan: 22, done: 20 }, { n: "Sprint 6", plan: 23, done: 22 }]
        };
      },
      quiz: function () { return { scores: [{ q: "bi", pct: 70, d: day(-6) }, { q: "ba", pct: 80, d: day(-2) }], own: [] }; },
      home: function () {
        return {
          goal: 20, reward: "The winner picks the movie",
          people: [{ id: "h1", n: "Alex", c: "#1f6fd6" }, { id: "h2", n: "Robin", c: "#f0a020" }],
          chores: [
            { id: "c1", n: "Vacuum downstairs", r: "Living room", p: 3, e: 7 }, { id: "c2", n: "Clean the bathroom", r: "Bathroom", p: 4, e: 7 }, { id: "c3", n: "Dishes", r: "Kitchen", p: 1, e: 1 }, { id: "c4", n: "Take the bins out", r: "Kitchen", p: 1, e: 7 },
            { id: "c5", n: "Laundry, wash and fold", r: "Bedroom", p: 3, e: 4 }, { id: "c6", n: "Water the plants", r: "Living room", p: 1, e: 5 }, { id: "c7", n: "Clean out the fridge", r: "Kitchen", p: 3, e: 21 }
          ],
          log: [{ id: "l1", c: "c3", w: "h1", d: day(0) }, { id: "l2", c: "c5", w: "h2", d: day(-1) }, { id: "l3", c: "c3", w: "h2", d: day(-1) }, { id: "l4", c: "c1", w: "h1", d: day(-2) }, { id: "l5", c: "c2", w: "h2", d: day(-9) }, { id: "l6", c: "c6", w: "h1", d: day(-7) }, { id: "l7", c: "c4", w: "h1", d: day(-6) }, { id: "l8", c: "c7", w: "h2", d: day(-16) }],
          shop: [{ id: "b1", t: "Oat milk", ok: false }, { id: "b2", t: "Tomatoes", ok: false }, { id: "b3", t: "Dish soap", ok: true }],
          meals: { 0: "Soup and good bread", 2: "Pasta with greens", 4: "Homemade pizza" }
        };
      },
      night: function () { return { n: 3 }; }
    },

    /* what "my own" starts with: empty, but usable */
    blank: {
      assets: function () { return { items: [], log: [] }; },
      property: function () { return { list: [], talks: [] }; },
      sprint: function () { return { name: "Sprint 1", goal: "", start: day(0), days: 10, wip: 3, team: [], st: [], past: [] }; },
      quiz: function () { return { scores: [], own: [] }; },
      home: function () { return { goal: 20, reward: "", people: [{ id: "h1", n: "Me", c: "#1f6fd6" }], chores: [], log: [], shop: [], meals: {} }; },
      night: function () { return { n: 0 }; }
    }
  };
})();
