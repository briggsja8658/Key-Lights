//Call in dependencies
const HTTP = require("http");
const Express = require("express");
const App = Express();
const PortFinder = require("portfinder");
//const Chalk = require("chalk");
App.use(Express.json()); //Allow express to parse JSON


//Configurations
App.set('view engine', 'ejs');

//Set up static file routes
App.use("/js", Express.static("client/js"));


//Set Controllers
elgatoController = require("./controller/elgatoController");
App.use("/", elgatoController);
App.set('views', './views');


//Set root route to index
App.get("/", (req, res) => {
    res.render("index", {});
});


//Run Server
PortFinder.setBasePort(3976);
PortFinder.setHighestPort(9146); 
PortFinder.getPort((error, port) => {
    server = HTTP.createServer({}, App)
    .listen(port, () => {
        console.log(`Elgato Server Running on ${port}`)
    });

    setInterval(()=>{
        memoryAmount = process.memoryUsage();
        console.log(`\n\nElgato Server Running on ${port}\nMemory usage : ${(memoryAmount.heapTotal / 1024 /1024 * 100) / 100} MB\n\n`);
    }, 5000);

    process.on("unhandledRejection", (error) =>{
        console.log(`Unhandled Rejection\n\n${error}\n\n${error.stack}`);
        server.close(()=>{
            process.exit(1);
        });
        process.exit(1);
    });
    
    process.on("unchaughtException", (error) =>{
        console.log(`Unhandled Rejection\n\n${error}\n\n${error.stack}`);
        server.close(()=>{
            process.exit(1);
        });
        process.exit(1);
    });
});






