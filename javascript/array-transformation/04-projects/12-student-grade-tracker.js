// PROJECT 12 — Student Grade Tracker
// LEVEL: Advanced

const students = [
  { name: 'Ada', scores: [88, 92, 95] },
  { name: 'Brian', scores: [72, 68, 75] },
  { name: 'Chioma', scores: [99, 94, 97] },
  { name: 'David', scores: [58, 64, 61] },
];

const getLetterGrade = (average) => {
  if (average >= 90) return 'A';
  if (average >= 80) return 'B';
  if (average >= 70) return 'C';
  if (average >= 60) return 'D';
  return 'F';
};

console.log('=== Student Summaries ===');
// WHAT: This maps each student to an average score and letter grade.
// WHY: Gradebooks often transform raw score arrays into final report values.
const studentSummaries = students.map((student) => {
  const total = student.scores.reduce((sum, score) => sum + score, 0);
  const average = Number((total / student.scores.length).toFixed(2));

  return {
    name: student.name,
    average,
    grade: getLetterGrade(average),
  };
});
console.table(studentSummaries);

console.log('=== Passing Students Sorted by Average ===');
// WHAT: This filters passing students and sorts them from highest to lowest average.
// WHY: Reports often need both selection and ranking after transformation.
const rankedPassingStudents = studentSummaries
  .filter((student) => student.average >= 60)
  .sort((first, second) => second.average - first.average);
console.log(rankedPassingStudents);

console.log('=== Class Summary ===');
// WHAT: This reduces all student averages into a class average and finds top/bottom students.
// WHY: reduce can produce overall class insights from individual transformed rows.
const classAverage =
  studentSummaries.reduce((sum, student) => sum + student.average, 0) / studentSummaries.length;
const topStudent = rankedPassingStudents[0];
const bottomStudent = [...studentSummaries].sort((first, second) => first.average - second.average)[0];
console.log({
  classAverage: Number(classAverage.toFixed(2)),
  topStudent,
  bottomStudent,
});
