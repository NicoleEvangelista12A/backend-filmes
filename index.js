import express from "express";
import mysql2 from "mysql2";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

const sql = mysql2.createPool({
    host: "benserverplex.ddns.net",
    database: "alunos_filmes03TA",
    user: "alunos",
    password: "senhaAlunos"
});

app.get("/todos-filmes", (request, response) => {
    const selectCommand = "SELECT * FROM filmes_MyriaVitoriaNicoleBarros";

    sql.query(selectCommand, (error, data) => {
        if (error) {
            console.log(error);
            return response.status(500).json({ erro: "Erro ao consultar a base de dados" });
        }
        response.json(data);
    });
});

app.post("/cadastrar-filmes", (request, response) => {
    const { titulo, genero, duracao, classificacao } = request.body;

    const insertCommand = "INSERT INTO filmes_MyriaVitoriaNicoleBarros (title, genre, duration, age_rating) VALUES (?, ?, ?, ?)";

    sql.query(insertCommand, [titulo, genero, duracao, classificacao], (error) => {
        if (error) {
            console.log(error);
            return response.status(500).json({ erro: "Erro ao cadastrar o filme" });
        }
       
        response.status(201).json({
            message: "Filme cadastrado com sucesso"
        });
    });
});

app.put("/atualizar-filmes/:id", (request, response) => {
    const { id } = request.params;
    const { titulo, genero, duracao, classificacao } = request.body;

    const updateCommand = "UPDATE filmes_MyriaVitoriaNicoleBarros SET title = ?, genre = ?, duration = ?, age_rating = ? WHERE id = ?";
   
    sql.query(updateCommand, [titulo, genero, duracao, classificacao, id], (error) => {
        if (error) {
            console.log(error);
            return response.status(500).json({ erro: "Erro ao atualizar o filme" });
        }

        response.json({
            message: "Filme alterado com sucesso"
        });
    });
});

app.delete("/apagar-filme/:id", (request, response) => {
    const { id } = request.params;
    const deleteCommand = "DELETE FROM filmes_MyriaVitoriaNicoleBarros WHERE id = ?";
   
    sql.query(deleteCommand, [id], (error) => {
        if (error) {
            console.log(error);
            return response.status(500).json({ erro: "Erro ao apagar o filme" });
        }
       
        response.json({
            message: "Filme apagado com sucesso"
        });
    });
});

app.listen(PORT, () => {
    console.log(`Servidor a correr na porta ${PORT}`);
});