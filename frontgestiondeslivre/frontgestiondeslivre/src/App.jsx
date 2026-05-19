{/* ************************************************* */}
{/*                                                   */}
{/*                   APP.JSX                         */}
{/*                                                   */}
{/* ************************************************* */}

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import AddLivre from './Pages/AddLivre'
import './App.css'

function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Route principale — liste des livres */}
                <Route path="/" element={<Home />} />

                {/* Route ajout d'un livre */}
                <Route path="/ajouter" element={<AddLivre />} />

                {/* Route modification d'un livre */}
                <Route path="/modifier/:id" element={<AddLivre />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App