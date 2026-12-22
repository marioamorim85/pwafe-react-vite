# PWAFE · Programação Web com React e Vite

## Laboratório de estado · Contador com limites

Abre [Counter.jsx](src/Counter.jsx) e segue o valor desde `useState(min)` até à função `clamp`. Experimenta o componente com estes parâmetros numa cópia local:

```jsx
<Counter min={2} max={9} step={3} title="Lugares ocupados" />
```

Parte de 2 e incrementa três vezes. A sequência esperada é **2 → 5 → 8 → 9**. O último passo termina no máximo permitido. Depois usa a reposição e confirma que regressa a 2. O que deve acontecer à percentagem quando os limites são iguais?

## Ambiente

![React](https://img.shields.io/badge/React-19.1.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-Latest-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.1.13-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-7.9.1-CA4245?style=for-the-badge&logo=react-router&logoColor=white)

## 📝 Descrição

Projeto desenvolvido para a disciplina **PWAFE (Programação Web com FrameWorks Frontend)** do curso de **Desenvolvimento de Software** no **ISTEC**.

Esta aplicação React moderna utiliza Vite como bundler para um desenvolvimento rápido e eficiente, com suporte a Hot Module Replacement (HMR) e configurações otimizadas de ESLint.

## ✨ Funcionalidades

- 🎨 **Interface moderna** com TailwindCSS
- 🧭 **Navegação** com React Router DOM
- 📱 **Design responsivo**
- ⚡ **Hot Module Replacement** para desenvolvimento rápido
- 🔧 **ESLint** configurado para qualidade de código
- 📊 **Componentes reutilizáveis**

## Estrutura do projeto

- [Entrada da aplicação](src/main.jsx)
- [Composição da interface](src/App.jsx)
- [Contador](src/Counter.jsx)
- [Dependências e comandos](package.json)

## 🚀 Como executar

### Pré-requisitos

- Node.js (versão 16 ou superior)
- npm ou yarn

### Instalação

1. **Clone o repositório**

```bash
git clone https://github.com/marioamorim85/pwafe-react-vite.git
cd pwafe-react-vite
```

2. **Instale as dependências**

```bash
npm install
```

3. **Execute o servidor de desenvolvimento**

```bash
npm run dev
```

4. **Abra no navegador**

```
http://localhost:5173
```

## 📜 Scripts Disponíveis

| Script            | Descrição                            |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Inicia o servidor de desenvolvimento |
| `npm run build`   | Gera a build de produção             |
| `npm run preview` | Visualiza a build de produção        |
| `npm run lint`    | Executa o ESLint                     |

## 🎓 Contexto Académico

**Instituição:** ISTEC  
**Curso:** Desenvolvimento de Software - 2º Ano  
**Disciplina:** PWAFE (Programação Web com FrameWorks Frontend)  
**Carga Horária:** 50h  
**Ano Letivo:** 2025-2026 (1º Semestre)

## 📚 Conceitos Aprendidos

- ⚛️ Fundamentos do React (Components, Props, State, Hooks)
- 🛣️ Roteamento com React Router
- 🎨 Estilização moderna com TailwindCSS
- ⚡ Build tools modernos (Vite)
- 📝 Boas práticas de desenvolvimento frontend
- 🔧 Configuração de ferramentas de desenvolvimento

## 🤝 Contribuição

Este é um projeto académico, mas sugestões e melhorias são bem-vindas!

1. Faça um Fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto é desenvolvido para fins educacionais como parte do curriculum do ISTEC.

---

**Desenvolvido com ❤️ por [Mário Amorim](https://github.com/marioamorim85)**
