    class GameUI {
            constructor(game) {
                this.game = game;
                this.elements = {
                    playerScore: document.getElementById('player-score'),
                    computerScore: document.getElementById('computer-score'),
                    headerContent : document.getElementById('header-content'),
                    initialState: document.getElementById('initial-state'),
                    resultState: document.getElementById('result-state'),
                    victoryState: document.getElementById('victory-state'),
                    
                    playerChoiceDisplay: document.getElementById('player-choice-display'),
                    computerChoiceDisplay: document.getElementById('computer-choice-display'),
                    playerChoiceImg: document.getElementById('player-choice-img'),
                    computerChoiceImg: document.getElementById('computer-choice-img'),
                    playerGlow: document.getElementById('player-glow'),
                    computerGlow: document.getElementById('computer-glow'),
                    
                    resultText: document.getElementById('result-text'),
                    resultSubtext: document.getElementById('result-subtext'),
                    playAgainBtn: document.getElementById('play-again-btn'),
                    victoryPlayAgain: document.getElementById('victory-play-again'),
                    
                    rulesBtn: document.getElementById('rules-btn'),
                    nextBtn: document.getElementById('next-btn'),
                    rulesModal: document.getElementById('rules-modal'),
                    closeRules: document.getElementById('close-rules'),
                    
                    choiceCircles: document.querySelectorAll('.choice-circle[data-choice]')
                };
                this.currentState = 'initial';
            }

            updateScores() {
                const scores = this.game.getGameStats().scores;
                this.elements.playerScore.textContent = scores.player;
                this.elements.computerScore.textContent = scores.computer;
            }

            showState(state) {
                // Hide all states
                this.elements.initialState.classList.add('hidden');
                this.elements.resultState.classList.add('hidden');
                this.elements.victoryState.classList.add('hidden');
                
                // Show selected state
                switch(state) {
                    case 'initial':
                        this.elements.initialState.classList.remove('hidden');
                        this.elements.nextBtn.classList.add('hidden');
                        break;
                    case 'result':
                        this.elements.resultState.classList.remove('hidden');
                        // NEXT button visibility is controlled in displayRoundResult
                        break;
                    case 'victory':
                        this.elements.victoryState.classList.remove('hidden');
                        this.elements.nextBtn.classList.add('hidden');
                        break;
                }
                
                this.currentState = state;
            }

            displayRoundResult(result) {
                const { playerChoice, computerChoice, winner } = result;
                
                // Update choice displays with images
                this.elements.playerChoiceImg.src = this.game.choiceIcons[playerChoice];
                this.elements.playerChoiceImg.alt = playerChoice;
                this.elements.playerChoiceDisplay.style.borderColor = this.game.choiceColors[playerChoice];
                
                this.elements.computerChoiceImg.src = this.game.choiceIcons[computerChoice];
                this.elements.computerChoiceImg.alt = computerChoice;
                this.elements.computerChoiceDisplay.style.borderColor = this.game.choiceColors[computerChoice];
                
                // Show winner glow and update text
                this.elements.playerGlow.classList.add('hidden');
                this.elements.computerGlow.classList.add('hidden');
                
               
                this.elements.nextBtn.classList.add('hidden');
                
                switch(winner) {
                    case 'player':
                        this.elements.resultText.textContent = 'YOU WIN';
                        this.elements.resultSubtext.textContent = 'AGAINST PC';
                     
                        setTimeout(() => {
                            this.elements.playerGlow.classList.remove('hidden');
                            this.elements.nextBtn.classList.remove('hidden');
                        }, 500);
                        break;
                    case 'computer':
                        this.elements.resultText.textContent = 'YOU LOST';
                        this.elements.resultSubtext.textContent = 'AGAINST PC';
                       
                        setTimeout(() => {
                            this.elements.computerGlow.classList.remove('hidden');
                        }, 500);
                        break;
                    case 'tie':
                        this.elements.resultText.textContent = 'TIE UP';
                        this.elements.resultSubtext.textContent = '';
                        break;
                }
                
                this.showState('result');
            }

            updateChoiceDisplay(element, choice) {
                const img = element.querySelector('img');
                if (img) {
                    img.src = this.game.choiceIcons[choice];
                    img.alt = choice;
                }
                element.style.borderColor = this.game.choiceColors[choice];
            }

            showVictoryScreen() {
                this.showState('victory');
            }

            resetToInitialState() {
                this.showState('initial');
                this.updateScores();
            }

            showRules() {
                this.elements.rulesModal.classList.remove('hidden');
            }

            hideRules() {
                this.elements.rulesModal.classList.add('hidden');
            }
        }
