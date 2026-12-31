import { createSlice } from '@reduxjs/toolkit';

const initialState = [
    { id: 1, matricule: 1454, nom: "Derraz", ville: "fes", codepostal: 20400, moyenne: 12.56 },
    { id: 2, matricule: 1455, nom: "Mansouri", ville: "fes", codepostal: 20400, moyenne: 14.67 },
    { id: 3, matricule: 3454, nom: "zaguy", ville: "casa", codepostal: 10400, moyenne: 11.45 }
];

const stagiaireSlice = createSlice({
    name: "stagiaires",
    initialState,

    reducers: {

        // Ajouter
        ajouterStagiaire: (state, action) => {
            state.push(action.payload);
        },

        // Supprimer
        supprimerStagiaire: (state, action) => {
            return state.filter(s => s.id !== action.payload);
        },

        // Modifier
        modifierStagiaire: (state, action) => {
            const index = state.findIndex(s => s.id === action.payload.id);

            if (index !== -1) {
                state[index] = action.payload;
            }
        }

    }
});

export const {
    ajouterStagiaire,
    supprimerStagiaire,
    modifierStagiaire
} = stagiaireSlice.actions;

export default stagiaireSlice.reducer;