import Note from "../../models/note.js";

export async function getnotes(req, res) {
  try {
    const id = req.params.id;

    if (id) {
      // agar id di hai -> ek record return karo
      const note = await Note.findById(id);
      if (!note) {
        return res.status(404).json({ message: "Note not found" });
      }
      return res.status(200).json(note);
    } else {
      // agar id nahi di -> sab records return karo
      const notes = await Note.find({}).sort({createdAt: -1});
      return res.status(200).json(notes);
    }
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
}

export async function createnote(req,res){

    try{

        const {title,description}=req.body;
        if(!title || !description){
            return res.status(400).json({message: "Please provide all required fields"});
        }

        else{
            const newnote=new Note({title: title,description: description});
          const creatednote= await newnote.save();
           res.status(201).json(creatednote);
        }

    }

    catch(err){
        console.log("error in create note controller");
        res.status(500).json({message: "server error"});
        process.exit(1);
    }
    
};

export async function updatenote(req,res){
    const id=req.params.id;
    const {title,description}=req.body;
    if(!id){
        return res.status(400).json({message: "Note id is required"});
    }
    try{

        const updatedNote=await Note.findByIdAndUpdate(id,
            {
            title:title,
            description:description
            }
    );
        if(updatedNote.matchedCount===0){
            return res.status(404).json({message: "Note not found"});
        }
        return res.status(200).json({updatedNote,message: "Note updated successfully"});



    }catch(err){
        console.log("Error in updating notes");
        res.status(500).json({message: "Server error"});
        process.exit(1);
    }
};

export async function deletenote(req,res){
    const id=req.params.id;
    if(!id){
        return res.status(400).json({message: "Note id is required"});
    }
    else{
       const deletedNote= await Note.findByIdAndDelete(id);
       if(!deletedNote){
        return res.status(404).json({message: "note not found with id: ",id});
       }
       else{
        return res.status(200).json({message: "Note deleted successfully"});
       }
    }
};

