const hotelPost = document.getElementById("hotelPost");
const btnCadastrarHotel = document.getElementById("btnCadastrarHotel");
const apiUrlHoteis = "http://localhost:5057/api/Hoteis";
const divCards = document.getElementById("cards");

async function buscarHoteis() {
    try{
        const resposta = await fetch(apiUrlHoteis);
        if(!resposta.ok){
            throw new Error(`Erro HTTP: ${resposta.status}`);
        }
        const dados = await resposta.json();
        divCards.innerHTML = "";
        dados.forEach(dado => {
            //cricar elementos html para exibir dados
            let card = document.createElement("div");
            card.classList.add("card");
            card.innerHTML =    `<h2>Hotel ${dado.id}</h2>
                                <p>Nome: ${dado.nome}</p>
                                <p>Estrelas: ${"★".repeat(dado.qtdEstrelas)}</p>
                                <button onclick="mostrarDetalhes(${dado.id})">Ver Detalhes</button>
                                <div id="detalhes_hotel_${dado.id}" style="display: none;">
                                </div>
                                `;
            divCards.appendChild(card);
        });
    } catch (error){
        console.log("Erro ao buscar os dados:", error);
    }
}


async function mostrarDetalhes(hotelId) {
    const detalhesDiv = document.getElementById(`detalhes_hotel_${hotelId}`);
    if (detalhesDiv.style.display === "none"){
        detalhesDiv.style.display = "block";
        mostrarQuartos(hotelId);
    } else {
        detalhesDiv.style.display = "none";
            detalhesDiv.innerHTML = ""; //Limpa os detalhes para evitar duplicação
    }
}


async function mostrarQuartos(hotelId) {
    try {
        const response = await fetch(`${apiUrlHoteis}/${hotelId}`);
        // const response = await fecth ('https://localhost:5283/api/Hoteis/${hotelId}');
        if (response.ok){
            const hotel = await response.json();
            console.log("quartos: ", hotel.quartos);
            const detalhesDiv = document.getElementById(`detalhes_hotel_${hotelId}`);
            let quartosHTML = "<h4>Quartos:</h4>";
            hotel.quartos.forEach((quarto) => {
                quartosHTML += `<div class="quarto-card">
                <h5>Tipo: ${quarto.tipo}</h5>
                <p>Preço: R${quarto.preco}</p>
                </div>`;
            });
            detalhesDiv.innerHTML += quartosHTML;
        }
    } catch(error){
        console.error("Erro ao carregar quartos:", error)
    }
}





async function cadastrarHotel(event) {
    event.preventDefault();
    const nome = document.getElementById("nome").value;
    const cidade = document.getElementById("cidade").value;
    const qtdEstrelas = document.getElementById("qtdEstrelas").value;
    
    try{
        const resposta = await fetch(apiUrlHoteis, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                nome: nome,
                cidade: cidade,
                qtdEstrelas: qtdEstrelas,
            })
        });
        console.log("Resposta da API:", resposta);
        if(!resposta.ok){
            throw new Error ("Erro ao cadastrar o hotel");
        }
        //const dados = await resposta.json();
        console.log("Hotel cadastrado com sucesso:");
        hotelPost.reset();
        await buscarHoteis();
    } catch(error){
        console.log("Erro ao cadastrar o hotel:", error);
    }
}

hotelPost.addEventListener("submit", cadastrarHotel);







buscarHoteis();