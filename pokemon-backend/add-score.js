// add-score.js
async function addScore() {
  const response = await fetch("http://localhost:3001/api/leaderboard", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: "Ash",
      score: 1500,
      wins: 3,
      losses: 1,
    }),
  });

  const data = await response.json();
  console.log("Score hinzugefügt:", data);
}

addScore();
