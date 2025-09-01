const express = require('express'); //importing express module

const app = express(); //creating an express application

//request handling function
app.use("/",(req,res)=>{
    res.send("Namstay from dashbord !!!!")
})

app.use("/test",(req,res)=>{          
    res.send('Hello from test endpoint') //sending response to client
})

app.use((req,res)=>{          
    res.send('Hello from server') //sending response to client
})

app.listen(3000,()=>{
    console.log('Server is running on port 3000');
}); //listening on port 3000




