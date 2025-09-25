import terminal from "./terminal.js"

export default class Progresso{
    private barra: any

    constructor(private qtdeTotal: number) {
        this.barra = terminal.progressBar({
            width: 200,
            title: "Progress",
            eta: true,
            percent: true,
            syncMode: true,
            items: this.qtdeTotal,
        })
        this.barra.update(0)
    }
    atualizar(qtde: number) {
        this.barra.update(qtde/this.qtdeTotal)
    }
}



// async function testar() {
//     const progresso = new Progresso(100)
//     for(let i = 0; i < 100; i++) {
//         await esperar(20)
//         progresso.atualizar(i+1)
//     }
// }
// testar()