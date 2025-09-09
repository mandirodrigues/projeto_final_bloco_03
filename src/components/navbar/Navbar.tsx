
function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">Farmácia</h1>
      <div className="flex space-x-6">
        <a href="/" className="hover:underline">Home</a>
        <a href="/categorias" className="hover:underline">Categorias</a>
        <a href="/contato" className="hover:underline">Contato</a>
      </div>
    </nav>
  )
}

export default Navbar;
