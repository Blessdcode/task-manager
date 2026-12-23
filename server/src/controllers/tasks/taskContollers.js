import asyncHandler from "express-async-handler";
import TaskModel from "../../model/taskModel.js";
import ErrorResponse from "../../helpers/errorResponse.js";

const MAX_PAGE_SIZE = 100;

const isBlank = (value) => typeof value !== "string" || value.trim() === "";

// Loads a task and makes sure it belongs to the logged-in user
const findOwnTask = async (req) => {
  const task = await TaskModel.findById(req.params.id);

  if (!task) {
    throw new ErrorResponse("Task not found", 404);
  }

  if (task.user.toString() !== req.user._id.toString()) {
    throw new ErrorResponse("Not authorized to access this task", 403);
  }

  return task;
};

export const createTask = asyncHandler(async (req, res, next) => {
  const { title, description, dueDate, priority, taskStatus } = req.body;

  if (isBlank(title)) {
    return next(new ErrorResponse("Title is required", 400));
  }

  if (isBlank(description)) {
    return next(new ErrorResponse("Description is required", 400));
  }

  const task = await TaskModel.create({
    title,
    description,
    dueDate,
    priority,
    taskStatus,
    user: req.user._id,
  });

  res.status(201).json(task);
});

// Returns every task by default. Pass ?page and/or ?limit to paginate
// (newest first).
export const getTasks = asyncHandler(async (req, res) => {
  const filter = { user: req.user._id };
  const { page, limit } = req.query;

  if (page === undefined && limit === undefined) {
    const tasks = await TaskModel.find(filter);
    return res.status(200).json({ length: tasks.length, tasks });
  }

  const pageNumber = Math.max(parseInt(page, 10) || 1, 1);
  const pageSize = Math.min(
    Math.max(parseInt(limit, 10) || 20, 1),
    MAX_PAGE_SIZE
  );

  const [tasks, total] = await Promise.all([
    TaskModel.find(filter)
      .sort({ createdAt: -1, _id: -1 })
      .skip((pageNumber - 1) * pageSize)
      .limit(pageSize),
    TaskModel.countDocuments(filter),
  ]);

  res.status(200).json({
    length: tasks.length,
    total,
    page: pageNumber,
    pages: Math.ceil(total / pageSize),
    tasks,
  });
});

export const getTask = asyncHandler(async (req, res) => {
  const task = await findOwnTask(req);
  res.status(200).json(task);
});

export const updateTask = asyncHandler(async (req, res) => {
  const { title, description, dueDate, priority, status, taskStatus } =
    req.body;
  const task = await findOwnTask(req);

  task.title = title || task.title;
  task.description = description || task.description;
  task.dueDate = dueDate || task.dueDate;
  task.priority = priority || task.priority;
  task.status = status || task.status;
  task.taskStatus = taskStatus || task.taskStatus;

  await task.save();

  res.status(200).json(task);
});

export const deleteTask = asyncHandler(async (req, res) => {
  const task = await findOwnTask(req);
  await task.deleteOne();
  res.status(200).json({ message: "Task deleted successfully" });
});

export const deleteAllTasks = asyncHandler(async (req, res, next) => {
  const { deletedCount } = await TaskModel.deleteMany({ user: req.user._id });

  if (!deletedCount) {
    return next(new ErrorResponse("Task not found", 404));
  }

  res.status(200).json({ message: "All tasks deleted successfully" });
});
