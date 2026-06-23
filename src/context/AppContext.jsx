import { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const AppContext = createContext();

export function AppProvider({ children }) {
  const loadState = (key, defaultState) => {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : defaultState;
  };

  const [classes, setClasses] = useState(() => loadState('srs_classes', []));
  const [subjects, setSubjects] = useState(() => loadState('srs_subjects', []));
  const [students, setStudents] = useState(() => loadState('srs_students', []));
  const [exams, setExams] = useState(() => loadState('srs_exams', []));
  const [marks, setMarks] = useState(() => loadState('srs_marks', []));

  // Sync to LocalStorage on change
  useEffect(() => { localStorage.setItem('srs_classes', JSON.stringify(classes)); }, [classes]);
  useEffect(() => { localStorage.setItem('srs_subjects', JSON.stringify(subjects)); }, [subjects]);
  useEffect(() => { localStorage.setItem('srs_students', JSON.stringify(students)); }, [students]);
  useEffect(() => { localStorage.setItem('srs_exams', JSON.stringify(exams)); }, [exams]);
  useEffect(() => { localStorage.setItem('srs_marks', JSON.stringify(marks)); }, [marks]);

  // Classes Actions
  const addClass = (cls) => setClasses([{ id: uuidv4(), ...cls }, ...classes]);
  const updateClass = (id, updated) => setClasses(classes.map(c => c.id === id ? { ...c, ...updated } : c));
  const deleteClass = (id) => setClasses(classes.filter(c => c.id !== id));

  // Subjects Actions
  const addSubject = (sub) => setSubjects([{ id: uuidv4(), ...sub }, ...subjects]);
  const updateSubject = (id, updated) => setSubjects(subjects.map(s => s.id === id ? { ...s, ...updated } : s));
  const deleteSubject = (id) => setSubjects(subjects.filter(s => s.id !== id));

  // Students Actions
  const addStudent = (stu) => setStudents([{ id: uuidv4(), ...stu }, ...students]);
  const updateStudent = (id, updated) => setStudents(students.map(s => s.id === id ? { ...s, ...updated } : s));
  const deleteStudent = (id) => setStudents(students.filter(s => s.id !== id));

  // Exams Actions
  const addExam = (exam) => setExams([{ id: uuidv4(), ...exam }, ...exams]);
  const updateExam = (id, updated) => setExams(exams.map(e => e.id === id ? { ...e, ...updated } : e));
  const deleteExam = (id) => setExams(exams.filter(e => e.id !== id));

  // Marks Actions
  const saveMark = (markData) => {
    const existing = marks.find(m => 
      m.studentId === markData.studentId && 
      m.subjectId === markData.subjectId && 
      m.examId === markData.examId
    );
    if (existing) {
      setMarks(marks.map(m => m.id === existing.id ? { ...m, marks: markData.marks } : m));
    } else {
      setMarks([{ id: uuidv4(), ...markData }, ...marks]);
    }
  };

  const saveMarksBatch = (markEntries) => {
    setMarks(prevMarks => {
      const updatedMarks = [...prevMarks];

      markEntries.forEach(markData => {
        const existingIndex = updatedMarks.findIndex(m =>
          m.studentId === markData.studentId &&
          m.subjectId === markData.subjectId &&
          m.examId === markData.examId
        );

        if (existingIndex >= 0) {
          updatedMarks[existingIndex] = { ...updatedMarks[existingIndex], marks: markData.marks };
        } else {
          updatedMarks.unshift({ id: uuidv4(), ...markData });
        }
      });

      return updatedMarks;
    });
  };

  const deleteMarksBatch = ({ studentId, examId }) => {
    setMarks(prevMarks => prevMarks.filter(m => !(m.studentId === studentId && m.examId === examId)));
  };
  const deleteMark = (id) => setMarks(marks.filter(m => m.id !== id));

  const value = {
    classes, addClass, updateClass, deleteClass,
    subjects, addSubject, updateSubject, deleteSubject,
    students, addStudent, updateStudent, deleteStudent,
    exams, addExam, updateExam, deleteExam,
    marks, saveMark, saveMarksBatch, deleteMark, deleteMarksBatch
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);
