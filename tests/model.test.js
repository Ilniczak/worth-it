const test = require("node:test"), assert = require("node:assert"), M = require("../load.js");
const near = (a, b, share = 1e-6) => assert.ok(Math.abs(a - b) <= share * Math.abs(b), `${a} is not ${b}`);

test("2,008 working hours in Poland in 2027, counted from the calendar", () => {
  const free = new Set(["1-1", "1-6", "3-28", "3-29", "5-1", "5-3", "5-16", "5-27", "8-15", "11-1", "11-11", "12-24", "12-25", "12-26"]); // Easter is on 28 March
  let days = 0;
  for (let d = new Date(Date.UTC(2027, 0, 1)); d.getUTCFullYear() === 2027; d.setUTCDate(d.getUTCDate() + 1)) {
    const day = d.getUTCDay(), holiday = free.has(`${d.getUTCMonth() + 1}-${d.getUTCDate()}`);
    if (day >= 1 && day <= 5 && !holiday) days++;
    if (day === 6 && holiday) days--; // the employer gives back a holiday that falls on a Saturday
  }
  assert.equal(days * 8, 2008);
});

test("the employer pays 5,964 zł a month for the minimum wage, before PPK", () => near(4950 * 1.2048, 5963.77, 1e-5));

test("one case worked out by hand", () => {
  const hour = (4950 * 12 * (1 + 0.2198)) / ((2008 - 208) * 0.96);
  const people = (1000 / 300) * hour, help = ((15 * 6 * 2) / 3600) * hour;
  const picks = (2 * 2008 * 0.8 * 3600) / (9000 + 15 * 8);
  near(M.run().worth, (picks * (people - help)) / (0.2 + 0.08 + 0.035));
});

test("a robot with no help and no mistakes at the price limit costs exactly as much as people", () => {
  const s = { help: 0, robot: 350 }, r = M.run(s);
  near((r.worth * r.yearly) / r.thousands, r.people);
});

test("more calls, longer calls, more mistakes: never worth more", () => {
  for (const key of ["help", "helpSeconds", "stopSeconds", "silent", "mistake", "person"])
    for (let v = 1, last = Infinity; v < 200; v += 7) { const now = M.run({ silent: 1, [key]: v }).worth; assert.ok(now <= last + 1e-6, key); last = now; }
});

test("the limit is where the price is only just paid back", () => {
  const n = M.limit({}, 400000);
  near(M.run({ help: n }).worth, 400000);
  assert.equal(M.limit({}, 1e9), null);
});
