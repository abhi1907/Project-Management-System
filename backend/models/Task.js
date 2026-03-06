const mongoose = require("mongoose")

const taskSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true
    },

    description: {
        type: String
    },

    status: {
        type: String,
        enum: ["todo", "in-progress", "completed"],
        default: "todo"
    },

    priority: {
        type: String,
        enum: ["low", "medium", "high"],
        default: "medium"
    },

    dueDate: {
        type: Date
    },

    projectId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Project"
    }
},
    { timestamps: true }
);

taskSchema.index({title:1, projectId:1}, {unique:true});

module.exports = mongoose.model("Task", taskSchema)