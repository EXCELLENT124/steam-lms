 const express = require("express");
const router = express.Router();
const Document = require("../models/Document");

// GET all documents
router.get("/", async (req,res)=>{
  try{
    const docs = await Document.find().sort({createdAt:-1});
    res.json(docs);
  }catch(err){
    console.error(err);
    res.status(500).json({msg:"Server error"});
  }
});

// POST a new document (already existing in your code)
router.post("/", async (req,res)=>{
  // Your upload handling here
});

// DELETE document by id
router.delete("/:id", async (req,res)=>{
  try{
    const deleted = await Document.findByIdAndDelete(req.params.id);
    if(!deleted) return res.status(404).json({msg:"Document not found"});
    res.json({msg:"Document deleted successfully"});
  }catch(err){
    console.error(err);
    res.status(500).json({msg:"Server error"});
  }
});

module.exports = router;
