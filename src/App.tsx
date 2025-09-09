import Home from "./pages/home/Home"
import Footer from "./components/footer/Footer"
import Navbar from "./components/navbar/Navbar"

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      {/* Navbar sempre visível */}
      <Navbar />

      {/* Conteúdo principal */}
      <main className="flex-grow px-4">
        <Home />  {/* Página inicial com slogan */}
      </main>

      {/* Footer sempre visível */}
      <Footer />
    </div>
  )
}

export default App
