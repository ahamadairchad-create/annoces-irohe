const STORAGE_KEY = "annonces_irohe_kmf_v1";
const VISITOR_FALLBACK_KEY = "visites_irohe_local_v1";

let annonces = chargerAnnonces();
let categorieActive = "toutes";
let termeRecherche = "";
let idEnModification = null;

const annoncesList = document.getElementById("annoncesList");
const emptyMessage = document.getElementById("emptyMessage");
const countBadge = document.getElementById("countBadge");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const annonceForm = document.getElementById("annonceForm");
const formTitle = document.getElementById("formTitle");
const submitBtn = document.getElementById("submitBtn");
const cancelEditBtn = document.getElementById("cancelEditBtn");
const visitorCountEl = document.getElementById("visitorCount");

function chargerAnnonces() {
  try {
    const sauvegarde = localStorage.getItem(STORAGE_KEY);
    if (sauvegarde) {
      return JSON.parse(sauvegarde);
    }
  } catch (e) {
    console.warn("Impossible de lire le stockage local :", e);
  }
  return [];
}

function sauvegarderAnnonces() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(annonces));
  } catch (e) {
    console.warn("Impossible d'enregistrer dans le stockage local :", e);
  }
}

function echapperHTML(texte) {
  const div = document.createElement("div");
  div.textContent = texte;
  return div.innerHTML;
}

function formaterPrix(valeur, categorie) {
  const texte = valeur.trim();
  if (!texte) {
    return categorie === "Don" ? "Gratuit" : "À discuter";
  }
  if (/^\d[\d\s]*$/.test(texte)) {
    return `${texte} KMF`;
  }
  return texte;
}

function quitterModeModification() {
  idEnModification = null;
  formTitle.textContent = "Publier une annonce ou proposer un service";
  submitBtn.textContent = "Publier l'annonce";
  cancelEditBtn.hidden = true;
  annonceForm.reset();
}

function demarrerModification(id) {
  const item = annonces.find((a) => a.id === id);
  if (!item) return;

  idEnModification = item.id;
  document.getElementById("titre").value = item.titre;
  document.getElementById("categorie").value = item.categorie;
  document.getElementById("prix").value = item.prix;
  document.getElementById("auteur").value = item.auteur;
  document.getElementById("description").value = item.description;
  document.getElementById("contact").value = item.contact;

  formTitle.textContent = "Modifier l'annonce";
  submitBtn.textContent = "Enregistrer les modifications";
  cancelEditBtn.hidden = false;

  document.getElementById("publier").scrollIntoView({ behavior: "smooth" });
}

function afficherAnnonces() {
  const recherche = termeRecherche.toLowerCase().trim();

  const filtrees = annonces.filter((item) => {
    const matchCategorie = categorieActive === "toutes" || item.categorie === categorieActive;
    const texteComplet = `${item.titre} ${item.description} ${item.auteur} ${item.categorie}`.toLowerCase();
    const matchRecherche = texteComplet.includes(recherche);
    return matchCategorie && matchRecherche;
  });

  countBadge.textContent = `${filtrees.length} annonce${filtrees.length > 1 ? "s" : ""}`;
  annoncesList.innerHTML = "";

  if (filtrees.length === 0) {
    emptyMessage.hidden = false;
    return;
  }

  emptyMessage.hidden = true;

  filtrees.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card";

    card.innerHTML = `
      <div>
        <div class="card-top">
          <span class="badge badge-${echapperHTML(item.categorie)}">${echapperHTML(item.categorie)}</span>
          <span class="price">${echapperHTML(item.prix || "À discuter")}</span>
        </div>
        <h3>${echapperHTML(item.titre)}</h3>
        <p>${echapperHTML(item.description)}</p>
      </div>
      <div class="card-footer">
        <span><strong>Par :</strong> ${echapperHTML(item.auteur)} · ${echapperHTML(item.date)}</span>
        <span><strong>Contact :</strong> ${echapperHTML(item.contact)}</span>
        <div class="card-actions">
          <button class="edit-btn" data-id="${item.id}" type="button">Modifier</button>
          <button class="delete-btn" data-id="${item.id}" type="button">Supprimer</button>
        </div>
      </div>
    `;

    annoncesList.appendChild(card);
  });

  document.querySelectorAll(".edit-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      demarrerModification(Number(btn.dataset.id));
    });
  });

  document.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.id);
      if (idEnModification === id) {
        quitterModeModification();
      }
      annonces = annonces.filter((a) => a.id !== id);
      sauvegarderAnnonces();
      afficherAnnonces();
    });
  });
}

async function mettreAJourCompteurVisites() {
  if (!visitorCountEl) return;

  const namespace = "ahamadairchad-annonces-irohe";
  const key = "visites";

  try {
    const response = await fetch(`https://api.counterapi.dev/v1/${encodeURIComponent(namespace)}/${encodeURIComponent(key)}/up`);
    if (!response.ok) {
      throw new Error("Réponse réseau non valide");
    }
    const data = await response.json();
    if (typeof data.count === "number") {
      visitorCountEl.textContent = `Visites : ${data.count}`;
      return;
    }
    throw new Error("Donnée de compteur absente");
  } catch (err) {
    const actuel = Number(localStorage.getItem(VISITOR_FALLBACK_KEY) || "0") + 1;
    localStorage.setItem(VISITOR_FALLBACK_KEY, String(actuel));
    visitorCountEl.textContent = `Visites (local) : ${actuel}`;
  }
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    categorieActive = btn.dataset.categorie;
    afficherAnnonces();
  });
});

searchInput.addEventListener("input", (e) => {
  termeRecherche = e.target.value;
  afficherAnnonces();
});

cancelEditBtn.addEventListener("click", () => {
  quitterModeModification();
});

annonceForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const titre = document.getElementById("titre").value.trim();
  const categorie = document.getElementById("categorie").value;
  const prixBrut = document.getElementById("prix").value;
  const prix = formaterPrix(prixBrut, categorie);
  const auteur = document.getElementById("auteur").value.trim();
  const description = document.getElementById("description").value.trim();
  const contact = document.getElementById("contact").value.trim();

  if (!titre || !auteur || !description || !contact) {
    return;
  }

  if (idEnModification !== null) {
    annonces = annonces.map((item) =>
      item.id === idEnModification
        ? { ...item, titre, categorie, prix, auteur, description, contact, date: "Modifiée à l'instant" }
        : item
    );
    quitterModeModification();
  } else {
    const nouvelleAnnonce = {
      id: Date.now(),
      titre,
      categorie,
      prix,
      auteur,
      description,
      contact,
      date: "À l'instant"
    };
    annonces.unshift(nouvelleAnnonce);
    annonceForm.reset();
  }

  sauvegarderAnnonces();
  afficherAnnonces();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

afficherAnnonces();
mettreAJourCompteurVisites();