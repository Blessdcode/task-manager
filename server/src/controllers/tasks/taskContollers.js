import asyncHandler from "express-async-handler";
import TaskModel from "../../model/taskModel.js";
import ErrorResponse from "../../helpers/errorResponse.js";

export const createTask = asyncHandler(async (req, res, next) => {
  try {
    const { title, description, dueDate, priority, taskStatus } = req.body;

    if (!title || title.trim() === "") {
      return next(new ErrorResponse("Title is required", 400));
    }

    if (!description || description.trim() === "") {
      return next(new ErrorResponse("Description is required", 400));
    }
    // create a task
    const task = await TaskModel.create({
      title,
      description,
      dueDate,
      priority,
      taskStatus,
      user: req.user._id,
    });

    return res.status(201).json(task);
  } catch (error) {
    console.log(error.message);
    return next(new ErrorResponse("Server error", 500));
  }
});

export const getTasks = asyncHandler(async (req, res, next) => {
  try {
    const userId = req.user._id;

    if (!userId) {
      return next(new ErrorResponse("User not found", 404));
    }

    const tasks = await TaskModel.find({ user: userId });
    return res.status(200).json({
      length: tasks.length,
      tasks,
    });
  } catch (error) {
    console.log(error.message);
    return next(new ErrorResponse("Server error", 500));
  }
});

export const getTask = asyncHandler(async (req, res, next) => {
  try {
    const userId = req.user._id;

    const { id } = req.params;
    if (!id) {
      return next(new ErrorResponse("Please provide an id", 404));
    }

    const task = await TaskModel.findById(id);

    if (!task) {
      return next(new ErrorResponse("Task not found", 404));
    }

    if (task.user.toString() !== userId.toString()) {
      return next(new ErrorResponse("Not authorized to access this task", 403));
    }

    return res.status(200).json(task);
  } catch (error) {
    console.log(error.message);
    return next(new ErrorResponse("Server error", 500));
  }
});

export const updateTask = asyncHandler(async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { id } = req.params;
    const { title, description, dueDate, priority, status, taskStatus } =
      req.body;

    if (!id) {
      return next(new ErrorResponse("Please provide an id", 404));
    }

    const task = await TaskModel.findById(id);

    if (!task) {
      return next(new ErrorResponse("Task not found", 404));
    }

    if (task.user.toString() !== userId.toString()) {
      return next(new ErrorResponse("Not authorized to access this task", 403));
    }

    task.title = title || task.title;
    task.description = description || task.description;
    task.dueDate = dueDate || task.dueDate;
    task.priority = priority || task.priority;
    task.status = status || task.status;
    task.taskStatus = taskStatus || task.taskStatus;

    await task.save();

    return res.status(200).json(task);
  } catch (error) {
    console.log(error.message, "error in updating task");
    return next(new ErrorResponse("Server error", 500));
  }
});

export const deleteTask = asyncHandler(async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { id } = req.params;

    const task = await TaskModel.findById(id);

    if (!task) {
      return next(new ErrorResponse("Task not found", 404));
    }
    if (task.user.toString() !== userId.toString()) {
      return next(new ErrorResponse("Not authorized to access this task", 403));
    }

    await TaskModel.findByIdAndDelete(id);
    return res.status(200).json({ message: "Task deleted successfully" });
  } catch(error) {
    console.log(error.message, "error in deleting task");
    return next(new ErrorResponse("Server error", 500));
  }
});

export const completeTask = asyncHandler(async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { id } = req.params;

    const task = await TaskModel.findById(id);

    if (!task) {
      return next(new ErrorResponse("Task not found", 404));
    }

    if (task.user.toString() !== userId.toString()) {
      return next(new ErrorResponse("Not authorized to access this task", 403));
    }

    task.completed = true;
    task.completedAt = Date.now();

    await task.save();
    return res.status(200).json(task);
  } catch (error) {
    console.log(error.message, "error in completing task");
    return next(new ErrorResponse("Server error", 500));
  }
});

export const deleteAllTasks = asyncHandler(async (req, res, next) => {
  try {
    const userId = req.user._id;

    const task = await TaskModel.find({ user: userId });

    if (!task.length) {
      return next(new ErrorResponse("Task not found", 404));
    }

  
    await TaskModel.deleteMany({ user: userId });

    return res.status(200).json({ message: "All tasks deleted successfully" });
  } catch (error) {
    console.log(error.message, "error in deleting all tasks");
    return next(new ErrorResponse("server error", 500));
  }
});
