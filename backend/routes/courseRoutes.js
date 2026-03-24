const express = require("express");
const router = express.Router();
const Course = require("../models/Course");

router.get("/", async (req, res) => {
    const courses = await Course.find();
    res.json(courses);
});

router.post("/", async (req, res) => {
    const data = new Course(req.body);
    await data.save();
    res.json(data);
})

// http://localhost:3000/api/course/69c0f0f49f3bbc2f4d62835f
router.delete("/:id", async (req, res) => {
    await Course.findByIdAndDelete(req.params.id);
    res.json({ message: "Course Deleted" });
});

router.put("/:id", async (req, res) => {
    const updatedCourse = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedCourse);
})

module.exports = router;