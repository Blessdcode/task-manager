/* eslint-disable react/prop-types */
import { useState } from "react";
import { useDispatch } from "react-redux";
// import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "react-toastify";

import { axiosInstance } from "@/lib/axios";
import { ServerApi } from "@/api/serverApi";
import FormInput from "@/components/form.input";
import Button from "../components/button";
import { createTask } from "../store/tasks/tasks.action";

const initialFormData = {
  title: "",
  description: "",
  status: "active",
  dueDate: "",
  priority: "",
  // image: null,
};

const AddTaskModal = ({ isOpen, onClose, onSubmit }) => {
  // const navigate = useNavigate();
  const dispatch = useDispatch();
  const [formData, setFormData] = useState(initialFormData);
  const { title, description, dueDate, priority } = formData;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData((prev) => ({ ...prev, image: file }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axiosInstance.post(
        ServerApi.createTasks.url,
        formData
      );
      toast("Task created successfully");
      setFormData(initialFormData);
      onSubmit(formData);
      onClose();
      dispatch(createTask(response.data));
      console.log("Task created successfully", response.data);
    } catch (error) {
      console.log(error.message, "Error");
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
          />

          {/* Priority */}
          <div>
            <label className="block text-sm font-medium mb-2">Priority</label>
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <input
                  type="radio"
                  id="priority-high"
                  name="priority"
                  value="high"
                  checked={priority === "high"}
                  onChange={handleChange}
                  className="hidden"
                />
                <label
                  htmlFor="priority-high"
                  className={`cursor-pointer px-4 py-2 border rounded ${
                    priority === "high"
                      ? "bg-green text-white"
                      : "bg-gray-200 text-gray-700"
                  }`}>
                  High
                </label>
              </div>
              <div className="flex items-center">
                <input
                  type="radio"
                  id="priority-medium"
                  name="priority"
                  value="medium"
                  checked={priority === "medium"}
                  onChange={handleChange}
                  className="hidden"
                />
                <label
                  htmlFor="priority-medium"
                  className={`cursor-pointer px-4 py-2 border rounded ${
                    priority === "medium"
                      ? "bg-blue text-white"
                      : "bg-gray-200 text-gray-700"
                  }`}>
                  Medium
                </label>
              </div>
              <div className="flex items-center">
                <input
                  type="radio"
                  id="priority-low"
                  name="priority"
                  value="low"
                  checked={priority === "low"}
                  onChange={handleChange}
                  className="hidden"
                />
                <label
                  htmlFor="priority-low"
                  className={`cursor-pointer px-4 py-2 border rounded ${
                    priority === "low"
                      ? "bg-cta text-white"
                      : "bg-gray-200 text-gray-700"
                  }`}>
                  Low
                </label>
              </div>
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
