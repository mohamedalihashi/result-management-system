import React, { useState } from 'react';
import { BookOpen, Percent, ClipboardEdit, Search } from 'lucide-react';
import { calculateGrade, calculateStatus } from '../utils/gradeCalculator';

export default function AddMarks({ students, onUpdateStudent }) {
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [formData, setFormData] = useState({
    subject: '',
    marks: ''
  });

  const selectedStudent = students.find(s => s.id === selectedStudentId);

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

  const handleStudentSelect = (e) => {
    const studentId = e.target.value;
    setSelectedStudentId(studentId);
    
    // Auto-fill existing subject/marks if they have them
    const student = students.find(s => s.id === studentId);
    if (student) {
      setFormData({
        subject: student.subject || '',
        marks: student.marks !== null && student.marks !== undefined ? student.marks : ''
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedStudentId || !formData.subject || formData.marks === '') return;
    
    const marks = parseInt(formData.marks);
    const updatedStudent = {
      ...selectedStudent,
      subject: formData.subject,
      marks: marks,
      grade: calculateGrade(marks),
      status: calculateStatus(marks)
    };

    onUpdateStudent(updatedStudent);
    
    // Reset form after submit
    setSelectedStudentId('');
    setFormData({ subject: '', marks: '' });
  };

  const grade = formData.marks !== '' ? calculateGrade(formData.marks) : '-';
  const status = formData.marks !== '' ? calculateStatus(formData.marks) : 'Pending';

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 md:p-8 max-w-2xl mx-auto">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2.5 bg-amber-100 dark:bg-amber-900/50 text-amber-600 dark:text-amber-400 rounded-xl">
          <ClipboardEdit size={24} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Add or Update Marks</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Record marks for a registered student.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Student Selector */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Select Student</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Search size={18} />
            </div>
            <select
              value={selectedStudentId}
              onChange={handleStudentSelect}
              className="block w-full pl-11 pr-10 py-3 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow outline-none appearance-none cursor-pointer"
              required
            >
              <option value="" disabled>-- Search and Select a Student --</option>
              {students.map(s => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.rollNumber})
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
              </svg>
            </div>
          </div>
        </div>

        {selectedStudent && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 bg-slate-50 dark:bg-slate-800/30 rounded-xl border border-slate-100 dark:border-slate-800/50">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Student Name</p>
              <p className="font-semibold text-slate-800 dark:text-slate-200">{selectedStudent.name}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Roll Number</p>
              <p className="font-semibold text-slate-800 dark:text-slate-200">{selectedStudent.rollNumber}</p>
            </div>
          </div>
        )}

        {/* Subject and Marks */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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
                className="block w-full pl-11 pr-4 py-3 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow outline-none disabled:opacity-50"
                placeholder="e.g. Mathematics"
                disabled={!selectedStudentId}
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
                className="block w-full pl-11 pr-4 py-3 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow outline-none disabled:opacity-50"
                placeholder="0"
                disabled={!selectedStudentId}
                required
              />
            </div>
          </div>
        </div>

        {/* Live Preview */}
        {selectedStudentId && formData.marks !== '' && (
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
            disabled={!selectedStudentId}
            className="w-full sm:w-auto px-6 py-3 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 dark:disabled:bg-blue-800/50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
          >
            Save Marks
          </button>
        </div>
      </form>
    </div>
  );
}
