// Arquivo: ./app/api/alunos/edit/[id]/route.js
// Rota dinâmica → recebe o ID do aluno pela URL
// Exemplo de endpoint:
// http://localhost:3001/api/alunos/edit/1

// Importa a classe NextResponse para enviar respostas HTTP em JSON
import { NextResponse } from "next/server";

// Importa a função responsável por abrir a conexão com o banco de dados
import { openDB } from "@/lib/db";

// Função executada quando a API recebe uma requisição PUT (edição)
export async function PUT(request, { params }) {

    // Extrai o id enviado na rota dinâmica (ex: /edit/1)
    const { id } = await params;

    // Converte o corpo da requisição (JSON) em um objeto JavaScript
    const body = await request.json();

    // Desestrutura os dados que serão atualizados
    const { curso, aluno, nivel, horas, cidade, estado } = body;

    // Abre a conexão com o banco de dados
    const db = await openDB();

    // Monta o comando SQL para atualizar o curso
    // curso, aluno, nivel, horas, cidade e estado precisam estar entre aspas simples por serem texto
    // id é convertido para número para evitar erro
    const sql = `
    UPDATE cursos
    SET curso = '${curso}', aluno = '${aluno}', nivel = '${nivel}', horas = '${horas}', cidade = '${cidade}', estado = '${estado}'
    WHERE id = ${Number(id)}
  `;

    // Executa o comando SQL no banco de dados
    await db.run(sql);

    // Retorna uma resposta JSON informando sucesso na atualização
    return NextResponse.json(
        { message: "Curso atualizado com sucesso" },
        { status: 200 }
    );
}
