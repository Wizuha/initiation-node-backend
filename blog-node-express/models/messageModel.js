const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "..", "data", "messages.json");

const ensureFile = () => {
  try {
    fs.accessSync(filePath);
  } catch (err) {
    fs.writeFileSync(filePath, "[]", "utf-8");
  }
};

function getAllMessages() {
  ensureFile();
  const raw = fs.readFileSync(filePath, "utf-8");
  try {
    const messages = JSON.parse(raw);
    return Array.isArray(messages) ? messages : [];
  } catch (err) {
    return [];
  }
}

function addMessage({ title, content, author }) {
  const messages = getAllMessages();
  const newMessage = {
    id: Date.now(),
    title: title,
    content: content,
    author: author,
    createdAt: new Date().toISOString(),
  };

  messages.unshift(newMessage);
  fs.writeFileSync(filePath, JSON.stringify(messages));
  return newMessage;
}

module.exports = {
  getAllMessages,
  addMessage,
};
