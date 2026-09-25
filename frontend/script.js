const API_URL = "https://backend-filmess.vercel.app";

async function buscarFilmes() {
    try {
        const resposta = await fetch(`${API_URL}/todos-filmes`);
        const filmes = await resposta.json(); 
        const sectionFilmes = document.querySelector(".filmes");
        
        if (!sectionFilmes) return;
        
        sectionFilmes.innerHTML = "";

        filmes.forEach((filme) => {
            sectionFilmes.innerHTML += `    
                <div class="filme-card" style="border: 1px solid #ccc; padding: 15px; margin-bottom: 10px; border-radius: 8px;">
                    <h2>${filme.title}</h2>
                    <p><strong>Gênero:</strong> ${filme.genre}</p>
                    <p><strong>Duração:</strong> ${filme.duration} minutos</p>
                    <p><strong>Classificação indicativa:</strong> ${filme.age_rating > 0 ? filme.age_rating + ' anos' : 'Livre'}</p>
                    
                    <!-- Botão de Apagar exigido na atividade -->
                    <button onclick="apagarFilme(${filme.id})" style="background-color: #ff4d4d; color: white; border: none; padding: 5px 10px; cursor: pointer; border-radius: 4px;">Apagar</button>
                    
                    <!-- Botão/Link para Editar -->
                    <button onclick="prepararEdicao(${filme.id}, '${filme.title}', '${filme.genre}', ${filme.duration}, ${filme.age_rating})" style="background-color: #ffa500; color: white; border: none; padding: 5px 10px; cursor: pointer; border-radius: 4px; margin-left: 5px;">Editar</button>
                </div>
            `;
        });
    } catch (error) {
        console.error("Erro ao buscar filmes:", error);
    }
}

const formCadastrar = document.querySelector("#form-cadastrar");
if (formCadastrar) {
    formCadastrar.addEventListener("submit", async (e) => {
        e.preventDefault();

        const titulo = document.querySelector("#titulo").value;
        const genero = document.querySelector("#genero").value;
        const duracao = Number(document.querySelector("#duracao").value);
        const classificacao = Number(document.querySelector("#classificacao").value);

        try {
            const resposta = await fetch(`${API_URL}/cadastrar-filmes`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ titulo, genero, duracao, classificacao })
            });

            if (resposta.ok) {
                alert("Filme cadastrado com sucesso!");
                window.location.href = "index.html";
            } else {
                alert("Erro ao cadastrar filme.");
            }
        } catch (error) {
            console.error("Erro:", error);
        }
    });
}


async function apagarFilme(id) {
    if (confirm("Tem certeza que deseja apagar este filme?")) {
        try {
            const resposta = await fetch(`${API_URL}/apagar-filme/${id}`, {
                method: "DELETE"
            });

            if (resposta.ok) {
                alert("Filme apagado com sucesso!");
                buscarFilmes(); 
            } else {
                alert("Erro ao apagar o filme.");
            }
        } catch (error) {
            console.error("Erro:", error);
        }
    }
}

function prepararEdicao(id, titulo, genero, duracao, classificacao) {
    localStorage.setItem("edit_id", id);
    localStorage.setItem("edit_titulo", titulo);
    localStorage.setItem("edit_genero", genero);
    localStorage.setItem("edit_duracao", duracao);
    localStorage.setItem("edit_classificacao", classificacao);

    window.location.href = "editar.html"; 
}

if (document.querySelector(".filmes")) {
    buscarFilmes();
}