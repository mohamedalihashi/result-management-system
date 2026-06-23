import React, { useState } from 'react';
import { User, Hash, UserPlus, BookOpen, Percent } from 'lucide-react';
import { calculateGrade, calculateStatus } from '../utils/gradeCalculator';

export default function AddStudent({ onAddStudent }) {
  const [formData, setFormData] = useState({
    name: '',
    rollNumber: '',
    subject: '',
    marks: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'marks') {
      const numValue = parseInt(value);
      if (value !== '' && (isNaN(numValue) || numValue < 0 || numValue > 100)) {
        return;
      }
    }
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.rollNumber || !formData.subject || formData.marks === '') return;
    
    const marks = parseInt(formData.marks);
    const newStudent = {
      id: Date.now().toString(),
      name: formData.name,
      rollNumber: formData.rollNumber,
      subject: formData.subject,
      marks: marks,
      grade: calculateGrade(marks),
      status: calculateStatus(marks)
    };

    onAddStudent(newStudent);
    setFormData({ name: '', rollNumber: '', subject: '', marks: '' });
  };

  const grade = formData.marks !== '' ? calculateGrade(formData.marks) : '-';
  const status = formData.marks !== '' ? calculateStatus(formData.marks) : 'Pending';

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 md:p-8 max-w-2xl mx-auto">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2.5 bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 rounded-xl">
          <UserPlus size={24} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Register New Student</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Add a student's full details to the system.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Full Name</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <User size={18} />
              </div>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="block w-full pl-11 pr-4 py-3 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow outline-none"
                placeholder="e.g. John Doe"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Roll Number / ID</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Hash size={18} />
              </div>
              <input
                type="text"
                name="rollNumber"
                value={formData.rollNumber}
                onChange={handleChange}
                className="block w-full pl-11 pr-4 py-3 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow outline-none"
                placeholder="e.g. CS-2023-001"
                required
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Subject</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <BookOpen size={18} />
              </div>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="block w-full pl-11 pr-4 py-3 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow outline-none"
                placeholder="e.g. Mathematics"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Marks (0-100)</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Percent size={18} />
              </div>
              <input
                type="number"
                name="marks"
                value={formData.marks}
                onChange={handleChange}
                min="0"
                max="100"
                className="block w-full pl-11 pr-4 py-3 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow outline-none"
                placeholder="0"
                required
              />
            </div>
          </div>
        </div>

        {formData.marks !== '' && (
          <div className="flex items-center justify-between bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-100 dark:border-blue-800/50">
            <div>
              <p className="text-xs text-blue-600/70 dark:text-blue-400/70 font-medium uppercase tracking-wider">Predicted Grade</p>
              <p className="font-extrabold text-blue-700 dark:text-blue-300 text-xl">{grade}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-blue-600/70 dark:text-blue-400/70 font-medium uppercase tracking-wider">Status</p>
              <p className={`font-bold text-lg ${status === 'Pass' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                {status}
              </p>
            </div>
          </div>
        )}

        <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
          <button
            type="submit"
            className="w-full sm:w-auto px-6 py-3 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
          >
            Register Student
          </button>
        </div>
      </form>
    </div>
  );
}
