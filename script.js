
const stations = [
  {
    nom: "Les 2 Alpes",
    departement: "Isère",
    photo: "https://cdn.bfldr.com/WIENNW6Q/as/7wsgf9vkhs5kpvrpj88hmw7z/Les_2_Alpes_Aerial_Valley_Day_c_Luka_Leroy__Les_2_Alpes?auto=webp&width=1024"
  },
  {
    nom: "Alpe d'Huez",
    departement: "Isère",
    photo: "https://i.natgeofe.com/n/b583a817-5675-4bd1-bf27-9ced238a08ae/Alpedehuez3_web.jpg"
  },
  {
    nom: "Chamrousse",
    departement: "Isère",
    photo: "https://www.chamrousse.com/medias/images/prestataires/multitailles/1920x1440_chamrousse-reservation-location-hebergement-appartement-chalet-station-ski-montagne-isere-alpes-france-31611.jpg"
  },
  {
    nom: "Les 7 Laux",
    departement: "Isère",
    photo: "https://woody.cloudly.space/app/uploads/les-sept-laux/2019/09/thumbs/dji-0281-1920x1080.jpg"
  },
  {
    nom: "Villard-de-Lans",
    departement: "Isère",
    photo: "https://www.france-voyage.com/visuals/communes/villard-de-lans-13527-2_w100.webp"
  },
  {
    nom: "Autrans-Méaudre",
    departement: "Isère",
    photo: "https://www.autrans-location.com/wp-content/uploads/2025/11/ski-de-fond-vercors-25.jpg"
  },
  {
    nom: "Tignes",
    departement: "Savoie",
    photo: "https://tignes.cache.ephoto.fr/link/3c9igq/ufs1bwk0m3y365c.jpg"
  },
  {
    nom: "Val d'Isère",
    departement: "Savoie",
    photo: "https://photos.travelmyth.com/blog/30159-Val_d_Isere_vue_aerienne.jpg?width=1380"
  },
  {
    nom: "Les Arcs",
    departement: "Savoie",
    photo: "https://www.irishexaminer.com/cms_media/module_img/8512/4256266_8_articleinline_Oroko_Arc_1950.jpg"
  },
  {
    nom: "La Plagne",
    departement: "Savoie",
    photo: "https://www.ski-lifts.com/app/uploads/2024/12/La-Plagne-scaled.jpg"
  },
  {
    nom: "Val Thorens",
    departement: "Savoie",
    photo: "https://cdn-s-www.ledauphine.com/images/9943CDEC-F76A-4D86-A1A0-CD841037C118/NW_raw/la-station-de-val-thorens-a-ete-elue-pour-la-neuvieme-fois-meilleure-station-au-monde-photo-le-dl-g-s-1731436496.jpg"
  },
  {
    nom: "Méribel",
    departement: "Savoie",
    photo: "https://petit-montagnard.fr/wp-content/uploads/2024/02/Meribel-domaines-skiables-France-min.jpeg"
  },
  {
    nom: "Courchevel",
    departement: "Savoie",
    photo: "https://reservation.courchevel.com/medias/images/info_menu/multitailles/1920x1440_compressed-village-02-221.jpg"
  },
  {
  nom: "Les Menuires",
  departement: "Savoie",
  photo: "https://static.lesmenuires.com/medias/hero/m/6012ddc313752.jpg"
},
  {
    nom: "Les Saisies",
    departement: "Savoie",
    photo: "https://static.apidae-tourisme.com/filestore/objets-touristiques/images/187/232/20965563.jpg"
  },
  {
    nom: "Val Cenis",
    departement: "Savoie",
    photo: "https://cdn.indebergen.nl/media/ogdefmtk/lanslevillard.jpeg?anchor=center&format=webp&height=870&mode=crop&quality=80&width=1160"
  },
  {
    nom: "La Norma",
    departement: "Savoie",
    photo: "https://skipass.fr/p/resorts/648/header-la-norma-91bc3-1.jpg"
  },
  {
    nom: "Aussois",
    departement: "Savoie",
    photo: "https://media.skirentalsolution.sport2000.fr/images/cache/post_cover/post/5b719c03e654b.jpeg"
  },
  {
    nom: "Valloire",
    departement: "Savoie",
    photo: "https://static.valloire.net/app/uploads/2026/03/pieds-dans-le-videapernet-otvalloire-hd-241224-041-1600x900.jpg"
  },
  {
    nom: "Chamonix",
    departement: "Haute-Savoie",
    photo: "https://cdn-v2.leotrippi.com/documents/chamonix-ski-resort.jpg"
  },
  {
    nom: "Megève",
    departement: "Haute-Savoie",
    photo: "https://pictures.latribune.fr/cdn-cgi/image/format%3Dauto%2Cwidth%3D1200%2Cheight%3D675/media/melody/2025/12/25/larchitecte-henry-jacques-le-meme-a-dessine-les-codes-et-les-premiers-chalets-de-la-station-1766683907_6a646ed27d4964e646ed27d4922746v_.jpg"
  },
  {
    nom: "Avoriaz",
    departement: "Haute-Savoie",
    photo: "https://woody.cloudly.space/app/uploads/hautesavoiemontblanc/2025/09/thumbs/poppr-VR-1920x960.webp"
  },
  {
    nom: "Morzine",
    departement: "Haute-Savoie",
    photo: "https://en.morzine-avoriaz.com/app/uploads/iris-images/3279/20211207-sam-ingles-74-1920x1080-f50_50.webp"
  },
  {
    nom: "Les Gets",
    departement: "Haute-Savoie",
    photo: "https://woody.cloudly.space/app/uploads/lesgets/2026/08/thumbs/20701/ratio_2_1_medium/2020-12-03-drone-village-neige-hd-lesgets-mel-carle-dji-0823-640x320.webp"
  },
  {
    nom: "La Clusaz",
    departement: "Haute-Savoie",
    photo: "https://res.cloudinary.com/ht4mr7djk/image/upload/v1658668436/Resort%20Images/Covers/Desktop/r72.jpg"
  },
  {
    nom: "Le Grand-Bornand",
    departement: "Haute-Savoie",
    photo: "https://woody.cloudly.space/app/uploads/legrandbornand/2025/10/thumbs/H22_Vue-village_-T.Vattard-Le-Grand-Bornand-Tourisme_007-1920x640-crop-1759310880.webp"
  },
  {
    nom: "Flaine",
    departement: "Haute-Savoie",
    photo: "https://www.dronestagr.am/wp-content/uploads/2015/02/flaine-scaled.jpg"
  },
  {
    nom: "Samoëns",
    departement: "Haute-Savoie",
    photo: "https://en.ski-france.com/media/cache/gallery_default_940-664_80/218386-Samo%C3%ABns-ski-resort-.jpg"
  },
  {
    nom: "Serre Chevalier",
    departement: "Hautes-Alpes",
    photo: "https://www.serre-chevalier.com/sites/default/files/styles/1920_720/public/2026-05/hiver2026-2027_0.jpg?itok=UHpDQ7wx"
  },
  {
    nom: "Montgenèvre",
    departement: "Hautes-Alpes",
    photo: "https://www.iloveski.org/wp-content/uploads/2019/02/montgenevre-france-1068x611.jpg"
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
    <p>
  Consultez la météo, l'enneigement et les webcams
  de ${station.nom}, dans les ${station.departement}.
</p>

<a href="station?nom=${encodeURIComponent(station.nom)}&departement=${encodeURIComponent(station.departement)}">
  Voir la météo et l'enneigement de ${station.nom} →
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
