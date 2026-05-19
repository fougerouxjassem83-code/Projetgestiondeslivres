{/* ************************************************* */}
{/*                                                   */}
{/*                   HOME.JSX                        */}
{/*                                                   */}
{/* ************************************************* */}

import LivreList from '../Composants/LivreList'
/* On importe le composant LivreList pour afficher la liste des livres */

function Home() {
    return (
        <div className="home">

            {/* -------- TITRE DE LA PAGE -------- */}
            <h1>Gestion des livres</h1>
            {/* On affiche le titre principal de l'application */}

            {/* -------- LISTE DES LIVRES -------- */}
            <LivreList />
            {/* On affiche le composant LivreList qui contient tous les livres */}

        </div>
    )
}

export default Home
/* On exporte le composant pour l'utiliser dans App.jsx */