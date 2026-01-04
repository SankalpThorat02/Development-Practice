const express = require("express");
const app = express();

let port = 8080;

app.listen(port, () => {
    console.log(`App is listening at port ${port}`);
})

app.get('/', (req, res) => {
    res.send("hello, i am root");
})

app.get('/:username/:id', (req, res) => {
    let {username, id} = req.params;
    console.log(req.params);
    let HtmlStr = `<h1>Welcome, this page belongs to ${username}</h1>`;
    res.send(HtmlStr);
})

app.get('/search', (req, res) => {
    let {q} = req.query;
    res.send(`you search for ${q}`);
})