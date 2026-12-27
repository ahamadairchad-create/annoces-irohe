:root {
  --bg: #f4f6f8;
  --surface: #ffffff;
  --text: #1f2937;
  --muted: #6b7280;
  --primary: #2563eb;
  --primary-dark: #1d4ed8;
  --border: #e5e7eb;
  --radius: 12px;
}

*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  -webkit-text-size-adjust: 100%;
  scroll-behavior: smooth;
}

body {
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  background-color: var(--bg);
  color: var(--text);
  line-height: 1.5;
  overflow-x: hidden;
  min-height: 100vh;
}

.container {
  width: min(1080px, 92%);
  margin: 0 auto;
}

/* En-tête */
.header {
  background: linear-gradient(135deg, #1d4ed8, #2563eb);
  color: #fff;
  padding: 1.75rem 0;
  margin-bottom: 1.25rem;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.header-text {
  min-width: 0;
  flex: 1 1 260px;
}

.header h1 {
  font-size: clamp(1.45rem, 4vw, 1.95rem);
  line-height: 1.2;
}

.subtitle {
  opacity: 0.94;
  margin-top: 0.3rem;
  font-size: clamp(0.9rem, 2.5vw, 1rem);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  flex-wrap: wrap;
}

.visitor-badge {
  background: rgba(255, 255, 255, 0.18);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.35);
  padding: 0.5rem 0.85rem;
  border-radius: 999px;
  font-size: 0.86rem;
  font-weight: 600;
  white-space: nowrap;
}

/* Boutons */
.btn-primary,
.btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 8px;
  padding: 0.72rem 1.1rem;
  min-height: 44px;
  font-weight: 600;
  font-size: 0.95rem;
  cursor: pointer;
  text-decoration: none;
  transition: background-color 0.2s, opacity 0.2s;
  max-width: 100%;
}

.btn-primary {
  background-color: #ffffff;
  color: var(--primary-dark);
}

.form-actions .btn-primary {
  background-color: var(--primary);
  color: #ffffff;
}

.btn-primary:hover {
  opacity: 0.95;
}

.btn-secondary {
  background-color: #e5e7eb;
  color: var(--text);
}

.btn-secondary:hover {
  background-color: #d1d5db;
}

/* Barre de recherche & filtres */
.toolbar {
  background: var(--surface);
  padding: 0.95rem;
  border-radius: var(--radius);
  border: 1px solid var(--border);
  margin-bottom: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

#searchInput {
  width: 100%;
  min-width: 0;
  min-height: 44px;
  padding: 0.72rem 0.95rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  font-size: 1rem;
  background: #fff;
}

#searchInput:focus,
input:focus,
select:focus,
textarea:focus {
  outline: 2px solid var(--primary);
  border-color: transparent;
}

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.filter-btn {
  border: 1px solid var(--border);
  background: #f9fafb;
  color: var(--text);
  padding: 0.5rem 0.9rem;
  min-height: 40px;
  border-radius: 999px;
  font-size: 0.88rem;
  font-weight: 500;
  cursor: pointer;
}

.filter-btn.active {
  background: var(--primary);
  color: #fff;
  border-color: var(--primary);
}

/* En-tête de section */
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
}

.section-header h2 {
  font-size: clamp(1.15rem, 3.2vw, 1.4rem);
}

.count-badge {
  background: #dbeafe;
  color: var(--primary-dark);
  padding: 0.25rem 0.7rem;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 600;
}

/* Grille d'annonces */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}

.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1.15rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 0.75rem;
  min-width: 0;
  overflow-wrap: anywhere;
}

.card-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.badge {
  font-size: 0.78rem;
  font-weight: 600;
  padding: 0.22rem 0.65rem;
  border-radius: 999px;
}

.badge-Vente { background: #fef3c7; color: #92400e; }
.badge-Don { background: #dcfce7; color: #166534; }
.badge-Réparation { background: #dbeafe; color: #1e40af; }
.badge-Service { background: #f3e8ff; color: #6b21a8; }

.price {
  font-weight: 700;
  color: var(--primary-dark);
  font-size: 0.92rem;
}

.card h3 {
  font-size: 1.1rem;
  margin-top: 0.4rem;
}

.card p {
  color: #374151;
  font-size: 0.94rem;
}

.card-footer {
  border-top: 1px solid var(--border);
  padding-top: 0.75rem;
  font-size: 0.85rem;
  color: var(--muted);
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.card-actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  margin-top: 0.35rem;
}

.edit-btn,
.delete-btn {
  background: transparent;
  border: none;
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
  padding: 0.25rem 0;
  min-height: 36px;
}

.edit-btn {
  color: var(--primary);
}

.delete-btn {
  color: #dc2626;
}

.edit-btn:hover,
.delete-btn:hover {
  text-decoration: underline;
}

.empty-message {
  text-align: center;
  color: var(--muted);
  padding: 1.75rem 1rem;
  background: var(--surface);
  border: 1px dashed var(--border);
  border-radius: var(--radius);
  margin-bottom: 2rem;
}

/* Formulaire */
.form-section {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1.25rem;
  margin-bottom: 2rem;
}

.form-section h2 {
  font-size: clamp(1.15rem, 3.2vw, 1.4rem);
}

.form-hint {
  color: var(--muted);
  font-size: 0.9rem;
  margin: 0.35rem 0 1.2rem;
}

.annonce-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
  gap: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  min-width: 0;
}

label {
  font-size: 0.92rem;
  font-weight: 600;
}

input,
select,
textarea {
  width: 100%;
  min-width: 0;
  padding: 0.7rem 0.85rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  font-family: inherit;
  font-size: 1rem;
  background: #fff;
}

input,
select {
  min-height: 44px;
}

textarea {
  resize: vertical;
  min-height: 96px;
}

.form-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 0.25rem;
}

.form-actions .btn-primary,
.form-actions .btn-secondary {
  flex: 1 1 180px;
}

/* Pied de page */
.footer {
  border-top: 1px solid var(--border);
  background: var(--surface);
  padding: 1.25rem 0;
  text-align: center;
  color: var(--muted);
  font-size: 0.88rem;
}

.footer-note {
  margin-top: 0.25rem;
  font-size: 0.82rem;
}

/* Tablette et ordinateur */
@media (min-width: 768px) {
  .header {
    padding: 2rem 0;
    margin-bottom: 1.5rem;
  }

  .toolbar {
    padding: 1.1rem;
    margin-bottom: 1.5rem;
  }

  .form-section {
    padding: 1.5rem;
  }

  .form-actions .btn-primary,
  .form-actions .btn-secondary {
    flex: 0 1 auto;
  }
}
