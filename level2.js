window.onload = function () {

    var user = sessionStorage.getItem("username");

    if (!user) {
        alert("No username found. Please press START first.");
        window.location.href = "page1.html";
        return;
    }

    if (!sessionStorage.getItem(user + "_level1Done")) {
        alert("Finish Level 1 first!");
        window.location.href = "page2.html";
        return;
    }

    var word1 = "GRAVITY";
    var word2 = "NEURON";
    var word3 = "ALGEBRA";

    var score = 0;

    var found = {
        GRAVITY: false,
        NEURON: false,
        ALGEBRA: false
    };

    var grid = document.getElementById("grid1");
    var output = document.getElementById("output");

    if (!grid || !output) return;

    grid.innerHTML =
        "G R A V I T Y X Q P L <br>" +
        "Q W E R T Y U I O P A <br>" +
        "N E U R O N X K L M Z <br>" +
        "A S D F G H J K L Q W <br>" +
        "A R B E G L A X Y Z T <br>" +
        "Z X C V B N M A S D F <br>";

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
            finishLevel2();
        }
    };

    function finishLevel2() {

        sessionStorage.setItem(user + "_level2Done", "true");

        output.innerHTML =
            "CONGRATS!<br><br>" +
            "<button onclick=\"location.href='page4.html'\">Go to Level 3</button>";
    }
};