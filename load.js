// Takes the model out of index.html, so that the page, the tests and the README numbers use the same lines of code.
const text = require("fs").readFileSync(require("path").join(__dirname, "index.html"), "utf8");
const scope = {};
new Function("window", text.match(/<script id="model">([\s\S]*?)<\/script>/)[1])(scope);
module.exports = scope.model;
