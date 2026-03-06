const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    createProject,
    getProjects,
    getProjectsById,
    updateProject,
    deleteProject
} = require("../controllers/projectController");

router.post("/",authMiddleware, createProject);
router.get("/",authMiddleware,getProjects);
router.get("/:id",authMiddleware, getProjectsById);
router.put("/:id",authMiddleware, updateProject);
router.delete("/:id",authMiddleware, deleteProject);

module.exports = router;