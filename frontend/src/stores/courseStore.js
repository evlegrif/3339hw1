import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useCourseStore = defineStore('courses', () => {
  const courses = ref([]);
  const loading = ref(false);
  const error = ref(null);

  async function fetchCourses() {
    loading.value = true;
    error.value = null;
    try {
      const res = await fetch('/api/courses');
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load courses.');
      courses.value = data;
    } catch (err) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  }

  async function addCourse(courseData) {
    loading.value = true;
    error.value = null;
    try {
      const res = await fetch('/api/courses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(courseData)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to add course.');
      courses.value.push(data);
      return { success: true, data };
    } catch (err) {
      error.value = err.message;
      return { success: false, error: err.message };
    } finally {
      loading.value = false;
    }
  }

  async function deleteCourse(id) {
    loading.value = true;
    error.value = null;
    try {
      const res = await fetch(`/api/courses/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to delete course.');
      courses.value = courses.value.filter((c) => c._id !== id);
      return { success: true };
    } catch (err) {
      error.value = err.message;
      return { success: false, error: err.message };
    } finally {
      loading.value = false;
    }
  }

  return {
    courses,
    loading,
    error,
    fetchCourses,
    addCourse,
    deleteCourse
  };
});