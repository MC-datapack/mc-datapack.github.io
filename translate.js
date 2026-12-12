let languageFiles = {};
const translationsUrl = new URL("./translations/", document.currentScript.src);

const languageSelect = document.querySelector("#language");

languageSelect.addEventListener("change", event => {
    saveLanguage(event.target.value);
    translatePage();
});

async function getTranslationForLanguage() {
    const lang = document.documentElement.lang || "en";

    if (!languageFiles[lang]) {
        try {
            const module = await import(new URL(`${lang}.json`, translationsUrl).href, {
                with: { type: "json" }
            });
            languageFiles[lang] = module.default;
        } catch {
            const module = await import(new URL("en.json", translationsUrl).href, {
                with: { type: "json" }
            });
            languageFiles[lang] = module.default;
        }
    }

    return languageFiles[lang];
}

async function translateElement(element) {
    const key = element.dataset.i18n;
    const translations = await getTranslationForLanguage();
    let translation = translations[key];

    if (element.dataset.i19n != null) {
        const enumData = JSON.parse(element.dataset.i19n);
        translation = translation.replace(/\{(\w+)\}/g, (_, key) => enumData[key]);
    }

    if (translation) {
        element.textContent = translation;
    }
}

function translatePage() {
    document.querySelectorAll("[data-i18n]").forEach(async element => translateElement(element));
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

function getDefaultLanguage() {
    const browser = navigator.language.split("-")[0];
    console.log(browser);
    if (browser === "de")
        return "de";
    else
        return "en";
}

function loadLanguage() {
    try {
        const language = localStorage.getItem("language")
        if (language) {
            document.documentElement.lang = language;
        } else {
            saveLanguage(getDefaultLanguage())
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