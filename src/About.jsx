import { useState } from "react";
import { Link } from "react-router-dom";

// Componente auxiliar: avatar por iniciais
function InitialsAvatar({ name }) {
  const initials = name.split(" ").map(p => p[0]).slice(0,2).join("").toUpperCase();
  return (
    <div className="h-12 w-12 rounded-full bg-blue-600 text-white grid place-items-center font-semibold">
      {initials}
    </div>
  );
}

function TeamCard({ name, role, bio }) {
  return (
    <article className="bg-white rounded-xl shadow p-6">
      <div className="flex items-center gap-3">
        <InitialsAvatar name={name} />
        <div>
          <h3 className="text-lg font-semibold">{name}</h3>
          <p className="text-sm text-gray-600">{role}</p>
        </div>
      </div>
      <p className="mt-3 text-sm text-gray-700">{bio}</p>
    </article>
  );
}

function FaqItem({ id, q, a, openId, setOpenId }) {
  const open = openId === id;
  return (
    <div className="border rounded-lg">
      <button
        className="w-full text-left px-4 py-3 font-medium hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
        aria-expanded={open}
        aria-controls={`faq-${id}`}
        onClick={() => setOpenId(open ? null : id)}
      >
        {q}
      </button>
      <div
        id={`faq-${id}`}
        className={`px-4 transition-all duration-200 ${open ? "py-3" : "max-h-0 overflow-hidden"}`}
      >
        {open && <p className="text-gray-700 text-sm">{a}</p>}
      </div>
    </div>
  );
}

export default function About() {
  const [openId, setOpenId] = useState(null);

  const team = [
    { name: "Ana Sousa", role: "Frontend", bio: "UI e acessibilidade." },
    { name: "Bruno Lima", role: "Backend", bio: "APIs e bases de dados." },
    { name: "Carla Reis", role: "QA", bio: "Testes e qualidade." },
  ];

  const faqs = [
    { id: 1, q: "Qual é a vossa missão?", a: "Entregar software simples e sólido, com foco no utilizador." },
    { id: 2, q: "Que tecnologias usam?", a: "React, Vite, Tailwind e APIs REST/GraphQL." },
    { id: 3, q: "Como posso contactar?", a: "Usa a página Contacto — respondemos rápido." },
  ];

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-6xl mx-auto px-4 py-12 md:py-20 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-600">Sobre nós</h1>
          <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
            Esta é a página "Sobre" do nosso projeto React!
          </p>
        </div>
      </section>

      {/* Missão & Valores */}
      <section className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <article className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold">Missão</h2>
          <p className="mt-2 text-gray-700">Criar aplicações úteis, rápidas e acessíveis.</p>
        </article>
        <article className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold">Valores</h2>
          <ul className="mt-2 list-disc pl-5 text-gray-700">
            <li>Transparência</li>
            <li>Qualidade</li>
            <li>Aprendizagem contínua</li>
          </ul>
        </article>
      </section>

      {/* Métricas */}
      <section className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { n: "12+", label: "Projetos" },
          { n: "8", label: "Parceiros" },
          { n: "100%", label: "Entrega" },
          { n: "0", label: "Bugs críticos" },
        ].map((m) => (
          <div key={m.label} className="bg-white rounded-xl shadow p-6 text-center">
            <div className="text-3xl font-bold text-blue-600">{m.n}</div>
            <div className="text-xs uppercase tracking-wide text-gray-500 mt-1">{m.label}</div>
          </div>
        ))}
      </section>

      {/* Equipa */}
      <section className="max-w-6xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-semibold mb-4">Equipa</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {team.map((t) => <TeamCard key={t.name} {...t} />)}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-6xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-semibold mb-4">FAQ</h2>
        <div className="space-y-3">
          {faqs.map((f) => (
            <FaqItem key={f.id} {...f} openId={openId} setOpenId={setOpenId} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-12">
        <h2 className="text-2xl font-semibold">Queres saber mais?</h2>
        <p className="text-gray-600 mt-2">Fala connosco — respondemos rapidamente.</p>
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
