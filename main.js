const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('<h1 style="text-align: center;">Привіт, мій друже! (Express)</h1>');
});

app.listen(port, () => {
  console.log(`Сервер працює на порту ${port}!`);
});