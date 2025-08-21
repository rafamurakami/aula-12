import { useState } from 'react';
import Header from './components/Header/Header';
import Agenda from './components/Agenda/Agenda';
import Perfil from './components/Perfil';
import Produtos from './components/Produtos';
import Container from './components/Container';


function App() {
  const [utilizadorLogado, setUtilizadorLogado] = useState(null);

  return (
    <div>
      <Header />
       {utilizadorLogado ? (
        <div>
          <p>Bem-vindo, {utilizadorLogado.nome}!</p>
          <button onClick={() => setUtilizadorLogado(null)}>Logout</button>
        </div>
      ):(
        <div>
          <p>Por favor, faça o login.</p>
          <button onClick={() => setUtilizadorLogado({nome:'Rafael'})}>Login</button>
        </div>
      )}
      <main>
        <Container>
          <h1>Seja bem vindo a Barber Now!</h1>
          <h2>Seu estilo começa aqui</h2>
        </Container>
        <Perfil nome="Rafael" idade="28" perfil="Administrador" />
        <div>
          <Produtos nome="Combo: Corte+Barba" preco={55.00} emEstoque={true} />
          <Produtos nome="Minoxidil" preco={35.00} emEstoque={false} />
        </div>
        <Agenda />        
      </main>
    </div>
  );
}

export default App;
