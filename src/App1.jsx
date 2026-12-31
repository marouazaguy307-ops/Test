import { useState } from 'react';

import { useSelector, useDispatch } from 'react-redux';

import {
    ajouterStagiaire,
    supprimerStagiaire,
    modifierStagiaire
} from './redux/stagiaireSlice';


function App() {

    // Récupérer les stagiaires depuis Redux
    const stagiaires = useSelector(state => state.stagiaires);

    // Envoyer des actions à Redux
    const dispatch = useDispatch();


    // Les champs du formulaire
    const [id, setId] = useState('');
    const [matricule, setMatricule] = useState('');
    const [nom, setNom] = useState('');
    const [ville, setVille] = useState('');
    const [codepostal, setCodepostal] = useState('');
    const [moyenne, setMoyenne] = useState('');

    // Identifier le stagiaire à modifier
    const [idModif, setIdModif] = useState(null);

    // Les critères de recherche
    const [rechercheNom, setRechercheNom] = useState('');
    const [rechercheVille, setRechercheVille] = useState('');


    // Vider le formulaire
    const vider = () => {

        setId('');
        setMatricule('');
        setNom('');
        setVille('');
        setCodepostal('');
        setMoyenne('');

        setIdModif(null);
    };


    // Ajouter ou modifier un stagiaire
    const ajouter = () => {

        if (
            matricule === '' ||
            nom.trim() === '' ||
            ville.trim() === '' ||
            codepostal === '' ||
            moyenne === ''
        ) {
            alert('Tous les champs sont obligatoires');
            return;
        }

        if (Number(moyenne) < 0 || Number(moyenne) > 20) {
            alert('La moyenne doit être entre 0 et 20');
            return;
        }

        if (Number(codepostal) < 0) {
            alert('Le code postal doit être positif');
            return;
        }

        const existe = stagiaires.find(
            s =>
                Number(s.matricule) === Number(matricule) &&
                s.id !== idModif
        );

        if (existe) {
            alert('Matricule doit être unique');
            return;
        }


        // Préparer le nouveau stagiaire
        const nouveauStagiaire = {

            id: idModif !== null
                ? idModif
                : stagiaires.length > 0
                    ? Math.max(...stagiaires.map(s => s.id)) + 1
                    : 1,

            matricule: Number(matricule),

            nom: nom,

            codepostal: Number(codepostal),

            ville: ville,

            moyenne: Number(moyenne)
        };


        // Si on modifie un stagiaire
        if (idModif !== null) {

            dispatch(modifierStagiaire(nouveauStagiaire));

        }

        // Sinon, on ajoute un stagiaire
        else {

            dispatch(ajouterStagiaire(nouveauStagiaire));

        }

        vider();
    };


    // Supprimer un stagiaire
    const supprimer = (idSupp) => {

        dispatch(supprimerStagiaire(idSupp));

    };


    // Remplir le formulaire pour modifier
    const editer = (s) => {

        setId(s.id);

        setMatricule(s.matricule);

        setNom(s.nom);

        setVille(s.ville);

        setCodepostal(s.codepostal);

        setMoyenne(s.moyenne);

        setIdModif(s.id);
    };


    // Filtrer les stagiaires
    const stagiairesFiltres = stagiaires.filter(
        s =>
            s.ville.toLowerCase() === rechercheVille.trim().toLowerCase() &&
            s.nom.toLowerCase() === rechercheNom.trim().toLowerCase()
    );


    // Calculer les moyennes
    const moyennes = stagiaires.map(s => Number(s.moyenne));

    const max = stagiaires.length > 0
        ? Math.max(...moyennes)
        : 0;

    const min = stagiaires.length > 0
        ? Math.min(...moyennes)
        : 0;

    const moyClasse = stagiaires.length > 0
        ? moyennes.reduce((a, m) => a + m, 0) / stagiaires.length
        : 0;


    return (

        <div>

            <h2>Liste des stagiaires</h2>

            {stagiaires.length === 0 ? (

                <p style={{ color: 'red' }}>
                    Tableau des stagiaires vide
                </p>

            ) : (

                <table border="1">

                    <thead>

                        <tr>
                            <th>Id</th>
                            <th>Matricule</th>
                            <th>Nom</th>
                            <th>Ville</th>
                            <th>Code Postal</th>
                            <th>Moyenne</th>
                            <th>Supprimer</th>
                            <th>Editer</th>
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
                                    <button
                                        onClick={() => supprimer(s.id)}
                                    >
                                        Supprimer
                                    </button>
                                </td>

                                <td>
                                    <button
                                        onClick={() => editer(s)}
                                    >
                                        Editer
                                    </button>
                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            )}


            <h3>Formulaire</h3>

            Id :

            <input
                value={id}
                disabled
                readOnly
            />

            <br /><br />


            Matricule :

            <input
                type="number"
                value={matricule}
                onChange={e => setMatricule(e.target.value)}
            />

            <br /><br />


            Nom :

            <input
                value={nom}
                onChange={e => setNom(e.target.value)}
            />

            <br /><br />


            Ville :

            <input
                value={ville}
                onChange={e => setVille(e.target.value)}
            />

            <br /><br />


            Code Postal :

            <input
                type="number"
                value={codepostal}
                onChange={e => setCodepostal(e.target.value)}
            />

            <br /><br />


            Moyenne :

            <input
                type="number"
                value={moyenne}
                onChange={e => setMoyenne(e.target.value)}
            />

            <br /><br />


            <button onClick={ajouter}>
                {idModif !== null ? 'Modifier' : 'Ajouter'}
            </button>

            <button onClick={vider}>
                Vider
            </button>


            <h3>Recherche</h3>

            Nom :

            <input
                value={rechercheNom}
                onChange={e => setRechercheNom(e.target.value)}
            />

            <br /><br />


            Ville :

            <input
                value={rechercheVille}
                onChange={e => setRechercheVille(e.target.value)}
            />

            <br /><br />


            <h4>Résultats de recherche</h4>

            {rechercheNom.trim() === '' ||
            rechercheVille.trim() === '' ? (

                <p>
                    Veuillez saisir le nom et la ville.
                </p>

            ) : stagiairesFiltres.length === 0 ? (

                <p>
                    Aucun stagiaire trouvé.
                </p>

            ) : (

                <ul>

                    {stagiairesFiltres.map(s => (

                        <li key={s.id}>
                            {s.nom} - {s.ville} - {s.moyenne}
                        </li>

                    ))}

                </ul>

            )}


            <h3>Statistiques</h3>

            <ul>

                <li>
                    Moyenne la plus élevée : {max}
                </li>

                <li>
                    Moyenne la moins élevée : {min}
                </li>

                <li>
                    Moyenne de la classe : {moyClasse.toFixed(2)}
                </li>

            </ul>

        </div>

    );
}

export default App;