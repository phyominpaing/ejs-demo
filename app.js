const express = require("express");

const app = express();

app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.render("homepage");
});

app.get("/contact" , (req, res) => {
    res.render("contactpage")
})

const PORT = 8001;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
