// Importamos os hooks do React que nos permitem gerir estado e efeitos
import { useState, useEffect } from "react";

function Contact() {
  // Estado principal do formulário
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    telefone: "",
    mensagem: ""
  });

  // Estado para erros de validação por campo
  const [errors, setErrors] = useState({});

  // Estado que indica se o formulário está a ser submetido
  // Enquanto for true → botão fica desativado e texto muda para "A enviar..."
  const [isSubmitting, setIsSubmitting] = useState(false);

  // useEffect → Carregar dados guardados do localStorage
  // Corre apenas uma vez quando o componente monta (array de dependências vazio [])
  useEffect(() => {
    try {
      const saved = localStorage.getItem("contactForm");
      if (saved) {
        setFormData(JSON.parse(saved)); // converte de string → objeto e repõe no estado
      }
    } catch (err) {
      console.warn("Falha ao ler do localStorage:", err);
    }
  }, []);

  // useEffect → Guardar os dados sempre que o formData mudar
  // Corre a cada alteração nos inputs
  useEffect(() => {
    try {
      localStorage.setItem("contactForm", JSON.stringify(formData));
    } catch (err) {
      console.warn("Falha ao escrever no localStorage:", err);
    }
  }, [formData]);

  // Atualiza o estado quando o utilizador escreve num input
  const handleChange = (e) => {
    const { name, value } = e.target;

    // Se for o campo telefone → garante só dígitos e máximo de 9
    const nextValue =
      name === "telefone" ? value.replace(/\D/g, "").slice(0, 9) : value;

    setFormData((prev) => ({ ...prev, [name]: nextValue }));
  };

  // Validação simples dos campos obrigatórios
  const validateForm = () => {
    const newErrors = {};

    if (!formData.nome.trim()) newErrors.nome = "O nome é obrigatório.";
    if (!formData.email.trim()) newErrors.email = "O email é obrigatório.";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "O email não é válido.";
    if (!formData.telefone.trim())
      newErrors.telefone = "O telefone é obrigatório.";
    if (!formData.mensagem.trim())
      newErrors.mensagem = "A mensagem é obrigatória.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // true se não houver erros
  };

  // Função chamada ao submeter o formulário
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return; // não envia se houver erros

    setIsSubmitting(true); // bloqueia botão e muda texto

    // Simula chamada à API com delay de 2 segundos
    setTimeout(() => {
      console.log("📦 Dados do formulário:", formData); // mostra no console
      alert(`Obrigado, ${formData.nome}! Iremos contactar-te em breve.`);

      // Limpa o rascunho guardado
      try {
        localStorage.removeItem("contactForm");
      } catch (err) {
        console.warn("Falha ao remover do localStorage:", err);
      }

      // Limpa o formulário
      setFormData({ nome: "", email: "", telefone: "", mensagem: "" });

      setIsSubmitting(false); // desbloqueia botão
    }, 2000);
  };

  // JSX que desenha o formulário
  return (
    <div>
      <h1>Contacte-nos 📞</h1>

      {/* Formulário controlado pelo React */}
      <form onSubmit={handleSubmit}>
        {/* Campo Nome */}
        <input
          type="text"
          name="nome"
          placeholder="Nome"
          value={formData.nome}
          onChange={handleChange}
          autoComplete="name"
        />
        {errors.nome && <p style={{ color: "red" }}>{errors.nome}</p>}

        {/* Campo Email */}
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          autoComplete="email"
        />
        {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}

        {/* Campo Telefone */}
        <input
          type="tel"
          name="telefone"
          placeholder="Telefone"
          value={formData.telefone}
          onChange={handleChange}
          inputMode="numeric" // força teclado numérico em mobile
        />
        {errors.telefone && <p style={{ color: "red" }}>{errors.telefone}</p>}

        {/* Campo Mensagem */}
        <textarea
          name="mensagem"
          placeholder="Mensagem"
          value={formData.mensagem}
          onChange={handleChange}
          rows={5}
        />
        {errors.mensagem && <p style={{ color: "red" }}>{errors.mensagem}</p>}

        {/* Botão de envio controlado pelo estado isSubmitting */}
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "A enviar..." : "Enviar"}
        </button>
      </form>

      {/* Preview em JSON do estado atual do formulário (debug/aprendizagem) */}
      <pre>{JSON.stringify(formData, null, 2)}</pre>
    </div>
  );
}

export default Contact;
