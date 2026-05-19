{/* ************************************************* */}
{/*                                                   */}
{/*                 MON COMPOSANT LIVREFORME.JSX      */}
{/*                                                   */}
{/* ************************************************* */}

import { useState, useEffect } from 'react'
/* On importe useState pour gérer les champs du formulaire */
/* On importe useEffect pour charger les données si on est en mode modification */

import { useNavigate, useParams } from 'react-router-dom'
/* On importe useNavigate pour rediriger après soumission */
/* On importe useParams pour récupérer l'id dans l'URL si modification */

import axios from 'axios'
/* On importe axios pour communiquer avec notre API */

function LivreForm() {

    const [titre, setTitre] = useState('')
    /* State pour stocker le titre du livre */

    const [auteur, setAuteur] = useState('')
    /* State pour stocker l'auteur du livre */

    const [statut, setStatut] = useState(false)
    /* State pour stocker le statut du livre, false par défaut */

    const navigate = useNavigate()
    /* On initialise useNavigate pour la redirection */

    const { id } = useParams()
    /* On récupère l'id dans l'URL — existe seulement en mode modification */

    {/* -------- CHARGER LES DONNÉES SI MODE MODIFICATION -------- */}
    useEffect(() => {
        if (id) {
            /* Si un id est présent dans l'URL on est en mode modification */
            axios.get(`http://localhost:3000/api/livres/${id}`)
            /* On récupère les données du livre à modifier */
                .then(res => {
                    setTitre(res.data.titre)
                    /* On pré-remplit le champ titre */
                    setAuteur(res.data.auteur)
                    /* On pré-remplit le champ auteur */
                    setStatut(res.data.statut)
                    /* On pré-remplit le champ statut */
                })
                .catch(err => console.log(err))
        }
    }, [id])
    /* useEffect se déclenche quand l'id change */

    {/* -------- SOUMETTRE LE FORMULAIRE -------- */}
    const handleSubmit = (e) => {
        e.preventDefault()
        /* On empêche le rechargement de la page */

        const livreData = { titre, auteur, statut }
        /* On prépare les données à envoyer */

        if (id) {
            /* -------- MODE MODIFICATION -------- */
            axios.put(`http://localhost:3000/api/livres/${id}`, livreData)
            /* On envoie les nouvelles données au backend */
                .then(() => navigate('/'))
                /* On redirige vers la liste après modification */
                .catch(err => console.log(err))
        } else {
            /* -------- MODE CRÉATION -------- */
            axios.post('http://localhost:3000/api/livres', livreData)
            /* On envoie les données du nouveau livre au backend */
                .then(() => navigate('/'))
                /* On redirige vers la liste après création */
                .catch(err => console.log(err))
        }
    }

    return (
        <div className="livre-form">

            {/* -------- TITRE DE LA PAGE -------- */}
            <h1>{id ? 'Modifier un livre' : 'Ajouter un livre'}</h1>
            {/* On affiche un titre différent selon le mode */}

            {/* -------- FORMULAIRE -------- */}
            <form onSubmit={handleSubmit}>

                {/* -------- CHAMP TITRE -------- */}
                <div>
                    <label>Titre</label>
                    <input
                        type="text"
                        value={titre}
                        onChange={(e) => setTitre(e.target.value)}
                        /* On met à jour le state titre à chaque frappe */
                        placeholder="Titre du livre"
                        required
                    />
                </div>

                {/* -------- CHAMP AUTEUR -------- */}
                <div>
                    <label>Auteur</label>
                    <input
                        type="text"
                        value={auteur}
                        onChange={(e) => setAuteur(e.target.value)}
                        /* On met à jour le state auteur à chaque frappe */
                        placeholder="Auteur du livre"
                        required
                    />
                </div>

                {/* -------- CHAMP STATUT -------- */}
                <div>
                    <label>Statut</label>
                    <input
                        type="checkbox"
                        checked={statut}
                        onChange={(e) => setStatut(e.target.checked)}
                        /* On met à jour le state statut selon la case cochée */
                    />
                    <span> Publié</span>
                </div>

                {/* -------- BOUTON SOUMETTRE -------- */}
                <button type="submit">
                    {id ? 'Modifier' : 'Ajouter'}
                    {/* On affiche un texte différent selon le mode */}
                </button>

                {/* -------- BOUTON ANNULER -------- */}
                <button type="button" onClick={() => navigate('/')}>
                    Annuler
                    {/* On redirige vers la liste sans sauvegarder */}
                </button>

            </form>

        </div>
    )
}

export default LivreForm
/* On exporte le composant pour l'utiliser dans les pages */