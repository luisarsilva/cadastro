import readline from 'readline-sync';
import { Pessoa } from './Pessoa.js';

console.log("=== SISTEMA DE CADASTRO === \n")

//1. criando uma copia do objeto na memória RAM
const ObjPessoa = new Pessoa();
const Pessoa2 = new Pessoa();

//2. Coletando dados do usuário via terminal
ObjPessoa.rg = readline.questionInt("Digite o RG da pessoa: ")
ObjPessoa.id = readline.questionInt("Digite o ID da pessoa: ");
ObjPessoa.cpf = readline.questionInt("Digite o CPF da pessoa: ")
ObjPessoa.nome = readline.question("Digite o se nome: ");
ObjPessoa.endereco = readline.question("Digite o seu endereco: ");
ObjPessoa.profissao = readline.question("Digite a sua profissao: ");

//3. Processamento e Saída utilizando os métodos da Classe
console.log("\nProcessando regras de negócio...");
ObjPessoa.exibirRelatorio();

//4. Coletando dados do usuário via terminal
Pessoa2.rg = readline.questionInt("Digite o RG da pessoa: ")
Pessoa2.id = readline.questionInt("Digite o ID da pessoa: ");
Pessoa2.cpf = readline.questionInt("Digite o CPF da pessoa: ")
Pessoa2.nome = readline.question("Digite o se nome: ");
Pessoa2.endereco = readline.question("Digite o seu endereco: ");
Pessoa2.profissao = readline.question("Digite a sua profissao: ");
//5. Processamento e Saída utilizando os métodos da Classe
console.log("\nProcessando regras de negócio...");
Pessoa2.exibirRelatorio();

// digitar antes de executar chcp65001