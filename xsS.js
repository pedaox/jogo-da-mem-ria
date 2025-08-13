
//crie um vetor vazio para amazenar as cartas ativas (viradas) da rodada 
var activeCards = []
var allImages 
function startGame(selectedTheme) {
    var imageExtension = ".png";
    if (selectedTheme === "festa") {
        var imagesFolder = "image-s/festa";
        var images = [
            "0",
            "1",
            "2",
            "3",
            "4",
            "5",
            "6",
            "7",
            "8",
            "9"
        ];
    } else if (selectedTheme === "mutante") {
        var imagesFolder = "image-s/mutante";
        var images = [
            "a",
            "b",
            "c",
            "d",
            "e",
            "f",
            "g",
            "h",
            "i",
            "j"
        ];
    }

    var numberOfCards = 10;
    if (images.length < numberOfCards) {
        alert("ERRO KKKK O número  de cartões selecionados é maior que o número de imagens salvas!")
    } else {
        images = images.slice(0, numberOfCards);
    }
    var imageCopy = images.slice(0)
    allImages = images.concat(imageCopy)
    //metodo para embaralhar as cartas
    allImages = shuffle(allImages)
    // crie uma variavel que será utilizada para macar o tempo de inicio de jogo
    var startTime
    //iremos criar a HTML de forma DINAMICA
    // a acessa nossa caixa de cartões
    var cardsBox = document.getElementById("cardsBox")
    for (let i = 0; i < allImages.length; i++) {
        let card = document.createElement("div")
        card.className = "card"
        let cardBack = document.createElement("div")
        cardBack.className = "cardBack show"
        cardBack.id = "cardBack-" + i
        let cardFront = document.createElement("img")
        cardFront.className = "cardFront hidden"
        cardFront.id = "cardFront-" + i + "-" + allImages[i]
        cardFront.src = imagesFolder + "/" + allImages[i] + imageExtension
        cardBack.onclick = function () {
            if (startTime === undefined) {
                startTime = new Date()
            }
            activeCards.push(cardFront)
            if (activeCards.length <= 2) {
                flipCard(cardBack, cardFront)
            }
            if (activeCards.length === 2) {
                if (isMatch(activeCards[0], activeCards[1])) {
                    activeCards[0].classList.add("match");
                    activeCards[1].classList.add("match");
                    activeCards = []
                    if (isEndOfGame()) {
                        setTimeout(function () {
                            let totalTime = Math.round((new Date() - startTime) / 1000)
                            alert("fim de jogo! seu tempo foi de : " + totalTime + " segundos.\n Percione F5 para recomeçar.")
                        }, 500)
                    }
                }
            } else {
                hidedCardsAfterDelay()
    
            }
        }
        card.appendChild(cardBack)
        card.appendChild(cardFront)
    
        cardsBox.appendChild(card)
    }
    
}
 // função que ira embaralhar as cartas 
 function shuffle(array) {
    return array.sort(function (a, b) {
        return (Math.random() * 2 - 1);
    });
}

function flipCard(card1, card2) {
    card1.classList.remove("show")
    card1.classList.add("hidden")
    card2.classList.remove("hidden")
    card2.classList.add("show")
}

function hidedCardsAfterDelay() {
    setTimeout(function () {
        let idCard0 = activeCards[0].id.split("-")[1]   
        let idCard1 = activeCards[1].id.split("-")[1]
        let cardBack0 = document.getElementById("cardBack-" + idCard0)
        let cardBack1 = document.getElementById("cardBack-" + idCard1)
        flipCard(activeCards[0], cardBack0)
        flipCard(activeCards[1], cardBack1)
        activeCards = []
    }, 2000)
}

function isMatch(card1, card2) {
    if (card1.id.split("-")[2] === card2.id.split("-")[2]) {
        return true
    } else {
        return false
    }
}

function isEndOfGame() {
    let matchedCards = document.getElementsByClassName("match");
    if (matchedCards.length === allImages.length) {
        return true
    }
    else { return false }
}