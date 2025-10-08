import { ArrowBigLeft, PlusIcon } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router'
import { NotebookIcon } from 'lucide-react'

function NotesNotfound() {
  return (
    <div className=' flex justify-center items-center  base-bg-100'>

        <div className=' mt-52 card  w-[30%]   border-t-4 border-solid  border-green-600'>
            <div className='card-body mx-auto '>
            < NotebookIcon className='mx-auto  size-16 ' />
            <br></br>
            <div className='card-title font-mono tracking-tighter'>
                <h1 className='ml-10 text-green-600   text-2xl max -auto '>

                   😞  No Notes Found

                </h1>

            </div>

            <div className='card-actions'>
                    <br></br>
                <span className="font-mono text-lg ml-6 ">
                    Ready to organize thoughts? Create your first note to get started on your journey.
                </span>
                <br></br>

            </div>

            <div className='card-actions '>
                <Link  className='flex mx-auto' to="/create" >
                <button   className='btn btn-primary   rounded-lg  '>
                    <h1 className='font-mono text-md '>
                        Create Your First Note
                    </h1>

                </button>
                </Link>

            </div>
            </div>


        </div>
      
    </div>
  )
}

export default NotesNotfound
