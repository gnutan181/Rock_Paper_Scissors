 class RockPaperScissorsGame {
            constructor() {
                this.choices = ['rock', 'paper', 'scissors'];
                this.scores = this.loadScores();
                this.gameHistory = [];
                this.winningScore = 15;
                this.choiceIcons = {
                    rock: './assets/fist.png',
                    paper: './assets/paper.png',
                    scissors: './assets/scissor.png'
                };
                this.choiceColors = {
                    rock: '#0074B6',
                    paper: '#FFA943',
                    scissors: '#BD00FF'
                };
            }

            loadScores() {
             
                const savedScores = localStorage.getItem('rps-scores');
                return savedScores ? JSON.parse(savedScores) : { player: 0, computer: 0 };
                
                // For Claude.ai artifact (in-memory storage):
                // if (!window.gameScores) {
                //     window.gameScores = { player: 0, computer: 0 };
                // }
                // return { ...window.gameScores };
            }

            saveScores() {
                // In actual deployment, replace with localStorage:
                localStorage.setItem('rps-scores', JSON.stringify(this.scores));
                
                // For Claude.ai artifact (in-memory storage):
                // window.gameScores = { ...this.scores };
            }

            getRandomChoice() {
                const randomIndex = Math.floor(Math.random() * this.choices.length);
                return this.choices[randomIndex];
            }

            validateChoice(choice) {
                return this.choices.includes(choice);
            }

            determineWinner(playerChoice, computerChoice) {
                if (!this.validateChoice(playerChoice) || !this.validateChoice(computerChoice)) {
                    throw new Error('Invalid choice provided');
                }

                if (playerChoice === computerChoice) {
                    return 'tie';
                }

                const winConditions = {
                    rock: 'scissors',
                    paper: 'rock',
                    scissors: 'paper'
                };

                return winConditions[playerChoice] === computerChoice ? 'player' : 'computer';
            }

            playRound(playerChoice) {
                try {
                    if (!this.validateChoice(playerChoice)) {
                        throw new Error('Invalid player choice');
                    }

                    const computerChoice = this.getRandomChoice();
                    const winner = this.determineWinner(playerChoice, computerChoice);

                    const roundResult = {
                        playerChoice,
                        computerChoice,
                        winner,
                        timestamp: new Date().toISOString()
                    };

                    this.gameHistory.push(roundResult);

                    if (winner === 'player') {
                        this.scores.player++;
                    } else if (winner === 'computer') {
                        this.scores.computer++;
                    }

                    this.saveScores();
                    return roundResult;
                } catch (error) {
                    throw new Error(`Game error: ${error.message}`);
                }
            }

            checkGameWinner() {
                // Remove automatic game ending - let player decide when to stop
                return null;
            }

            resetGame() {
                this.scores = { player: 0, computer: 0 };
                this.gameHistory = [];
                this.saveScores();
            }

            getGameStats() {
                return {
                    scores: { ...this.scores },
                    totalGames: this.gameHistory.length,
                    history: [...this.gameHistory]
                };
            }
        }
