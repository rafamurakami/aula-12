<<<<<<< HEAD
import Header from './components/Header/Header';
import Agenda from './components/Agenda/Agenda';

function App() {
  return (
    <div>
      <Header />
      <main>
        <Agenda />
      </main>
    </div>
  );
}

export default App;
=======
import EmailField from './components/EmailField'
import PasswordField from './components/PasswordField'
import Botao from './components/LoginButton'
import './App.css'

function App() {
  return(
  <div className='app-container'>
    <div className='login-card'>
      <h1 className="card-title">Portal Barber Now</h1>
      <p className="card-subtitle">Seu estilo começa aqui</p>
      <EmailField/>
      <PasswordField/>
      <Botao/>
    </div>
  </div>
  )
}

export default App
>>>>>>> 2722eba14f9f3479680912c94ef870fb10f28300
