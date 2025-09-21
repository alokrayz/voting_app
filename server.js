const express = require('express');// cosnt express = require('express')
const app = express();
// require('dotenv').config(); 
const bodyParser = require('body-parser');
app.use(bodyParser.json()); // Middleware to parse JSON request bodies to req.body(ye ise req.body m save krdeta hai)

const PORT = process.env.PORT || 3000;

app.listen(3000,()=>{
    console.log(`Server is running on port 3000`)
})