const translations = {
  de: {
    title: "Zufällige Tools",
    description: "Herzlich willkommen auf der Seite der Zufälligen Tools! Hier sind verschiedene Einzelprogramme vorhanden.",
    random_number_generator: "Zufallszahlengenerator",
    generic_back: "Zurück",
    random_number_generator_generate_description: "Klicke auf die Schaltfläche, um eine zufällige Zahl zu generieren!",
    random_number_generator_generate_button: "Generieren",
    random_number_generator_result: "Generierte Zahl: ",
    random_number_generator_type_integer: "Ganze Zahl",
    random_number_generator_type_float: "Dezimalzahl",
    random_number_generator_digits: "Anzahl der Nachkommastellen:",
    random_string_generator: "Zufallsstring Generator",
    random_string_generator_description: "Klicke auf die Schaltfläche, um einen zufälligen String zu generieren!",
    random_string_generator_generate_button: "Generieren",
    random_string_generator_result: "Generierter String: ",
    random_string_generator_special_characters: "Sonderzeichen",
    random_string_generator_limit_to_ascii: "Auf ASCII begrenzen"
  }, 
  en: {
    title: "Random Tools",
    description: "Welcome to the Random Tools page! Here you can find various tools.",
    random_number_generator: "Random Number Generator",
    generic_back: "Back",
    random_number_generator_generate_description: "Click the button to generate a random number!",
    random_number_generator_generate_button: "Generate",
    random_number_generator_result: "Generated number: ",
    random_number_generator_type_integer: "Integer",
    random_number_generator_type_float: "Float",
    random_number_generator_digits: "Number of digits:",
    random_string_generator: "Random String Generator",
    random_string_generator_description: "Click the button to generate a random string!",
    random_string_generator_generate_button: "Generate",
    random_string_generator_result: "Generated string: ",
    random_string_generator_special_characters: "Special Characters",
    random_string_generator_limit_to_ascii: "Limit to ASCII"
  }
};

const languageSelect = document.querySelector("#language");

languageSelect.addEventListener("change", event => {
    saveLanguage(event.target.value);
    translatePage();
});

function translatePage() {
    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;
        const translation = translations[document.documentElement.lang]?.[key];

        if (translation) {
            element.textContent = translation;
        }
    });
}

function saveLanguage(language) {
    document.documentElement.lang = language;

    try {
        localStorage.setItem("language", language);
    }
    catch (e) {
        console.error("Failed to save language:", e);
        alert("Failed to save language. Your browser may not support localStorage or it may be disabled.");
    }
}

function loadLanguage() {
    try {
        const language = localStorage.getItem("language")
        if (language) {
            document.documentElement.lang = language;
        } else {
            document.documentElement.lang = "en";
        }
    }
    catch (e) {
        console.error("Failed to load language:", e);
        alert("Failed to load language. Your browser may not support localStorage or it may be disabled.");
    }

    languageSelect.value = document.documentElement.lang;
}

loadLanguage();
translatePage();