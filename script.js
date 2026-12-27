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

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  background-color: var(--bg);
  color: var(--text);
  line-height: 1.5;
}

.container {
  width: min(1080px, 92%);
  margin: 0 auto;
}

/* En-tête */
.header {
  background: linear-gradient(135deg, #1d4ed8, #2563eb);
  color: #fff;
  padding: 2rem 0;
  margin-bottom: 1.5rem;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.header h1 {
  font-size: 1.9rem;
}

.subtitle {
  opacity: 0.92;
  margin-top: 0.25rem;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.visitor-badge {
  background: rgba(255, 255, 255, 0.18);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.35);
  padding: 0.55rem 0.9rem;
  border-radius: 999px;
  font-size: 0.9rem;
  font-weight: 600;
}

/* Boutons */
.btn-primary,
.btn-secondary {
  display: inline-block;
  border: none;
  border-radius: 8px;
  padding: 0.7rem 1.15rem;
  font-weight: 600;
  font-size: 0.95rem;
  cursor: pointer;
  text-decoration: none;
  transition: background-color 0.2s, transform 0.1s;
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
  padding: 1rem;
  border-radius: var(--radius);
  border: 1px solid var(--border);
  margin-bottom: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

#searchInput {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  font-size: 0.95rem;
}

#searchInput:focus {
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
  padding: 0.45rem 0.9rem;
  border-radius: 999px;
  font-size: 0.88rem;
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
  margin-bottom: 1rem;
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
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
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
}

.card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
}

.badge {
  font-size: 0.78rem;
  font-weight: 600;
  padding: 0.2rem 0.6rem;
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
  margin-top: 0.35rem;
}

.card p {
  color: #374151;
  font-size: 0.93rem;
}

.card-footer {
  border-top: 1px solid var(--border);
  padding-top: 0.75rem;
  font-size: 0.85rem;
  color: var(--muted);
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.card-actions {
  display: flex;
  gap: 1rem;
  margin-top: 0.35rem;
}

.edit-btn,
.delete-btn {
  background: transparent;
  border: none;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  padding: 0;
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
  padding: 2rem;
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
  padding: 1.5rem;
  margin-bottom: 2rem;
}

.form-hint {
  color: var(--muted);
  font-size: 0.9rem;
  margin: 0.35rem 0 1.25rem;
}

.annonce-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

label {
  font-size: 0.9rem;
  font-weight: 600;
}

input,
select,
textarea {
  padding: 0.65rem 0.85rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  font-family: inherit;
  font-size: 0.95rem;
}

.form-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 0.25rem;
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
  margin-top: 0.2rem;
  font-size: 0.82rem;
}
