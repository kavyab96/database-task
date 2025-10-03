const express = require('express');
const app =express();
const postRoutes = require("./src/routes/postRoutes");

const { connectDB } = require('./src/config/db');

const PORT =3000  
connectDB()

//middleware to parse JSON bodies   
app.use(express.json());


app.use('/api/posts',postRoutes);



//start server
app.listen(PORT,()=>{
    console.log(`server running on http://localhost:${PORT}`);    
})

