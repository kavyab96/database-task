const {default:mongoose}=require("mongoose");
const userSchema = new mongoose.Schema({
    username:{
        type : String,
        required:true
    },
    password_hash:{
        type : String,
        required:true
    },
    role:{
        type : String,
        enum:['user','admin'],
        required:true
    },

    
});

const User =mongoose.model("User",userSchema);
module.exports=User;