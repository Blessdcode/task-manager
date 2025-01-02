/* eslint-disable react/prop-types */
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";

import { useTaskContext } from "../context/task.Context";
import FormInput from "@/components/form.input";
import Button from "../components/button";

const initialFormData = {
  title: "",
  description: "",
  status: "active",
  taskStatus: "not started",
  dueDate: "",
  priority: "",
};

const EditTaskModel = ({ isOpen, onClose, task }) => {
  const {  updateTask, tasks } = useTaskContext();

  const [formData, setFormData] = useState(initialFormData);
  const { _id, title, description, dueDate, priority, taskStatus } = formData;

 useEffect(() => {
    if (task) {
      setFormData(task); 
    }
  }, [task]);
    
  // Handle form input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Validate the form before submission
  const validateForm = () => {
    if (!title || title.trim() === "") {
      toast.error("Title is required");
      return false;
    }
    if (!description || description.trim() === "") {
      toast.error("Description is required");
      return false;
    }
    if (!dueDate) {
      toast.error("Due Date is required");
      return false;
    }
    if (!priority) {
      toast.error("Priority is required");
      return false;
    }
    return true;
  };

  // Submit the form
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      await updateTask({ _id, ...formData });
      setFormData(initialFormData);
      console.log("updated task", task);
      console.log("updated task", formData);
      onClose();
    } catch (error) {
      console.error("Error creating task:", error.message);
    }
    };
   

  if (!isOpen) return null;

  return (
    <motion.div
      className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}>
      <div className="bg-white rounded-lg p-6 w-full md:max-w-[960px] mx-auto shadow-lg">
        <h2 className="text-xl text-cta font-bold mb-2">Edit Task</h2>
        <div className="max-w-12 h-1 bg-cta mb-4"></div>
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          {/* Title */}
          <FormInput
            label="Title"
            name="title"
            value={title}
            onChange={handleChange}
            required
          />

          {/* Due Date */}
          <FormInput
            label="Due Date"
            type="date"
            name="dueDate"
            value={dueDate}
            onChange={handleChange}
            required
          />

          {/* Priority */}
          <div>
            <label className="block text-sm font-medium mb-2">Priority</label>
            <div className="flex items-center space-x-4">
              {["high", "medium", "low"].map((level) => (
                <div key={level} className="flex items-center">
                  <input
                    type="radio"
                    id={`priority-${level}`}
                    name="priority"
                    value={level}
                    checked={priority === level}
                    onChange={handleChange}
                    className="hidden"
                  />
                  <label
                    htmlFor={`priority-${level}`}
                    className={`cursor-pointer px-4 py-2 border rounded ${
                      priority === level
                        ? `bg-${
                            level === "high"
                              ? "green"
                              : level === "medium"
                              ? "blue"
                              : "cta"
                          } text-white`
                        : "bg-gray-200 text-gray-700"
                    }`}>
                    {level.charAt(0).toUpperCase() + level.slice(1)}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Description */}
          <FormInput
            label="Description"
            name="description"
            component="textarea"
            value={description}
            onChange={handleChange}
            rows={6}
            required
          />

          <div>
            <label className="block text-sm font-medium">Tasks Status</label>
            <select
              name="taskStatus"
              value={taskStatus}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded">
              <option value="">Select Status</option>
              <option value="completed">Completed</option>
              <option value="in progress">In Progress</option>
              <option value="no started">Not Started</option>
            </select>
          </div>

          <div className="flex justify-end space-x-4">
            <Button
              variant="danger"
              type="button"
              onClick={onClose}
              className="bg-gray-200 text-gray-700 px-4 py-2 rounded">
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-blue-500 text-white px-4 py-2 rounded">
              Update Task
            </Button>
          </div>
        </form>
      </div>
    </motion.div>
  );
};

export default EditTaskModel;
