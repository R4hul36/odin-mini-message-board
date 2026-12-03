const express = require('express')
const path = require('path')
const indexRouter = require('./routes/index.js')

const app = express()
app.set('view engine', 'ejs') 
app.set('views', './src/views');

app.use(express.static(path.join(__dirname, 'public')))

app.use(express.urlencoded({ extended: true }));

app.use('/', indexRouter)

app.use((req,res,next) => {
    res.status(404).render('404', {title:'Page not Found'})
})

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send(err);
});

app.listen(process.env.PORT || 3000, '0.0.0.0', (err) => {
    if(err) {
        throw err
    }
    console.log(`listening on port ${process.env.PORT || 3000}`)
})

