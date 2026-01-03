import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Header from './components/Header'
import Footer from './components/Footer'
import Produk from './pages/Produk.jsx'
import ArticleDetail from './pages/ArticleDetail.jsx'
import ProdukDetail from './pages/ProdukDetail.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Header />
    <Routes>
      <Route path='/' element={<Home />}></Route>
      <Route path='/produk' element={<Produk/>}></Route>
      <Route path='/blog/:id' element={<ArticleDetail/>}></Route>
      <Route path='/produk/:id' element={<ProdukDetail/>}></Route>
    </Routes>
    <Footer />
    </>
  )
}

export default App
