import { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { ClipboardList, Save, Percent, Pencil, Trash2 } from 'lucide-react';
import { toast } from 'react-toastify';
import { calculateGrade, calculateStatus } from '../utils/gradeCalculator';

export default function MarksManagement() {
  const { classes, subjects, exams, students, marks, saveMarksBatch, deleteMarksBatch } = useApp();
  
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedExam, setSelectedExam] = useState('');
  const [selectedStudent, setSelectedStudent] = useState('');
  const [subjectMarks, setSubjectMarks] = useState({});

  // Filter subjects based on selected class
  const availableSubjects = useMemo(() => {
    if (!selectedClass) return [];
    return subjects.filter(s => s.classId === selectedClass);
  }, [selectedClass, subjects]);

  const markSubjects = useMemo(() => availableSubjects.slice(0, 5), [availableSubjects]);

  const subjectById = useMemo(() => {
    return subjects.reduce((lookup, subject) => {
      lookup[subject.id] = subject;
      return lookup;
    }, {});
  }, [subjects]);

  // Filter students based on selected class
  const availableStudents = useMemo(() => {
    if (!selectedClass) return [];
    return students.filter(s => s.classId === selectedClass);
  }, [selectedClass, students]);

  const getMarkKey = (subjectId) => `${selectedStudent}-${selectedExam}-${subjectId}`;

  const getMarkValue = (subjectId) => {
    const key = getMarkKey(subjectId);

    if (Object.hasOwn(subjectMarks, key)) {
      return subjectMarks[key];
    }

    const existing = marks.find(m =>
      m.subjectId === subjectId &&
      m.examId === selectedExam &&
      m.studentId === selectedStudent
    );

    return existing ? existing.marks.toString() : '';
  };

  const handleClassChange = (e) => {
    setSelectedClass(e.target.value);
    setSelectedStudent('');
    setSubjectMarks({});
  };

  const handleMarkChange = (subjectId, value) => {
    const mark = Number(value);

    if (value !== '' && (Number.isNaN(mark) || mark < 0 || mark > 100)) {
      return;
    }

    setSubjectMarks(prev => ({ ...prev, [getMarkKey(subjectId)]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedClass || !selectedExam || !selectedStudent || markSubjects.length === 0) {
      toast.error('Please complete all fields.');
      return;
    }

    const hasEmptyMark = markSubjects.some(subject => getMarkValue(subject.id) === '');
    if (hasEmptyMark) {
      toast.error('Please enter marks for all 5 subjects.');
      return;
    }

    const entries = markSubjects.map(subject => ({
      studentId: selectedStudent,
      subjectId: subject.id,
      examId: selectedExam,
      marks: parseInt(getMarkValue(subject.id), 10)
    }));

    saveMarksBatch(entries);
    toast.success('5 subject marks saved successfully!');
  };

  const handleEditSummary = (summary) => {
    const student = students.find(s => s.id === summary.studentId);
    if (!student) {
      toast.error('Student not found.');
      return;
    }

    const nextSubjectMarks = {};
    setSelectedClass(student.classId);
    setSelectedStudent(summary.studentId);
    setSelectedExam(summary.examId);

    summary.subjects.forEach(subject => {
      nextSubjectMarks[`${summary.studentId}-${summary.examId}-${subject.subjectId}`] = subject.marks.toString();
    });

    setSubjectMarks(nextSubjectMarks);
    toast.info('Marks loaded for editing.');
  };

  const handleDeleteSummary = (summary) => {
    const studentName = getStudentInfo(summary.studentId);
    const examName = getExamInfo(summary.examId);

    if (!window.confirm(`Delete all marks for ${studentName} in ${examName}?`)) {
      return;
    }

    deleteMarksBatch({ studentId: summary.studentId, examId: summary.examId });
    toast.success('Marks deleted successfully.');
  };

  const getStudentInfo = (id) => {
    const s = students.find(s => s.id === id);
    return s ? `${s.name} (${s.studentId})` : 'Unknown';
  };

  const getExamInfo = (id) => {
    const e = exams.find(e => e.id === id);
    return e ? e.name : 'Unknown';
  };

  const enteredMarks = markSubjects
    .map(subject => getMarkValue(subject.id))
    .filter(value => value !== '' && value !== undefined)
    .map(value => parseInt(value, 10));

  const totalMarks = enteredMarks.reduce((sum, mark) => sum + mark, 0);
  const averageMarks = enteredMarks.length > 0 ? totalMarks / enteredMarks.length : 0;
  const grade = enteredMarks.length > 0 ? calculateGrade(averageMarks) : '-';
  const status = enteredMarks.length > 0 ? calculateStatus(averageMarks) : 'Pending';

  const recentSummaries = useMemo(() => {
    const grouped = new Map();

    marks.forEach(mark => {
      const key = `${mark.studentId}-${mark.examId}`;
      const existing = grouped.get(key) || {
        studentId: mark.studentId,
        examId: mark.examId,
        subjects: [],
        latestId: mark.id
      };

      existing.subjects.push({
        subjectId: mark.subjectId,
        subjectName: subjectById[mark.subjectId]?.name || 'Unknown',
        marks: mark.marks
      });
      grouped.set(key, existing);
    });

    return Array.from(grouped.values()).slice(0, 10).map(summary => {
      const total = summary.subjects.reduce((sum, subject) => sum + subject.marks, 0);
      const average = summary.subjects.length > 0 ? total / summary.subjects.length : 0;

      return {
        ...summary,
        subjectMarksById: summary.subjects.reduce((lookup, subject) => {
          lookup[subject.subjectId] = subject.marks;
          return lookup;
        }, {}),
        total,
        average,
        grade: calculateGrade(average),
        status: calculateStatus(average)
      };
    });
  }, [marks, subjectById]);

  const recentSubjectColumns = useMemo(() => {
    const columns = [];
    const seenSubjectIds = new Set();

    recentSummaries.forEach(summary => {
      summary.subjects.forEach(subject => {
        if (!seenSubjectIds.has(subject.subjectId)) {
          seenSubjectIds.add(subject.subjectId);
          columns.push({
            id: subject.subjectId,
            name: subject.subjectName
          });
        }
      });
    });

    return columns;
  }, [recentSummaries]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Marks Management</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">Record and update student marks for exams.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Form Card */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-6">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center gap-2">
              <ClipboardList className="text-blue-600 dark:text-blue-400" size={20} />
              Add / Edit Marks
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Select Class</label>
                <select value={selectedClass} onChange={handleClassChange} required
                  className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 outline-none appearance-none"
                >
                  <option value="" disabled>-- Select Class --</option>
                  {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Select Exam</label>
                <select value={selectedExam} onChange={(e) => setSelectedExam(e.target.value)} required
                  className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 outline-none appearance-none"
                >
                  <option value="" disabled>-- Select Exam --</option>
                  {exams.map(e => <option key={e.id} value={e.id}>{e.name} ({e.type})</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Select Student</label>
                <select value={selectedStudent} onChange={(e) => setSelectedStudent(e.target.value)} required disabled={!selectedClass}
                  className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 outline-none appearance-none disabled:opacity-50"
                >
                  <option value="" disabled>-- Select Student --</option>
                  {availableStudents.map(s => <option key={s.id} value={s.id}>{s.name} ({s.studentId})</option>)}
                </select>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">5 Subjects Marks</label>
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{markSubjects.length}/5 subjects</span>
                </div>
                {markSubjects.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 p-4 text-sm text-slate-500 dark:text-slate-400">
                    Select a class with subjects first.
                  </div>
                ) : (
                  markSubjects.map(subject => (
                    <div key={subject.id}>
                      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">{subject.name}</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                          <Percent size={18} />
                        </div>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          value={getMarkValue(subject.id)}
                          onChange={(e) => handleMarkChange(subject.id, e.target.value)}
                          required
                          disabled={!selectedStudent || !selectedExam}
                          className="w-full pl-11 pr-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 outline-none disabled:opacity-50"
                          placeholder="0-100"
                        />
                      </div>
                    </div>
                  ))
                )}
              </div>

              {enteredMarks.length > 0 && (
                <div className="flex items-center justify-between bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-100 dark:border-blue-800/50">
                  <div>
                    <p className="text-xs text-blue-600/70 dark:text-blue-400/70 font-medium uppercase tracking-wider">Total</p>
                    <p className="font-extrabold text-blue-700 dark:text-blue-300 text-xl">{totalMarks}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-blue-600/70 dark:text-blue-400/70 font-medium uppercase tracking-wider">Average</p>
                    <p className="font-bold text-blue-700 dark:text-blue-300 text-lg">{averageMarks.toFixed(1)}%</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-blue-600/70 dark:text-blue-400/70 font-medium uppercase tracking-wider">Grade</p>
                    <p className={`font-bold text-lg ${status === 'Pass' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                      {grade}
                    </p>
                  </div>
                </div>
              )}

              <div className="pt-4">
                <button type="submit" className="w-full flex justify-center items-center gap-2 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors disabled:opacity-50" disabled={!selectedStudent || !selectedExam || markSubjects.length === 0}>
                  <Save size={18} /> Save Marks
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* List Card */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800">
              <h3 className="font-bold text-slate-800 dark:text-slate-100">Recent Marks Entries</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
                    <th className="p-4 font-semibold text-slate-600 dark:text-slate-400">Student</th>
                    <th className="p-4 font-semibold text-slate-600 dark:text-slate-400">Exam</th>
                    {recentSubjectColumns.map(subject => (
                      <th key={subject.id} className="p-4 font-semibold text-slate-600 dark:text-slate-400">{subject.name}</th>
                    ))}
                    <th className="p-4 font-semibold text-slate-600 dark:text-slate-400">Total</th>
                    <th className="p-4 font-semibold text-slate-600 dark:text-slate-400">Average</th>
                    <th className="p-4 font-semibold text-slate-600 dark:text-slate-400">Grade</th>
                    <th className="p-4 font-semibold text-slate-600 dark:text-slate-400 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {recentSummaries.length === 0 ? (
                    <tr>
                      <td colSpan={recentSubjectColumns.length + 6} className="p-8 text-center text-slate-500 dark:text-slate-400">
                        No marks recorded yet.
                      </td>
                    </tr>
                  ) : (
                    recentSummaries.map(summary => (
                      <tr key={`${summary.studentId}-${summary.examId}`} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                        <td className="p-4 font-medium text-slate-800 dark:text-slate-200">{getStudentInfo(summary.studentId)}</td>
                        <td className="p-4 text-slate-600 dark:text-slate-400">{getExamInfo(summary.examId)}</td>
                        {recentSubjectColumns.map(subject => (
                          <td key={subject.id} className="p-4 font-bold text-slate-800 dark:text-slate-200">
                            {summary.subjectMarksById[subject.id] ?? '-'}
                          </td>
                        ))}
                        <td className="p-4 font-bold text-slate-800 dark:text-slate-200">{summary.total}</td>
                        <td className="p-4 font-bold text-slate-800 dark:text-slate-200">{summary.average.toFixed(1)}%</td>
                        <td className="p-4">
                          <span className={`font-bold ${summary.status === 'Pass' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                            {summary.grade}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => handleEditSummary(summary)}
                              className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400 dark:hover:bg-blue-900/50 transition-colors"
                              title="Edit marks"
                              aria-label="Edit marks"
                            >
                              <Pencil size={16} />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteSummary(summary)}
                              className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 dark:bg-rose-900/30 dark:text-rose-400 dark:hover:bg-rose-900/50 transition-colors"
                              title="Delete marks"
                              aria-label="Delete marks"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
