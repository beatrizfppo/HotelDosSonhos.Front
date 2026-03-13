const quartoPost = document.getElementById("quartoPost");
const btnCadastrarQuarto = document.getElementById("btnCadastrarQuarto");
const apiUrlQuartos = "http://localhost:5057/api/Quartos";
const apiUrlHoteis = "http://localhost:5057/api/Hoteis";
const divCards = document.getElementById("cards");

async function buscarQuartos() {
    try{
        const resposta = await fetch(apiUrlQuartos);
        if(!resposta.ok){
            throw new Error(`Erro HTTP: ${resposta.status}`);
        }
        const dados = await resposta.json();
        divCards.innerHTML = "";
        dados.forEach(dado => {
            //cricar elementos html para exibir dados
            let card = document.createElement("div");
            card.classList.add("card");
            card.innerHTML =     `<h2>${dado.id}</h2>
                                <p>Tipo: ${dado.tipo}</p>
                                <p>Preço: ${dado.preco}</p>
                                <p>Hotel: ${dado.nomeHotel}</p>`;
            divCards.appendChild(card);
        });
    } catch (error){
        console.log("Erro ao buscar os dados:", error);
    }
}

async function CadastrarQuarto(event) {
    event.preventDefault();
    const hotelId = document.getElementById("hotel").value;
    const tipo = document.getElementById("tipo").value;
    const preco = document.getElementById("preco").value;
    
    try{
        const resposta = await fetch(apiUrlQuartos, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                hotelId: hotelId,
                tipo: tipo,
                preco: preco,
            })
        });
        console.log("Resposta da API:", resposta);
        if(!resposta.ok){
            throw new Error ("Erro ao cadastrar o quarto");
        }
        //const dados = await resposta.json();
        console.log("Quarto cadastrado com sucesso");
        quartoPost.reset();
        await buscarQuartos();
    } catch(error){
        console.log("Erro ao cadastrar o quarto:", error);
    }
}

quartoPost.addEventListener("submit", CadastrarQuarto);

buscarQuartos();

async function carregarHoteis() {
    try {
        const response = await fetch(apiUrlHoteis);
        if (!response.ok) throw new Error("Falha ao carregar hoteis");

        const dados = await response.json();
        //Aqui vai o resto do código

        const SelectHotel = document.getElementById("hotel");
        SelectHotel.innerHTML = "<option value = '' >Selecione um hotel </option>";
        dados.forEach((dado) => {
            const option = document.createElement("option");
            option.value = dado.id;
            option.textContent = `${dado.nome}`;
            SelectHotel.appendChild(option);
        });



    } catch (error){
        console.error(error);
    }
}

carregarHoteis();