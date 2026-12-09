document.getElementById("back").addEventListener("click", function() {
    window.location.href = "../index.html";
});

document.getElementById("generate_button").addEventListener("click", function() {
    const length = parseInt(document.getElementById("length").value) || 8;

    const limitToAscii = document.getElementById("limit_to_ascii").checked;
    const maxCharacters = limitToAscii ? 0x7f : 0xffff;

    var result = '';
    for (var i = 0; i < length; i++) {
        const randomCharCode = Math.floor(Math.random() * (maxCharacters - 33 + 1)) + 33;
        result += String.fromCharCode(randomCharCode);
    }
    document.getElementById("result").textContent = translations[document.documentElement.lang]?.["random_string_generator_result"] + result;
});

document.getElementById("copy").addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(document.getElementById("result").textContent.split(": ")[1]);
    }
    catch (e) {
        alert("Failed to copy the result");
    }
});