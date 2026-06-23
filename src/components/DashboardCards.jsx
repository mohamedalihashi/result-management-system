import React from 'react';
import { Users, CheckCircle2, AlertCircle, Award, BarChart3 } from 'lucide-react';

export default function DashboardCards({ students }) {
  // Calculations
  const totalStudents = students.length;
  const studentsWithMarks = students.filter(s => s.marks !== '');
  
  const passedStudents = studentsWithMarks.filter(s => Number(s.marks) >= 60).length;
  const failedStudents = studentsWithMarks.length - passedStudents;
  
  const scores = studentsWithMarks.map(s => Number(s.marks));
  const highestScore = scores.length > 0 ? Math.max(...scores) : 0;
  
  const averageMarks = studentsWithMarks.length > 0 
    ? (scores.reduce((sum, val) => sum + val, 0) / studentsWithMarks.length).toFixed(1) 
    : 0;

  const cardsData = [
    {
      title: 'Total Students',
      value: totalStudents,
      icon: Users,
      colorClass: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40',
      gradientClass: 'from-blue-500/5 to-transparent',
      borderColor: 'border-blue-100 dark:border-blue-900/30'
    },
    {
      title: 'Passed Students',
      value: passedStudents,
      icon: CheckCircle2,
      colorClass: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40',
      gradientClass: 'from-emerald-500/5 to-transparent',
      borderColor: 'border-emerald-100 dark:border-emerald-900/30'
    },
    {
      title: 'Failed Students',
      value: failedStudents,
      icon: AlertCircle,
      colorClass: 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40',
      gradientClass: 'from-rose-500/5 to-transparent',
      borderColor: 'border-rose-100 dark:border-rose-900/30'
    },
    {
      title: 'Highest Score',
      value: `${highestScore}/100`,
      icon: Award,
      colorClass: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40',
      gradientClass: 'from-amber-500/5 to-transparent',
      borderColor: 'border-amber-100 dark:border-amber-900/30'
    },
    {
      title: 'Average Marks',
      value: `${averageMarks}%`,
      icon: BarChart3,
      colorClass: 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40',
      gradientClass: 'from-indigo-500/5 to-transparent',
      borderColor: 'border-indigo-100 dark:border-indigo-900/30'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
      {cardsData.map((card, idx) => {
        const IconComponent = card.icon;
        return (
          <div
            key={idx}
            className={`relative overflow-hidden bg-white dark:bg-slate-900 border ${card.borderColor} rounded-2xl p-5 shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between`}
          >
            {/* Background Accent Gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br ${card.gradientClass} pointer-events-none`} />

            <div className="flex items-center justify-between relative z-10">
              <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                {card.title}
              </span>
              <div className={`p-2.5 rounded-xl ${card.colorClass}`}>
                <IconComponent className="h-5 w-5" />
              </div>
            </div>

            <div className="mt-4 relative z-10">
              <h3 className="text-3xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">
                {card.value}
              </h3>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                Updated in real-time
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
