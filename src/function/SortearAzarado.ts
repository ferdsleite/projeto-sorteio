import Pessoa from "../model/Pessoa.js";
import Progresso from "../ui/progresso.js";

export default async function SortearAzarado(
    pessoas: Pessoa[], duracaoEmSegundos: number
): Promise<Pessoa> {
    let restantes = [...pessoas];
    const progresso = new Progresso(pessoas.length);
    const tempoEspera = (duracaoEmSegundos / pessoas.length) * 1000;

        for(let i = 0; i < pessoas.length; i++) {
            restantes = todosMenosUm(restantes);
            await esperar(tempoEspera)
            progresso.atualizar(i+1)
        }

        return restantes[0]
    }
    
    function todosMenosUm(pessoas: Pessoa[]): Pessoa[] {
        if(pessoas.length === 1) return pessoas;
        const sorteado = Math.floor(Math.random() * pessoas.length);
        pessoas.splice(sorteado, 1); //remove apenas o sorteado do array
        return pessoas; //retorna a lista sem o sorteado
    }

    function esperar(ms: number): Promise<void> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve()
        }, ms)
    })
}