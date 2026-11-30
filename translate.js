const translations = {
  de: {
    title: "Zufällige Generatoren",
    description: "Herzlich willkommen auf der Seite der Zufälligen Generatoren! Hier sind verschiedene Einzelprogramme vorhanden.",
    random_number_generator: "Zufallszahlengenerator",
    generic_back: "Zurück",
    random_number_generator_generate_description: "Klicke auf die Schaltfläche, um eine zufällige Zahl zu generieren!",
    random_number_generator_generate_button: "Generieren",
    random_number_generator_result: "Generierte Zahl: "
  },
  en: {
    title: "Random Generators",
    description: "Welcome to the Random Generators page! Here you can find various tools.",
    random_number_generator: "Random Number Generator",
    generic_back: "Back",
    random_number_generator_generate_description: "Click the button to generate a random number!",
    random_number_generator_generate_button: "Generate",
    random_number_generator_result: "Generated number: "
  }
};

const languageSelect = document.querySelector("#language");

function translatePage(language) {
  document.documentElement.lang = language;

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    const translation = translations[language]?.[key];

    if (translation) {
      element.textContent = translation;
    }
  });
}

languageSelect.addEventListener("change", event => {
  translatePage(event.target.value);
});

translatePage("en");