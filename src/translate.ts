type TranslationFile = Record<string, string>;

const languageFiles: Record<string, TranslationFile> = {};
const currentScript = document.currentScript as HTMLScriptElement;
const translationsUrl = new URL("../translations/", currentScript.src);

const languageSelect = document.querySelector("#language") as HTMLSelectElement;

languageSelect.addEventListener("change", event => {
    saveLanguage((event.target as HTMLSelectElement).value);
    translatePage();
});

async function getTranslationForLanguage(): Promise<TranslationFile> {
    const lang = document.documentElement.lang || "en";

    if (!languageFiles[lang]) {
        try {
            const response = await fetch(new URL(`${lang}.json`, translationsUrl));
            if (!response.ok) throw new Error(`Translation request failed: ${response.status}`);
            languageFiles[lang] = await response.json();
        } catch {
            const response = await fetch(new URL("en.json", translationsUrl));
            if (!response.ok) throw new Error(`English fallback request failed: ${response.status}`);
            languageFiles[lang] = await response.json();
        }
    }

    return languageFiles[lang];
}

async function getTranslation(key: string): Promise<string> {
    const translations = await getTranslationForLanguage();
    return translations[key] ?? "";
}

async function translateElement(element: HTMLElement) {
    let translation = await getTranslation(element.dataset.i18n);

    if (element.dataset.i19n != null) {
        const enumData = JSON.parse(element.dataset.i19n);
        translation = translation.replace(/\{(\w+)\}/g, (_, key) => enumData[key]);
    }

    if (translation) {
        element.textContent = translation;
    }
}

function translatePage() {
    document.querySelectorAll("[data-i18n]").forEach(async element => translateElement(element as HTMLElement));
}

function saveLanguage(language: string) {
    document.documentElement.lang = language;

    try {
        localStorage.setItem("language", language);
    }
    catch (e) {
        console.error("Failed to save language:", e);
        alert("Failed to save language. Your browser may not support localStorage or it may be disabled.");
    }
}

function getDefaultLanguage(): string {
    const browser = navigator.language.split("-")[0];
    console.log(browser);
    return browser;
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