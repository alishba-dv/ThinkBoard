import express from "express";
const app = express();
import notesroutes from "./src/routes/notesroutes.js"
import connectdb from  "./src/config/db.js"
import dotenv from "dotenv";
import ratelimiter from "./src/middleware/ratelimiter.js";
import cors from 'cors';
// app.get("/api/note", (req, res) => {
//     res.status(200).send("you got 5 notes");
// });

// //too crete a note

// app.post("/api/note", (req, res) => {
//     res.status(201).send("note created successfully");
// });

// //to put existing note

// app.post("/api/note", (req, res) => {
//     res.status(200).send("Note updated successfully");
// });

// app.delete("/api/note", (req, res) => {
//     res.status(200).send("Note deleted successfully");
// });

dotenv.config();
app.use(cors());
app.use(express.json());
app.use(ratelimiter);
app.use("/api/notes",notesroutes);


connectdb().then(()=>{

app.listen(process.env.PORT, () => {
    console.log("Server is running on port",process.env.PORT);
})

});