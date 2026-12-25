// Prints every number used in the README:  node numbers.js
const M = require("./load.js"), zl = (v) => Math.round(v / 1000) + " 000 zł", WALK = { helpSeconds: 90, waiting: 1, stopSeconds: 120 };
const one = (s) => M.run(s).worth, drop = (a, b) => Math.round(100 * (1 - one(b) / one(a))) + "%";
console.log("hour of work:", Object.keys(M.COUNTRY).map((c) => `${c} ${M.hourly({ ...M.DEFAULTS, country: c }).toFixed(0)} zł`).join(", "));
for (const country of Object.keys(M.COUNTRY)) console.log(country, [0, 15, 70].map((help) => `${help} calls: ${zl(one({ country, help }))} from a screen, ${zl(one({ country, help, ...WALK }))} on foot`).join("; "));
console.log("from 0 to 70 calls the value falls by", drop({ help: 0 }, { help: 70 }), "with help from a screen and by", drop({ help: 0, ...WALK }, { help: 70, ...WALK }), "on foot");
console.log("one unnoticed mistake costs as much as", Math.round((one({}) - one({ silent: 1 })) / (one({}) - one({ help: 16 }))), "calls from a screen");
console.log("shifts:", [1, 2, 3].map((shifts) => `${shifts}: ${zl(one({ shifts }))}`).join(", "));
console.log("person with 200 / 300 / 450 picks per hour:", [200, 300, 450].map((person) => zl(one({ person }))).join(", "));
console.log("a station for 400 000 zł pays off up to", M.limit({}, 400000).toFixed(0), "calls from a screen or", M.limit({ ...WALK }, 400000).toFixed(0), "on foot");
