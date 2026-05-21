const alunos = [
    {
        nome: 'Felipi Godoy',
        idade: 19,
        curso: 'TI ',
        nota: 8.0
    },
    {
        nome: 'Felipi Godoy',
        idade: 18,
        curso: 'MKT',
        nota: 9.0
    },
    {       
        nome: 'Gustavo',
        idade: 22,
        curso: 'ES',
        nota: 6.0
    },
    {       
       nome: 'João',
        idade: 29,
        curso: 'TI ',
        nota: 10
    },

     {       
        nome: 'Leandro',
        idade: 25,
        curso: 'Computaria',
        nota: 0
    }
]

const listaAlunos = document.getElementById('lista-alunos');

alunos.forEach((aluno) => {
    const situacao = aluno.nota >=7 ? 'Aprovado' : 'Revisar Conteúdo';

    listaAlunos.innerHTML += `
      <div class='card'>
            <h2>${aluno.nome}</h2>
            <p><strong>Idade:</strong> R$ ${aluno.idade}</p>
            <p><strong>Curso:</strong> ${aluno.curso}</p>
            <p><strong>Nota:</strong> ${aluno.nota}</p>
            <p><strong>Sitaução:</strong> ${situacao}</p>
        </div>

    `;
})