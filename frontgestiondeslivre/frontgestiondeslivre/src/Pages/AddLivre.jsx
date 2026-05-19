{/* ************************************************* */}
{/*                                                   */}
{/*                 ADDLIVRE.JSX                      */}
{/*                                                   */}
{/* ************************************************* */}

import LivreForm from '../Composants/LivreForm'
/* On importe le composant LivreForm pour afficher le formulaire */

function AddLivre() {
    return (
        <div className="add-livre">

            {/* -------- FORMULAIRE -------- */}
            <LivreForm />
            {/* On affiche le formulaire de création ou modification */}

        </div>
    )
}

export default AddLivre
/* On exporte le composant pour l'utiliser dans App.jsx */