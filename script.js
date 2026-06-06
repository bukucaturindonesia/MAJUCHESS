const PLAYERS_KEY = "majuChessPlayers";
const MATCHES_KEY = "majuChessMatches";
const ADMIN_PASSWORD = "maju2026";

let players = [];
let matches = [];
let selectedHistoryPlayer = "";

const fallbackPlayers = [
  { id: 1, name: "Daffa", age: 14, school: "SMP Negeri 1 Makassar", category: "Prestasi", rating: 1850, highestRating: 1875, totalGames: 42, wins: 29, draws: 6, losses: 7, ratingChange: 22 },
  { id: 2, name: "Cakra", age: 13, school: "SMP Negeri 6 Makassar", category: "Prestasi", rating: 1780, highestRating: 1810, totalGames: 38, wins: 25, draws: 5, losses: 8, ratingChange: -7 },
  { id: 3, name: "Anjas", age: 12, school: "SMP Islam Athirah Makassar", category: "Menengah", rating: 1645, highestRating: 1662, totalGames: 31, wins: 18, draws: 6, losses: 7, ratingChange: 14 },
  { id: 4, name: "Arjun", age: 11, school: "SD Negeri Mangkura", category: "Pemula", rating: 1185, highestRating: 1210, totalGames: 16, wins: 8, draws: 3, losses: 5, ratingChange: 18 },
  { id: 5, name: "Magnus", age: 15, school: "SMP Negeri 2 Makassar", category: "Prestasi", rating: 1712, highestRating: 1730, totalGames: 35, wins: 22, draws: 4, losses: 9, ratingChange: 9 },
  { id: 6, name: "Caruana", age: 14, school: "SMP Katolik Rajawali", category: "Prestasi", rating: 1688, highestRating: 1702, totalGames: 30, wins: 19, draws: 3, losses: 8, ratingChange: -4 },
  { id: 7, name: "Agus", age: 10, school: "SD Negeri Sudirman Makassar", category: "Pemula", rating: 1045, highestRating: 1075, totalGames: 12, wins: 5, draws: 2, losses: 5, ratingChange: 25 },
  { id: 8, name: "Ahmad", age: 12, school: "SDIT Al-Fityan Makassar", category: "Menengah", rating: 1398, highestRating: 1420, totalGames: 24, wins: 13, draws: 4, losses: 7, ratingChange: -12 },
  { id: 9, name: "Andri", age: 11, school: "SD Negeri Kompleks IKIP", category: "Pemula", rating: 1120, highestRating: 1135, totalGames: 15, wins: 6, draws: 3, losses: 6, ratingChange: 0 },
  { id: 10, name: "FS", age: 13, school: "SMP Negeri 8 Makassar", category: "Menengah", rating: 1515, highestRating: 1538, totalGames: 27, wins: 15, draws: 5, losses: 7, ratingChange: 16 },
  { id: 11, name: "Jarjit", age: 10, school: "SD Negeri Bawakaraeng", category: "Pemula", rating: 980, highestRating: 1002, totalGames: 9, wins: 3, draws: 1, losses: 5, ratingChange: -15 },
  { id: 12, name: "Upin", age: 9, school: "SD Negeri Panaikang", category: "Pemula", rating: 1025, highestRating: 1050, totalGames: 10, wins: 4, draws: 2, losses: 4, ratingChange: 11 },
  { id: 13, name: "Ipin", age: 9, school: "SD Negeri Panaikang", category: "Pemula", rating: 1018, highestRating: 1032, totalGames: 10, wins: 4, draws: 1, losses: 5, ratingChange: -6 }
];

const fallbackMatches = [
  { id: 1, date: "2026-06-06", white: "Daffa", whiteRatingBefore: 1842, black: "Cakra", blackRatingBefore: 1788, result: "1-0", note: "Sparring internal", whiteRatingChange: 8, blackRatingChange: -8 },
  { id: 2, date: "2026-06-05", white: "Anjas", whiteRatingBefore: 1631, black: "Magnus", blackRatingBefore: 1721, result: "1-0", note: "Latihan taktik", whiteRatingChange: 14, blackRatingChange: -9 },
  { id: 3, date: "2026-06-04", white: "Caruana", whiteRatingBefore: 1692, black: "Ahmad", blackRatingBefore: 1410, result: "1/2-1/2", note: "Analisis partai", whiteRatingChange: -4, blackRatingChange: 6 },
  { id: 4, date: "2026-06-03", white: "FS", whiteRatingBefore: 1499, black: "Arjun", blackRatingBefore: 1167, result: "1-0", note: "Sparring kelas menengah", whiteRatingChange: 16, blackRatingChange: -8 },
  { id: 5, date: "2026-06-02", white: "Agus", whiteRatingBefore: 1020, black: "Jarjit", blackRatingBefore: 995, result: "1-0", note: "Game pemula", whiteRatingChange: 25, blackRatingChange: -15 },
  { id: 6, date: "2026-06-01", white: "Upin", whiteRatingBefore: 1014, black: "Ipin", blackRatingBefore: 1024, result: "1-0", note: "Derby junior", whiteRatingChange: 11, blackRatingChange: -6 },
  { id: 7, date: "2026-05-31", white: "Daffa", whiteRatingBefore: 1834, black: "Magnus", blackRatingBefore: 1730, result: "1-0", note: "Persiapan turnamen", whiteRatingChange: 8, blackRatingChange: -9 },
  { id: 8, date: "2026-05-30", white: "Cakra", whiteRatingBefore: 1795, black: "Caruana", blackRatingBefore: 1685, result: "1/2-1/2", note: "Sparring prestasi", whiteRatingChange: -7, blackRatingChange: 7 },
  { id: 9, date: "2026-05-29", white: "Ahmad", whiteRatingBefore: 1410, black: "FS", blackRatingBefore: 1487, result: "0-1", note: "Evaluasi opening", whiteRatingChange: -12, blackRatingChange: 12 },
  { id: 10, date: "2026-05-28", white: "Arjun", whiteRatingBefore: 1167, black: "Andri", blackRatingBefore: 1120, result: "1-0", note: "Latihan endgame", whiteRatingChange: 18, blackRatingChange: -10 },
  { id: 11, date: "2026-05-27", white: "Jarjit", whiteRatingBefore: 1002, black: "Upin", blackRatingBefore: 1039, result: "0-1", note: "Game cepat terarah", whiteRatingChange: -7, blackRatingChange: 11 },
  { id: 12, date: "2026-05-26", white: "Ipin", whiteRatingBefore: 1030, black: "Agus", blackRatingBefore: 1037, result: "1/2-1/2", note: "Latihan skakmat", whiteRatingChange: 2, blackRatingChange: -2 },
  { id: 13, date: "2026-05-25", white: "Magnus", whiteRatingBefore: 1714, black: "Anjas", blackRatingBefore: 1617, result: "1-0", note: "Sparring prestasi", whiteRatingChange: 16, blackRatingChange: -10 },
  { id: 14, date: "2026-05-24", white: "Caruana", whiteRatingBefore: 1680, black: "Daffa", blackRatingBefore: 1826, result: "0-1", note: "Partai klasik", whiteRatingChange: -5, blackRatingChange: 8 },
  { id: 15, date: "2026-05-23", white: "Andri", whiteRatingBefore: 1116, black: "Jarjit", blackRatingBefore: 1010, result: "1/2-1/2", note: "Latihan pemula", whiteRatingChange: 4, blackRatingChange: 8 }
];

document.addEventListener("DOMContentLoaded", () => {
  bindNavigation();
  bindFilters();
  bindSimulator();
  bindAdmin();
  loadData();
});

async function loadData(ignoreLocalStorage = false) {
  const storedPlayers = localStorage.getItem(PLAYERS_KEY);
  const storedMatches = localStorage.getItem(MATCHES_KEY);

  if (!ignoreLocalStorage && storedPlayers && storedMatches) {
    players = normalizePlayers(JSON.parse(storedPlayers));
    matches = normalizeMatches(JSON.parse(storedMatches));
    renderAll();
    return;
  }

  try {
    const [playersResponse, matchesResponse] = await Promise.all([
      fetch("players.json", { cache: "no-store" }),
      fetch("matches.json", { cache: "no-store" })
    ]);

    if (!playersResponse.ok || !matchesResponse.ok) {
      throw new Error("JSON tidak tersedia");
    }

    players = normalizePlayers(await playersResponse.json());
    matches = normalizeMatches(await matchesResponse.json());
  } catch (error) {
    players = normalizePlayers(fallbackPlayers);
    matches = normalizeMatches(fallbackMatches);
  }

  renderAll();
}

function normalizePlayers(rawPlayers) {
  return rawPlayers.map((player) => ({
    id: Number(player.id),
    name: String(player.name).trim(),
    age: Number(player.age),
    school: String(player.school).trim(),
    category: String(player.category).trim(),
    rating: Number(player.rating),
    highestRating: Number(player.highestRating),
    totalGames: Number(player.totalGames || 0),
    wins: Number(player.wins || 0),
    draws: Number(player.draws || 0),
    losses: Number(player.losses || 0),
    ratingChange: Number(player.ratingChange || 0)
  }));
}

function normalizeMatches(rawMatches) {
  return rawMatches.map((match) => ({
    id: Number(match.id),
    date: String(match.date),
    white: String(match.white),
    whiteRatingBefore: Number(match.whiteRatingBefore),
    black: String(match.black),
    blackRatingBefore: Number(match.blackRatingBefore),
    result: String(match.result),
    note: String(match.note || ""),
    whiteRatingChange: Number(match.whiteRatingChange || 0),
    blackRatingChange: Number(match.blackRatingChange || 0)
  }));
}

function renderAll() {
  renderStats();
  renderRanking();
  renderPlayers();
  renderMatches();
  renderAdminTable();
  populateMatchSelects();
  if (selectedHistoryPlayer) {
    renderHistory(selectedHistoryPlayer);
  }
}

function bindNavigation() {
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");

  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    document.body.classList.toggle("menu-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target.matches("a")) {
      navLinks.classList.remove("is-open");
      document.body.classList.remove("menu-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

function bindFilters() {
  document.getElementById("searchPlayer").addEventListener("input", renderRanking);
  document.getElementById("categoryFilter").addEventListener("change", renderRanking);
  document.getElementById("closeHistory").addEventListener("click", () => {
    selectedHistoryPlayer = "";
    document.getElementById("playerHistoryPanel").classList.add("hidden");
  });
}

function bindSimulator() {
  document.getElementById("ratingSimulator").addEventListener("submit", (event) => {
    event.preventDefault();
    const playerRating = Number(document.getElementById("simPlayerRating").value);
    const opponentRating = Number(document.getElementById("simOpponentRating").value);
    const score = Number(document.getElementById("simResult").value);
    const simulatedPlayer = { rating: playerRating, totalGames: 30 };
    const kFactor = getKFactor(simulatedPlayer);
    const newRating = calculateNewRating(playerRating, opponentRating, score, kFactor);
    const change = newRating - playerRating;
    const output = document.getElementById("simulationOutput");

    output.innerHTML = `
      <strong>Rating baru: ${newRating}</strong><br>
      Perubahan rating: <span class="${getChangeClass(change)}">${formatChange(change)}</span><br>
      K-Factor: ${kFactor}
    `;
  });
}

function bindAdmin() {
  document.getElementById("adminLoginBtn").addEventListener("click", handleAdminLogin);
  document.getElementById("adminPassword").addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleAdminLogin();
    }
  });
  document.getElementById("addPlayerForm").addEventListener("submit", addPlayer);
  document.getElementById("editPlayerForm").addEventListener("submit", saveEditedPlayer);
  document.getElementById("cancelEdit").addEventListener("click", closeEditForm);
  document.getElementById("matchForm").addEventListener("submit", addMatch);
  document.getElementById("exportPlayers").addEventListener("click", () => exportJson("players.json", players));
  document.getElementById("exportMatches").addEventListener("click", () => exportJson("matches.json", matches));
  document.getElementById("exportBackup").addEventListener("click", () => exportJson("backup-maju-chess.json", { players, matches }));
  document.getElementById("importBackup").addEventListener("change", importBackup);
  document.getElementById("resetData").addEventListener("click", resetData);
  document.getElementById("matchDate").value = new Date().toISOString().slice(0, 10);
}

function renderStats() {
  const highestPlayer = players.reduce((best, player) => (player.rating > best.rating ? player : best), players[0] || { rating: 0 });
  const mostActive = players.reduce((best, player) => (player.totalGames > best.totalGames ? player : best), players[0] || { name: "-", totalGames: 0 });

  document.getElementById("statTotalPlayers").textContent = players.length;
  document.getElementById("statTotalMatches").textContent = matches.length;
  document.getElementById("statHighestRating").textContent = highestPlayer ? `${highestPlayer.rating}` : "0";
  document.getElementById("statMostActive").textContent = mostActive ? mostActive.name : "-";
}

function renderRanking() {
  const searchTerm = document.getElementById("searchPlayer").value.trim().toLowerCase();
  const category = document.getElementById("categoryFilter").value;
  const filteredPlayers = [...players]
    .sort((a, b) => b.rating - a.rating)
    .filter((player) => player.name.toLowerCase().includes(searchTerm))
    .filter((player) => category === "Semua" || player.category === category);

  document.getElementById("rankingBody").innerHTML = filteredPlayers.map((player, index) => `
    <tr>
      <td><span class="rank-badge ${getRankClass(index + 1)}">${index + 1}</span></td>
      <td><strong>${escapeHtml(player.name)}</strong></td>
      <td>${player.age}</td>
      <td>${escapeHtml(player.school)}</td>
      <td><span class="category-pill">${escapeHtml(player.category)}</span></td>
      <td><strong>${player.rating}</strong></td>
      <td>${player.totalGames}</td>
      <td>${player.wins}</td>
      <td>${player.draws}</td>
      <td>${player.losses}</td>
      <td>${getWinRate(player)}%</td>
      <td><span class="change-pill ${getChangeClass(player.ratingChange)}">${formatChange(player.ratingChange)}</span></td>
    </tr>
  `).join("");
}

function renderPlayers() {
  const sortedPlayers = [...players].sort((a, b) => b.rating - a.rating);

  document.getElementById("playersGrid").innerHTML = sortedPlayers.map((player) => `
    <article class="player-card">
      <h3>${escapeHtml(player.name)} <span>♟</span></h3>
      <p class="player-school">${escapeHtml(player.school)}</p>
      <span class="category-pill">${escapeHtml(player.category)}</span>
      <div class="player-meta">
        <div><span>Umur</span><strong>${player.age}</strong></div>
        <div><span>Rating</span><strong>${player.rating}</strong></div>
        <div><span>Rating Tertinggi</span><strong>${player.highestRating}</strong></div>
        <div><span>Total Game</span><strong>${player.totalGames}</strong></div>
        <div><span>Menang</span><strong>${player.wins}</strong></div>
        <div><span>Remis</span><strong>${player.draws}</strong></div>
        <div><span>Kalah</span><strong>${player.losses}</strong></div>
        <div><span>Win Rate</span><strong>${getWinRate(player)}%</strong></div>
      </div>
      <p>Perubahan terakhir: <span class="${getChangeClass(player.ratingChange)}">${formatChange(player.ratingChange)}</span></p>
      <p>Status: <span class="status-pill ${getStatusClass(player.ratingChange)}">${getDevelopmentStatus(player.ratingChange)}</span></p>
      <button class="btn btn-small" type="button" data-history="${escapeAttribute(player.name)}">Lihat Riwayat Game</button>
    </article>
  `).join("");

  document.querySelectorAll("[data-history]").forEach((button) => {
    button.addEventListener("click", () => renderHistory(button.dataset.history));
  });
}

function renderHistory(playerName) {
  selectedHistoryPlayer = playerName;
  const panel = document.getElementById("playerHistoryPanel");
  const playerMatches = getSortedMatches().filter((match) => match.white === playerName || match.black === playerName);

  document.getElementById("historyTitle").textContent = `Riwayat Game ${playerName}`;
  document.getElementById("historyBody").innerHTML = playerMatches.length ? playerMatches.map((match) => `
    <tr>
      <td>${formatDate(match.date)}</td>
      <td>${escapeHtml(match.white)}</td>
      <td>${escapeHtml(match.black)}</td>
      <td><span class="result-pill">${match.result}</span></td>
      <td><span class="${getChangeClass(match.whiteRatingChange)}">${formatChange(match.whiteRatingChange)}</span></td>
      <td><span class="${getChangeClass(match.blackRatingChange)}">${formatChange(match.blackRatingChange)}</span></td>
      <td>${escapeHtml(match.note)}</td>
    </tr>
  `).join("") : `<tr><td colspan="7">Belum ada game untuk pemain ini.</td></tr>`;

  panel.classList.remove("hidden");
  panel.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderMatches() {
  document.getElementById("matchesBody").innerHTML = getSortedMatches().map((match) => `
    <tr>
      <td>${formatDate(match.date)}</td>
      <td>${escapeHtml(match.white)}</td>
      <td>${match.whiteRatingBefore}</td>
      <td>${escapeHtml(match.black)}</td>
      <td>${match.blackRatingBefore}</td>
      <td><span class="result-pill">${match.result}</span></td>
      <td><span class="${getChangeClass(match.whiteRatingChange)}">${formatChange(match.whiteRatingChange)}</span></td>
      <td><span class="${getChangeClass(match.blackRatingChange)}">${formatChange(match.blackRatingChange)}</span></td>
      <td>${escapeHtml(match.note)}</td>
    </tr>
  `).join("");
}

function renderAdminTable() {
  const body = document.getElementById("adminPlayersBody");
  if (!body) return;

  body.innerHTML = [...players].sort((a, b) => a.id - b.id).map((player) => `
    <tr>
      <td><strong>${escapeHtml(player.name)}</strong></td>
      <td>${player.age}</td>
      <td>${escapeHtml(player.school)}</td>
      <td>${escapeHtml(player.category)}</td>
      <td>${player.rating}</td>
      <td>${player.highestRating}</td>
      <td>${player.totalGames}</td>
      <td>
        <div class="row-actions">
          <button class="btn btn-small" type="button" data-edit="${player.id}">Edit</button>
          <button class="btn btn-danger btn-small" type="button" data-delete="${player.id}">Hapus</button>
        </div>
      </td>
    </tr>
  `).join("");

  body.querySelectorAll("[data-edit]").forEach((button) => {
    button.addEventListener("click", () => openEditForm(Number(button.dataset.edit)));
  });

  body.querySelectorAll("[data-delete]").forEach((button) => {
    button.addEventListener("click", () => deletePlayer(Number(button.dataset.delete)));
  });
}

function populateMatchSelects() {
  const sortedPlayers = [...players].sort((a, b) => a.name.localeCompare(b.name));
  const options = sortedPlayers.map((player) => `<option value="${player.id}">${escapeHtml(player.name)} (${player.rating})</option>`).join("");
  document.getElementById("whitePlayer").innerHTML = options;
  document.getElementById("blackPlayer").innerHTML = options;
}

function handleAdminLogin() {
  const message = document.getElementById("adminMessage");
  const password = document.getElementById("adminPassword").value;

  if (password === ADMIN_PASSWORD) {
    document.getElementById("adminPanel").classList.remove("hidden");
    message.textContent = "Mode admin aktif.";
    message.className = "form-message change-positive";
    return;
  }

  message.textContent = "Password salah.";
  message.className = "form-message change-negative";
}

function addPlayer(event) {
  event.preventDefault();
  const rating = Number(document.getElementById("newRating").value);
  const highestRating = Number(document.getElementById("newHighestRating").value);
  const newPlayer = {
    id: getNextId(players),
    name: document.getElementById("newName").value.trim(),
    age: Number(document.getElementById("newAge").value),
    school: document.getElementById("newSchool").value.trim(),
    category: document.getElementById("newCategory").value,
    rating,
    highestRating: Math.max(highestRating, rating),
    totalGames: 0,
    wins: 0,
    draws: 0,
    losses: 0,
    ratingChange: 0
  };

  if (!newPlayer.name || players.some((player) => player.name.toLowerCase() === newPlayer.name.toLowerCase())) {
    alert("Nama pemain kosong atau sudah terdaftar.");
    return;
  }

  players.push(newPlayer);
  saveData();
  event.target.reset();
  document.getElementById("newRating").value = "1000";
  document.getElementById("newHighestRating").value = "1000";
  renderAll();
}

function openEditForm(playerId) {
  const player = players.find((item) => item.id === playerId);
  if (!player) return;

  document.getElementById("editId").value = player.id;
  document.getElementById("editName").value = player.name;
  document.getElementById("editAge").value = player.age;
  document.getElementById("editSchool").value = player.school;
  document.getElementById("editCategory").value = player.category;
  document.getElementById("editRating").value = player.rating;
  document.getElementById("editHighestRating").value = player.highestRating;
  document.getElementById("editPlayerForm").classList.remove("hidden");
  document.getElementById("editPlayerForm").scrollIntoView({ behavior: "smooth", block: "center" });
}

function saveEditedPlayer(event) {
  event.preventDefault();
  const id = Number(document.getElementById("editId").value);
  const player = players.find((item) => item.id === id);
  if (!player) return;

  const oldName = player.name;
  const newName = document.getElementById("editName").value.trim();
  const rating = Number(document.getElementById("editRating").value);
  const highestRating = Number(document.getElementById("editHighestRating").value);

  if (!newName) {
    alert("Nama pemain wajib diisi.");
    return;
  }

  const duplicate = players.some((item) => item.id !== id && item.name.toLowerCase() === newName.toLowerCase());
  if (duplicate) {
    alert("Nama pemain sudah digunakan.");
    return;
  }

  player.name = newName;
  player.age = Number(document.getElementById("editAge").value);
  player.school = document.getElementById("editSchool").value.trim();
  player.category = document.getElementById("editCategory").value;
  player.rating = rating;
  player.highestRating = Math.max(highestRating, rating);

  if (oldName !== newName) {
    matches = matches.map((match) => ({
      ...match,
      white: match.white === oldName ? newName : match.white,
      black: match.black === oldName ? newName : match.black
    }));
    if (selectedHistoryPlayer === oldName) selectedHistoryPlayer = newName;
  }

  saveData();
  closeEditForm();
  renderAll();
}

function closeEditForm() {
  document.getElementById("editPlayerForm").classList.add("hidden");
  document.getElementById("editPlayerForm").reset();
}

function deletePlayer(playerId) {
  const player = players.find((item) => item.id === playerId);
  if (!player) return;

  if (!confirm("Yakin ingin menghapus pemain ini?")) return;

  players = players.filter((item) => item.id !== playerId);
  matches = matches.filter((match) => match.white !== player.name && match.black !== player.name);
  if (selectedHistoryPlayer === player.name) {
    selectedHistoryPlayer = "";
    document.getElementById("playerHistoryPanel").classList.add("hidden");
  }
  saveData();
  renderAll();
}

function addMatch(event) {
  event.preventDefault();
  const whiteId = Number(document.getElementById("whitePlayer").value);
  const blackId = Number(document.getElementById("blackPlayer").value);
  const whitePlayer = players.find((player) => player.id === whiteId);
  const blackPlayer = players.find((player) => player.id === blackId);
  const result = document.getElementById("matchResult").value;

  if (!whitePlayer || !blackPlayer) return;
  if (whitePlayer.id === blackPlayer.id) {
    alert("Pemain putih dan hitam harus berbeda.");
    return;
  }

  const whiteRatingBefore = whitePlayer.rating;
  const blackRatingBefore = blackPlayer.rating;
  const scores = getScores(result);
  const whiteK = getKFactor(whitePlayer);
  const blackK = getKFactor(blackPlayer);
  const whiteNewRating = calculateNewRating(whiteRatingBefore, blackRatingBefore, scores.white, whiteK);
  const blackNewRating = calculateNewRating(blackRatingBefore, whiteRatingBefore, scores.black, blackK);
  const whiteRatingChange = whiteNewRating - whiteRatingBefore;
  const blackRatingChange = blackNewRating - blackRatingBefore;

  applyResultToPlayer(whitePlayer, scores.white, whiteNewRating, whiteRatingChange);
  applyResultToPlayer(blackPlayer, scores.black, blackNewRating, blackRatingChange);

  matches.push({
    id: getNextId(matches),
    date: document.getElementById("matchDate").value,
    white: whitePlayer.name,
    whiteRatingBefore,
    black: blackPlayer.name,
    blackRatingBefore,
    result,
    note: document.getElementById("matchNote").value.trim() || "Sparring internal",
    whiteRatingChange,
    blackRatingChange
  });

  saveData();
  event.target.reset();
  document.getElementById("matchDate").value = new Date().toISOString().slice(0, 10);
  renderAll();
}

function applyResultToPlayer(player, score, newRating, ratingChange) {
  player.totalGames += 1;
  if (score === 1) player.wins += 1;
  if (score === 0.5) player.draws += 1;
  if (score === 0) player.losses += 1;
  player.rating = newRating;
  player.highestRating = Math.max(player.highestRating, newRating);
  player.ratingChange = ratingChange;
}

function exportJson(filename, data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function importBackup(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      if (!Array.isArray(parsed.players) || !Array.isArray(parsed.matches)) {
        throw new Error("Format backup tidak sesuai");
      }
      players = normalizePlayers(parsed.players);
      matches = normalizeMatches(parsed.matches);
      saveData();
      renderAll();
      alert("Backup berhasil diimport.");
    } catch (error) {
      alert("File backup tidak valid.");
    } finally {
      event.target.value = "";
    }
  };
  reader.readAsText(file);
}

function resetData() {
  if (!confirm("Yakin ingin menghapus semua perubahan lokal dan kembali ke data awal?")) return;
  localStorage.removeItem(PLAYERS_KEY);
  localStorage.removeItem(MATCHES_KEY);
  selectedHistoryPlayer = "";
  document.getElementById("playerHistoryPanel").classList.add("hidden");
  loadData(true);
}

function saveData() {
  localStorage.setItem(PLAYERS_KEY, JSON.stringify(players));
  localStorage.setItem(MATCHES_KEY, JSON.stringify(matches));
}

function expectedScore(playerRating, opponentRating) {
  return 1 / (1 + Math.pow(10, (opponentRating - playerRating) / 400));
}

function getKFactor(player) {
  if (player.totalGames < 30) return 40;
  if (player.rating >= 2000) return 10;
  if (player.rating >= 1600) return 20;
  return 30;
}

function calculateNewRating(playerRating, opponentRating, score, kFactor) {
  const expected = expectedScore(playerRating, opponentRating);
  return Math.round(playerRating + kFactor * (score - expected));
}

function getScores(result) {
  if (result === "1-0") return { white: 1, black: 0 };
  if (result === "0-1") return { white: 0, black: 1 };
  return { white: 0.5, black: 0.5 };
}

function getSortedMatches() {
  return [...matches].sort((a, b) => new Date(b.date) - new Date(a.date) || b.id - a.id);
}

function getWinRate(player) {
  if (!player.totalGames) return 0;
  return Math.round((player.wins / player.totalGames) * 100);
}

function getDevelopmentStatus(ratingChange) {
  if (ratingChange > 20) return "Naik Cepat";
  if (ratingChange < -10) return "Perlu Evaluasi";
  return "Stabil";
}

function getStatusClass(ratingChange) {
  if (ratingChange > 20) return "change-positive";
  if (ratingChange < -10) return "change-negative";
  return "change-neutral";
}

function getChangeClass(value) {
  if (value > 0) return "change-positive";
  if (value < 0) return "change-negative";
  return "change-neutral";
}

function getRankClass(rank) {
  if (rank === 1) return "rank-1";
  if (rank === 2) return "rank-2";
  if (rank === 3) return "rank-3";
  return "";
}

function formatChange(value) {
  if (value > 0) return `+${value}`;
  return `${value}`;
}

function formatDate(value) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(new Date(`${value}T00:00:00`));
}

function getNextId(collection) {
  return collection.length ? Math.max(...collection.map((item) => Number(item.id))) + 1 : 1;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttribute(value) {
  return escapeHtml(value).replaceAll("`", "&#096;");
}
