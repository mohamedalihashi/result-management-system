/**
 * Calculate the grade based on marks.
 * @param {number} marks - Marks scored (0-100)
 * @returns {string} - Grade ('A+', 'A', 'B+', 'B', 'C', 'F')
 */
export const calculateGrade = (marks) => {
  if (marks >= 90) return 'A+';
  if (marks >= 80) return 'A';
  if (marks >= 70) return 'B+';
  if (marks >= 60) return 'B';
  if (marks >= 50) return 'C';
  return 'F';
};

/**
 * Calculate the status based on marks.
 * @param {number} marks - Marks scored (0-100)
 * @returns {string} - Status ('Pass' or 'Fail')
 */
export const calculateStatus = (marks) => {
  return marks >= 50 ? 'Pass' : 'Fail';
};

export const calculateGradePoints = (grade) => {
  switch (grade) {
    case 'A+': return 4.0;
    case 'A': return 3.75;
    case 'B+': return 3.5;
    case 'B': return 3.0;
    case 'C': return 2.0;
    default: return 0.0;
  }
};
