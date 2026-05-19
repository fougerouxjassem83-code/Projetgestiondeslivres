{/* ************************************************* */}
{/*                                                   */}
{/*                  MON COMPOSANT LIVREITEM.JSX       */}
{/*                                                   */}
{/* ************************************************* */}

import { useNavigate } from 'react-router-dom'
/* On importe useNavigate pour naviguer vers la page de modification */

function LivreItem({ livre, onSupprimer }) {
    /* On reçoit les données du livre et la fonction supprimer en props */

    const navigate = useNavigate()
    /* On initialise useNavigate pour la navigation */

    return (
        <div className="livre-item">

            {/* -------- TITRE DU LIVRE -------- */}
            <h2>{livre.titre}</h2>
            {/* On affiche le titre du livre */}

            {/* -------- AUTEUR DU LIVRE -------- */}
            <p>Auteur : {livre.auteur}</p>
            {/* On affiche l'auteur du livre */}

            {/* -------- STATUT DU LIVRE -------- */}
            <p>Statut : {livre.statut ? 'Publié' : 'Non publié'}</p>
            {/* On affiche le statut selon la valeur booléenne */}

            {/* -------- BOUTONS ACTION -------- */}
            <div className="livre-item-buttons">

                {/* Bouton modifier — navigue vers la page de modification avec l'id */}
                <button onClick={() => navigate(`/modifier/${livre.id}`)}>
                    Modifier
                </button>

                {/* Bouton supprimer — appelle la fonction onSupprimer avec l'id */}
                <button onClick={() => onSupprimer(livre.id)}>
                    Supprimer
                </button>

            </div>

        </div>
    )
}

export default LivreItem
/* On exporte le composant pour l'utiliser dans LivreList.jsx */