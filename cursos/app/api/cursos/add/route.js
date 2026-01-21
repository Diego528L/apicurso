// Arquivo: ./app/api/alunos/add/route.js

// Importa a classe NextResponse para devolver respostas HTTP (JSON, status, etc.)
import { NextResponse } from "next/server";

// Importa a função responsável por abrir a conexão com o banco de dados
import { openDB } from "@/lib/db";

// Função que será executada quando a API receber uma requisição POST
export async function POST(request) {

  // Converte o corpo da requisição (JSON) em um objeto JavaScript
  const body = await request.json();

  // Desestrutura o objeto, pegando apenas os campos nome e idade
  const { curso, aluno, nivel, horas, cidade, estado } = body;

  // Abre a conexão com o banco de dados
  const db = await openDB();

  // Monta o comando SQL para inserir um novo aluno na tabela
  // nome precisa estar entre aspas simples porque é texto
  // idade é convertida para número para evitar erro
  const sql = `
    INSERT INTO cursos (curso, aluno, nivel, horas, cidade, estado)
    VALUES ('${curso}', '${aluno}', '${nivel}', '${horas}', '${cidade}', '${estado}')
  `;

  // Executa o comando SQL no banco de dados
  await db.run(sql);

  // Retorna uma resposta JSON informando que o cadastro foi realizado com sucesso
  // status 201 indica que um novo recurso foi criado
  return NextResponse.json(
    { message: "Curso cadastrado com sucesso na Tabela" },
    { status: 201 }
  );
}
