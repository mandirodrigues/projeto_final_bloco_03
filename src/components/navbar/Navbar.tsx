import { Link } from "react-router-dom"

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <Link to='/home' className="text-xl font-bold">Farmácia</Link>

      <div className="flex space-x-6">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/categorias" className="hover:underline">Categorias</Link>
        <Link to='/cadastrarCategoria' className='hover:underline'>Cadastrar Categoria</Link>
        <Link to="/contato" className="hover:underline">Contato</Link>
      </div>
    </nav>
  )
}

export default Navbar;
