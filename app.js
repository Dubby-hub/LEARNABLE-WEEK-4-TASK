// ─── Student class ───────────────────────────────────────────────────────────

class Student {
  // Static property - tracks total students
  static totalStudents = 0;

  constructor(studentId, name, age) {
    this.studentId = studentId;
    this.name = name;
    this.age = age;
    this.enrollments = [];

    Student.totalStudents++;
  }

  // Instance method
  register() {
    console.log(`${this.name} (ID: ${this.studentId}) has been registered.`);
  }

  enroll(course) {
    console.log(`${this.name} is enrolling in ${course.courseTitle}...`);
    const enrollment = new Enrollment(this, course);
    this.enrollments.push(enrollment);
    course.addEnrollment(enrollment);
    return enrollment;
  }

  viewResults() {
    console.log(`Results for ${this.name}:`);
    this.enrollments.forEach(e => {
      console.log(`${e.course.courseTitle}: ${e.grade || "No grade yet"}`);
    });
  }

  // Static method
  static getTotalStudents() {
    return Student.totalStudents;
  }
}


// ─── Course class ────────────────────────────────────────────────────────────

class Course {
  // Static property
  static totalCourses = 0;

  constructor(courseCode, courseTitle) {
    this.courseCode = courseCode;
    this.courseTitle = courseTitle;
    this.enrollments = [];

    Course.totalCourses++;
  }

  addEnrollment(enrollment) {
    this.enrollments.push(enrollment);
    console.log(`Student added to ${this.courseTitle}`);
  }

  removeEnrollment(enrollment) {
    this.enrollments = this.enrollments.filter(e => e !== enrollment);
  }

  // Static method
  static getTotalCourses() {
    return Course.totalCourses;
  }
}


// ─── Enrollment class ────────────────────────────────────────────────────────

class Enrollment {
  constructor(student, course) {
    this.student = student;
    this.course = course;
    this.grade = null;
  }

  assignGrade(grade) {
    this.grade = grade;
    console.log(`${this.student.name} received grade ${grade} in ${this.course.courseTitle}`);
  }

  getInfo() {
    return `${this.student.name} - ${this.course.courseTitle}: ${this.grade}`;
  }
}


// ─── Usage ───────────────────────────────────────────────────────────────────

// Create Courses
const course1 = new Course("MTH101", "Mathematics");

// Create Students
const student1 = new Student("S001", "John", 20);
const student2 = new Student("S002", "Mary", 22);

// Register Students
student1.register();
student2.register();

// Enroll Students
const enroll1 = student1.enroll(course1);
const enroll2 = student2.enroll(course1);

// Assign Grades
enroll1.assignGrade("A");
enroll2.assignGrade("B");

// View Results
student1.viewResults();
student2.viewResults();

// Static outputs
console.log(`Total students: ${Student.totalStudents}`);
console.log(`Total courses: ${Course.totalCourses}`);