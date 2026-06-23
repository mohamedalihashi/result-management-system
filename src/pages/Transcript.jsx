import { useMemo } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Printer, ArrowLeft, GraduationCap } from 'lucide-react';
import { calculateGrade, calculateStatus, calculateGradePoints } from '../utils/gradeCalculator';

export default function Transcript() {
  const { studentId } = useParams();
  const [searchParams] = useSearchParams();
  const examId = searchParams.get('exam');
  const navigate = useNavigate();

  const { students, classes, subjects, exams, marks } = useApp();

  const student = useMemo(() => students.find(s => s.id === studentId), [students, studentId]);
  const studentClass = useMemo(() => student ? classes.find(c => c.id === student.classId) : null, [student, classes]);
  const exam = useMemo(() => exams.find(e => e.id === examId), [exams, examId]);

  const transcriptData = useMemo(() => {
    if (!student || !studentClass || !exam) return null;

    const classSubjects = subjects.filter(s => s.classId === studentClass.id);
    const studentMarks = marks.filter(m => m.studentId === student.id && m.examId === exam.id);

    let totalMarks = 0;
    let totalMaxMarks = classSubjects.length * 100;
    let totalGradePoints = 0;
    let totalCredits = 0;
    let hasFailedSubject = false;

    const rows = classSubjects.map(subject => {
      const markEntry = studentMarks.find(m => m.subjectId === subject.id);
      const mark = markEntry ? markEntry.marks : 0;
      
      totalMarks += mark;
      totalCredits += subject.creditHours;
      const gp = calculateGradePoints(calculateGrade(mark));
      totalGradePoints += gp * subject.creditHours;

      if (mark < 50) hasFailedSubject = true;

      return {
        subjectName: subject.name,
        subjectCode: subject.code,
        creditHours: subject.creditHours,
        marks: mark,
        grade: calculateGrade(mark),
        gradePoint: gp,
        status: calculateStatus(mark)
      };
    });

    const percentage = totalMaxMarks > 0 ? (totalMarks / totalMaxMarks) * 100 : 0;
    const gpa = totalCredits > 0 ? (totalGradePoints / totalCredits).toFixed(2) : '0.00';
    const finalStatus = hasFailedSubject ? 'Fail' : 'Pass';
    const finalGrade = calculateGrade(percentage);

    return {
      rows,
      totalMarks,
      totalMaxMarks,
      percentage: percentage.toFixed(1),
      gpa,
      finalGrade,
      finalStatus
    };
  }, [student, studentClass, exam, subjects, marks]);

  if (!student || !exam) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-slate-500">
        <p className="text-xl font-bold">Student or Exam not found.</p>
        <button onClick={() => navigate(-1)} className="mt-4 text-blue-600 hover:underline">Go Back</button>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Top Actions (Hidden when printing) */}
      <div className="flex justify-between items-center print:hidden">
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 font-medium transition-colors"
        >
          <ArrowLeft size={18} /> Back to Results
        </button>
        <button 
          onClick={handlePrint}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors shadow-sm"
        >
          <Printer size={18} /> Print Transcript
        </button>
      </div>

      {/* Printable Area */}
      <div className="bg-white dark:bg-slate-900 rounded-none sm:rounded-2xl shadow-none sm:shadow-sm border-0 sm:border border-slate-200 dark:border-slate-800 p-8 sm:p-12 print:p-0 print:shadow-none print:border-none print:bg-white print:text-black">
        
        {/* Header */}
        <div className="text-center mb-10 border-b-2 border-slate-200 dark:border-slate-800 print:border-black pb-8">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-gradient-to-tr from-blue-600 to-indigo-500 rounded-2xl text-white shadow-md print:bg-none print:text-black print:shadow-none print:border-2 print:border-black">
              <GraduationCap size={40} className="print:hidden" />
              <GraduationCap size={40} className="hidden print:block" color="black" />
            </div>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-800 dark:text-slate-100 print:text-black uppercase tracking-widest mb-2">
            ResultHub Academy
          </h1>
          <p className="text-slate-500 dark:text-slate-400 print:text-gray-700 font-medium uppercase tracking-wider">
            Official Academic Transcript
          </p>
        </div>

        {/* Student Info */}
        <div className="grid grid-cols-2 gap-8 mb-10">
          <div className="space-y-3">
            <div className="flex">
              <span className="w-32 font-bold text-slate-600 dark:text-slate-400 print:text-gray-800 uppercase text-xs tracking-wider">Student Name:</span>
              <span className="font-bold text-slate-900 dark:text-slate-100 print:text-black">{student.name}</span>
            </div>
            <div className="flex">
              <span className="w-32 font-bold text-slate-600 dark:text-slate-400 print:text-gray-800 uppercase text-xs tracking-wider">Student ID:</span>
              <span className="font-bold text-slate-900 dark:text-slate-100 print:text-black">{student.studentId}</span>
            </div>
            <div className="flex">
              <span className="w-32 font-bold text-slate-600 dark:text-slate-400 print:text-gray-800 uppercase text-xs tracking-wider">Class:</span>
              <span className="font-bold text-slate-900 dark:text-slate-100 print:text-black">{studentClass?.name}</span>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex">
              <span className="w-32 font-bold text-slate-600 dark:text-slate-400 print:text-gray-800 uppercase text-xs tracking-wider">Examination:</span>
              <span className="font-bold text-slate-900 dark:text-slate-100 print:text-black">{exam.name}</span>
            </div>
            <div className="flex">
              <span className="w-32 font-bold text-slate-600 dark:text-slate-400 print:text-gray-800 uppercase text-xs tracking-wider">Term:</span>
              <span className="font-bold text-slate-900 dark:text-slate-100 print:text-black">{exam.semester} {exam.year}</span>
            </div>
            <div className="flex">
              <span className="w-32 font-bold text-slate-600 dark:text-slate-400 print:text-gray-800 uppercase text-xs tracking-wider">Issue Date:</span>
              <span className="font-bold text-slate-900 dark:text-slate-100 print:text-black">{new Date().toLocaleDateString()}</span>
            </div>
          </div>
        </div>

        {/* Grades Table */}
        {transcriptData && (
          <div className="mb-10 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 print:border-black">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/50 print:bg-gray-100 border-b border-slate-200 dark:border-slate-800 print:border-black">
                  <th className="p-3 font-bold text-slate-700 dark:text-slate-300 print:text-black uppercase text-xs tracking-wider border-r border-slate-200 dark:border-slate-800 print:border-black">Subject Code</th>
                  <th className="p-3 font-bold text-slate-700 dark:text-slate-300 print:text-black uppercase text-xs tracking-wider border-r border-slate-200 dark:border-slate-800 print:border-black">Subject Name</th>
                  <th className="p-3 font-bold text-slate-700 dark:text-slate-300 print:text-black uppercase text-xs tracking-wider border-r border-slate-200 dark:border-slate-800 print:border-black text-center">Cr. Hrs</th>
                  <th className="p-3 font-bold text-slate-700 dark:text-slate-300 print:text-black uppercase text-xs tracking-wider border-r border-slate-200 dark:border-slate-800 print:border-black text-center">Marks</th>
                  <th className="p-3 font-bold text-slate-700 dark:text-slate-300 print:text-black uppercase text-xs tracking-wider border-r border-slate-200 dark:border-slate-800 print:border-black text-center">Grade</th>
                  <th className="p-3 font-bold text-slate-700 dark:text-slate-300 print:text-black uppercase text-xs tracking-wider border-r border-slate-200 dark:border-slate-800 print:border-black text-center">GP</th>
                  <th className="p-3 font-bold text-slate-700 dark:text-slate-300 print:text-black uppercase text-xs tracking-wider text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 print:divide-black">
                {transcriptData.rows.map((row, idx) => (
                  <tr key={idx}>
                    <td className="p-3 text-slate-700 dark:text-slate-300 print:text-black font-medium border-r border-slate-200 dark:border-slate-800 print:border-black">{row.subjectCode}</td>
                    <td className="p-3 text-slate-900 dark:text-slate-100 print:text-black font-bold border-r border-slate-200 dark:border-slate-800 print:border-black">{row.subjectName}</td>
                    <td className="p-3 text-slate-700 dark:text-slate-300 print:text-black text-center border-r border-slate-200 dark:border-slate-800 print:border-black">{row.creditHours}</td>
                    <td className="p-3 text-slate-900 dark:text-slate-100 print:text-black font-bold text-center border-r border-slate-200 dark:border-slate-800 print:border-black">{row.marks}</td>
                    <td className="p-3 text-slate-900 dark:text-slate-100 print:text-black font-bold text-center border-r border-slate-200 dark:border-slate-800 print:border-black">{row.grade}</td>
                    <td className="p-3 text-slate-700 dark:text-slate-300 print:text-black text-center border-r border-slate-200 dark:border-slate-800 print:border-black">{row.gradePoint.toFixed(1)}</td>
                    <td className="p-3 text-center">
                      <span className={`font-bold uppercase tracking-wider text-sm ${row.status === 'Pass' ? 'text-emerald-600 dark:text-emerald-400 print:text-black' : 'text-rose-600 dark:text-rose-400 print:text-black'}`}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Summary Footer */}
        {transcriptData && (
          <div className="grid grid-cols-2 gap-8 items-end">
            <div className="bg-slate-50 dark:bg-slate-800/50 print:bg-gray-50 rounded-xl p-6 border border-slate-200 dark:border-slate-800 print:border-black">
              <h4 className="font-bold text-slate-800 dark:text-slate-100 print:text-black uppercase tracking-wider text-sm mb-4 border-b border-slate-200 dark:border-slate-700 print:border-black pb-2">Result Summary</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400 print:text-gray-800 font-medium">Total Marks:</span>
                  <span className="font-bold text-slate-900 dark:text-slate-100 print:text-black">{transcriptData.totalMarks} / {transcriptData.totalMaxMarks}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400 print:text-gray-800 font-medium">Percentage:</span>
                  <span className="font-bold text-slate-900 dark:text-slate-100 print:text-black">{transcriptData.percentage}%</span>
                </div>
                <div className="flex justify-between items-center pt-2 mt-2 border-t border-slate-200 dark:border-slate-700 print:border-black">
                  <span className="text-slate-800 dark:text-slate-200 print:text-black font-bold uppercase tracking-wider">Final GPA:</span>
                  <span className="text-2xl font-black text-blue-600 dark:text-blue-400 print:text-black">{transcriptData.gpa}</span>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <span className="text-slate-800 dark:text-slate-200 print:text-black font-bold uppercase tracking-wider">Final Grade:</span>
                  <span className="text-xl font-bold text-slate-900 dark:text-slate-100 print:text-black">{transcriptData.finalGrade}</span>
                </div>
              </div>
            </div>

            <div className="text-center space-y-16">
              <div className="flex justify-between px-8">
                <div className="w-40 border-t-2 border-slate-300 dark:border-slate-600 print:border-black pt-2">
                  <p className="text-sm font-bold text-slate-600 dark:text-slate-400 print:text-black uppercase tracking-wider">Class Teacher</p>
                </div>
                <div className="w-40 border-t-2 border-slate-300 dark:border-slate-600 print:border-black pt-2">
                  <p className="text-sm font-bold text-slate-600 dark:text-slate-400 print:text-black uppercase tracking-wider">Principal</p>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
