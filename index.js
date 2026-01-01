//import json-server
const jsonServer = require('json-server')

//create a instance of json server
const server = jsonServer.create()

//create a middleware
const middleware = jsonServer.defaults()

//create router
const router = jsonServer.router('db.json')

//
server.use(middleware)
server.use(router)

//define port
const PORT = 3000 || process.env.PORT

//
server.listen(PORT,()=>{
    console.log(`the json server running on port ${PORT}`);
    
})