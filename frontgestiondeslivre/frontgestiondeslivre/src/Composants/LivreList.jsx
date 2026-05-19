{/* ************************************************* */}
{/*                                                   */}
{/*                 MON COMPOSANT LIVRELIST.JSX       */}
{/*                                                   */}
{/* ************************************************* */}

import { useEffect, useState } from 'react'
/* On importe useEffect pour charger les livres au démarrage */
/* On importe useState pour stocker la liste des livres */

import { useNavigate } from 'react-router-dom'
/* On importe useNavigate pour naviguer vers les autres pages */

import axios from 'axios'
/* On importe axios pour faire les requêtes vers notre API */

import LivreItem from './LivreItem'
/* On importe le composant LivreItem pour afficher chaque livre */

function LivreList() {

    const [livres, setLivres] = useState([])
    /* On crée un state pour stocker la liste des livres */

    const navigate = useNavigate()
    /* On initialise useNavigate pour la navigation */

    {/* -------- RÉCUPÉRER TOUS LES LIVRES AU CHARGEMENT -------- */}
    useEffect(() => {
        axios.get('http://localhost:3000/api/livres')
        /* On appelle l'API pour récupérer tous les livres */
            .then(res => setLivres(res.data))
            /* On stocke les livres dans le state */
            .catch(err => console.log(err))
            /* On affiche l'erreur dans la console si problème */
    }, [])
    /* Le tableau vide signifie que useEffect s'exécute une seule fois au chargement */

    {/* -------- SUPPRIMER UN LIVRE -------- */}
    const supprimerLivre = (id) => {
        axios.delete(`http://localhost:3000/api/livres/${id}`)
        /* On appelle l'API pour supprimer le livre avec cet id */
            .then(() => {
                setLivres(livres.filter(livre => livre.id !== id))
                /* On retire le livre supprimé de la liste sans recharger la page */
            })
            .catch(err => console.log(err))
    }

    return (
        <div className="livre-list">

            {/* -------- BOUTON AJOUTER -------- */}
            <button onClick={() => navigate('/ajouter')}>
                {/* Au clic on navigue vers la page d'ajout */}
                + Ajouter un livre
            </button>

            {/* -------- LISTE DES LIVRES -------- */}
            {livres.map(livre => (
                <LivreItem
                    key={livre.id}
                    /* La key permet à React d'identifier chaque élément de la liste */
                    livre={livre}
                    /* On passe les données du livre au composant LivreItem */
                    onSupprimer={supprimerLivre}
                    /* On passe la fonction supprimer au composant LivreItem */
                />
            ))}

        </div>
    )
}

export default LivreList
/* On exporte le composant pour l'utiliser dans Home.jsx */