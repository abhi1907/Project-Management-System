const mongoose = require("mongoose")

const ProjectSchema = new mongoose.Schema(
    {
    projectName:{
        type:String,
        required:true
    },

    description:{
        type:String,
        required:true
    },

    createdBy:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User"
    },

    createdAt:{
        type: Date,
        default:Date.now
    }

})

module.exports= mongoose.model("Project",ProjectSchema)