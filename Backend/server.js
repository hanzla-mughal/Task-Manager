require("dotenv").config()
const express=require("express")
const cors=require('cors')
const morgan=require('morgan')
const connectDB=require('./config/db')
const routes=require("./routes/auth")
const taskRouter=require('./routes/task')
const app=express()
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cors())
app.use(morgan("dev"))
  app.use("/api/auth", routes);
   app.use("/api/task", taskRouter);

connectDB()

app.use((err,req,res,next)=>{
    res.status(500).json({message:err.message})
})
const PORT=process.env.PORT||5000
app.listen(PORT,()=>{
        console.log(`Server Running on port ${PORT}`);
})