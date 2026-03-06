const Project = require("../models/Project");

//Create Project
exports.createProject = async (req, res) => {
    try {
        const project = await Project.create({
            projectName: req.body.projectName,
            description: req.body.description,
            createdBy: req.user.id

        });

        res.status(201).json(project);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};

//Get all projects

// Get all projects
exports.getProjects = async (req, res) => {

  try {

    const projects = await Project.find({
      createdBy: req.user.id
    });

    res.json(projects);

  } catch (error) {

    res.status(500).json({ message: "Server error" });

  }

};


//Get Single project
exports.getProjectsById = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);

        if (!project) {
            return res.status(404).json({ message: "Project not found" })
        }

        res.json(project);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};

//Update project
exports.updateProject = async (req, res) => {
    try {
        const project = await Project.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!project) {
            return res.status(404).json({
                message: "Project not found"
            })
        }


        res.json({
            message: "Project updated successfully",
            project
        });

    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};

//Delete project

exports.deleteProject = async (req, res) => {
    try {

        const project = await Project.findByIdAndDelete(req.params.id);

        if (!project) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        res.json({
            message: "Project deleted successfully"
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Server error"
        });

    }
};