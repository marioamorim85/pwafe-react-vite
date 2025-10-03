import { Link } from "react-router-dom";
import Counter from "./Counter.jsx";
import Card from "./components/Card.jsx";

function Home() {
  const features = [
    { icon: "⚡", title: "Rápido", desc: "Build e HMR com Vite." },
    { icon: "🧩", title: "Componentes", desc: "Reutiliza e compõe UI." },
    { icon: "🎯", title: "Produtividade", desc: "Escreve menos CSS, faz mais." },
  ];

  return (
    <>
      {/* Hero */}
      {/* Íste classname é utilizado para criar um efeito de gradiente no fundo */}
      <div className="bg-gradient-to-b from-white to-blue-50">
        {/* Esta classneme é utilizado para centralizar o conteúdo*/}
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 text-center">
          {/* Esta classe é utilizada para estilizar o título */}
          <h1 className="text-4xl md:text-6xl font-bold text-blue-600">
            Hello World em React 🚀
          </h1>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Bem-vindo à página inicial do nosso projeto!
          </p>
        </div>
      </div>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f) => (
            <Card key={f.title} className="hover:shadow-md transition">
              <div className="text-3xl">{f.icon}</div>
              <h3 className="mt-3 text-lg font-semibold">{f.title}</h3>
              <p className="mt-1 text-gray-600 text-sm">{f.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Counter estilizado (Ex.3) */}
      <section className="max-w-6xl mx-auto px-4 pb-12">
        <Card className="max-w-md mx-auto">
          <h4 className="text-sm uppercase tracking-wide text-gray-500">Counter</h4>
          <Counter />
        </Card>
      </section>

      {/* CTA (Ex.4) */}
      <section className="text-center pb-16">
        <h2 className="text-2xl font-semibold">Pronto para falar connosco?</h2>
        <p className="text-gray-600 mt-2">Entra em contacto e respondemos rapidamente.</p>
        <Link
          to="/contact"
          className="mt-4 inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 font-medium text-white shadow hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Ir para Contacto
        </Link>
      </section>
    </>
  );
}

export default Home;
