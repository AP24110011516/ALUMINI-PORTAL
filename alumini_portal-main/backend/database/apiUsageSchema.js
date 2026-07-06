import mongoose from "mongoose";

const apiUsageSchema = new mongoose.Schema({
  count: {
    type: Number,
    default: 0,
  },
  lastReset: {
    type: Date,
    default: Date.now,
  },
});

const ApiUsage = mongoose.model("ApiUsage", apiUsageSchema);

export default ApiUsage;
