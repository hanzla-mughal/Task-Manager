const express = require("express");
const mongoose = require("../models/task");
const authenticateJWT = require("../middleware/auth");
const router = express.Router();
const Task = require("../models/task");
//GET ALL
router.get("/", authenticateJWT, async (req, res) => {
  try {
    const get = await Task.find({ user: req.user.userId });
    res.status(200).json({ message: "All Tasks Fetch", task: get });
  } catch (err) {
    console.log(err.message);
    return res.status(500).json({ message: err.message });
  }
}); 
//GET by ID
router.get("/:id", authenticateJWT, async (req, res) => {
  try {
    const userID = req.user.userId;
    const ID = req.params.id;
    const find = await Task.findById(ID);
    if (!find) {
      return res.status(404).json({ message: "Task Not found" });
    }
    if (find.user.toString() !== userID) {
      return res
        .status(403)
        .json({ message: "You are not able to view this task" });
    }
    res.status(200).json({ message: "Your task", task: find });
  } catch (err) {
    console.log(err.message);
    return res.status(500).json({ message: err.message });
  }
});
//Create Task
router.post("/", authenticateJWT, async (req, res) => {
  try {
    const { title, description, status, priority, date } = req.body;
    const user = req.user.userId;
    const task = await Task.create({
      title,
      description,
      status,
      priority,
      date,
      user,
    });

    res.status(201).json({ message: "Task Created", task: task });
  } catch (err) {
    console.log(err.message);
    return res.status(500).json({ message: err.message });
  }
});
//Update
router.put("/:id", authenticateJWT, async (req, res) => {
  try {
    const userID = req.user.userId;
    const ID = req.params.id;
    const { title, description, status, priority, date } = req.body;
    const post = await Task.findById(ID);
    if (!post) {
      return res.status(404).json({ message: "Task Not found" });
    }
    if (post.user.toString() !== userID) {
      return res
        .status(403)
        .json({ message: "You are not able to Update this task" });
    }
    const update = await Task.findByIdAndUpdate(
      ID,
      {
        title,
        description,
        status,
        priority,
        date,
      },
      {
        new: true,
      },
    );
    console.log("Task user:", post.user.toString());
    console.log("JWT userId:", userID);
    res.status(200).json({ message: "Task Updated", task: update });
  } catch (err) {
    console.log(err.message);
    return res.status(500).json({ message: err.message });
  }
});
//DELETE
router.delete("/:id", authenticateJWT, async (req, res) => {
  try {
    const ID = req.params.id;
    const userID = req.user.userId;
    const post = await Task.findById(ID);
    if (!post) {
      return res.status(404).json({ message: "Task Not found" });
    }
    if (post.user.toString() !== userID) {
      return res
        .status(403)
        .json({ message: "You are not able to delete this task" });
    }
    const del = await Task.findByIdAndDelete(ID);
    res.status(200).json({ message: "Task deleted successfully" });
  } catch (err) {
    console.log(err.message);
    return res.status(500).json({ message: err.message });
  }
});
module.exports = router;
