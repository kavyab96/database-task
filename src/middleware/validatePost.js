const validatePost =(req,res,next)=>{
    const {title,content} = req.body
    if(!title || !content){
        return res.status(400).json({error:'All fields are required'})
    }
    next();
}

module.exports=validatePost;