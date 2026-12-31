import { useState } from 'react';
 
function App() {
  const [stagiaires, setStagiaires] = useState([
    { id: 1, matricule: 1454, nom: "Alaoui", codepostal: 20400, ville: "casa", moyenne: 12.56 },
    { id: 2, matricule: 1455, nom: "Mansouri", codepostal: 20400, ville: "casa", moyenne: 14.67 },
    { id: 3, matricule: 3454, nom: "Ramdani", codepostal: 10400, ville: "rabat", moyenne: 11.45 },
  ]);
 
  const [id, setId] = useState('');
  const [matricule, setMatricule] = useState('');
  const [nom, setNom] = useState('');
  const [ville, setVille] = useState('');
  const [codepostal, setCodepostal] = useState('');
  const [moyenne, setMoyenne] = useState(0);
  const [stagiaires2, setStagiaires2] = useState([]);
  const [idModif, setIdModif] = useState(null);
 
  const ajouter = () => {
    if (matricule === '' || nom === '' || ville === '' || codepostal === '' || moyenne === '') {
      alert('Tous les champs sont obligatoires');
      return;
    }
    if (Number(moyenne) < 0 || Number(moyenne) > 20) {
      alert('La moyenne doit être entre 0 et 20');
      return;
    }
    if (Number(codepostal) < 0 || Number(codepostal) > 20) {
      alert('Le code postal doit être entre 0 et 20');
      return;
    }
    const existe = stagiaires.find(s => Number(s.matricule) === Number(matricule) && s.id !== idModif);
    if (existe) {
      alert('Matricule doit être unique');
      return;
    }
 
    if (idModif !== null) {
      setStagiaires(stagiaires.map(s =>
        s.id === idModif ? { id: idModif, matricule: Number(matricule), nom, codepostal: Number(codepostal), ville, moyenne: Number(moyenne) } : s
      ));
      setIdModif(null);
    } else {
      const newId = stagiaires.length > 0 ? Math.max(...stagiaires.map(s => s.id)) + 1 : 1;
      setStagiaires([...stagiaires, { id: newId, matricule: Number(matricule), nom, codepostal: Number(codepostal), ville, moyenne: Number(moyenne) }]);
    }
    vider();
  };
 
  const supprimer = (idSupp) => {
    setStagiaires(stagiaires.filter(s => s.id !== idSupp));
  };
 
  const editer = (s) => {
    setId(s.id);
    setMatricule(s.matricule);
    setNom(s.nom);
    setVille(s.ville);
    setCodepostal(s.codepostal);
    setMoyenne(s.moyenne);
    setIdModif(s.id);
  };
 
  const vider = () => {
    setMatricule('');
    setNom('');
    setVille('');
    setCodepostal('');
    setMoyenne(0);
  };
 
  const filtrer = () => {
    setStagiaires2(stagiaires.filter(s => s.ville === ville && s.nom === nom));
  };
 
  const initialiser = () => {
    setStagiaires2([]);
  };
 
  const moyennes = stagiaires.map(s => Number(s.moyenne));
  const max = stagiaires.length > 0 ? Math.max(...moyennes) : 0;
  const min = stagiaires.length > 0 ? Math.min(...moyennes) : 0;
  const moyClasse = stagiaires.length > 0 ? moyennes.reduce((a, m) => a + m, 0) / stagiaires.length : 0;
 
  return (
    <div>
      <h2>Liste des Stagiaires</h2>
      {stagiaires.length === 0 ? <p style={{ color: 'red' }}>tableau des stagiaires vide</p> : (
        <table border="1">
          <thead>
            <tr><th>Id</th><th>Matricule</th><th>Nom</th><th>Ville</th><th>Code Postal</th><th>Moyenne</th><th>Supprimer</th><th>Editer</th></tr>
          </thead>
          <tbody>
            {stagiaires.map(s => (
              <tr key={s.id}>
                <td>{s.id}</td><td>{s.matricule}</td><td>{s.nom}</td><td>{s.ville}</td><td>{s.codepostal}</td><td>{s.moyenne}</td>
                <td><button onClick={() => supprimer(s.id)}>Supprimer</button></td>
                <td><button onClick={() => editer(s)}>Editer</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
 
      <h3>Formulaire</h3>
      id : <input value={id} disabled readOnly /><br /><br />
      Matricule : <input type="number" value={matricule} onChange={e => setMatricule(e.target.value)} /><br /><br />
      Nom : <input value={nom} onChange={e => setNom(e.target.value)} /><br /><br />
      Ville : <input value={ville} onChange={e => setVille(e.target.value)} /><br /><br />
      CodePostal : <input type="number" value={codepostal} onChange={e => setCodepostal(e.target.value)} /><br /><br />
      Moyenne : <input type="number" value={moyenne} onChange={e => setMoyenne(e.target.value)} /><br /><br />
 
      <button onClick={ajouter}>Ajouter</button>{' '}
      <button onClick={filtrer}>Filtrer ville et Nom</button>{' '}
      <button onClick={vider}>vider</button>{' '}
      <button onClick={initialiser}>initialiser recherche</button>
 
      <ul>
        <li>La Moyenne générale la plus Elevée : {max}</li>
        <li>La Moyenne générale la moins Elevée : {min}</li>
        <li>La Moyenne de la classe : {moyClasse}</li>
      </ul>
 
      <p>Tableau de recherche Vide</p>
      {stagiaires2.length === 0 ? <p>Tableau de recherche vide</p> : (
        <ul>{stagiaires2.map(s => <li key={s.id}>{s.nom} - {s.ville} - {s.moyenne}</li>)}</ul>
      )}
    </div>
  );
}
 
export default App;