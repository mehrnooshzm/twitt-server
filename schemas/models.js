const mongoose = require("mongoose");
const { user } = require("./user");
const { tweet } = require("./tweet");
const UserModel = mongoose.model("user", user);
const TweetModel = mongoose.model("tweet", tweet);

module.exports = { UserModel, TweetModel };
