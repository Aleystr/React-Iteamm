import { Routes, Route } from 'react-router-dom'
import Footer from './components/Footer'
import PaginaInicio from './pages/PaginaInicio'
import PaginaHabitos from './pages/PaginaHabitos'
import PaginaDetalhes from './pages/PaginaDetalhes'
import PageNotFound from './pages/PageNotFound'
import Cabecalho from './components/Cabecalho'

function App() {
  return(
    <div>
      <Cabecalho/>
      <Routes>
        <Route path='/' element={<PaginaInicio/>}/>
        <Route path='/habitos' element={<PaginaHabitos/>}/>
        <Route path='/habito/:id' element={<PaginaDetalhes/>}/>
        <Route path='*' element={<PageNotFound/>}/>
      </Routes>
      <Footer/>      
    </div>
  )
}

export default App
