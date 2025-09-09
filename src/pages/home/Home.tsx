import { useState } from "react";
import type Categoria from "../../models/Categoria";
import CardCategorias from "../../components/categoria/cardcategorias/CardCategorias";
import { buscar } from "../../services/Service";

function Home() {
  const [mostrarCards, setMostrarCards] = useState(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [categorias, setCategorias] = useState<Categoria[]>([]);

  async function buscarCategorias() {
      try {
          setIsLoading(true);
          await buscar('/categoria', setCategorias);
      } finally {
          setIsLoading(false);
      }
  }

  const handleMostrarCards = () => {
    buscarCategorias()
    setMostrarCards(true);
  };

  return (
    <section className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-center px-4">
      <h1 className="text-5xl font-extrabold text-blue-600 mb-4">
        Farmácia Bem Estar
      </h1>
      <p className="text-2xl text-gray-700 mb-6">
        Sua saúde em boas mãos.
      </p>
      <p className="text-lg text-gray-600 max-w-xl">
        Aqui você encontra medicamentos e produtos de qualidade, com segurança e confiança.
      </p>
      <button
        className="mt-8 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        onClick={handleMostrarCards}
      >
        Conheça nossos produtos
      </button>

      {mostrarCards && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 w-full max-w-4xl">
          {categorias.map((categoria) => (
            <CardCategorias key={categoria.id} categoria={categoria} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Home;
