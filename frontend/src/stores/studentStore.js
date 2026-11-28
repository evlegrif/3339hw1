import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useStudentStore = defineStore('students', () => {
  const students = ref([]);
  const loading = ref(false);
  const error = ref(null);

  async function fetchStudents(search = '') {
    loading.value = true;
    error.value = null;
    try {
      const query = search.trim()
        ? `?search=${encodeURIComponent(search.trim())}`
        : '';
      const res = await fetch(`/api/students${query}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load students.');
      students.value = data;
    } catch (err) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  }

  async function addStudent(studentData) {
    loading.value = true;
    error.value = null;
    try {
      const res = await fetch('/api/students', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(studentData)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to add student.');
      students.value.unshift(data);
      return { success: true, data };
    } catch (err) {
      error.value = err.message;
      return { success: false, error: err.message };
    } finally {
      loading.value = false;
    }
  }

  async function deleteStudent(id) {
    loading.value = true;
    error.value = null;
    try {
      const res = await fetch(`/api/students/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to delete student.');
      students.value = students.value.filter((s) => s._id !== id);
      return { success: true };
    } catch (err) {
      error.value = err.message;
      return { success: false, error: err.message };
    } finally {
      loading.value = false;
    }
  }

  return {
    students,
    loading,
    error,
    fetchStudents,
    addStudent,
    deleteStudent
  };
});