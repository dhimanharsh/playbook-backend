const express = require("express");
const matchDetail = require("../models/matchDetail");
const router = express.Router();

// save the match on mongo
router.post("/", async (req, res) => {
  try {
    const data = req.body;
    const createMatch = new matchDetail(data);

    const saveTHeData = await createMatch.save();
    console.log("Match organized successfully");
    res.status(200).json({ messgae: "User Saved Successfully..", saveTHeData });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error.." });
  }
});
//get data from mongo
router.get("/", async (req, res) => {
  try {
    const response = await matchDetail.find();
    console.log("Data fetched successfullyy..");
    res.status(200).json({ response, message: "data fetched succcesfully.." });
  } catch (error) {
    res.status(504).json({ message: "internal server error.." });
  }
});

//get dattttta from sports type
router.get("/:sportType", async (req, res) => {
  try {
    const sportType = req.params.sportType;
    const data = await matchDetail.find({ sport: sportType });
    console.log("data fetched..");
    res.status(200).json({ data });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error.." });
  }
});
// to update match record
router.put("/:id", async (req, res) => {
  try {
    const player_id = req.params.id;
    const updatedPlaterData = req.body;
    const response = await matchDetail.findByIdAndUpdate(
      player_id,
      updatedPlaterData,
      {
        new: true,
        runValidators: true,
      }
    );
    if (!updatedPlaterData) {
      return res.status(400).json("no information found in the records");
    }
    console.log("data updated success");
    res.status(200).json("data updated successfullyy");
  } catch (err) {
    res.status(500).json({ err: "internal server error" });
  }
});

// to delete in record
router.delete("/:id", async (req, res) => {
  try {
    const player_id = req.params.id;
    // const deletePlaterData = req.body
    const response = await matchDetail.findOneAndDelete(player_id);
    if (!response) {
      return res.status(400).json("no information found in the records");
    }
    console.log("data deleted success");
    res.status(200).json("data deleted successfullyy");
  } catch (err) {
    res.status(500).json({ err: "internal server error" });
  }
});

module.exports = router;
