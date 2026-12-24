document.getElementById("back").addEventListener("click", function() {
    window.location.href = "../index.html";
});

document.getElementById("generate_button").addEventListener("click", function() {
    const length = parseInt((document.getElementById("length") as HTMLInputElement).value) || 8;

    const limitToAscii = (document.getElementById("limit_to_ascii") as HTMLInputElement).checked;
    const maxCharacters = limitToAscii ? 0x7f : 0xffff;

    var result = '';
    for (var i = 0; i < length; i++) {
        const randomCharCode = Math.floor(Math.random() * (maxCharacters - 33 + 1)) + 33;
        result += String.fromCharCode(randomCharCode);
    }
    document.getElementById("result").dataset.i19n = '{"value": "' + result + '"}';

    translateElement(document.getElementById("result"));
});

document.getElementById("copy").addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(JSON.parse(document.getElementById("result").dataset.i19n)["value"]);
    }
    catch (e) {
        alert("Failed to copy the result");
    }
});