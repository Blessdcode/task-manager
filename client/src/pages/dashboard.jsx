/* eslint-disable no-unused-vars */

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useGetUserInfo } from "../hooks/get-user-info";
import TasksLayout from "@/layout/tasks.layout";
import { useTaskContext } from "../context/task.Context";

import TasksStatus from "@/layout/tasks.status";
import { wave } from "../assets";
import { layout } from "../styles";

const Dashboard = () => {
  const { username } = useGetUserInfo();
  const { getTasks, tasks } = useTaskContext();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    getTasks();
    setLoading(false);
  }, []);

  const visibleTasks = tasks
    .slice()
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 4);

  return (
    <motion.div
      className="flex-1 min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -100 }}
      transition={{ duration: 0.5, ease: "easeOut" }}>
      
      {/* Enhanced Header Section */}
      <div className="relative p-6 mt-8">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-100/50 to-purple-100/50 rounded-3xl blur-3xl"></div>
        <div className="relative flex items-center justify-between">
          <motion.div 
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}>
            <h1 className="text-4xl font-bold text-transparent bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text">
              Welcome back, 
              <span className="ml-2 text-transparent bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text">
                {username}
              </span>
            </h1>
            <motion.img 
              src={wave} 
              alt="wave hand" 
              className="w-8 h-8"
              animate={{ rotate: [0, 15, -15, 15, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            />
          </motion.div>
          
          {/* Quick Stats */}
          <motion.div 
            className="items-center hidden gap-4 md:flex"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}>
            <div className="px-4 py-2 border shadow-lg bg-white/80 backdrop-blur-sm rounded-2xl border-white/20">
              <span className="text-sm text-gray-500">Total Tasks</span>
              <p className="text-2xl font-bold text-gray-800">{tasks.length}</p>
            </div>
            <div className="px-4 py-2 border shadow-lg bg-white/80 backdrop-blur-sm rounded-2xl border-white/20">
              <span className="text-sm text-gray-500">Recent</span>
              <p className="text-2xl font-bold text-pink-600">{visibleTasks.length}</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Enhanced Main Content */}
      <div className={`px-6 pb-8 ${layout.section} justify-between gap-8`}>
        {/* Enhanced Task List */}
        <motion.div 
          className="w-full lg:w-2/3 xl:w-1/2"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}>
          
          <div className="mb-6">
            <h2 className="mb-2 text-2xl font-bold text-gray-800">Recent Tasks</h2>
            <p className="text-gray-600">Your most recent tasks and updates</p>
          </div>
          
          <div className="p-6 border shadow-lg bg-white/60 backdrop-blur-sm rounded-3xl border-white/20">
            <div className="max-h-[70vh] overflow-y-auto space-y-4 custom-scrollbar">
              {loading ? (
                // Enhanced Loading State
                <div className="space-y-4">
                  {[...Array(3)].map((_, index) => (
                    <div key={index} className="animate-pulse">
                      <div className="h-32 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 rounded-2xl bg-size-200 animate-shimmer"></div>
                    </div>
                  ))}
                </div>
              ) : visibleTasks.length > 0 ? (
                <motion.div className="space-y-4">
                  {visibleTasks.map((task, index) => (
                    <motion.div
                      key={task._id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}>
                      <TasksLayout task={task} />
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                // Enhanced Empty State
                <motion.div 
                  className="flex flex-col items-center justify-center py-16"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}>
                  <div className="flex items-center justify-center w-24 h-24 mb-4 rounded-full bg-gradient-to-br from-pink-100 to-purple-100">
                    <svg className="w-12 h-12 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
                    </svg>
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-gray-700">No tasks yet</h3>
                  <p className="max-w-sm text-center text-gray-500">
                    Start by creating your first task to organize your work and boost productivity.
                  </p>
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>
        
        {/* Enhanced Task Status */}
        <motion.div 
          className="w-full lg:w-1/3 xl:w-1/2"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}>
          <TasksStatus />
        </motion.div>
      </div>

      {/* Custom Styles for Scrollbar */}
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.05);
          border-radius: 10px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #ec4899, #8b5cf6);
          border-radius: 10px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #db2777, #7c3aed);
        }
        
        .animate-shimmer {
          background-size: 200% 100%;
          animation: shimmer 1.5s infinite;
        }
        
        @keyframes shimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }
      `}</style>
    </motion.div>
  );
};

export default Dashboard;