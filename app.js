function buscarFilme() {
    let filme = document.getElementById("input-filme").value
    apiGet(filme);
}

async function apiGet(filme) {
    let dados = await fetch(
        `https://www.omdbapi.com/?apikey=2e5c90df&t=${filme}`
    )
    let resposta = await dados.json();
    apresentarDados(resposta);
}

function apresentarDados(resposta) {

    if (resposta.Response === "False") {
        alert("Filme não encontrado!");
        return;
    }

    document.getElementById('poster').src = resposta.Poster
    document.getElementById('titulo').innerHTML = resposta.Title
    document.getElementById('descricao').innerHTML = resposta.Plot
}