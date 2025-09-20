//1. import json server file
const jsonServer = require("json-server");

//2. create server
const RBServer = jsonServer.create(); 
// returns an express server

//middleware is a function which has the ability to break the request response cycle
//5. middleware to parse json format
const middleware = jsonServer.defaults();

//6. set path
const router = jsonServer.router("db.json")

//7. Ask jsonserver to use middlewear and router
RBServer.use(middleware);
RBServer.use(router);

//3. set port number
const PORT = 4000 || process.env.PORT

//4. Listen to the request from the frontend to resolve the request
RBServer.listen(PORT, ()=>{
    console.log(`Server running successfully at port number ${PORT}`);
})

//install nodemon