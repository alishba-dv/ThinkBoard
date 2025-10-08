import ratelimit from "../config/upstash.js";


const ratelimiter=async(req,res,next)=>{

    try{
       const {success}= await ratelimit.limit(req.ip)

       if(!success){
        return res.status(429).json({message: "too many requests"});
       }
       next();
    }

    catch(err){
        console.log("error in rate limiter middleware");

        next(err);
    }

};

export default ratelimiter;