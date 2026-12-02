const {Router} = require('express')
const router = Router();
const {getMessages, addMessage} = require('../models/messages.js')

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
    const messages = await getMessages()
    console.log('first response')
    res.render('index', {title: 'Mini Message Board', messages})
})

router.get('/new', (req, res) => {
    res.render('form', {title: 'Mini Message Board'})
})

router.get('/message/:id', async (req, res) => {
  const id = req.params.id
  const messages = await getMessages()
  let message = messages.filter(message => message.id === id)[0]
  console.log(id)
  console.log(messages)
  console.log(message)
  res.render('message', {title: 'Mini Message Board', message})
})

router.post('/new', async (req, res) => {
  console.log(req.body)
  const {messageUser, messageText} = req.body
  await addMessage({ id: crypto.randomUUID(), username: messageUser, text: messageText, added: new Date() })
  res.redirect('/')

})

module.exports = router