let players = [
    {
        name: "Aarav",
        runs: 45,
        balls: 30
    },
    {
        name: "Kabir",
        runs: 38,
        balls: 25
    },
    {
        name: "Rohan",
        runs: 32,
        balls: 20
    },
    {
        name: "Arjun",
        runs: 35,
        balls: 28
    },
    {
        name: "Vikram",
        runs: 18,
        balls: 15
    },
    {
        name: "Rahul",
        runs: 12,
        balls: 10
    },
    {
        name: "Aditya",
        runs: 10,
        balls: 12
    },
    {
        name: "Karan",
        runs: 8,
        balls: 8
    },
    {
        name: "Dev",
        runs: 6,
        balls: 7
    },
    {
        name: "Sahil",
        runs: 5,
        balls: 6
    },
    {
        name: "Vijay",
        runs: 3,
        balls: 5
    }
];

let scoreTable = document.getElementById("scoreTable");

let summary = document.getElementById("summary");

let searchName = document.getElementById("searchName");

let searchBtn = document.getElementById("searchBtn");

let searchResult = document.getElementById("searchResult");

let centuryStatus = document.getElementById("centuryStatus");

let ballsStatus = document.getElementById("ballsStatus");

let rows = players.map(player => {

    let strikeRate = (player.runs / player.balls * 100).toFixed(1);

    return `
        <tr>
            <td>${player.name}</td>
            <td>${player.runs}</td>
            <td>${player.balls}</td>
            <td>${strikeRate}</td>
        </tr>
    `;

});

scoreTable.innerHTML = rows.join("");

let players30 = players.filter(player => player.runs >= 30);

let totalRuns = players.reduce((sum, player) => sum + player.runs, 0);

summary.textContent = `Players with 30+: ${players30.length} | Team total: ${totalRuns}`;

function searchPlayer() {

    let name = searchName.value.trim().toLowerCase();

    let player = players.find(p => p.name.toLowerCase() === name);

    if (player) {
        searchResult.textContent = `${player.name} scored ${player.runs} runs.`;
    } else {
        searchResult.textContent = "Player not found";
    }

}

searchBtn.addEventListener("click", searchPlayer);

let century = players.some(player => player.runs >= 100);

if (century) {
    centuryStatus.textContent = "Century: Yes";
} else {
    centuryStatus.textContent = "Century: No";
}

let allFacedBalls = players.every(player => player.balls >= 1);

if (allFacedBalls) {
    ballsStatus.textContent = "All batters faced a ball: Yes";
} else {
    ballsStatus.textContent = "All batters faced a ball: No";
}

let totalRunsAlt = players.map(player => player.runs).reduce((a, b) => a + b, 0);

console.log("Original total:", totalRuns);

console.log("Alternative total:", totalRunsAlt);

console.log(totalRuns === totalRunsAlt ? "Match" : "Mismatch");