import express from "express";
import {createnote, deletenote, getnotes, updatenote} from "../controllers/notesconntroller.js"

const router=express.Router();

router.get("/",getnotes);

router.get("/:id",getnotes);

router.post("/",createnote);

router.put("/:id",updatenote);

router.delete("/:id",deletenote);


export default router;



// mongodb+srv://alishba:alishba1@notesapp.3kx9yjh.mongodb.net/