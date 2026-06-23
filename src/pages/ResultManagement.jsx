import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { GraduationCap, Search, FileText } from 'lucide-react';
import { calculateGrade, calculateGradePoints } from '../utils/gradeCalculator';

export default function ResultManagement() {
  const navigate = useNavigate();
  const { classes, exams, students, subjects, marks } = useApp();
  
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedExam, setSelectedExam] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Get students in class
  const classStudents = useMemo(() => {
    if (!selectedClass) return [];
    let list = students.filter(s => s.classId === selectedClass);
    
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter(s => s.name.toLowerCase().includes(q) || s.studentId.toLowerCase().includes(q));
    }
    
    return list;
  }, [selectedClass, students, searchQuery]);

  // Get subjects for class
  const classSubjects = useMemo(() => {
    if (!selectedClass) return [];
    return subjects.filter(s => s.classId === selectedClass);
  }, [selectedClass, subjects]);

  // Calculate results for each student
  const results = useMemo(() => {
    if (!selectedClass || !selectedExam || classSubjects.length === 0) return [];

    return classStudents.map(student => {
      let totalMarks = 0;
      let totalMaxMarks = classSubjects.length * 100;
      let totalGradePoints = 0;
      let totalCredits = 0;
      let hasFailedSubject = false;

      const studentMarks = marks.filter(m => m.studentId === student.id && m.examId === selectedExam);

      classSubjects.forEach(subject => {
        const markEntry = studentMarks.find(m => m.subjectId === subject.id);
        const mark = markEntry ? markEntry.marks : 0; // Treat missing marks as 0
        
        totalMarks += mark;
        totalCredits += subject.creditHours;
        totalGradePoints += calculateGradePoints(calculateGrade(mark)) * subject.creditHours;

        if (mark < 50) {
          hasFailedSubject = true;
        }
      });

      const percentage = totalMaxMarks > 0 ? (totalMarks / totalMaxMarks) * 100 : 0;
      const gpa = totalCredits > 0 ? (totalGradePoints / totalCredits).toFixed(2) : '0.00';
      const finalStatus = hasFailedSubject ? 'Fail' : 'Pass';
      const finalGrade = calculateGrade(percentage);

      return {
        ...student,
        totalMarks,
        totalMaxMarks,
        percentage: percentage.toFixed(1),
        gpa,
        finalGrade,
        finalStatus
      };
    });
  }, [classStudents, classSubjects, selectedExam, marks]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Result Management</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">Generate and view aggregate results for classes and exams.</p>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-6">
        
        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Select Class</label>
            <select value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)}
              className="w-full px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 outline-none appearance-none"
            >
              <option value="">-- All Classes --</option>
              {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Select Exam</label>
            <select value={selectedExam} onChange={(e) => setSelectedExam(e.target.value)}
              className="w-full px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 outline-none appearance-none"
            >
              <option value="">-- Select Exam --</option>
              {exams.map(e => <option key={e.id} value={e.id}>{e.name} ({e.type})</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Search Student</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Search size={18} />
              </div>
              <input type="text" placeholder="Search..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>
        </div>

        {/* Results Table */}
        {selectedClass && selectedExam ? (
          <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
                    <th className="p-4 font-semibold text-slate-600 dark:text-slate-400">Student Info</th>
                    <th className="p-4 font-semibold text-slate-600 dark:text-slate-400">Total Marks</th>
                    <th className="p-4 font-semibold text-slate-600 dark:text-slate-400">Percentage</th>
                    <th className="p-4 font-semibold text-slate-600 dark:text-slate-400">GPA</th>
                    <th className="p-4 font-semibold text-slate-600 dark:text-slate-400">Grade</th>
                    <th className="p-4 font-semibold text-slate-600 dark:text-slate-400">Status</th>
                    <th className="p-4 font-semibold text-slate-600 dark:text-slate-400 text-right">Transcript</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {results.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-slate-500 dark:text-slate-400">
                        No students found for this class.
                      </td>
                    </tr>
                  ) : (
                    results.map(res => (
                      <tr key={res.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                        <td className="p-4">
                          <p className="font-medium text-slate-800 dark:text-slate-200">{res.name}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">{res.studentId}</p>
                        </td>
                        <td className="p-4 text-slate-600 dark:text-slate-400 font-medium">
                          {res.totalMarks} / {res.totalMaxMarks}
                        </td>
                        <td className="p-4 text-slate-600 dark:text-slate-400">
                          {res.percentage}%
                        </td>
                        <td className="p-4 font-bold text-slate-800 dark:text-slate-200">
                          {res.gpa}
                        </td>
                        <td className="p-4">
                          <span className={`font-bold ${res.finalStatus === 'Pass' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                            {res.finalGrade}
                          </span>
                        </td>
                        <td className="p-4">
                          <span className={`px-2 py-1 rounded-md text-xs font-bold uppercase tracking-wide ${res.finalStatus === 'Pass' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400'}`}>
                            {res.finalStatus}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => navigate(`/transcript/${res.id}?exam=${selectedExam}`)}
                            className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 dark:text-blue-400 font-medium rounded-lg transition-colors text-sm"
                          >
                            <FileText size={16} /> View
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center p-12 text-slate-400 dark:text-slate-500 bg-slate-50 dark:bg-slate-800/30 rounded-xl border border-dashed border-slate-300 dark:border-slate-700">
            <GraduationCap size={48} className="mb-4 opacity-50" />
            <p className="text-lg font-medium">Select a Class and Exam to view results</p>
          </div>
        )}
      </div>
    </div>
  );
}
