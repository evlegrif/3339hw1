<script setup>
import { ref, onMounted } from 'vue';
import { useStudentStore } from '../stores/studentStore';
import AlertBanner from '../components/AlertBanner.vue';

const studentStore = useStudentStore();

const name = ref('');
const studentId = ref('');
const phone = ref('');
const zip = ref('');
const searchQuery = ref('');

const feedback = ref({ type: '', message: '' });

onMounted(() => {
  studentStore.fetchStudents();
});

function clearFeedback() {
  feedback.value = { type: '', message: '' };
}

async function handleAddStudent() {
  clearFeedback();
  if (!name.value.trim() || !studentId.value.trim() || !phone.value.trim() || !zip.value.trim()) {
    feedback.value = { type: 'error', message: 'Please fill in all required student fields.' };
    return;
  }

  const result = await studentStore.addStudent({
    name: name.value.trim(),
    studentId: studentId.value.trim(),
    phone: phone.value.trim(),
    zip: zip.value.trim()
  });

  if (result.success) {
    feedback.value = { type: 'success', message: `Student "${result.data.name}" added successfully.` };
    name.value = '';
    studentId.value = '';
    phone.value = '';
    zip.value = '';
  } else {
    feedback.value = { type: 'error', message: result.error };
  }
}

async function handleSearch() {
  clearFeedback();
  await studentStore.fetchStudents(searchQuery.value);
}

async function handleResetSearch() {
  searchQuery.value = '';
  clearFeedback();
  await studentStore.fetchStudents();
}

async function handleDelete(student) {
  clearFeedback();
  const result = await studentStore.deleteStudent(student._id);
  if (result.success) {
    feedback.value = {
      type: 'success',
      message: `Deleted student "${student.name}" and their enrollments.`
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
      :message="feedback.message || studentStore.error"
      @close="clearFeedback"
    />

    <section class="card">
      <h2>Add New Student</h2>
      <form @submit.prevent="handleAddStudent" novalidate>
        <div class="form-grid">
          <div class="form-group">
            <label for="student-name">Name *</label>
            <input id="student-name" v-model="name" type="text" placeholder="e.g. John" required />
          </div>
          <div class="form-group">
            <label for="student-id">Student ID *</label>
            <input id="student-id" v-model="studentId" type="text" placeholder="e.g. 1001" required />
          </div>
          <div class="form-group">
            <label for="student-phone">Phone *</label>
            <input id="student-phone" v-model="phone" type="text" placeholder="e.g. 555-1234" required />
          </div>
          <div class="form-group">
            <label for="student-zip">ZIP Code *</label>
            <input id="student-zip" v-model="zip" type="text" placeholder="e.g. 77001" required />
          </div>
        </div>
        <button type="submit" class="btn btn-primary" :disabled="studentStore.loading">
          Add Student
        </button>
      </form>
    </section>

    <section class="card">
      <h2>Students</h2>
      <form class="search-bar" @submit.prevent="handleSearch">
        <label for="student-search" class="sr-only">Search students by name or ID</label>
        <input
          id="student-search"
          v-model="searchQuery"
          type="text"
          placeholder="Search by name or student ID..."
        />
        <button type="submit" class="btn btn-primary" :disabled="studentStore.loading">Search</button>
        <button
          v-if="searchQuery"
          type="button"
          class="btn btn-secondary"
          @click="handleResetSearch"
        >
          Clear
        </button>
      </form>

      <div v-if="studentStore.loading" class="loading-state">Loading students...</div>

      <div v-else-if="studentStore.students.length === 0" class="empty-state">
        No students found.
      </div>

      <div v-else class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Student ID</th>
              <th>Name</th>
              <th>Phone</th>
              <th>ZIP Code</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="student in studentStore.students" :key="student._id">
              <td>{{ student.studentId }}</td>
              <td>{{ student.name }}</td>
              <td>{{ student.phone }}</td>
              <td>{{ student.zip }}</td>
              <td>
                <button
                  type="button"
                  class="btn btn-danger"
                  @click="handleDelete(student)"
                >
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

<style scoped>
.search-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}
.search-bar input {
  flex: 1;
  min-width: 200px;
  padding: 0.55rem 0.75rem;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  font-size: 0.95rem;
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
}
</style>