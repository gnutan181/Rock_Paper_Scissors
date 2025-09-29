

   document.addEventListener('DOMContentLoaded', () => {
            try {
                window.gameController = new GameController();
            } catch (error) {
                console.error('Failed to initialize game:', error);
            }
        });
  