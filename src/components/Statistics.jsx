import React from 'react';
import { PieChart, TrendingUp, TrendingDown, Activity, UserPlus, FileSpreadsheet } from 'lucide-react';

export default function Statistics({ students }) {
  const totalStudents = students.length;
  const studentsWithMarks = students.filter(s => s.marks !== '');
  
  if (totalStudents === 0) {
    return null;
  }

  const scores = studentsWithMarks.map(s => Number(s.marks));
  const highestScore = scores.length > 0 ? Math.max(...scores) : '-';
  const lowestScore = scores.length > 0 ? Math.min(...scores) : '-';
  const averageMarks = scores.length > 0 ? (scores.reduce((sum, val) => sum + val, 0) / studentsWithMarks.length).toFixed(1) : '-';
  
  const passedStudents = studentsWithMarks.filter(s => Number(s.marks) >= 60).length;
  const failedStudents = studentsWithMarks.length - passedStudents;
  
  const passPercentage = studentsWithMarks.length > 0 ? ((passedStudents / studentsWithMarks.length) * 100).toFixed(1) : '0.0';
  const failPercentage = studentsWithMarks.length > 0 ? ((failedStudents / studentsWithMarks.length) * 100).toFixed(1) : '0.0';

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-6">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-1.5 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 rounded-lg">
          <Activity size={18} />
        </div>
        <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">Detailed Statistics</h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {/* Stat Item 1 */}
        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 border border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 mb-2">
            <UserPlus size={16} />
            <span className="text-xs font-semibold">Total</span>
          </div>
          <div className="text-2xl font-bold text-slate-800 dark:text-slate-200">{totalStudents}</div>
        </div>

        {/* Stat Item 2 */}
        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 border border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2 text-amber-500 dark:text-amber-400 mb-2">
            <TrendingUp size={16} />
            <span className="text-xs font-semibold">Highest</span>
          </div>
          <div className="text-2xl font-bold text-slate-800 dark:text-slate-200">{highestScore}</div>
        </div>

        {/* Stat Item 3 */}
        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 border border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2 text-rose-500 dark:text-rose-400 mb-2">
            <TrendingDown size={16} />
            <span className="text-xs font-semibold">Lowest</span>
          </div>
          <div className="text-2xl font-bold text-slate-800 dark:text-slate-200">{lowestScore}</div>
        </div>

        {/* Stat Item 4 */}
        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 border border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2 text-blue-500 dark:text-blue-400 mb-2">
            <FileSpreadsheet size={16} />
            <span className="text-xs font-semibold">Average</span>
          </div>
          <div className="text-2xl font-bold text-slate-800 dark:text-slate-200">{averageMarks}</div>
        </div>

        {/* Stat Item 5 */}
        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 border border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2 text-emerald-500 dark:text-emerald-400 mb-2">
            <PieChart size={16} />
            <span className="text-xs font-semibold">Pass Rate</span>
          </div>
          <div className="flex items-end gap-1">
            <div className="text-2xl font-bold text-slate-800 dark:text-slate-200">{passPercentage}</div>
            <div className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">%</div>
          </div>
        </div>

        {/* Stat Item 6 */}
        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 border border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2 text-rose-500 dark:text-rose-400 mb-2">
            <PieChart size={16} />
            <span className="text-xs font-semibold">Fail Rate</span>
          </div>
          <div className="flex items-end gap-1">
            <div className="text-2xl font-bold text-slate-800 dark:text-slate-200">{failPercentage}</div>
            <div className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">%</div>
          </div>
        </div>
      </div>
    </div>
  );
}
