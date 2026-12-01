document.getElementById("type").addEventListener("change", function() {
	if (this.value === "float") {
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
	const type = document.getElementById("type").value;
	const min = parseFloat(document.getElementById("min").value) || 0;
	const max = parseFloat(document.getElementById("max").value) || 100;

	if (type === "float") {
		const digits = parseInt(document.getElementById("digits").value) || 2;

		const randomFloat = (Math.random() * (max - min) + min).toFixed(digits);
		document.getElementById("result").textContent = translations[document.documentElement.lang]?.["random_number_generator_result"] + randomFloat;
	} else {
		const randomInteger = Math.floor(Math.random() * (max - min + 1) + min);
		document.getElementById("result").textContent = translations[document.documentElement.lang]?.["random_number_generator_result"] + randomInteger;
	}
});