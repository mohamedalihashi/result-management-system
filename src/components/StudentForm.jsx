import React, { useState, useEffect } from 'react';
import { calculateGrade, calculateStatus } from '../utils/gradeCalculator';
import { User, Hash, BookOpen, Percent, Save, X } from 'lucide-react';

export default function StudentForm({ onSubmit, editingStudent, setEditingStudent }) {
  const [formData, setFormData] = useState({
    name: '',
    rollNumber: '',
    subject: '',
    marks: ''
  });

  useEffect(() => {
    if (editingStudent) {
      setFormData({
        name: editingStudent.name,
        rollNumber: editingStudent.rollNumber,
        subject: editingStudent.subject,
        marks: editingStudent.marks
      });
    } else {
      setFormData({ name: '', rollNumber: '', subject: '', marks: '' });
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    // Validate marks between 0-100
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
      id: editingStudent ? editingStudent.id : Date.now().toString(),
      ...formData,
      marks: marks,
      grade: calculateGrade(marks),
      status: calculateStatus(marks)
    };

    onSubmit(newStudent);
    setFormData({ name: '', rollNumber: '', subject: '', marks: '' });
    if (editingStudent) setEditingStudent(null);
  };

  const grade = formData.marks !== '' ? calculateGrade(formData.marks) : '-';
  const status = formData.marks !== '' ? calculateStatus(formData.marks) : '-';

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
          <div className="p-1.5 bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 rounded-lg">
            {editingStudent ? <Save size={18} /> : <User size={18} />}
          </div>
          {editingStudent ? 'Edit Student' : 'Add New Student'}
        </h2>
        {editingStudent && (
          <button 
            onClick={() => setEditingStudent(null)}
            className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
          >
            <X size={20} />
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 flex-grow flex flex-col justify-between">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Student Name</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <User size={16} />
              </div>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow outline-none sm:text-sm"
                placeholder="e.g. John Doe"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Roll Number</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Hash size={16} />
              </div>
              <input
                type="text"
                name="rollNumber"
                value={formData.rollNumber}
                onChange={handleChange}
                className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow outline-none sm:text-sm"
                placeholder="e.g. CS-2023-001"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Subject</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <BookOpen size={16} />
              </div>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow outline-none sm:text-sm"
                placeholder="e.g. Mathematics"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Marks (0-100)</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Percent size={16} />
              </div>
              <input
                type="number"
                name="marks"
                value={formData.marks}
                onChange={handleChange}
                min="0"
                max="100"
                className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow outline-none sm:text-sm"
                placeholder="0"
                required
              />
            </div>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl mb-4 border border-slate-100 dark:border-slate-700/50">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Predicted Grade</p>
              <p className="font-bold text-slate-800 dark:text-slate-200 text-lg">{grade}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-500 dark:text-slate-400">Status</p>
              <p className={`font-bold text-lg ${status === 'Pass' ? 'text-emerald-600 dark:text-emerald-400' : status === 'Fail' ? 'text-rose-600 dark:text-rose-400' : 'text-slate-800 dark:text-slate-200'}`}>
                {status}
              </p>
            </div>
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
          >
            {editingStudent ? 'Update Student' : 'Save Student'}
          </button>
        </div>
      </form>
    </div>
  );
}
