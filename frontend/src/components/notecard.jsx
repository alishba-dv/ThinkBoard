import React from 'react'
import { Link } from 'react-router'; // correct import
import { PenSquareIcon, Ticket, Trash2 } from 'lucide-react';
import api from '../lib/axios.js'
import toast from "react-hot-toast"
const Notecard = ({ note,setnotes }) => {

  const handleDelete=async(e,id)=>{
        e.preventDefault();
        if(!window.confirm("Do you want to delete this note?")){
          return ;
        }
        
     try{

      const res=await api.delete(`/notes/${id}`);
      if(res.status==200){
        toast("Note deleted successfully",
          {
            duration: 2000,
            icon:" 🧺 "
          }
        )

        // window.location.reload();
        setnotes((prev)=>prev.filter(note=>note._id!=id))
      }


     }

     catch(err){
      console.log(err);
      if(err.response.status==429){
        toast.error("Too many requests",{duration: 2000});
      }
     }
  }


  const handleUpdate=async(e,id)=>{

    try{

      


    }

    catch(err){
      console.log(err);
      if(err.response.status==429){
        toast.error("Too many request.Try again later.",
          {
            duration: 2000,
            icon:" 💀 "
          }
        )
      }
    }



  }
  return (
    <div className=" card w-96   border-t-4 border-solid border-[#00FF9D]">
      <Link to={`/note/${note._id}`}>

        <div className="card-body">
          {/* Title */}
          <h2 className="card-title text-base-content">
            {note.title}
          </h2>

          {/* Description */}
          <p className="text-base-content/70 line-clamp-3">
            {note.description}
          </p>

          {/* Footer Section */}
          <div className="card-actions justify-between items-center mt-4">
            {/* Date */}
            <div className="text-sm font-mono tracking-tighter">
              {new Date(note.createdAt).toLocaleDateString("en-US", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              <button onClick={(e)=> handleUpdate(e,note._id)}
              className="btn btn-ghost btn-xs text-error">
                <PenSquareIcon className="size-5 text-base-content/70 hover:text-primary cursor-pointer" />
              </button>
              <button   onClick={(e)=>handleDelete(e,note._id)}
                          className="btn btn-ghost btn-xs text-error" >
                <Trash2
                 className="size-5 text-base-content/70 hover:text-red-600 cursor-pointer text-red-500" />
              </button>
            </div>
          </div>
        </div>

      </Link>
    </div>
  )
}

export default Notecard
