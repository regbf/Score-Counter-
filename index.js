// Elementos do placar
const homeScoreEl = document.getElementById("home-score");
const guestScoreEl = document.getElementById("guest-score");

// Valores atuais
let homeScore = 0;
let guestScore = 0;

// Atualiza a interface (HOME)
function updateHomeUI() {
    homeScoreEl.textContent = homeScore;
}

// Atualiza a interface (GUEST)
function updateGuestUI() {
    guestScoreEl.textContent = guestScore;
}

// Função genérica para adicionar pontos a um time
function addPoints(team, points) {
    if (team === "home") {
        homeScore += points;
        updateHomeUI();
    } else if (team === "guest") {
        guestScore += points;
        updateGuestUI();
    }
}

// RESET COMPLETO (zera os dois placares)
function resetScores() {
    homeScore = 0;
    guestScore = 0;
    updateHomeUI();
    updateGuestUI();
}

// Configurar todos os botões de +1, +2, +3 usando delegação ou listeners
document.querySelectorAll(".point-btn").forEach(button => {
    button.addEventListener("click", () => {
        const team = button.getAttribute("data-team");
        const points = parseInt(button.getAttribute("data-points"), 10);
        if (team && !isNaN(points)) {
            addPoints(team, points);
        }
    });
});

// Botão de reset
const resetBtn = document.getElementById("reset-btn");
if (resetBtn) {
    resetBtn.addEventListener("click", resetScores);
}

// Inicialização (garantir valores 0)
resetScores();
