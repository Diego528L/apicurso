// Arquivo: ./app/api/alunos/delete/[id]/route.js
// Rota dinâmica → recebe o ID do aluno pela URL
// Exemplo de endpoint:
// http://localhost:3001/api/alunos/delete/1

// Importa a classe NextResponse para enviar respostas HTTP em JSON
import { NextResponse } from "next/server";

// Importa a função responsável por abrir a conexão com o banco de dados
import { openDB } from "@/lib/db";

// Função executada quando a API recebe uma requisição DELETE
export async function DELETE(request, { params }) {

  // Extrai o id enviado na rota dinâmica (ex: /delete/1)
  const { id } = await params;

  // Abre a conexão com o banco de dados
  const db = await openDB();

  // Monta o comando SQL para remover o aluno pelo id
  // Number(id) garante que o valor seja numérico
  const sql = `
    DELETE FROM cursos
    WHERE id = ${Number(id)}
  `;

  // Exibe o SQL no console (útil para debug e aprendizado)
  console.log(sql);

  // Executa o comando SQL no banco de dados
  const res = await db.run(sql);

  // Exibe o retorno do banco (quantas linhas foram afetadas)
  console.log(res);

  // Retorna uma resposta JSON informando que o curso foi removido
  return NextResponse.json(
    { message: "Curso removido com sucesso..." },
    { status: 200 }
  );
}
