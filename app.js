const express = require('express');
const app = express();
const bodyParser = require('body-parser')
app.set('view engine', 'ejs');

const { createConnection } = require("./database/database");
const { insertIntoPlayerDatabase } = require("./database/services");

app.use(bodyParser.urlencoded({extended: true }));
app.use(bodyParser.json());

app.use(express.static('public'))

var validator = require('validator');
validator.isEmail('foo@bar.com'); //=> true

app.get('/', (req, res) => {
  res.render('index', { title: 'Hjemmeside' });
});

app.get('/about', (req, res) => {
  res.render('about', { title: 'Om oss' });
});

app.get('/games', (req, res) => {
  res.render('games', { title: 'Våre Spill' });
});

app.get('/contact', (req, res) => {
  res.render('contact', { title: 'Kontakt Oss' });
});

app.get('/input', async (req, res) => {
  res.render('input');
});


app.post("/input", async (req, res) => {
  const connection = await createConnection();
  const playerData = req.body;
  await insertIntoPlayerDatabase(connection, playerData);

  res.redirect("/input");
});

const port = 3000
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})