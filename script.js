let gameNum = 7;

let button = document.querySelector("#btn");

button.addEventListener("click", function () {

    let user = Number(document.querySelector("#guess").value);

    if (user === gameNum) {
        document.querySelector("#message").innerText = "🎉 You Got the Number!";
    }
    else {
        document.querySelector("#message").innerText = "❌ Wrong Answer! Guess Again.";
    }

});
