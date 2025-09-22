const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const port = process.env.PORT || 3000;

app.use(bodyParser.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.send(`
    <form action="/submit" method="POST">
      <input type="text" name="value" placeholder="Variable" />
      <button type="submit">Enviar</button>
    </form>
  `);
});

app.post('/submit', (req, res) => {
  const value = req.body.value;
  res.redirect(`/${value}`);
});

app.get('/:variable', (req, res) => {
  const variable = req.params.variable;
  res.send(`La variable es: ${variable}`);
});

app.listen(port, () => {
  console.log(`running server in ${port}`);
});
