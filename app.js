console.log("app.js file is running");

const express = require("express");
const app = express();

const indexRouter = require("./routes/index");

console.log("indexRouter =", indexRouter);
console.log("type of indexRouter =", typeof indexRouter);

app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");

app.use("/", indexRouter);

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
