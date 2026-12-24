document.getElementById("type").addEventListener("change", function() {
	if ((this as HTMLSelectElement).value === "float") {
		document.getElementById("digits").hidden = false;
		document.getElementById("digits_description").hidden = false;
	} else {
		document.getElementById("digits").hidden = true;
		document.getElementById("digits_description").hidden = true;
	}
});

document.getElementById("back").addEventListener("click", function() {
    window.location.href = "../index.html";
});

document.getElementById("generate_button").addEventListener("click", function() {
	const type = (document.getElementById("type") as HTMLSelectElement).value;
	const min = parseFloat((document.getElementById("min") as HTMLInputElement).value) || 0;
	const max = parseFloat((document.getElementById("max") as HTMLInputElement).value) || 100;

	if (type === "float") {
		const digits = parseInt((document.getElementById("digits") as HTMLInputElement).value) || 2;

		const randomFloat = (Math.random() * (max - min) + min).toFixed(digits);
		document.getElementById("result").dataset.i19n = '{"value": "' + randomFloat + '"}';
	} else {
		const randomInteger = Math.floor(Math.random() * (max - min + 1) + min);
		document.getElementById("result").dataset.i19n = '{"value": "' + randomInteger + '"}';
	}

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