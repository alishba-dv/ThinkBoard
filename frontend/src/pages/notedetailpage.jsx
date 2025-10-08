import React, { useEffect, useState } from 'react';
import toast from "react-hot-toast";
import { Link,  useParams } from 'react-router'
import { ArrowLeftIcon, Smile, Trash2Icon } from 'lucide-react';
import api from "../lib/axios.js";
import { useNavigate } from 'react-router';




const notedetailpage = () => {
  const navigate = useNavigate();

    const {id}=useParams();
    console.log(id)


    useEffect(()=>{
        const fetchnotes=async()=>{
          try{

            const res=await api.get(`/notes/${id}`);
              setTitle(res.data.title);
              setDesc(res.data.description)


          }
          catch(err){
            console.log(err);
          }
        };

        fetchnotes();


    },[id]);

const [loading, setLoading] = useState(false);
const [title, setTitle] = useState("");
const [desc, setDesc] = useState("");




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

          navigate("/");
        // window.location.reload();

        // setnotes((prev)=>prev.filter(note=>note._id!=id))
      }


     }

     catch(err){
      console.log(err);
      if(err.response.status==429){
        toast.error("Too many requests",{duration: 2000});
      }
     }
  }

  const updateNote=async (data)=>{


    try{

      setLoading(true)

    const res=await api.put(`/notes/${id}`,data);
      if(res.status==200){
        toast.success(" Note updated successfully ",
          {
            duration: 2000,
            icon:" 🎉 "
          }
        )
        navigate('/')
      }

      else {

        toast.success(" Error updating Note ",
          {
            duration: 2000,
            icon:" ❌  "
          }
        )
      }

    }

    catch(err){
      if(err.response.status==429){
        toast("Too many requests.Try again later",
          {duration: 2000,
            icon: "⚠ "
          }
        )
      }
    }

    finally{
      setLoading(false);
      Navigate('/');
    }

      


        
      
  }


  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !desc.trim()) {
      toast.error("All fields are required",
        {
          duration: 2000,
          icon: "💀 "

        });
      return;
    }



    else {
      const data = { title: title, description: desc };
      updateNote(data);

    }


  }




  return (

    <div className="min-h-screen  bg-base-200 ">

      <div className="container mx-auto px-4  py-8 ">

        <div className='max-w-2xl max-auto '>
          <Link to="/" className='btn btn-ghost mb-6'>
            <ArrowLeftIcon className='size-5' />

            Back to homepage

          </Link>

          <div className='card bg-base-100'>
            <div className='card-body'>
              <h2 className='card-title  text-2xl mb-4'>

               ✏  Update Note
               <div >
                <button onClick={(e)=>handleDelete(e,id)}>
               <Trash2Icon  className='ml-96 size-8 text-red-900' />
               </button>
              </div>
              </h2>

              

              <form onSubmit={handleSubmit} >
                <div className='form-control mb-4'>
                  <label className='label'>

                    <span className='label-text'> Title</span>

                  </label>
                  <input
                    type="text"
                    placeholder='Title of note'
                    className='input input-bordered border-green-600'
                    onChange={(e) => setTitle(e.target.value)}
                    value={title}
                  >
                  </input>

                  <label className='label'>
                    <span className='label-text'>

                      Description


                    </span>


                  </label>

                  <input
                    onChange={(e) => setDesc(e.target.value)}
                    value={desc}
                    placeholder="Description of note"
                    className='input input-bordered border-green-600'>


                  </input>
                  <div className='card-actions justify-end'>

                    <button type='submit' className=' mt-5 btn btn-primary' disabled={loading}>
                      {loading ? "Saving..." : "Save Changes"}
                    </button>

                  </div>
                </div>

              </form>

            </div>


          </div>

        </div>


      </div>

    </div>



  )



}

export default notedetailpage;
