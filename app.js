const express = require('express')
const app = express();
const Port = 3000;

app.get('/', (req, res) => {
    res.send("Hello from express server")
})

app.get('/healthy', (req, res) => {
    res.send("Banana tower api is running")
})

app.listen(Port, () => {
    console.log(`App is running on PORT: ${Port}`);
})