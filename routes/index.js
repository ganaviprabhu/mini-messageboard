const express = require('express');
const router = express.Router();

const messages = [
  { text: "Hi there!", user: "Amando", added: new Date() },
  { text: "Hello World!", user: "Charles", added: new Date() }
];

router.get("/", (req, res) => {
  res.render("index", {
    title: "Mini Messageboard",
    messages: messages
  });
});

router.get("/new", (req, res) => {
  res.render("form", { title: "Add a New Message" });
});

router.post("/new", (req, res) => {
  const { messageUser, messageText } = req.body;

  messages.push({
    user: messageUser,
    text: messageText,
    added: new Date()
  });

  res.redirect("/");
});

router.get("/message/:id", (req, res) => {
  const msg = messages[req.params.id];
  if (!msg) return res.status(404).send("Message not found");

  res.render("message", {
    title: "Message Details",
    message: msg
  });
});

// ✅ THIS LINE FIXES YOUR ERROR
module.exports = router;
