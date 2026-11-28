import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useEnrollmentStore = defineStore('enrollments', () => {
  const roster = ref([]);
  const loading = ref(false);
  const error = ref(null);

  async function enrollStudent(studentId, courseId) {
    loading.value = true;
    error.value = null;
    try {
      const res = await fetch('/api/enrollments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentId, courseId })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to enroll student.');
      return { success: true, data };
    } catch (err) {
      error.value = err.message;
      return { success: false, error: err.message };
    } finally {
      loading.value = false;
    }
  }

  async function fetchRoster(courseId) {
    if (!courseId) {
      roster.value = [];
      return;
    }
    loading.value = true;
    error.value = null;
    try {
      const res = await fetch(`/api/enrollments/course/${courseId}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load roster.');
      roster.value = data;
    } catch (err) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  }

  return {
    roster,
    loading,
    error,
    enrollStudent,
    fetchRoster
  };
});