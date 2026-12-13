
const stations = {
  "Tignes": {
    altitude: "2 100 m",
    domaine: "Tignes - Val d'Isère",
    pistes: "À consulter sur le site officiel",
    neige: "À consulter sur le bulletin officiel",
    meteo: "À consulter sur les prévisions météo"
  },

  "Chamrousse": {
    altitude: "1 700 m",
    domaine: "Chamrousse",
    pistes: "À consulter sur le site officiel",
    neige: "À consulter sur le bulletin officiel",
    meteo: "À consulter sur les prévisions météo"
  }
};

function comparer() {
  const nom1 = document.getElementById("station1").value;
  const nom2 = document.getElementById("station2").value;

  const station1 = stations[nom1];
  const station2 = stations[nom2];

  document.getElementById("resultats").innerHTML = `
    <h2>Résultats de la comparaison</h2>

    <div class="grid">
      <article class="station">
        <h3>${nom1}</h3>
        <p>Altitude : ${station1.altitude}</p>
        <p>Domaine : ${station1.domaine}</p>
        <p>Pistes : ${station1.pistes}</p>
        <p>Enneigement : ${station1.neige}</p>
        <p>Météo : ${station1.meteo}</p>
      </article>

      <article class="station">
        <h3>${nom2}</h3>
        <p>Altitude : ${station2.altitude}</p>
        <p>Domaine : ${station2.domaine}</p>
        <p>Pistes : ${station2.pistes}</p>
        <p>Enneigement : ${station2.neige}</p>
        <p>Météo : ${station2.meteo}</p>
      </article>
    </div>
  `;
}
