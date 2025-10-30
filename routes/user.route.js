const { homeRoute, loginRoute, logoutRoute } = require("./controllers/user.controller");

const router = require("express").Router();

//MAIN ROUTE
router.get( "/", homeRoute );
//LOGIN ROUTE
router.get( "/login", loginRoute );
//LOGOUT ROUTE
router.get( "/logout", logoutRoute );

module.exports = router;