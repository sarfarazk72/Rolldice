// for calling the ejs file
const express = require('express')
const app = express()
const path=require('path')
app.use(express.static(path.join(__dirname, 'public')))


app.set('view engine', 'ejs');
app.get('/', (req, res) =>{
    res.render('index.ejs')
});


app.get('/sarfaraz', (req, res) => {
    res.render('about.ejs')  
})


app.get('/khan', (req, res) => {
    res.render('contact.ejs')
})


app.get('/dice', (req, res) => {
   let dice= Math.floor(Math.random() * 6)+1
    res.render('rollicdice.ejs',{dicevalue:dice})
})



app.get('/ig/:username', (req, res) => {
    let {username} = req.params
    const instadata = require('./data.json')
    const data =instadata[username]
    console.log(data)
    res.render("instagram.ejs",{data})
})



app.listen(3000, () => {
    console.log('Example app listening on port 3000!')
  })
