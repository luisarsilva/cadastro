export class Pessoa {
    rg
    id;
    cpf
    nome;
    endereco;
    profissao;

    exibirRelatorio () {
        console.log(`\n--- Cadastro de usuario ---`);
        console.log(`RG: ${this.rg}`);
        console.log(`ID: ${this.id}`);
        console.log(`CPF: ${this.cpf}`);
        console.log(`Nome: ${this.nome}`);
        console.log(`Endereço: ${this.endereco}`);
        console.log(`profissão: ${this.profissao}`);
        console.log(`-----------------------------\n`)
    }
} 