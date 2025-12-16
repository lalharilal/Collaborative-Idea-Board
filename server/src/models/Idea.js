import mongoose from "mongoose";

const commentSchema = new mongoose.Schema(
  {
    authorName: { type: String, default: "Anonymous" },
    message: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

const voteSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    value: { type: Number, enum: [1, -1], required: true },
  },
  { _id: false }
);

const ideaSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    authorName: { type: String, default: "Anonymous" },
    status: {
      type: String,
      enum: ["pending", "approved", "archived"],
      default: "pending",
    },
    tags: { type: [String], default: [] },
    votes: { type: [voteSchema], default: [] },
    comments: { type: [commentSchema], default: [] },
  },
  { timestamps: true }
);

ideaSchema.virtual("score").get(function score() {
  return this.votes.reduce((sum, vote) => sum + vote.value, 0);
});

ideaSchema.set("toJSON", { virtuals: true });
ideaSchema.set("toObject", { virtuals: true });

export const Idea = mongoose.model("Idea", ideaSchema);

