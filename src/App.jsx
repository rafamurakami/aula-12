import Header from './components/Header/Header';
import Agenda from './components/Agenda/Agenda';
import Perfil from './components/Perfil';
import Produtos from './components/Produtos';
import Container from './components/Container';

function App() {
  return (
    <div>
      <Header />
      <main>
        <Container>
          <h1>Seja bem vindo a Barber Now!</h1>
          <p>Seu estilo começa aqui</p>
        </Container>
        <Perfil nome="Rafael" idade="28" perfil="Administrador" />
        <Perfil nome="João" idade="24" perfil="Cliente" />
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
