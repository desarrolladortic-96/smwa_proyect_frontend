import axios from 'axios';

// Base URL for the API
const API_URL = 'http://127.0.0.1:8000/students/';

// Function to get all students
export function getStudents() {
  return axios.get(API_URL)
    .then(response => response.data)
    .catch(error => {
      console.error('Error fetching students:', error);
      throw error;
    });
}

// Function to delete a student by ID
export function deleteStudent(studentId) {
  return axios.delete(`${API_URL}${studentId}/`)
    .then(response => response.data)
    .catch(error => {
      console.error('Error deleting student:', error);
      throw error;
    });
}

// Function to add a new student
export function addStudent(student) {
  return axios.post(API_URL, {
    FirstName: student.FirstName.value,
    LastName: student.LastName.value,
    RegistrationNo: student.RegistrationNo.value,
    Email: student.Email.value,
    Course: student.Course.value
  })
    .then(response => response.data)
    .catch(error => {
      console.error('Error adding student:', error);
      throw error;
    });
}

// Function to update a student by ID
export function updateStudent(stuid, student) {
  return axios.put(`${API_URL}${stuid}/`, {
    FirstName: student.FirstName.value,
    LastName: student.LastName.value,
    RegistrationNo: student.RegistrationNo.value,
    Email: student.Email.value,
    Course: student.Course.value
  })
    .then(response => response.data)
    .catch(error => {
      console.error('Error updating student:', error);
      throw error;
    });
}
