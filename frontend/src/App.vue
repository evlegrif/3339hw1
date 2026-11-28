<script setup>
import { RouterLink, RouterView } from 'vue-router';
</script>

<template>
  <div class="app-shell">
    <header class="navbar">
      <div class="nav-container">
        <h1 class="brand">Student Management System</h1>
        <nav class="nav-links" aria-label="Main navigation">
          <RouterLink to="/">Students</RouterLink>
          <RouterLink to="/courses">Courses</RouterLink>
          <RouterLink to="/enrollments">Enrollments</RouterLink>
        </nav>
      </div>
    </header>

    <main class="main-content">
      <RouterView />
    </main>
  </div>
</template>

<style>
*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background-color: #f4f6f9;
  color: #1f2937;
  line-height: 1.5;
}

.navbar {
  background-color: #1e293b;
  color: #ffffff;
  padding: 0.9rem 1.25rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.nav-container {
  max-width: 1000px;
  margin: 0 auto;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
}

.brand {
  margin: 0;
  font-size: 1.2rem;
  font-weight: 600;
}

.nav-links {
  display: flex;
  gap: 0.5rem;
}

.nav-links a {
  color: #cbd5e1;
  text-decoration: none;
  padding: 0.45rem 0.85rem;
  border-radius: 6px;
  font-weight: 500;
  transition: background-color 0.15s, color 0.15s;
}

.nav-links a:hover {
  background-color: #334155;
  color: #ffffff;
}

.nav-links a.router-link-active {
  background-color: #2563eb;
  color: #ffffff;
}

.main-content {
  max-width: 1000px;
  margin: 1.5rem auto;
  padding: 0 1.25rem 2rem;
}

.card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 1.25rem;
  margin-bottom: 1.5rem;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
}

.card h2 {
  margin-top: 0;
  margin-bottom: 1rem;
  font-size: 1.2rem;
  color: #0f172a;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.form-group label {
  font-size: 0.875rem;
  font-weight: 600;
  color: #334155;
}

.form-group input,
.form-group select {
  padding: 0.55rem 0.75rem;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  font-size: 0.95rem;
  background-color: #ffffff;
}

.form-group input:focus,
.form-group select:focus {
  outline: 2px solid #2563eb;
  border-color: #2563eb;
}

.btn {
  padding: 0.55rem 1.1rem;
  border: none;
  border-radius: 6px;
  font-size: 0.95rem;
  font-weight: 500;
  cursor: pointer;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-primary {
  background-color: #2563eb;
  color: #ffffff;
}

.btn-primary:hover:not(:disabled) {
  background-color: #1d4ed8;
}

.btn-secondary {
  background-color: #e2e8f0;
  color: #1e293b;
}

.btn-secondary:hover:not(:disabled) {
  background-color: #cbd5e1;
}

.btn-danger {
  background-color: #dc2626;
  color: #ffffff;
  padding: 0.35rem 0.75rem;
  font-size: 0.85rem;
}

.btn-danger:hover:not(:disabled) {
  background-color: #b91c1c;
}

.table-wrapper {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.95rem;
}

th,
td {
  text-align: left;
  padding: 0.75rem;
  border-bottom: 1px solid #e2e8f0;
}

th {
  background-color: #f8fafc;
  font-weight: 600;
  color: #475569;
}

.empty-state,
.loading-state {
  text-align: center;
  padding: 1.5rem;
  color: #64748b;
  font-style: italic;
}
</style>