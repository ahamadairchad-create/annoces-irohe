const STORAGE_KEY = "annonces_irohe_kmf_v1";
const VISITOR_FALLBACK_KEY = "visites_irohe_local_v1";

// Remplace ces valeurs par celles de ton projet Firebase (Console Firebase > Paramètres du projet)
const firebaseConfig = {
  apiKey: "AIzaSyBfiFPD2FwlRddDtNHPEVLE-CieuH1xYYEo",
  authDomain: "annonces-irohe-98567.firebaseapp.com",
  databaseURL: "https://annonces-irohe-98567-default-rtdb.firebaseio.com",
  projectId: "annonces-irohe-98567",
  storageBucket: "annonces-irohe-98567.firebasestorage.app",
  messagingSenderId: "908277692696",
  appId: "1:908277692696:web:c397f96ddd3f5affe0866d"
};

const firebaseConfigure =
  typeof firebase !== "undefined" &&
  firebaseConfig.databaseURL &&
  !firebaseConfig.databaseURL.includes("REMPLACE_PAR_TON_PROJET");

let dbAnnonces = null;
let dbVisites = null;
if (firebaseConfigure) {
  firebase.initializeApp(firebaseConfig);
  dbAnnonces = firebase.database().ref("annonces");
  dbVisites = firebase.database().ref("stats/visites");
}

let annonces = chargerAnnoncesLocal();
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

function chargerAnnoncesLocal() {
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

function sauvegarderAnnoncesLocal() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(annonces));
  } catch (e) {
    console.warn("Impossible d'enregistrer dans le stockage local :", e);
  }
}

function echapperHTML(texte) {
  const div = document.createElement("div");
  div.textContent = texte ?? "";
  return div.innerHTML;
}

function formaterPrix(valeur, categorie) {
  const texte = (valeur || "").trim();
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
  const item = annonces.find((a) => String(a.id) === String(id));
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
          <button class="edit-btn" data-id="${echapperHTML(item.id)}" type="button">Modifier</button>
          <button class="delete-btn" data-id="${echapperHTML(item.id)}" type="button">Supprimer</button>
        </div>
      </div>
    `;

    annoncesList.appendChild(card);
  });

  document.querySelectorAll(".edit-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      demarrerModification(btn.dataset.id);
    });
  });

  document.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      if (String(idEnModification) === String(id)) {
        quitterModeModification();
      }
      if (dbAnnonces) {
        dbAnnonces.child(String(id)).remove();
      } else {
        annonces = annonces.filter((a) => String(a.id) !== String(id));
        sauvegarderAnnoncesLocal();
        afficherAnnonces();
      }
    });
  });
}

function ecouterBaseAnnonces() {
  if (!dbAnnonces) {
    afficherAnnonces();
    return;
  }

  dbAnnonces.on("value", (snapshot) => {
    const data = snapshot.val();
    if (!data) {
      annonces = [];
    } else {
      annonces = Object.entries(data).map(([cle, valeur]) => ({
        ...valeur,
        id: valeur.id ?? cle
      }));
      annonces.sort((a, b) => Number(b.createdAt || 0) - Number(a.createdAt || 0));
    }
    sauvegarderAnnoncesLocal();
    afficherAnnonces();
  });
}

async function mettreAJourCompteurVisites() {
  if (!visitorCountEl) return;

  if (dbVisites) {
    try {
      const result = await dbVisites.transaction((courant) => (Number(courant) || 0) + 1);
      const total = result.snapshot ? result.snapshot.val() : null;
      if (typeof total === "number") {
        visitorCountEl.textContent = `Visites : ${total}`;
        return;
      }
    } catch (err) {
      console.warn("Compteur Firebase indisponible :", err);
    }
  }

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
    const maj = {
      id: idEnModification,
      titre,
      categorie,
      prix,
      auteur,
      description,
      contact,
      date: "Modifiée à l'instant"
    };

    if (dbAnnonces) {
      dbAnnonces.child(String(idEnModification)).update(maj);
    } else {
      annonces = annonces.map((item) =>
        String(item.id) === String(idEnModification) ? { ...item, ...maj } : item
      );
      sauvegarderAnnoncesLocal();
      afficherAnnonces();
    }
    quitterModeModification();
  } else {
    const id = String(Date.now());
    const nouvelleAnnonce = {
      id,
      createdAt: Date.now(),
      titre,
      categorie,
      prix,
      auteur,
      description,
      contact,
      date: "À l'instant"
    };

    if (dbAnnonces) {
      dbAnnonces.child(id).set(nouvelleAnnonce);
    } else {
      annonces.unshift(nouvelleAnnonce);
      sauvegarderAnnoncesLocal();
      afficherAnnonces();
    }
    annonceForm.reset();
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
});

ecouterBaseAnnonces();
mettreAJourCompteurVisites();
