const express = require("express");
const app = express();
app.get("/", (req, res) =>
  res.json({ msg: "Hello Docker", env: process.env.APP_ENV }),
);
app.listen(3000, () => console.log("Listening on 3000"));
