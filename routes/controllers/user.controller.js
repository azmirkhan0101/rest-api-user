
exports.homeRoute = (req, res)=>{
    res.send("I am home from router");
    res.end();
}

exports.loginRoute = (req,res)=>{
    res.status(202).json({
        "name" : "Azmir",
        "age" : 20
    });
    res.end();
}

exports.logoutRoute = (req,res)=>{
    res.send("This is logout route");
    res.end();
}