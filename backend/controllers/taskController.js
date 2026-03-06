const Task = require("../models/Task");
const task = require("../models/Task");

//Create Task
exports.createTask = async (req, res) => {
    try {
        const {title, description, status, priority, dueDate,projectId} = req.body;

        //check duplicate task inside same project
        const existingTask = await Task.findOne({
            title,
            projectId
        });

        if(existingTask){
            return res.status(400).json({
                message: "Task already exists for this projectId"
            });
        }

        const task = await Task.create({
            title,
            description,
            status,
            priority,
            dueDate,
            projectId
        });

        res.status(201).json({
            message: "Task created successfully",
            task
        });
    } catch (error){
        console.error(error)

        res.status(500).json({
            message:"Server error"
        })
    }
}


//Get Tasks by Project (Pagination + Filter)

exports.getTasks = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 5;
        const skip = (page - 1) * limit;


        const filter = {
            projectId: req.params.projectId
        };

        if (req.query.status) {
            filter.status = req.query.status
        }

        const tasks = await Task.find(filter)
            .skip(skip)
            .limit(limit);

        res.json(tasks);
    } catch (error) {
        console.error(error);

        res.status(500).json({ message: "Server error" });
    }
};


//Update Task

exports.updateTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        res.json({
            message: "Task updated successfully",
            task
        });
    } catch (error) {
        res.status(500).json({ message: "Server error" })
    }

};

//Delete Task

exports.deleteTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            })
        }
        res.json({
            message: "Task deleted successfully"
        })
    } catch (error) {
        res.status(500).json({
            message: "Server error"
        })
    }
};