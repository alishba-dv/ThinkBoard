import React from 'react'
import { ZapIcon } from 'lucide-react'

function ratelimitUI() {
  return (
    <div className="  flex-items-center flex-justify" >

        <div className="   mt-5  justify-center items-center flex">
            <div data-theme="forest" className="w-[90%] h-[90%] text-xl text-primary font-mono tracking-tighter flex  justify-content-center items-center">
                <div>
                    <ZapIcon className="size-6" />
                    <span className="text-lg font-semibold">Rate Limit Exceeded!</span>
                    <br />
                    <span className="text-sm text-green-200">You have exceeded the maximum number of requests allowed. Please try again later.</span>
                </div>
                

            </div>
        </div>
    </div>
  )
}

export default ratelimitUI
