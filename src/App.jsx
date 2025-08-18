import Header from './components/Header/Header';
import Agenda from './components/Agenda/Agenda';
import Perfil from './components/Perfil';

function App() {
  return (
    <div>
      <Header />
      <main>
        <Perfil nome="Rafael" idade="28" perfil="Administrador" />
        <Perfil nome="João" idade="24" perfil="Cliente" />
        <Agenda />        
      </main>
    </div>
  );
}

export default App;
