import React, { useEffect, useState } from 'react';
import toast from "react-hot-toast";
import { Link ,useNavigate} from 'react-router'
import { ArrowLeftIcon, Smile } from 'lucide-react';
import api from "../lib/axios.js";



const Createpage = () => {
  const [loading, setLoading] = useState(false);


  const [title, setTitle] = useState("");
        const navigate=useNavigate();

  const [desc, setDesc] = useState("");
  const createNote = async (data) => {


    setLoading(true);

    try {
      const res = await api.post("/notes/", data);
      if (res.status == 201) {
        toast.success("Note created successfully", { duration: 2000 });
        setTitle("");
        navigate("/");
        setDesc("");
      }
      else if (res.status == 500) {
        toast.error("Internal server error", { duration: 2000 });
      }
      else if (res.status == 429) {
        toast.error("Too many requests", { duration: 2000 });
      }
      else {
        toast.error("Something went wrong", { duration: 2000 });

      }
    }
    catch (err) {
      console.log(err);
    }

    finally {
      setLoading(false);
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
      createNote(data);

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

                Create a note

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
                      {loading ? "Creating..." : "Create Note"}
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

export default Createpage;
