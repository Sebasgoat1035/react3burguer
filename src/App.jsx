import { useState } from "react"

//Componentes layout
import { Header } from "./features/layout/components/Header"
import { Content } from './features/layout/components/Content'
import { Footer } from "./features/layout/components/Footer"

//Componentes views
import { Articles } from "./features/views/Articles"
import { Offers } from "./features/views/Offers"

//Componentes auth
import { Myaccount } from "./features/auth/components/Myaccount"
import { Mybuys } from "./features/auth/components/Mybuys"
import { Myfavorites } from "./features/auth/components/Myfavorites"

import { HashRouter, Routes, Route } from "react-router-dom"

function App() {

  const [carrito, setCarrito] = useState(0)
  const [favoritos, setFavoritos] = useState(0)

  const agregarCarrito = () => {
    setCarrito(carrito + 1)
  }

  const agregarFavorito = () => {
    setFavoritos(favoritos + 1)
  }

  return (
    <HashRouter>
      <Header carrito={carrito} favoritos={favoritos}></Header>

      <Routes>
        <Route path="/" element={<Content />} />
        <Route path="/articles" element={<Articles agregarCarrito={agregarCarrito} agregarFavorito={agregarFavorito} />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/myaccount" element={<Myaccount />} />
        <Route path="/mybuys" element={<Mybuys />} />
        <Route path="/myfavorites" element={<Myfavorites />} />
      </Routes>

      <Footer></Footer>
    </HashRouter>
  )
}

export default App