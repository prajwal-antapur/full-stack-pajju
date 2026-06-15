const Notes=require("../models/notebook")

const createnotebook = async (req,res) => {
 try {
    const{heading,author,content}=req.body
    const response= await Notes.create({heading,author,content})
    res.status(200).json({
      message:"Notebook created succesfull",
      response
    })

   

  } catch (error) {
  res.status(401).send(error.message)
  }
}


const gettallnotebooks=async (req,res)=> {
 try {
      const notesindb=await Notes.find()
      res.send(notesindb)
 } catch (error) {
  res.status(401).send(error.message)
 }
}
const updatenotebook = async (req,res) => {
  const id=req.params.id
  const {heading,content,author}=req.body
  const response = await Notes.findByIdAndUpdate({_id:id},{heading,author,content},{new:true})  
  if(!response){
    throw new Error("Notes is not found");
    
  }
  res.send(response)
}
const deletenotebook = async (req,res) => {
  const id=req.params.id
  const response=await Notes.findByIdAndDelete({_id:id})
  if(!response){
    throw new Error("Book not found");
    
  }
  res.send("Notes is succesfull deleted");
}

module.exports={createnotebook,gettallnotebooks,updatenotebook,deletenotebook}