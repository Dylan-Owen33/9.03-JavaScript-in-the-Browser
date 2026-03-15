const submitBtn = document.getElementById("submitBtn");

submitBtn.addEventListener("click", myLineUp);

function myLineUp(event){

event.preventDefault();

const status = document.querySelector('input[name="status"]:checked').value;
const gameDate = document.getElementById("gameDate").value;

const selectedPlayers = document.querySelectorAll('input[name="player"]:checked');

let players = [];

selectedPlayers.forEach(function(player){
players.push(player.value);
});

console.log("Status:", status);
console.log("Date:", gameDate);
console.log("Players:", players);

const result =
"Status: " + status +
" | Date: " + gameDate +
" | Players: " + players.join(", ");

document.getElementById("output").textContent = result;

}