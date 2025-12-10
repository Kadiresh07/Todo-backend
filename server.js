const express =require("express")
const mongoose =require("mongoose")

const app =  express()

app.use(express.json()) 

// let todo = [];

const connectDB = async ()=>{
    try{
      const conn = await mongoose.connect
    }catch (error) {
    console.error("MongoDB connection failed:", error);
    process.exit(1);
  }
}

app.post("/todos",(req,res)=>{
    
    const{title,description}=req.body
    const newtodos = {
        id:todo.length + 1,
        title,
        description
    }

todo.push(newtodos) ;
    console.log(todo)
    res.status(201).json(newtodos)
})

app.get("/todos",(req,res)=> {
    res.json(todo) 
})
 

const port= 5300
app.listen (port,()=>{
    console.log("the srver is runing in the "+port)
})