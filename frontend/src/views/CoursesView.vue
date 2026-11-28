<script setup>
import { ref, onMounted } from 'vue';
import { useCourseStore } from '../stores/courseStore';
import AlertBanner from '../components/AlertBanner.vue';

const courseStore = useCourseStore();

const courseId = ref('');
const courseName = ref('');
const feedback = ref({ type: '', message: '' });

onMounted(() => {
  courseStore.fetchCourses();
});

function clearFeedback() {
  feedback.value = { type: '', message: '' };
}

async function handleAddCourse() {
  clearFeedback();
  if (!courseId.value.trim() || !courseName.value.trim()) {
    feedback.value = { type: 'error', message: 'Course ID and Course Name are required.' };
    return;
  }

  const result = await courseStore.addCourse({
    courseId: courseId.value.trim(),
    courseName: courseName.value.trim()
  });

  if (result.success) {
    feedback.value = { type: 'success', message: `Course "${result.data.courseId}" added successfully.` };
    courseId.value = '';
    courseName.value = '';
  } else {
    feedback.value = { type: 'error', message: result.error };
  }
}

async function handleDelete(course) {
  clearFeedback();
  const result = await courseStore.deleteCourse(course._id);
  if (result.success) {
    feedback.value = {
      type: 'success',
      message: `Deleted course "${course.courseId}" and its enrollments.`
    };
  } else {
    feedback.value = { type: 'error', message: result.error };
  }
}
</script>

<template>
  <div>
    <AlertBanner
      :type="feedback.type"
      :message="feedback.message || courseStore.error"
      @close="clearFeedback"
    />

    <section class="card">
      <h2>Add New Course</h2>
      <form @submit.prevent="handleAddCourse" novalidate>
        <div class="form-grid">
          <div class="form-group">
            <label for="course-id">Course ID *</label>
            <input id="course-id" v-model="courseId" type="text" placeholder="e.g. CIS 3339" required />
          </div>
          <div class="form-group">
            <label for="course-name">Course Name *</label>
            <input
              id="course-name"
              v-model="courseName"
              type="text"
              placeholder="e.g. Enterprise Applications Development"
              required
            />
          </div>
        </div>
        <button type="submit" class="btn btn-primary" :disabled="courseStore.loading">
          Add Course
        </button>
      </form>
    </section>

    <section class="card">
      <h2>All Courses</h2>
      <div v-if="courseStore.loading" class="loading-state">Loading courses...</div>

      <div v-else-if="courseStore.courses.length === 0" class="empty-state">
        No courses added yet.
      </div>

      <div v-else class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Course ID</th>
              <th>Course Name</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="course in courseStore.courses" :key="course._id">
              <td>{{ course.courseId }}</td>
              <td>{{ course.courseName }}</td>
              <td>
                <button type="button" class="btn btn-danger" @click="handleDelete(course)">
                  Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>