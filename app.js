const { name } = require("ejs");
const express = require("express");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.set("view engine", "ejs");

const names = ["Kyaw Kyaw", "Aung Aung", "Myint Myint", "Hla Hla"];

app.get("/", (req, res) => {
  res.render("homepage", {
    title: "Home Page by optional parameter",
    names,
  });
});

app.post("/", (req, res) => {
  const { name } = req.body;
  names.push(name);
  res.redirect("/");
});

app.get("/contact", (req, res) => {
  res.render("contactpage" , {
    title: "Contact Page"
  });
});

app.get("/check", (req, res) => {
  res.render("checkpage", {
    title: "Check Safe or Not",
    isSafe: false,
  });
});

const PORT = 8001;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
