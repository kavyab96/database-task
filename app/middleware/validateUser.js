const validateUser =(req,res,next)=>{
    const {username,password,role} = req.body
    if(!username || !password || !role){
        return res.status(400).json({error:'All fields are required'})
    }
    next();
}

module.exports=validateUser;