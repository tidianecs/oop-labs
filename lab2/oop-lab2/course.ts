class Course {
  private capacity = 30;
  private enrolledStudents: string[] = [];
  private registrationOpen = true;

  enroll(student: string): boolean {
    if (!this.registrationOpen) {
      return false;
    }
    if (this.enrolledStudents.includes(student)) {
      return false;
    }
    if (this.enrolledStudents.length >= this.capacity) {
      return false;
    }
    this.enrolledStudents.push(student);
    return true;
  }

  closeRegistration(): void {
    this.registrationOpen = false;
  }

  // A student who is not enrolled cannot withdraw
  withdraw(student: string): boolean {
    const pos = this.enrolledStudents.indexOf(student);
    if (pos === -1) {
      return false;
    }
    this.enrolledStudents.splice(pos, 1);
    return true;
  }

  // Only the number of students, not the array itself
  getEnrollmentCount(): number {
    return this.enrolledStudents.length;
  }
}

const oop = new Course();
const databases = new Course();

oop.enroll("Awa");
oop.enroll("Mamadou");
databases.enroll("Fatou");

console.log(oop.getEnrollmentCount());
console.log(databases.getEnrollmentCount());

console.log(oop.enroll("Awa"));

oop.closeRegistration();
console.log(oop.enroll("Ousmane"));

console.log(oop.withdraw("Mamadou"));
console.log(oop.withdraw("Mamadou"));
console.log(oop.getEnrollmentCount());

// The registration page tells the course, it does not ask
const course = databases;
const student = "Khady";
course.enroll(student);
console.log(course.getEnrollmentCount());
