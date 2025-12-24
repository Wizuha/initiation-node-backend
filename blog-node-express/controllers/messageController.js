const MessageModel = require("../models/messageModel.js");

const showHome = (req, res) => {
  const messages = MessageModel.getAllMessages();
  res.render("index", { messages: messages });
};

const createMessage = (req, res) => {
  const { title, content, author } = req.body;
  if (!title || !content || !author) {
    return res.status(400).send("Veuillez remplir tous les champs.");
  }
  MessageModel.addMessage({ title, content, author });
  res.redirect("/");
};

module.exports = {
  showHome,
  createMessage,
};
