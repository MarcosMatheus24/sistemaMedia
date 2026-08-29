import { useState } from 'react';
import './App.css';

function App() {
  const [Av1, setAv1] = useState("");
  const [Av2, setAv2] = useState("");
  const [Av3, setAv3] = useState("");
  const [Av4, setAv4] = useState("");
  const [media, setMedia] = useState(null);
  const [message, setMessage] = useState("");

  function Calcular_media(e) {
    e.preventDefault();

    if (
      Av1.trim() === "" || 
      Av2.trim() === "" ||
      Av3.trim() === "" || 
      Av4.trim() === ""
    ) {
      setMessage("Preencha todos os campos!");
      return;
    }

    const nota1 = Number(Av1.replace(",", "."));
    const nota2 = Number(Av2.replace(",", "."));
    const nota3 = Number(Av3.replace(",", "."));
    const nota4 = Number(Av4.replace(",", "."));

    if (isNaN(nota1) || isNaN(nota2) || isNaN(nota3) || isNaN(nota4)) {
      setMessage("Digite apenas números válidos!");
      return;
    }

    const resultado = (nota1 + nota2 + nota3 + nota4) / 4;
    
    setMedia(resultado);
    setMessage("");
  }

  return (
    <div id='container'>
      <form onSubmit={Calcular_media}>
        <h1>Calculadora de Média Escolar</h1>
        <p>Veja sua média escolar abaixo</p>

        <input 
          type="text" 
          id="Av1"
          placeholder='Digite sua Av1'
          value={Av1}
          onChange={(e) => setAv1(e.target.value)} 
        />

        <input 
          type="text" 
          id='Av2'
          placeholder='Digite sua Av2'
          value={Av2}
          onChange={(e) => setAv2(e.target.value)}
        />

        <input 
          type="text"
          id='Av3'
          placeholder="Digite sua Av3"
          value={Av3}
          onChange={(e) => setAv3(e.target.value)}
        />

        <input 
          type="text"
          id='Av4'
          placeholder='Digite sua Av4'
          value={Av4}
          onChange={(e) => setAv4(e.target.value)}
        />

        <button type="submit">Calcular Média</button>

        {message && (
          <p className="message-error">
            {message}
          </p>
        )}

        <div className="resultado-container">
          <h2>Resultado</h2>
          <p>
            Sua média é: 
            <strong>{media !== null ? media.toFixed(2).replace(".", ",") : "--"}</strong>
          </p>
        </div>
      </form>
    </div>
  );
}

export default App;