import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
// dans cette importation de ajouterStagiaire,supprimerStagiaire,modifierStagiaire ona recuperer depuis le stagiaiteSlice
import {
    ajouterStagiaire,
    supprimerStagiaire,
    modifierStagiaire
} from './redux/stagiaireSlice';

function App() {
//useSelector permet de recuperer les donnees depuis store
    const stagiaires = useSelector(state => state.stagiaires);
//useDispatch permet d'envoyer une action depuis le store
    const dispatch = useDispatch();
//useState permet de modifier et de stocker les donner
    const [id, setId] = useState('');
    const [matricule, setMatricule] = useState('');
    const [nom, setNom] = useState('');
    const [ville, setVille] = useState('');
    const [codepostal, setCodepostal] = useState('');
    const [moyenne, setMoyenne] = useState('');

    const [idModif, setIdModif] = useState(null);

    const [nomR, setNomR] = useState('');
    const [villeR, setVilleR] = useState('');
    const [stagiaires2, setStagiaires2] = useState([]);

    const ajouter = () => {
        //la verification de champs 

        if (!matricule || !nom || !ville || !codepostal || !moyenne) {
            alert("Tous les champs sont obligatoires");
            return;
        }

        if (Number(codepostal) < 0 || Number(codepostal) > 20) {
            alert("Le code postal doit être entre 0 et 20");
            return;
        }

        if (Number(moyenne) < 0 || Number(moyenne) > 20) {
            alert("La moyenne doit être entre 0 et 20");
            return;
        }

        const existe = stagiaires.find(
            s => s.matricule === Number(matricule)
            && s.id !== idModif
        );

        if (existe) {
            alert("Matricule déjà existant");
            return;
        }

        if (idModif !== null) {

            dispatch(modifierStagiaire({
                id: idModif,
                matricule: Number(matricule),
                nom,
                ville,
                codepostal: Number(codepostal),
                moyenne: Number(moyenne)
            }));

            setIdModif(null);

        } else {

            const nouveauStagiaire = {
                id: Math.max(0, ...stagiaires.map(s => s.id)) + 1,
                matricule: Number(matricule),
                nom,
                ville,
                codepostal: Number(codepostal),
                moyenne: Number(moyenne)
            };

            dispatch(ajouterStagiaire(nouveauStagiaire));
        }

        vider();
    };

    const supprimer = (idSupp) => {
        dispatch(supprimerStagiaire(idSupp));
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
        setMoyenne('');
        setIdModif(null);
    };

    const filtrer = () => {

        const resultat = stagiaires.filter(s =>
            s.nom.toLowerCase().includes(nomR.toLowerCase()) &&
            s.ville.toLowerCase().includes(villeR.toLowerCase())
        );

        setStagiaires2(resultat);
    };

    const initialiserRecherche = () => {
        setNomR('');
        setVilleR('');
        setStagiaires2([]);
    };

    return (
        <div>

            <h1>Gestion des stagiaires</h1>

            <h2>Formulaire</h2>

            <input
                type="number"
                value={id}
                placeholder="ID"
                readOnly
            />

            <input
                type="number"
                value={matricule}
                placeholder="Matricule"
                onChange={e => setMatricule(e.target.value)}
            />

            <input
                type="text"
                value={nom}
                placeholder="Nom"
                onChange={e => setNom(e.target.value)}
            />

            <input
                type="text"
                value={ville}
                placeholder="Ville"
                onChange={e => setVille(e.target.value)}
            />

            <input
                type="number"
                value={codepostal}
                placeholder="Code postal"
                onChange={e => setCodepostal(e.target.value)}
            />

            <input
                type="number"
                value={moyenne}
                placeholder="Moyenne"
                onChange={e => setMoyenne(e.target.value)}
            />

            <button onClick={ajouter}>
                {idModif !== null ? "Modifier" : "Ajouter"}
            </button>

            <button onClick={vider}>Vider</button>

            <hr />

            {/* 2. Afficher les stagiaires */}

            <h2>Liste des stagiaires</h2>

            {stagiaires.length === 0 ? (
                <p style={{ color: 'red' }}>
                    Tableau des stagiaires vide
                </p>
            ) : (
                <table border="1">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Matricule</th>
                            <th>Nom</th>
                            <th>Ville</th>
                            <th>Code postal</th>
                            <th>Moyenne</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {stagiaires.map(s => (
                            <tr key={s.id}>
                                <td>{s.id}</td>
                                <td>{s.matricule}</td>
                                <td>{s.nom}</td>
                                <td>{s.ville}</td>
                                <td>{s.codepostal}</td>
                                <td>{s.moyenne}</td>

                                <td>
                                    <button onClick={() => supprimer(s.id)}>
                                        Supprimer
                                    </button>

                                    <button onClick={() => editer(s)}>
                                        Editer
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

            <hr />

            {/* 6. Recherche */}

            <h2>Recherche des stagiaires</h2>

            <input
                type="text"
                placeholder="Nom"
                value={nomR}
                onChange={e => setNomR(e.target.value)}
            />

            <input
                type="text"
                placeholder="Ville"
                value={villeR}
                onChange={e => setVilleR(e.target.value)}
            />

            <button onClick={filtrer}>Filtrer</button>

            <button onClick={initialiserRecherche}>
                Initialiser recherche
            </button>

            <ul>
                {stagiaires2.length === 0 ? (
                    <p>Tableau de recherche vide</p>
                ) : (
                    stagiaires2.map(s => (
                        <li key={s.id}>
                            {s.nom} - {s.ville} - {s.moyenne}
                        </li>
                    ))
                )}
            </ul>

        </div>
    );
}

export default App;