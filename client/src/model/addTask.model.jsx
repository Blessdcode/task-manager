/* eslint-disable react/prop-types */
import { useState } from "react";
import { useDispatch } from "react-redux";
import { motion } from "framer-motion";
import { toast } from "react-toastify";

import { apiCreateTask } from "../store/tasks/tasks.action";
import FormInput from "@/components/form.input";
import Button from "../components/button";

const initialFormData = {
  title: "",
  description: "",
  status: "active",
  dueDate: "",
  priority: "",
  image: null,
};

const AddTaskModal = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();

  const [formData, setFormData] = useState(initialFormData);
  const { title, description, dueDate, priority } = formData;

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Handle file uploads
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData((prev) => ({ ...prev, image: file }));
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
      const taskData = { ...formData };
      dispatch(apiCreateTask(taskData)); 
      toast.success("Task created successfully");
      setFormData(initialFormData); 
      onClose(); 
    } catch (error) {
      toast.error("Failed to create task");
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
        <h2 className="text-xl text-cta font-bold mb-2">Add New Task</h2>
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

          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="image">
              Upload Image
            </label>
            <input
              type="file"
              id="image"
              name="image"
              onChange={handleFileChange}
              className="w-full border rounded px-3 py-2"
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-200 text-gray-700 px-4 py-2 rounded">
              Cancel
            </button>
            <Button
              type="submit"
              className="bg-blue-500 text-white px-4 py-2 rounded">
              Add Task
            </Button>
          </div>
        </form>
      </div>
    </motion.div>
  );
};

export default AddTaskModal;
