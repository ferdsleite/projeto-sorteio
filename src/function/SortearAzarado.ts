import Pessoa from "../model/Pessoa.js";

export default function SortearAzarado(pessoas: Pessoa[]): Pessoa {
    let restantes = [...pessoas];

        for(let i = 0; i < pessoas.length; i++) {
            restantes = todosMenosUm(restantes)
        }

        return restantes[0]
    }
    
    function todosMenosUm(pessoas: Pessoa[]): Pessoa[] {
        if(pessoas.length === 1) return pessoas;
        const sorteado = Math.floor(Math.random() * pessoas.length);
        pessoas.splice(sorteado, 1); //remove apenas o sorteado do array
        return pessoas; //retorna a lista sem o sorteado
    }