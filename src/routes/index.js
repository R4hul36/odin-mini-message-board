const {Router} = require('express')
const router = Router();
const messages = require('../models/messages.js')

// const messages = [
//     {
//       text: "Hi there!",
//       user: "Amando",
//       added: new Date(),
//       messageId: crypto.randomUUID()
//     },
//     {
//       text: "Hello World!",
//       user: "Charles",
//       added: new Date(),
//       messageId: crypto.randomUUID()
//     }
// ];

router.get('/', async (req, res) => {
    const msgs = await messages()
    console.log('first response')
    res.render('index', {title: 'Mini Message Board', msgs})
})

router.get('/new', (req, res) => {
    res.render('form', {title: 'Mini Message Board', messages})
})

router.get('/message/:id', (req, res) => {
  const id = req.params.id
  let message = messages.filter(message => message.messageId === id)[0]
  console.log(id)
  console.log(messages)
  console.log(message)
  res.render('message', {title: 'Mini Message Board', message})
})

router.post('/new', (req, res) => {
  console.log(req.body)
  const {messageUser, messageText} = req.body
  messages.push({ text: messageText, user: messageUser, added: new Date(), messageId: crypto.randomUUID() });
  res.redirect('/')

})

module.exports = router