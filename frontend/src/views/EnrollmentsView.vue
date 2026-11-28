<script setup>
import { ref, onMounted } from 'vue';
import { useStudentStore } from '../stores/studentStore';
import { useCourseStore } from '../stores/courseStore';
import { useEnrollmentStore } from '../stores/enrollmentStore';
import AlertBanner from '../components/AlertBanner.vue';

const studentStore = useStudentStore();
const courseStore = useCourseStore();
const enrollmentStore = useEnrollmentStore();

const selectedStudentId = ref('');
const selectedCourseId = ref('');
const rosterCourseId = ref('');
const feedback = ref({ type: '', message: '' });

onMounted(async () => {
  await Promise.all([
    studentStore.fetchStudents(),
    courseStore.fetchCourses()
  ]);
});

function clearFeedback() {
  feedback.value = { type: '', message: '' };
}

async function handleEnroll() {
  clearFeedback();
  if (!selectedStudentId.value || !selectedCourseId.value) {
    feedback.value = { type: 'error', message: 'Please select both a student and a course.' };
    return;
  }

  const result = await enrollmentStore.enrollStudent(
    selectedStudentId.value,
    selectedCourseId.value
  );

  if (result.success) {
    feedback.value = { type: 'success', message: 'Student enrolled successfully.' };
    // Refresh the roster automatically if the user is currently viewing this course
    if (rosterCourseId.value === selectedCourseId.value) {
      await enrollmentStore.fetchRoster(rosterCourseId.value);
    }
  } else {
    feedback.value = { type: 'error', message: result.error };
  }
}

async function handleRosterChange() {
  clearFeedback();
  await enrollmentStore.fetchRoster(rosterCourseId.value);
}
</script>

<template>
  <div>
    <AlertBanner
      :type="feedback.type"
      :message="feedback.message || enrollmentStore.error"
      @close="clearFeedback"
    />

    <section class="card">
      <h2>Enroll Student in a Course</h2>
      <form @submit.prevent="handleEnroll" novalidate>
        <div class="form-grid">
          <div class="form-group">
            <label for="enroll-student">Select Student *</label>
            <select id="enroll-student" v-model="selectedStudentId" required>
              <option value="" disabled>-- Choose a student --</option>
              <option v-for="student in studentStore.students" :key="student._id" :value="student._id">
                {{ student.name }} (ID: {{ student.studentId }})
              </option>
            </select>
          </div>

          <div class="form-group">
            <label for="enroll-course">Select Course *</label>
            <select id="enroll-course" v-model="selectedCourseId" required>
              <option value="" disabled>-- Choose a course --</option>
              <option v-for="course in courseStore.courses" :key="course._id" :value="course._id">
                {{ course.courseId }} - {{ course.courseName }}
              </option>
            </select>
          </div>
        </div>

        <button type="submit" class="btn btn-primary" :disabled="enrollmentStore.loading">
          Enroll Student
        </button>
      </form>
    </section>

    <section class="card">
      <h2>Course Roster</h2>
      <div class="form-group" style="max-width: 400px; margin-bottom: 1rem;">
        <label for="roster-course">Select a Course to View Enrolled Students</label>
        <select id="roster-course" v-model="rosterCourseId" @change="handleRosterChange">
          <option value="">-- Choose a course --</option>
          <option v-for="course in courseStore.courses" :key="course._id" :value="course._id">
            {{ course.courseId }} - {{ course.courseName }}
          </option>
        </select>
      </div>

      <div v-if="enrollmentStore.loading" class="loading-state">Loading roster...</div>

      <div v-else-if="!rosterCourseId" class="empty-state">
        Select a course above to see its enrolled students.
      </div>

      <div v-else-if="enrollmentStore.roster.length === 0" class="empty-state">
        No students are currently enrolled in this course.
      </div>

      <div v-else class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Student ID</th>
              <th>Name</th>
              <th>Phone</th>
              <th>ZIP Code</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="student in enrollmentStore.roster" :key="student._id">
              <td>{{ student.studentId }}</td>
              <td>{{ student.name }}</td>
              <td>{{ student.phone }}</td>
              <td>{{ student.zip }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>