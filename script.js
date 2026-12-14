
const stations = [
  {
    nom: "Les 2 Alpes",
    departement: "Isère",
    photo: "https://www.france-voyage.com/tourisme/photos-deux-alpes-1509.htm"
  },
  {
    nom: "Alpe d'Huez",
    departement: "Isère",
    photo: "https://www.alpedhuez.com/fr/domaine-skiable-de-lalpe-dhuez/"
  },
  {
    nom: "Chamrousse",
    departement: "Isère",
    photo: "https://images-montagne.anmsm.fr/"
  },
  {
    nom: "Les 7 Laux",
    departement: "Isère",
    photo: "https://www.les7laux.com/hiver/la-station/presentation/photos-videos/"
  },
  {
    nom: "Villard-de-Lans",
    departement: "Isère",
    photo: "https://www.transaltitude.fr/"
  },
  {
    nom: "Autrans-Méaudre",
    departement: "Isère",
    photo: "https://images-montagne.anmsm.fr/"
  }
];


  {
    nom: "Tignes",
    departement: "Savoie",
    photo: ""
  },
  {
    nom: "Val d'Isère",
    departement: "Savoie",
    photo: ""
  },
  {
    nom: "Les Arcs",
    departement: "Savoie",
    photo: ""
  },
  {
    nom: "La Plagne",
    departement: "Savoie",
    photo: ""
  },
  {
    nom: "Val Thorens",
    departement: "Savoie",
    photo: ""
  },
  {
    nom: "Méribel",
    departement: "Savoie",
    photo: ""
  },
  {
    nom: "Courchevel",
    departement: "Savoie",
    photo: ""
  },
  {
    nom: "Les Menuires",
    departement: "Savoie",
    photo: ""
  },
  {
    nom: "Les Saisies",
    departement: "Savoie",
    photo: ""
  },
  {
    nom: "Val Cenis",
    departement: "Savoie",
    photo: ""
  },
  {
    nom: "La Norma",
    departement: "Savoie",
    photo: ""
  },
  {
    nom: "Aussois",
    departement: "Savoie",
    photo: ""
  },
  {
    nom: "Valloire",
    departement: "Savoie",
    photo: ""
  }


  {
    nom: "Chamonix",
    departement: "Haute-Savoie",
    photo: ""
  },
  {
    nom: "Megève",
    departement: "Haute-Savoie",
    photo: ""
  },
  {
    nom: "Avoriaz",
    departement: "Haute-Savoie",
    photo: ""
  },
  {
    nom: "Morzine",
    departement: "Haute-Savoie",
    photo: ""
  },
  {
    nom: "Les Gets",
    departement: "Haute-Savoie",
    photo: ""
  },
  {
    nom: "La Clusaz",
    departement: "Haute-Savoie",
    photo: ""
  },
  {
    nom: "Le Grand-Bornand",
    departement: "Haute-Savoie",
    photo: ""
  },
  {
    nom: "Flaine",
    departement: "Haute-Savoie",
    photo: ""
  },
  {
    nom: "Samoëns",
    departement: "Haute-Savoie",
    photo: ""
  }


  {
    nom: "Serre Chevalier",
    departement: "Hautes-Alpes",
    photo: ""
  },
  {
    nom: "Montgenèvre",
    departement: "Hautes-Alpes",
    photo: ""
  }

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
