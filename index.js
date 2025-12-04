const prompt = require("prompt-sync")()

const Agendas = []


function criarAgendamento(nome, horario, status) {
    return {
        nome: nome,
        horario: horario,
        status: status
    }
}


function agendar(nome, horario, status) {
    for (let i = 0; i < Agendas.length; i++) {
        if (Agendas[i].horario === horario) {
            return "Horário já reservado."
        }
    }

    const novo = criarAgendamento(nome, horario, status)
    Agendas.push(novo);
    return "Agendamento realizado com sucesso!"
}


function listarAgendamentos() {
    return Agendas
}


function cancelar(horario) {

    const novaLista = []
    let removido = false


    for (let i = 0; i < Agendas.length; i++) {
        if (Agendas[i].horario === horario) {
            removido = true
        } else {
            novaLista.push(Agendas[i])
        }
    }

    while (Agendas.length > 0) {
        Agendas.pop()
    }

    for (let i = 0; i < novaLista.length; i++) {
        Agendas.push(novaLista[i])
    }

    if (removido) {
        return "Agendamento cancelado."
    } else {
        return "Nenhum agendamento encontrado."
    }
}


function menu() {
    console.log("=== SISTEMA DE AGENDAMENTOS ===")
    console.log("1 - Criar agendamento")
    console.log("2 - Listar agendamentos")
    console.log("3 - Cancelar agendamento")
    console.log("4 - Sair")

    const opcao = prompt("Escolha uma opção: ")

    switch (opcao) {
        case "1":
            const nome = prompt("Nome: ")
            const horario = prompt("Horário: ")
            const status = prompt("Status: ")
            console.log(agendar(nome, horario, status))
            break

        case "2":
            console.log(listarAgendamentos())
            break

        case "3":
             const hora = prompt("Horário para cancelar: ")
              console.log(cancelar(hora))
         break

     case "4":
            console.log("Saindo...")
          return

      default:
            console.log("Opção inválida.")
    }

    menu()
}

menu()