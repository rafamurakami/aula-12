import Contador from "./components/Contador";
import ModoNoturno from "./components/ModoNoturno";
import FormularioContato from './components/Contatos'
import FiltroAgendamentos from "./components/FiltroAgendamentos";
import Carrinho from "./components/Carrinho";
import ItemFaq from "./components/ItemFaq";

function App() {
    return(
        <div>
            <Contador/>
            <ModoNoturno/>
            <FormularioContato />
            <FiltroAgendamentos />
            <Carrinho />
            <ItemFaq />
        </div>
    )
}

export default App