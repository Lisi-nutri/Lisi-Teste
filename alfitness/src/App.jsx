import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider } from './context/AppContext'

import Splash from './pages/Splash'
import Nome from './pages/Nome'
import Objetivo from './pages/Objetivo'
import Dados from './pages/Dados'
import Preferencias from './pages/Preferencias'
import Atividade from './pages/Atividade'
import Preview from './pages/Preview'
import Planos from './pages/Planos'
import Home from './pages/Home'
import Cardapio from './pages/Cardapio'
import Treino from './pages/Treino'
import Progresso from './pages/Progresso'
import Checkin from './pages/Checkin'
import Receitas from './pages/Receitas'
import ReceitaDetalhe from './pages/ReceitaDetalhe'
import Perfil from './pages/Perfil'
import Registro from './pages/Registro'
import Humor from './pages/Humor'

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-dark-bg flex justify-center">
          <Routes>
            <Route path="/" element={<Splash />} />
            <Route path="/nome" element={<Nome />} />
            <Route path="/objetivo" element={<Objetivo />} />
            <Route path="/dados" element={<Dados />} />
            <Route path="/preferencias" element={<Preferencias />} />
            <Route path="/atividade" element={<Atividade />} />
            <Route path="/preview" element={<Preview />} />
            <Route path="/planos" element={<Planos />} />
            <Route path="/home" element={<Home />} />
            <Route path="/cardapio" element={<Cardapio />} />
            <Route path="/treino" element={<Treino />} />
            <Route path="/progresso" element={<Progresso />} />
            <Route path="/checkin" element={<Checkin />} />
            <Route path="/receitas" element={<Receitas />} />
            <Route path="/receitas/:id" element={<ReceitaDetalhe />} />
            <Route path="/humor" element={<Humor />} />
            <Route path="/perfil" element={<Perfil />} />
            <Route path="/registro" element={<Registro />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </BrowserRouter>
    </AppProvider>
  )
}
