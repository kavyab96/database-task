const { default: mongoose } = require("mongoose")

const connectDB= async()=>{
    try {
        
        await mongoose.connect("mongodb://localhost:27017/post_db")
        console.log("db connected successfully");
        
    } catch (error) {
        console.log(error);
        
    }
}

module.exports={connectDB}