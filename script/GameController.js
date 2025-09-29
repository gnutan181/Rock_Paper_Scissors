  class GameController {
            constructor() {
                this.game = new RockPaperScissorsGame();
                this.ui = new GameUI(this.game);
                this.initializeGame();
            }

            initializeGame() {
                this.bindEvents();
                this.ui.updateScores();
            }

            bindEvents() {
                // Choice selection
                this.ui.elements.choiceCircles.forEach(circle => {
                    circle.addEventListener('click', (e) => {
                        const choice = e.currentTarget.dataset.choice;
                        if (choice && this.ui.currentState === 'initial') {
                            this.playRound(choice);
                        }
                    });
                });

                // Play again buttons
                this.ui.elements.playAgainBtn.addEventListener('click', () => {
                    this.ui.showState('initial');
                });

                this.ui.elements.victoryPlayAgain.addEventListener('click', () => {
                 
 this.ui.elements.headerContent.classList.remove('hidden');
                     this.ui.showState('initial');
                    // console.log(this.ui.elements.headerContent)

                });

                // Rules modal
                this.ui.elements.rulesBtn.addEventListener('click', () => {
                    this.ui.showRules();
                });

                this.ui.elements.closeRules.addEventListener('click', () => {
                    this.ui.hideRules();
                });

              
                this.ui.elements.nextBtn.addEventListener('click', () => {
                    // console.log(this.ui.elements.headerContent)
                  this.ui.elements.headerContent.classList.add('hidden');
                    this.ui.showVictoryScreen();
                });

                
                this.ui.elements.rulesModal.addEventListener('click', (e) => {
                    if (e.target === this.ui.elements.rulesModal) {
                        this.ui.hideRules();
                    }
                });

               
                document.addEventListener('keydown', (e) => {
                    if (e.key === 'Escape') {
                        this.ui.hideRules();
                    }
                });
            }

            playRound(playerChoice) {
                try {
                    const result = this.game.playRound(playerChoice);
                    this.ui.updateScores();
                    this.ui.displayRoundResult(result);
                } catch (error) {
                    console.error('Game error:', error);
                }
            }

            resetGame() {
                this.game.resetGame();
                this.ui.resetToInitialState();
            }
        }

