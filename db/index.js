const debug = require("debug")("App");
const mongoose = require("mongoose");

let onEventAction;
mongoose.set("strictQuery", false);
mongoose.set("strictPopulate", false);
mongoose.connect("mongodb://127.0.0.1/react-test", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const db = mongoose.connection;

db.on("error", console.error.bind(console, "mongoDB connection error:"));

db.once("open", async function () {
  // we're connected!
  debug("successfully connect to mongoDB");
});

db.on("disconnected", () => {
  if (onEventAction) {
    onEventAction.runAction("DBConnectionListener", "Disconnected");
  }
});
module.exports = { db };
