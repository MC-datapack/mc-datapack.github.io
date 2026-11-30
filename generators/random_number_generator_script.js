document.getElementById("back").addEventListener("click", function() {
    window.location.href = "../index.html";
});

document.getElementById("generate_button").addEventListener("click", function() {
	const randomNumber = Math.floor(Math.random() * 100) + 1;

	document.getElementById("result").textContent = translations[document.documentElement.lang]?.["random_number_generator_result"] + randomNumber;
});