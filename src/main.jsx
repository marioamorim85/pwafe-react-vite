// Importa o StrictMode do React (modo que ajuda a encontrar erros e boas práticas)
import { StrictMode } from 'react'

// Importa a função createRoot, que liga o React ao browser (DOM)
import { createRoot } from 'react-dom/client'

// Importa os estilos globais (ficheiro index.css)
import './index.css'

// Importa o componente principal da aplicação (App.jsx)
import App from './App.jsx'

// Cria a "raiz" do React dentro da div com id="root" (está no index.html)
// E renderiza o componente <App /> dentro dessa div
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Aqui dizemos ao React para mostrar o App */}
    <App />
  </StrictMode>,
)
