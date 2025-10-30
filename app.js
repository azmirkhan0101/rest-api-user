const express = require("express");
const app = express();
const userRouter = require("./routes/user.route");
const bodyParser = require("body-parser");

app.use(bodyParser.urlencoded({extended: false}));
app.use(bodyParser.json());

//HANDLES USER ROUTES
app.use( userRouter );

//ROUTE NOT FOUND ERROR
app.use((req,res)=>{
    res.send("404 error! route not found.");
    res.end();
});
//SERVER ERROR
app.use((req,res)=>{
    res.send("500 error! route not found.");
    res.end();
});

module.exports = app;