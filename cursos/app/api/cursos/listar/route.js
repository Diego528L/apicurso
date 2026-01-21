// Arquivo: ./app/api/alunos/listar/route.js
// Endpoint responsável por listar todos os alunos cadastrados

// Importa a classe NextResponse para enviar respostas HTTP em JSON
import { NextResponse } from "next/server";

// Importa a função responsável por abrir a conexão com o banco de dados
import { openDB } from "@/lib/db";

// Importa a função que inicializa o banco e cria as tabelas, se necessário
import { initDb } from "@/lib/initDB";

// Função executada quando a API recebe uma requisição GET
export async function GET() {

    // Inicializa o banco de dados
    // (cria a tabela alunos caso ela ainda não exista)
    await initDb();

    // Abre a conexão com o banco de dados
    const db = await openDB();

    // Comando SQL para buscar todos os alunos da tabela alunos
    const sql = `
    SELECT * 
    FROM cursos
  `;

    // Executa o SQL e armazena o resultado em um array de alunos
    const cursos = await db.all(sql);

    // Retorna a lista de alunos em formato JSON para o Front-End
    return NextResponse.json(cursos, { status: 200 });
}
