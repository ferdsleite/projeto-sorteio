import CarregarPessoas from "./function/CarregarPessoas.js";
import SortearAzarado from "./function/SortearAzarado.js";
import terminal from "./ui/terminal.js";

async function rodar() {
    const pessoas = CarregarPessoas('src/data/dados.csv');
    const duracaoEmSegundos = 5;
    const azarado = await SortearAzarado(pessoas, duracaoEmSegundos);
    
    terminal.clear();
    
    terminal.white("\n\nO").brightRed(" AZARADO")
    terminal.bold.brightGreen(" MAIS SORTUDO").white(" é \n");
    terminal.brightYellow(azarado.toString());
    terminal("\n\n🎉🎉🎉🎉🎉🎉🎉")
    console.log();

}

rodar()

// console.log(azarado.toString());
// pessoas.forEach((p) => console.log(p.toString())); para criar a lista

