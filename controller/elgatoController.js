const exportFunction = module.exports = {};

//Dependencies
const Express = require("express");
const app = Express();
//const Chalk = require("chalk");
const BodyParser = require("body-parser");
const MainRouter = Express.Router();
const MultiCast = require("../models/multicast");

//Models and Imports
const ElgatoKL = require("../models/elgatoKL");

//Configs
app.use(BodyParser.json());
app.use(BodyParser.urlencoded({ extended: false }));

//Main page route shows all appointments for the day
MainRouter.route("/turnOn")
.get(async (req, res) => {
    MDNSBrowser = MultiCast.createBrowser("elg");
    //keyLights = await ElgatoKL.findKeyLights();
    return keyLights
});

module.exports = MainRouter;