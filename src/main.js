
const startButton = document.getElementById('startButton');
const container = document.getElementById('cardContainer');
const targetNumberBox = document.getElementById('targetNumberBox');
const noAnswerButton = document.getElementById('noAnswerButton');
const resultBox = document.getElementById('resultBox');

const gameState = {
    selectedCards: [],
    startTime: null,
    targetNumber: null,
    currentHand: []
};

function setTargetNumber() {
    gameState.targetNumber = Math.floor(Math.random() * (30 - 3 + 1)) + 3;
    targetNumberBox.textContent = `목표: ${gameState.targetNumber}`;
}

function createPlayingcard() {
    const list = [];
    for (let i = 0; i < 10; i++) {
        const randomnumber = Math.floor(Math.random() * 15) + 1;
        list.push(randomnumber);
    }
    return list;
}


function checkSolutionExists(cardHand, target) {
    const n = cardHand.length;
    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            if (cardHand[i] + cardHand[j] === target) {
                return true;
            }
        }
    }
    return false;
}

function handleNoAnswer() {
    const timeTaken = performance.now() - gameState.startTime;

    const solutionExists = checkSolutionExists(gameState.currentHand, gameState.targetNumber);

    if (!solutionExists) {
        resultBox.textContent = `성공! 걸린 시간은 ${(timeTaken / 1000).toFixed(2)}초!`;
    } else {
        resultBox.textContent = "실패.. 정답이 존재했습니다.";
    }

    setTimeout(() => {
        newGame();
        resultBox.textContent = '';
    }, 1000);
}


function handleCardClick(event) {
    const cardElement = event.currentTarget;

    // 이미 클릭된 카드, 이미 2장이 선택
    if (cardElement.classList.contains('selected') || gameState.selectedCards.length >= 2) {
        return;
    }

    cardElement.classList.add('selected');
    gameState.selectedCards.push(cardElement);

    if (gameState.selectedCards.length === 2) {
        // 두 번째 카드를 클릭 //
        const endTime = performance.now();

        // 시간 계산 //
        const timeTaken = endTime - gameState.startTime;

        const card1Value = parseInt(gameState.selectedCards[0].textContent);
        const card2Value = parseInt(gameState.selectedCards[1].textContent);

        // 승패 확인 // 
        if (card1Value + card2Value === gameState.targetNumber) {
            resultBox.textContent = `성공! 걸린 시간은 ${(timeTaken / 1000).toFixed(2)}초!.`;
            setTimeout(() => {
                newGame();
                resultBox.textContent = '';
            }, 1000);
        } else {
            resultBox.textContent = `실패! 현재 플레이어 카드의 합은 ${card1Value + card2Value} 입니다.`;
            setTimeout(() => {
                newGame();
                resultBox.textContent = '';
            }, 1000);
        }
    }
}


function resetSelection() {
    gameState.selectedCards.forEach(card => {
        card.classList.remove('selected');
    });
    const noAnswerButton = createElement('div')
    noAnswerButton.textContent = '답이없음'
    gameState.selectedCards = [];
};



function newGame() {
    container.innerHTML = '';
    gameState.selectedCards = [];


    setTargetNumber();
    gameState.startTime = performance.now();


    const playerCard = createPlayingcard();

    gameState.currentHand = playerCard;

    playerCard.forEach((number, index) => {
        const cardElement = document.createElement('div');
        cardElement.classList.add('card');
        cardElement.id = `card-${index + 1}`;
        cardElement.textContent = number;

        cardElement.addEventListener('click', handleCardClick);
        container.appendChild(cardElement);
    })
}
startButton.addEventListener('click', newGame);
noAnswerButton.addEventListener('click', handleNoAnswer);