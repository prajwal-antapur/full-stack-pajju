const mongoose = require("mongoose")

const notesSchema=new mongoose.Schema({
  heading:{
    type:String,
    required:true,
    toUpperCase:true
  },
  author:{
    type:String,
    required:true
  },
  content:{
    type:String,
    required:true
  }
})
 


module.exports=mongoose.model("Notebook",notesSchema)