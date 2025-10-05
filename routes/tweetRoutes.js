const express = require("express");
const authenticateToken = require("../middleware/authMiddleware");
const router = express.Router();
const { TweetModel } = require("../schemas/models");

router.get("/", authenticateToken, async (req, res) => {
  try {
    const user = req.user.id;
    const { skip = 0, limit = 10, query = {} } = req.query;
    const list = await TweetModel.find({ ...query, user })
      .populate({
        path: "user",
        select: "id firstName lastName username isActive",
      })
      .skip(skip * limit)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await TweetModel.countDocuments({ ...query, user });

    res.json({ list, total });
  } catch (error) {
    console.log("error", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.get("/:id", authenticateToken, async (req, res) => {
  try {
    const tweetId = req.params.id;
    const user = req.user.id;
    const existingTweet = await TweetModel.findById({
      _id: tweetId,
      user,
    }).populate({
      path: "user",
      select: "id firstName lastName username isActive",
    });
    if (!existingTweet) {
      return res.status(404).json({ message: "Tweet not found" });
    }
    res.json(existingTweet);
  } catch (error) {
    console.log("error", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.post("/", authenticateToken, async (req, res) => {
  try {
    const { description } = req.body;
    const tweet = await TweetModel.create({
      description,
      user: req.user.id,
    });
    res.status(201).json(tweet);
  } catch (error) {
    console.log("error", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.put("/:id", authenticateToken, async (req, res) => {
  try {
    const { description } = req.body;
    const tweetId = req.params.id;
    const user = req.user.id;
    const updatedTweet = await TweetModel.updateOne(
      { _id: tweetId, user },
      {
        description,
        updatedAt: Date.now(),
      }
    );

    res.json(updatedTweet);
  } catch (error) {
    console.log("error", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.delete("/:id", authenticateToken, async (req, res) => {
  try {
    const tweetId = req.params.id;
    const user = req.user.id;
    await TweetModel.deleteOne({ _id: tweetId, user });
    res.status(204).send();
  } catch (error) {
    console.log("error", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

module.exports = router;
