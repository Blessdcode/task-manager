/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */

import CompletedStatus from "@/components/completed.status";
import { FaTasks } from '@/utils/icons'
import AllStatusCharts from "@/components/all-task-status";
import styles from "../styles";

const TasksStatus = () => {
  return (
    <div className="space-y-6">
      {/* Enhanced Main Status Card */}
      <div className="relative group">
        {/* Background gradient */}
        <div className="absolute inset-0 transition-all duration-500 bg-gradient-to-br from-pink-100/50 to-purple-100/50 rounded-3xl blur-xl group-hover:blur-2xl"></div>
        
        <div className="relative p-8 transition-all duration-500 border shadow-xl bg-white/80 backdrop-blur-sm rounded-3xl border-white/30 hover:shadow-2xl hover:-translate-y-1">
          {/* Header with icon */}
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 shadow-lg bg-gradient-to-br from-pink-500 to-rose-500 rounded-2xl">
              <FaTasks className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-transparent bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text">
                Task Analytics
              </h3>
              <p className="text-sm text-gray-500">Overview of your task progress</p>
            </div>
          </div>
          
          {/* Charts Container */}
          <div className="relative">
            <AllStatusCharts />
          </div>
          
          {/* Decorative elements */}
          <div className="absolute w-20 h-20 rounded-full top-4 right-4 bg-gradient-to-br from-pink-200/30 to-purple-200/30 blur-xl"></div>
          <div className="absolute w-16 h-16 rounded-full bottom-4 left-4 bg-gradient-to-br from-purple-200/30 to-blue-200/30 blur-xl"></div>
        </div>
      </div>

      {/* Enhanced Completed Tasks Card (Optional - uncommented if needed) */}
      <div className="relative transition-all duration-300 opacity-50 group hover:opacity-100">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-100/50 to-teal-100/50 rounded-3xl blur-xl"></div>
        
        <div className="relative overflow-hidden border shadow-lg bg-white/80 backdrop-blur-sm rounded-3xl border-white/30">
          {/* Header */}
          <div className="flex items-center gap-3 p-6 pb-4">
            <div className="p-2 shadow-md bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl">
              <FaTasks className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-transparent bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text">
                Completed Tasks
              </h3>
              <p className="text-xs text-gray-500">Recently finished work</p>
            </div>
          </div>
          
          {/* Content */}
          <div className="px-6 pb-6 max-h-[38vh] overflow-y-auto custom-scrollbar-small">
            {/* <CompletedStatus /> */}
            <div className="flex items-center justify-center py-8">
              <p className="text-sm text-gray-400">Feature coming soon...</p>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        .custom-scrollbar-small::-webkit-scrollbar {
          width: 4px;
        }
        
        .custom-scrollbar-small::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.05);
          border-radius: 10px;
        }
        
        .custom-scrollbar-small::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #10b981, #14b8a6);
          border-radius: 10px;
        }
        
        .custom-scrollbar-small::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #059669, #0d9488);
        }
      `}</style>
    </div>
  );
};

export default TasksStatus;