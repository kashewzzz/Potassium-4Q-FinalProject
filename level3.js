window.onload = function () {

    var user = sessionStorage.getItem("username");

    if (!user) {
        alert("No username found. Please press START first.");
        window.location.href = "page1.html";
        return;
    }

    if (!sessionStorage.getItem(user + "_level2Done")) {
        alert("Finish Level 2 first!");
        window.location.href = "page3.html";
        return;
    }

    var startTime = sessionStorage.getItem("startTime");

    var score = 0;

    var found = {
        PHYSICS: false,
        BIOLOGY: false,
        CHEMISTRY: false
    };

    var grid = document.getElementById("grid2");
    var output = document.getElementById("output");

    if (!grid || !output) return;

    grid.innerHTML =
        "S C I S Y H P X Q W E R T <br>" +
        "Y R T S I M E H C X Z Q W <br>" +
        "Y G O L O I B X N M A S D <br>" +
        "Q W E R T Y U I O P L K J <br>" +
        "Z X C V B N M A S D F G H <br>" +
        "M N B V C X Z L P O I U Y <br>" +
        "A S D F G H J K L Q W E R <br>";

    output.innerText =
        "Game Started!! 0/3 words found.\nPlayer: " + user;

    window.checkWord = function () {

        var input = document.getElementById("userWord").value.trim().toUpperCase();

        function update(msg) {
            output.innerHTML = msg + " " + score + "/3 words found";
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
            finishGame();
        }
    };

    function finishGame() {

        sessionStorage.setItem(user + "_level3Done", "true");

        var endTime = Date.now();
        var time = ((endTime - startTime) / 1000).toFixed(3);

        var data = JSON.parse(localStorage.getItem("leaderboard")) || [];
        
        data = data.filter(p => p.username !== user);

        data.push({
            username: user,
            time: parseFloat(time)
        });

        data.sort((a, b) => a.time - b.time);

        localStorage.setItem("leaderboard", JSON.stringify(data));

        output.innerHTML =
            "🎉 YOU FINISHED ALL LEVELS!<br>" +
            "Time: " + time + " sec<br><br>" +
            "<button onclick=\"location.href='page1.html'\">Back to Home</button>";
    }
};