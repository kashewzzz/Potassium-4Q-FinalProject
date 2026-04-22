function saveUsername() {
    var user = document.getElementById("username").value.trim();

    if (!user) {
        document.getElementById("greet").innerHTML = "Invalid username!";
        return;
    }

    if (/^[a-zA-Z0-9_]+$/.test(user)) {

        sessionStorage.setItem("username", user);

        
        sessionStorage.setItem("startTime", Date.now());

        
        sessionStorage.removeItem(user + "_level1Done");
        sessionStorage.removeItem(user + "_level2Done");
        sessionStorage.removeItem(user + "_level3Done");

        document.getElementById("greet").innerHTML = "Welcome, " + user + "!";

    } else {
        document.getElementById("greet").innerHTML = "Invalid username!";
    }
}

window.onload = function () {

    var user = sessionStorage.getItem("username");

    if (user && document.getElementById("greet")) {
        document.getElementById("greet").innerHTML = "Welcome back, " + user + "!";
    }

    showLeaderboard();

    var grid = document.getElementById("grid");
    if (!grid) return;

    if (!user) {
        document.getElementById("output").innerHTML =
            "Please press START first before playing.";
        return;
    }

    var word1 = "ATOM";
    var word2 = "SCIENCE";
    var word3 = "PISAY";

    var score = 0;

    var found = {
        ATOM: false,
        SCIENCE: false,
        PISAY: false
    };

    grid.innerHTML =
        "A T O M X Y Z S C Q L <br>" +
        "O B C S C I E N C E K <br>" +
        "U W C G T Z K L P X C <br>" +
        "Q R S T U V P I S A Y <br>" +
        "I N F R S T U V A E P <br>" +
        "B R T S Q E A H O V E <br>";

    document.getElementById("output").innerText =
        "Game Started!! 0/3 words found.\nPlayer: " + user;

    window.checkWord = function () {

        var input = document.getElementById("userWord").value.trim().toUpperCase();

        function update(msg) {
            document.getElementById("output").innerHTML =
                msg + " " + score + "/3 words found";
        }

        if (found.hasOwnProperty(input)) {

            if (!found[input]) {
                found[input] = true;
                score++;
                update("Correct!");
            } else {
                update("Already found!");
            }

        } else {
            update("Wrong :c");
        }

        document.getElementById("userWord").value = "";

        if (score === 3) {
            finishLevel1();
        }
    };

    function finishLevel1() {

        var user = sessionStorage.getItem("username");

        sessionStorage.setItem(user + "_level1Done", "true");

       
        var start = Number(sessionStorage.getItem("startTime"));
        var end = Date.now();

        var timeInSeconds = (end - start) / 1000;
        var time = timeInSeconds.toFixed(3);

        var leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];


        leaderboard = leaderboard.filter(p => p.username !== user);

        leaderboard.push({
            username: user,
            time: parseFloat(time)
        });

        leaderboard.sort((a, b) => a.time - b.time);

        localStorage.setItem("leaderboard", JSON.stringify(leaderboard));

        document.getElementById("output").innerHTML =
            "LEVEL 1 COMPLETED!<br><br>" +
            "Time: " + time + " sec<br><br>" +
            "<button onclick=\"location.href='page3.html'\">Go to Level 2</button>";

        showLeaderboard();
    }
};

function showLeaderboard() {

    var board = document.getElementById("leaderboard");
    if (!board) return;

    var data = JSON.parse(localStorage.getItem("leaderboard")) || [];

    data.sort((a, b) => a.time - b.time);

    var text = "";

    for (var i = 0; i < data.length; i++) {
        text += (i + 1) + ". " + data[i].username + " - " + data[i].time + " sec<br>";
    }

    board.innerHTML = text || "No scores yet.";
}