const express = require("express");
const playerModel = require("../models/usermodel");
const router = express.Router();

// save the player on mongo
router.post("/", async (req, res) => {
  try {
    const data = req.body;
    const createUser =  new playerModel(data);
    const saveTHeData = await createUser.save();
    console.log("user saved successfully");
    res.status(200).json({ messgae: "User Saved Successfully..", saveTHeData });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error..",error });
  }
});

//get the user
router.get("/", async (req, res) => {
  try {
    const response = await playerModel.find();
    console.log("data fetched");
    res.status(200).json({ message: "user fetched successfully", response });
  } catch (error) {
    res.status(500).json({ message: "internal server error.." });
  }
});

module.exports = router;
