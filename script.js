
const stations = [
{
  nom: "Les 2 Alpes",
  departement: "Isère",
  photo: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80"
},
  { nom: "Alpe d'Huez", departement: "Isère" },
  { nom: "Chamrousse", departement: "Isère" },
  { nom: "Les 7 Laux", departement: "Isère" },
  { nom: "Villard-de-Lans", departement: "Isère" },
  { nom: "Autrans-Méaudre", departement: "Isère" },

  { nom: "Tignes", departement: "Savoie" },
  { nom: "Val d'Isère", departement: "Savoie" },
  { nom: "Les Arcs", departement: "Savoie" },
  { nom: "La Plagne", departement: "Savoie" },
  { nom: "Val Thorens", departement: "Savoie" },
  { nom: "Méribel", departement: "Savoie" },
  { nom: "Courchevel", departement: "Savoie" },
  { nom: "Les Menuires", departement: "Savoie" },
  { nom: "Les Saisies", departement: "Savoie" },
  { nom: "Val Cenis", departement: "Savoie" },
  { nom: "La Norma", departement: "Savoie" },
  { nom: "Aussois", departement: "Savoie" },
  { nom: "Valloire", departement: "Savoie" },

  { nom: "Chamonix", departement: "Haute-Savoie" },
  { nom: "Megève", departement: "Haute-Savoie" },
  { nom: "Avoriaz", departement: "Haute-Savoie" },
  { nom: "Morzine", departement: "Haute-Savoie" },
  { nom: "Les Gets", departement: "Haute-Savoie" },
  { nom: "La Clusaz", departement: "Haute-Savoie" },
  { nom: "Le Grand-Bornand", departement: "Haute-Savoie" },
  { nom: "Flaine", departement: "Haute-Savoie" },
  { nom: "Samoëns", departement: "Haute-Savoie" },

  { nom: "Serre Chevalier", departement: "Hautes-Alpes" },
  { nom: "Montgenèvre", departement: "Hautes-Alpes" }
];

const liste = document.getElementById("liste-stations");

stations.forEach(station => {
  const carte = document.createElement("article");
  carte.className = "station";

  
carte.innerHTML = `
  <div class="station-photo"></div>
  <div class="station-contenu">
    <h3>${station.nom}</h3>
    <p class="station-departement">${station.departement}</p>
    <p>Découvrez les informations de cette station.</p>
    <a href="station.html?nom=${encodeURIComponent(station.nom)}&departement=${encodeURIComponent(station.departement)}">
      Voir la fiche →
    </a>
  </div>
`;

if (station.photo) {
  carte.querySelector(".station-photo").style.backgroundImage =
    `url("${station.photo}")`;
  carte.querySelector(".station-photo").style.backgroundSize = "cover";
  carte.querySelector(".station-photo").style.backgroundPosition = "center";
}

liste.appendChild(carte);
});

const recherche = document.getElementById("recherche");

recherche.addEventListener("input", () => {
  const terme = recherche.value.toLowerCase().trim();

  document.querySelectorAll(".station").forEach(carte => {
    const nom = carte.querySelector("h3").textContent.toLowerCase();

    carte.style.display = nom.includes(terme) ? "block" : "none";
  });
});
// =================================
// ESPACE UTILISATEUR INFOSKI
// =================================

const authForm = document.getElementById("auth-form");
const userInfo = document.getElementById("user-info");
const authMessage = document.getElementById("auth-message");

const signupButton = document.getElementById("signup-button");
const loginButton = document.getElementById("login-button");
const logoutButton = document.getElementById("logout-button");

async function afficherUtilisateur(user) {
  if (user) {
    authForm.hidden = true;
    userInfo.hidden = false;

    const { data } = await supabaseClient
      .from("profiles")
      .select("username")
      .eq("id", user.id)
      .maybeSingle();
document.getElementById("welcome-message").textContent =
  "Bienvenue sur InfoSki, " +
  (data?.username || "Skieur") +
  " !";

await afficherStationsSuivies(user);

} else {
  authForm.hidden = false;
  userInfo.hidden = true;
}
}
// Afficher les stations suivies
async function afficherStationsSuivies(user) {
  const conteneur = document.getElementById("mes-stations");

  conteneur.textContent = "Chargement de tes stations...";

  const { data, error } = await supabaseClient
    .from("followed_stations")
    .select("station_name")
    .eq("user_id", user.id)
    .order("station_name");

  if (error) {
    conteneur.textContent = "Impossible de charger tes stations.";
    console.error(error);
    return;
  }

  if (!data || data.length === 0) {
    conteneur.textContent = "Tu ne suis encore aucune station.";
    return;
  }

  conteneur.innerHTML = "";

  data.forEach(station => {
    const ligne = document.createElement("p");
    ligne.textContent = "⭐ " + station.station_name;
    conteneur.appendChild(ligne);
  });
}
// Création de compte
signupButton.addEventListener("click", async () => {
  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (!username || !email || !password) {
    authMessage.textContent = "Merci de remplir tous les champs.";
    return;
  }

  if (password.length < 8) {
    authMessage.textContent =
      "Le mot de passe doit contenir au moins 8 caractères.";
    return;
  }

  authMessage.textContent = "Création du compte en cours...";

  const { error } = await supabaseClient.auth.signUp({
    email,
    password,
    options: {
      data: { username },
      emailRedirectTo: window.location.origin
    }
  });

  if (error) {
    authMessage.textContent = error.message;
  } else {
    authMessage.textContent =
      "Compte créé ! Vérifie ta boîte mail pour confirmer ton adresse.";
  }
});

// Connexion
loginButton.addEventListener("click", async () => {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (!email || !password) {
    authMessage.textContent =
      "Indique ton adresse e-mail et ton mot de passe.";
    return;
  }

  authMessage.textContent = "Connexion en cours...";

  const { data, error } = await supabaseClient.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    authMessage.textContent = error.message;
  } else {
    authMessage.textContent = "";
    await afficherUtilisateur(data.user);
  }
});

// Déconnexion
logoutButton.addEventListener("click", async () => {
  const { error } = await supabaseClient.auth.signOut();

  if (error) {
    authMessage.textContent = error.message;
  } else {
    afficherUtilisateur(null);
  }
});

// Vérifier si un utilisateur est déjà connecté
supabaseClient.auth.getSession().then(({ data }) => {
  afficherUtilisateur(data.session?.user || null);
});

// Suivre les changements de connexion
supabaseClient.auth.onAuthStateChange((_event, session) => {
  afficherUtilisateur(session?.user || null);
});
