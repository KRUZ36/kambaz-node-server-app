import { v4 as uuidv4 } from "uuid";

export default function CoursesDao(db) {
  const findAllCourses = () => db.courses;

  const findCoursesForEnrolledUser = (userId) => {
    return db.courses.filter((course) =>
      db.enrollments.some((e) => e.user === userId && e.course === course._id)
    );
  };

  const findAllCoursesWithEnrollmentStatus = (userId) => {
    return db.courses.map((course) => ({
      ...course,
      enrolled: db.enrollments.some(
        (e) => e.user === userId && e.course === course._id
      ),
    }));
  };

  const createCourse = (course) => {
    const newCourse = { ...course, _id: uuidv4() };
    db.courses = [...db.courses, newCourse];
    return newCourse;
  };

  const deleteCourse = (courseId) => {
    db.courses = db.courses.filter((c) => c._id !== courseId);
    db.enrollments = db.enrollments.filter((e) => e.course !== courseId);
  };

  const updateCourse = (courseId, courseUpdates) => {
    const course = db.courses.find((c) => c._id === courseId);
    Object.assign(course, courseUpdates);
    return course;
  };

  return { findAllCourses, findCoursesForEnrolledUser, findAllCoursesWithEnrollmentStatus, createCourse, deleteCourse, updateCourse };
}