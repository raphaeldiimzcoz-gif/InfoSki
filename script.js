
const stations = [
  { nom: "Les 2 Alpes", departement: "Isère" },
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
  <h3>${station.nom}</h3>
  <p>${station.departement}</p>
  <p>Découvrez les informations de cette station.</p>
  <a href="station.html?nom=${encodeURIComponent(station.nom)}&departement=${encodeURIComponent(station.departement)}">
    Voir la fiche →
  </a>
`;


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
