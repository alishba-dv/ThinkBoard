import React from 'react'
import Navbar from '../components/Navbar.jsx';
import RateLimitUI from '../components/ratelimitUI.jsx';
import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import api from '../lib/axios.js';
import Notecard from '../components/notecard.jsx';
import NotesNotfound from '../components/NotesNotfound.jsx';
const Homepage = () => {
  
  
  const [ratelimit, setratelimit] = useState(false);
  const [notes, setnotes] = useState([]);

  useEffect(() => {

    const fetchnotes = async () => {
      try {
        const res = await api.get("/notes");
        if (res.status === 200) {

          setnotes(res.data);
          setratelimit(false);
          console.log(res);

        }
        else {
          toast.error("Error fetching notes");
        }

      }
      catch (err) {
        console.log(err);
        if (err.response.status === 429) {
          setratelimit(true);
          setnotes([]);

        }
      }

    }
    fetchnotes();

  }, []
  )

  return (
    <div className="min-h-screen">
  <Navbar />

{notes.length==0 && !ratelimit && <NotesNotfound />}
  {ratelimit && <RateLimitUI />}

  {/* Notes Grid */}
  <div className="max-w-7xl mx-auto mt-5 p-4">
    {notes.length > 0 && !ratelimit && (
      <div
        data-theme="forest"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
      >
        {notes.map((note) => (
          <div key={note._id} >
            <Notecard note={note} setnotes={setnotes}  />
          </div>
        ))}
      </div>
    )}
  </div>
</div>

  )
}

export default Homepage;
