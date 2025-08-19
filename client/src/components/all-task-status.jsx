/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { useTaskContext } from "../context/task.Context";

import StatusChart from "./StatusChart";

const AllStatusCharts = () => {
  const { getTasks, tasks } = useTaskContext();
  const [animationDelay, setAnimationDelay] = useState(0);

  useEffect(() => {
    getTasks(); 
  }, []);

  // Extract unique statuses dynamically from tasks
  const taskStatuses = [...new Set(tasks.map((task) => task.taskStatus))];
  const totalTasks = tasks.length;

  // Calculate percentages for each status
  const percentages = taskStatuses.reduce((acc, status) => {
    const count = tasks.filter((task) => task.taskStatus === status).length;
    acc[status] = ((count / totalTasks) * 100).toFixed(0);
    return acc;
  }, {});

  // Calculate counts for each status
  const counts = taskStatuses.reduce((acc, status) => {
    acc[status] = tasks.filter((task) => task.taskStatus === status).length;
    return acc;
  }, {});

  // Enhanced status configurations with gradients and animations
  const statusConfigs = {
    "completed": {
      gradient: "from-emerald-500 to-green-500",
      bgGradient: "from-emerald-50 to-green-50",
      shadowColor: "shadow-emerald-200",
      icon: "✓",
      lightColor: "bg-emerald-100",
      darkColor: "bg-emerald-500",
      textColor: "text-emerald-700",
      borderColor: "border-emerald-200"
    },
    "in progress": {
      gradient: "from-blue-500 to-indigo-500",
      bgGradient: "from-blue-50 to-indigo-50",
      shadowColor: "shadow-blue-200",
      icon: "⟳",
      lightColor: "bg-blue-100",
      darkColor: "bg-blue-500",
      textColor: "text-blue-700",
      borderColor: "border-blue-200"
    },
    "not started": {
      gradient: "from-orange-500 to-red-500",
      bgGradient: "from-orange-50 to-red-50",
      shadowColor: "shadow-orange-200",
      icon: "⧗",
      lightColor: "bg-orange-100",
      darkColor: "bg-orange-500",
      textColor: "text-orange-700",
      borderColor: "border-orange-200"
    },
    "default": {
      gradient: "from-gray-400 to-gray-500",
      bgGradient: "from-gray-50 to-slate-50",
      shadowColor: "shadow-gray-200",
      icon: "○",
      lightColor: "bg-gray-100",
      darkColor: "bg-gray-500",
      textColor: "text-gray-700",
      borderColor: "border-gray-200"
    }
  };

  const getStatusConfig = (status) => {
    return statusConfigs[status] || statusConfigs.default;
  };

  // Show placeholder when no tasks
  if (totalTasks === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <div className="flex items-center justify-center w-20 h-20 mb-4 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 animate-pulse">
          <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
          </svg>
        </div>
        <h3 className="mb-2 text-lg font-semibold text-gray-600">No Data Available</h3>
        <p className="text-sm text-center text-gray-500">Add some tasks to see analytics</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="p-4 border border-purple-100 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl">
          <div className="text-center">
            <div className="text-3xl font-bold text-transparent bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text">
              {totalTasks}
            </div>
            <div className="text-sm font-medium text-gray-600">Total Tasks</div>
          </div>
        </div>
        <div className="p-4 border border-blue-100 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl">
          <div className="text-center">
            <div className="text-3xl font-bold text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text">
              {taskStatuses.length}
            </div>
            <div className="text-sm font-medium text-gray-600">Categories</div>
          </div>
        </div>
      </div>

      {/* Enhanced Status Cards */}
      <div className="space-y-4">
        {taskStatuses.map((status, index) => {
          const config = getStatusConfig(status);
          const percentage = percentages[status];
          const count = counts[status];

          return (
            <div 
              key={status} 
              className={`relative group transition-all duration-500 hover:-translate-y-1`}
              style={{ animationDelay: `${index * 150}ms` }}>
              
              {/* Background Effects */}
              <div className={`absolute inset-0 bg-gradient-to-r ${config.bgGradient} rounded-2xl blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500`}></div>
              
              <div className={`relative bg-white rounded-2xl border-2 ${config.borderColor} p-6 shadow-lg ${config.shadowColor} hover:shadow-xl transition-all duration-300 overflow-hidden`}>
                
                {/* Status Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 bg-gradient-to-br ${config.gradient} rounded-xl flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300`}>
                      <span className="text-lg font-bold text-white">{config.icon}</span>
                    </div>
                    <div>
                      <h4 className={`text-lg font-bold capitalize ${config.textColor}`}>
                        {status}
                      </h4>
                      <p className="text-sm text-gray-500">
                        {count} task{count !== 1 ? 's' : ''}
                      </p>
                    </div>
                  </div>
                  
                  {/* Percentage Badge */}
                  <div className={`bg-gradient-to-r ${config.gradient} text-white px-4 py-2 rounded-full font-bold text-lg shadow-md`}>
                    {percentage}%
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="relative">
                  <div className={`w-full h-3 ${config.lightColor} rounded-full overflow-hidden`}>
                    <div 
                      className={`h-full bg-gradient-to-r ${config.gradient} rounded-full transition-all duration-1000 ease-out shadow-inner`}
                      style={{ 
                        width: `${percentage}%`,
                        animationDelay: `${index * 200}ms`
                      }}>
                    </div>
                  </div>
                  
                  {/* Animated shine effect */}
                  <div className="absolute inset-0 transform -skew-x-12 rounded-full bg-gradient-to-r from-transparent via-white to-transparent opacity-20 animate-pulse"></div>
                </div>

                {/* Chart Component */}
                <div className="mt-6">
                  <StatusChart
                    status={status}
                    tasks={tasks}
                    percentage={percentage}
                  />
                </div>

                {/* Decorative corner */}
                <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl ${config.bgGradient} rounded-bl-full opacity-50 transform translate-x-6 -translate-y-6`}></div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Custom Animation Styles */}
      <style jsx>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-slide-in {
          animation: slideInUp 0.6s ease-out forwards;
        }
        
        @keyframes shimmer {
          0% { transform: translateX(-100%) skewX(-12deg); }
          100% { transform: translateX(200%) skewX(-12deg); }
        }
        
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </div>
  );
};

export default AllStatusCharts;