type TranslationFile = Record<string, string>;

const languageFiles: Record<string, TranslationFile> = {};
const translatedValues: Record<string, Record<string, string>> = {};
let pendingTranslations = 0;
let translationLoadingElement: HTMLDivElement | null = null;
const currentScript = document.currentScript as HTMLScriptElement;
const translationsUrl = new URL("../translations/", currentScript.src);

const languageSelect = document.querySelector("#language") as HTMLSelectElement;

const googleLanguages: Record<string, string> = {
    af: "Afrikaans", sq: "Albanian", am: "Amharic", ar: "Arabic",
    or: "Odia", bho: "Bhojpuri", dv: "Divehi", doi: "Dogri",
    gom: "Konkani", ilo: "Ilocano", kri: "Krio", lus: "Mizo",
    mai: "Maithili", nso: "Sepedi", qu: "Quechua", sa: "Sanskrit",
    tt: "Tatar", tk: "Turkmen", om: "Oromo",
    hy: "Armenian", az: "Azerbaijani", eu: "Basque", be: "Belarusian",
    bn: "Bengali", bs: "Bosnian", bg: "Bulgarian", ca: "Catalan",
    ceb: "Cebuano", ny: "Chichewa",     "zh-CN": "Chinese (Simplified)",
    "zh-TW": "Chinese (Traditional)", co: "Corsican", hr: "Croatian",
    cs: "Czech", da: "Danish", nl: "Dutch", en: "English",
    eo: "Esperanto", et: "Estonian", tl: "Filipino", fi: "Finnish",
    fr: "French", fy: "Frisian", gl: "Galician", ka: "Georgian",
    de: "German", el: "Greek", gu: "Gujarati", ht: "Haitian Creole",
    ha: "Hausa", haw: "Hawaiian", iw: "Hebrew", hi: "Hindi",
    hmn: "Hmong", hu: "Hungarian", is: "Icelandic", ig: "Igbo",
    id: "Indonesian", ga: "Irish", it: "Italian", ja: "Japanese",
    jw: "Javanese", kn: "Kannada", kk: "Kazakh", km: "Khmer",
    ko: "Korean", ku: "Kurdish (Kurmanji)", ky: "Kyrgyz",
    lo: "Lao", la: "Latin", lv: "Latvian", lt: "Lithuanian",
    lb: "Luxembourgish", mk: "Macedonian", mg: "Malagasy",
    ms: "Malay", ml: "Malayalam", mt: "Maltese", mi: "Maori",
    mr: "Marathi", mn: "Mongolian", my: "Myanmar (Burmese)",
    ne: "Nepali", no: "Norwegian", ps: "Pashto", fa: "Persian",
    pl: "Polish", pt: "Portuguese", pa: "Punjabi", ro: "Romanian",
    ru: "Russian", sm: "Samoan", gd: "Scottish Gaelic", sr: "Serbian",
    st: "Sesotho", sn: "Shona", sd: "Sindhi", si: "Sinhala",
    sk: "Slovak", sl: "Slovenian", so: "Somali", es: "Spanish",
    su: "Sundanese", sw: "Swahili", sv: "Swedish", tg: "Tajik",
    ta: "Tamil", te: "Telugu", th: "Thai", tr: "Turkish",
    uk: "Ukrainian", ur: "Urdu", uz: "Uzbek", vi: "Vietnamese",
    cy: "Welsh", xh: "Xhosa", yi: "Yiddish", yo: "Yoruba", zu: "Zulu",
};

function populateLanguageOptions() {
    const existingCodes = new Set(Array.from(languageSelect.options).map(option => option.value));
    languageSelect.classList.add("notranslate");
    languageSelect.setAttribute("translate", "no");
    Array.from(languageSelect.options).forEach(option => {
        option.className = "notranslate";
        option.setAttribute("translate", "no");
    });

    for (const [code, name] of Object.entries(googleLanguages)) {
        if (existingCodes.has(code)) continue;
        const option = document.createElement("option");
        option.value = code;
        option.textContent = `${name} (auto)`;
        option.className = "notranslate";
        option.setAttribute("translate", "no");
        languageSelect.appendChild(option);
    }
}

function createTranslationWarning() {
    const warning = document.createElement("div");
    warning.id = "language_warning";
    warning.className = "language_warning";
    warning.dataset.i18n = "language_translation_warning";
    warning.textContent = "English and German are fully integrated. Other languages are translated automatically and may contain mistakes.";
    warning.setAttribute("role", "tooltip");

    languageSelect.setAttribute("aria-describedby", "language_warning");
    languageSelect.insertAdjacentElement("afterend", warning);
}

function createTranslationLoadingIndicator() {
    if (translationLoadingElement) return;

    const indicator = document.createElement("div");
    indicator.id = "translation_loading";
    indicator.className = "translation_loading";
    indicator.dataset.i18n = "language_translation_loading";
    indicator.textContent = "Translations are still loading...";
    indicator.setAttribute("role", "status");
    indicator.setAttribute("aria-live", "polite");
    document.body.appendChild(indicator);
    translationLoadingElement = indicator;
    indicator.hidden = true;
}

function updateTranslationLoadingIndicator() {
    if (!translationLoadingElement) return;

    const selectedLanguage = document.documentElement.lang || "en";
    const shouldShow = selectedLanguage !== "en" && selectedLanguage !== "de" && pendingTranslations > 0;
    translationLoadingElement.hidden = !shouldShow;
}

function setGoogleTranslateLanguage(language: string) {
    if (language === "en" || language === "de") {
        document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
        document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.github.io";
        return;
    }

    document.cookie = `googtrans=/en/${language}; path=/`;
}

function initializeGoogleTranslate() {
    if (document.getElementById("google_translate_element")) return;

    const container = document.createElement("div");
    container.id = "google_translate_element";
    container.hidden = true;
    document.body.appendChild(container);

    (window as unknown as { googleTranslateElementInit: () => void }).googleTranslateElementInit = () => {
        const google = (window as unknown as {
            google?: {
                translate?: {
                    TranslateElement: new (options: Record<string, unknown>, element: string) => unknown;
                };
            };
        }).google;
        if (!google?.translate) return;

        new google.translate.TranslateElement({
            pageLanguage: "en",
            includedLanguages: Object.keys(googleLanguages).join(","),
            autoDisplay: false,
        }, "google_translate_element");
    };

    const script = document.createElement("script");
    script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    script.async = true;
    document.head.appendChild(script);
}

languageSelect.addEventListener("change", event => {
    const language = (event.target as HTMLSelectElement).value;
    saveLanguage(language);
    translatePage();
    setGoogleTranslateLanguage(language);
    window.location.reload();
});

async function getTranslationForLanguage(): Promise<TranslationFile> {
    const selectedLanguage = document.documentElement.lang || "en";
    const lang = selectedLanguage === "de" ? "de" : "en";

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
    const selectedLanguage = document.documentElement.lang || "en";
    const translations = await getTranslationForLanguage();
    const englishText = translations[key] ?? "";

    if (selectedLanguage === "en" || selectedLanguage === "de") {
        return englishText;
    }

    translatedValues[selectedLanguage] ??= {};
    if (translatedValues[selectedLanguage][key] !== undefined) {
        return translatedValues[selectedLanguage][key];
    }

    const cacheKey = `mc-datapack.translation.${selectedLanguage}.${key}`;
    try {
        const cached = localStorage.getItem(cacheKey);
        if (cached !== null) {
            translatedValues[selectedLanguage][key] = cached;
            return cached;
        }
    } catch {
        // Direct translation remains available if local storage is disabled.
    }

    try {
        pendingTranslations++;
        updateTranslationLoadingIndicator();
        const params = new URLSearchParams({
            client: "gtx",
            sl: "en",
            tl: selectedLanguage,
            dt: "t",
            q: englishText,
        });
        const response = await fetch(`https://translate.googleapis.com/translate_a/single?${params}`);
        if (!response.ok) throw new Error(`Translation request failed: ${response.status}`);

        const data = await response.json() as unknown[][];
        const translatedText = Array.isArray(data[0])
            ? data[0].map(part => Array.isArray(part) ? String(part[0] ?? "") : "").join("")
            : englishText;

        translatedValues[selectedLanguage][key] = translatedText;
        try {
            localStorage.setItem(cacheKey, translatedText);
        } catch {
            // The in-memory cache is sufficient for this page session.
        }
        pendingTranslations--;
        updateTranslationLoadingIndicator();
        return translatedText;
    } catch (error) {
        console.error(`Could not translate "${key}" to ${selectedLanguage}:`, error);
        pendingTranslations--;
        updateTranslationLoadingIndicator();
        return englishText;
    }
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
    updateTranslationLoadingIndicator();

    try {
        localStorage.setItem("language", language);
    }
    catch (e) {
        console.error("Failed to save language:", e);
        alert("Failed to save language. Your browser may not support localStorage or it may be disabled.");
    }
}

function getDefaultLanguage(): string {
    let browser = navigator.language.split("-")[0];
    if (browser === "zh") browser = navigator.language.toLowerCase() === "zh-tw" ? "zh-TW" : "zh-CN";
    if (browser === "he") browser = "iw";
    return browser;
}

function clearLegacyGoogleTranslateCookie() {
    document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
    document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.github.io";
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
    setGoogleTranslateLanguage(document.documentElement.lang);
}

populateLanguageOptions();
createTranslationWarning();
createTranslationLoadingIndicator();
clearLegacyGoogleTranslateCookie();
initializeGoogleTranslate();
loadLanguage();
translatePage();