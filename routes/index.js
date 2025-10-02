const express = require('express');
const router = express.Router();

// Sample messages array
const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
];

// GET home page
router.get('/', (req, res) => {
  res.render('index', { 
    title: 'Mini Messageboard', 
    messages: messages 
  });
});

// GET new message form
router.get('/new', (req, res) => {
  res.render('form', { title: 'New Message' });
});

// POST new message
router.post('/new', (req, res) => {
  const { messageUser, messageText } = req.body;
  
  if (messageUser && messageText) {
    messages.push({
      text: messageText,
      user: messageUser,
      added: new Date()
    });
  }
  
  res.redirect('/');
});

// GET individual message detail
router.get('/message/:id', (req, res) => {
  const messageId = parseInt(req.params.id);
  
  if (messageId >= 0 && messageId < messages.length) {
    res.render('message-detail', {
      title: 'Message Details',
      message: messages[messageId],
      messageId: messageId
    });
  } else {
    res.status(404).render('message-detail', {
      title: 'Message Not Found',
      message: null,
      messageId: null
    });
  }
});

module.exports = router;