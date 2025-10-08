import mongoose from "mongoose";
const noteSchema = mongoose.Schema({

        title:{
            type: String,
            required: true,
            trim: true,
            maxlength: 100,

        },
        description: {
            type:String,
            required: true,
            trim: true,
            maxlength: 1000,
        },
        
        
        


},
 {timestamps: true}

);


const Note=mongoose.model("Note",noteSchema);
export default Note;