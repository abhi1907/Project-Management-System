const authMiddleware = require("../middleware/authMiddleware");
const express = require("express")
const router = express.Router()
const {
    createTask,
    getTasks,
    updateTask,
    deleteTask
} = require("../controllers/taskController")

router.post("/", authMiddleware, createTask);
router.get("/:projectId", getTasks);
router.put("/:id", authMiddleware, updateTask);
router.delete("/:id", authMiddleware, deleteTask);

module.exports = router;