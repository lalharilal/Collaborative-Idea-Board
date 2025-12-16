import { Idea } from "../models/Idea.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const requireAdmin = (req) => {
  const provided = req.headers["x-admin-key"];
  if (!provided || provided !== process.env.ADMIN_KEY) {
    const error = new Error("Admin access required");
    error.status = 401;
    throw error;
  }
};

export const createIdea = asyncHandler(async (req, res) => {
  const { title, description, authorName = "Anonymous", tags = [] } = req.body;
  if (!title || !description) {
    return res.status(400).json({ message: "Title and description are required" });
  }
  const idea = await Idea.create({ title, description, authorName, tags });
  res.status(201).json(idea);
});

export const listIdeas = asyncHandler(async (req, res) => {
  const { sort = "recent", status } = req.query;
  const query = status ? { status } : {};
  let sortBy;
  switch (sort) {
    case "top":
      sortBy = { score: -1, createdAt: -1 };
      break;
    case "active":
      sortBy = { updatedAt: -1 };
      break;
    default:
      sortBy = { createdAt: -1 };
  }

  // Aggregate to sort by score when requested
  const pipeline = [
    { $match: query },
    {
      $addFields: {
        score: { $sum: "$votes.value" },
        upVotes: {
          $size: {
            $filter: {
              input: "$votes",
              as: "v",
              cond: { $eq: ["$$v.value", 1] },
            },
          },
        },
        downVotes: {
          $size: {
            $filter: {
              input: "$votes",
              as: "v",
              cond: { $eq: ["$$v.value", -1] },
            },
          },
        },
      },
    },
    { $sort: sortBy },
  ];

  const ideas = await Idea.aggregate(pipeline);
  res.json(ideas);
});

export const getIdea = asyncHandler(async (req, res) => {
  const idea = await Idea.findById(req.params.id);
  if (!idea) {
    return res.status(404).json({ message: "Idea not found" });
  }
  res.json(idea);
});

export const voteIdea = asyncHandler(async (req, res) => {
  const { value, userId } = req.body;
  if (![1, -1].includes(value) || !userId) {
    return res.status(400).json({ message: "value must be 1 or -1 and userId is required" });
  }

  const idea = await Idea.findById(req.params.id);
  if (!idea) {
    return res.status(404).json({ message: "Idea not found" });
  }

  const existing = idea.votes.find((v) => v.userId === userId);
  if (existing) {
    existing.value = value;
  } else {
    idea.votes.push({ userId, value });
  }
  await idea.save();
  res.json(idea);
});

export const addComment = asyncHandler(async (req, res) => {
  const { authorName = "Anonymous", message } = req.body;
  if (!message) {
    return res.status(400).json({ message: "message is required" });
  }
  const idea = await Idea.findById(req.params.id);
  if (!idea) {
    return res.status(404).json({ message: "Idea not found" });
  }
  idea.comments.push({ authorName, message });
  await idea.save();
  res.status(201).json(idea);
});

export const updateStatus = asyncHandler(async (req, res) => {
  requireAdmin(req);
  const { status } = req.body;
  if (!["pending", "approved", "archived"].includes(status)) {
    return res.status(400).json({ message: "Invalid status" });
  }
  const idea = await Idea.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true }
  );
  if (!idea) {
    return res.status(404).json({ message: "Idea not found" });
  }
  res.json(idea);
});

export const deleteIdea = asyncHandler(async (req, res) => {
  requireAdmin(req);
  const idea = await Idea.findByIdAndDelete(req.params.id);
  if (!idea) {
    return res.status(404).json({ message: "Idea not found" });
  }
  res.json({ message: "Idea removed" });
});

export const analyticsSummary = asyncHandler(async (_req, res) => {
  const [totals, topIdeas, recentActivity] = await Promise.all([
    Idea.aggregate([
      {
        $group: {
          _id: null,
          ideas: { $sum: 1 },
          comments: { $sum: { $size: "$comments" } },
          votes: { $sum: { $size: "$votes" } },
        },
      },
    ]),
    Idea.aggregate([
      {
        $addFields: {
          score: { $sum: "$votes.value" },
        },
      },
      { $sort: { score: -1 } },
      { $limit: 5 },
    ]),
    Idea.find().sort({ updatedAt: -1 }).limit(10).lean(),
  ]);

  res.json({
    totals: totals[0] || { ideas: 0, comments: 0, votes: 0 },
    topIdeas,
    recentActivity,
  });
});

