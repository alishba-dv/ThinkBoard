import express from "express";
const app = express();
import notesroutes from "./src/routes/notesroutes.js"
import connectdb from  "./src/config/db.js"
import dotenv from "dotenv";
import ratelimiter from "./src/middleware/ratelimiter.js";
import cors from 'cors';
import path from "path";


const __dirname=path.resolve();
dotenv.config();

if(process.env.NODE_ENV!="production"){  //if not on  production  then run cors
app.use(cors(
    {
        origin: "http://localhost:5173",
    }
));

}


app.use(express.json());
app.use(ratelimiter);
app.use("/api/notes",notesroutes);


if(process.env.NODE_ENV==="production"
){

app.use(express.static(path.join(__dirname,"../frontend/dist")))  //we waana join path of backend to dist folder of frontedn made by npm run build 

app.get("*",(req,res)=>{
    res.sendFile(path.join(__dirname,"../frontend","dist","index.html"));  //any route other than developed routes
})

}

connectdb().then(()=>{

app.listen(process.env.PORT, () => {
    console.log("Server is running on port",process.env.PORT);
})

});