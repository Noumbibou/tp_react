function Voiture() {
    // Déclaration de l'état de la voiture avec un objet
    const [voiture, setVoiture] = useState({
      marque: "Toyota",
      modele: "Corolla",
      annee: 2022,
      couleur: "Rouge",
    });
const changerCouleur = () => {
      setVoiture({ ...voiture, couleur: "Bleu" });
    };
      return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2>Informations sur la voiture :</h2>
        <p>Marque : {voiture.marque}</p>
        <p>Modèle : {voiture.modele}</p>
        <p>Année : {voiture.annee}</p>
        <p>Couleur : {voiture.couleur}</p>
  
        <button onClick={changerCouleur}>Changer la couleur</button>
      </div>
    );
  }

export default Voiture;
