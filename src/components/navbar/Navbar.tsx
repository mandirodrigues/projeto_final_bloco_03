import { Link } from "react-router-dom"

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <Link to='/home' className="text-xl font-bold">Farmácia</Link>

      <div className="flex space-x-6">
        <a href="/" className="hover:underline">Home</a>
        <a href="/categorias" className="hover:underline">Categorias</a>
        <a href="/contato" className="hover:underline">Contato</a>
      </div>
    </nav>
  )
}

export default Navbar;
