//creating a Server,need http for it
const http = require('http')

const server = http.createServer((req,res)=>{
   if (req.url === '/') {
    res.end('Welcome to The Home Page\nSiuuu')
   }else if(req.url === '/about'){
    res.end("Welcome to About Page")
   }
   else{
    res.end("Error 404 Not Found")
   }
})

server.listen(3000,()=> console.log("Server running on Port 3000"))
