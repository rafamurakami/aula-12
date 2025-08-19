import Contador from "./components/Contador";
import ModoNoturno from "./components/ModoNoturno";
import FormularioContato from './components/Contatos'
import FiltroAgendamentos from "./components/FiltroAgendamentos";

function App() {
    return(
        <div>
            <Contador/>
            <ModoNoturno/>
            <FormularioContato />
            <FiltroAgendamentos />
        </div>
    )
}

export default App