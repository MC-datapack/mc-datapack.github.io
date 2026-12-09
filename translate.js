const translations = {
    de: {
        title: "Zufällige Tools",
        description: "Herzlich willkommen auf der Seite der Zufälligen Tools! Hier sind verschiedene Einzelprogramme vorhanden.",
        random_number_generator: "Zufallszahl",
        generic_back: "Zurück",
        random_number_generator_generate_description: "Klicke auf die Schaltfläche, um eine zufällige Zahl zu generieren!",
        random_number_generator_generate_button: "Generieren",
        random_number_generator_result: "Generierte Zahl: {value}",
        random_number_generator_type_integer: "Ganze Zahl",
        random_number_generator_type_float: "Dezimalzahl",
        random_number_generator_digits: "Anzahl der Nachkommastellen:",
        random_string_generator: "Zufallsstring",
        random_string_generator_description: "Klicke auf die Schaltfläche, um einen zufälligen String zu generieren!",
        random_string_generator_generate_button: "Generieren",
        random_string_generator_result: "Generierter String: {value}",
        random_string_generator_special_characters: "Sonderzeichen",
        random_string_generator_limit_to_ascii: "Auf ASCII begrenzen",
        random_string_generator_copy: "Kopieren",
        unit_converter: "Einheitenumrechner",
        unit_converter_description: "Konvertiere zwischen verschiedenen Einheiten.",
        unit_converter_time_input: "Eingabe:",
        unit_converter_time_quectoseconds: "qs",
        unit_converter_time_rontoseconds: "rs",
        unit_converter_time_yoctoseconds: "ys",
        unit_converter_time_zeptoseconds: "zs",
        unit_converter_time_attoseconds: "as",
        unit_converter_time_femtoseconds: "fs",
        unit_converter_time_picoseconds: "ps",
        unit_converter_time_nanoseconds: "ns",
        unit_converter_time_microseconds: "µs",
        unit_converter_time_milliseconds: "ms",
        unit_converter_time_centiseconds: "cs",
        unit_converter_time_deciseconds: "ds",
        unit_converter_time_seconds: "s",
        unit_converter_time_decaseconds: "das",
        unit_converter_time_hectoseconds: "hs",
        unit_converter_time_kiloseconds: "ks",
        unit_converter_time_megaseconds: "Ms",
        unit_converter_time_gigaseconds: "Gs",
        unit_converter_time_teraseconds: "Ts",
        unit_converter_time_petaseconds: "Ps",
        unit_converter_time_exaseconds: "Es",
        unit_converter_time_zettaseconds: "Zs",
        unit_converter_time_yottaseconds: "Ys",
        unit_converter_time_ronnaseconds: "Rs",
        unit_converter_time_quettaseconds: "Qs",
        unit_converter_time_minutes: "min",
        unit_converter_time_hours: "h",
        unit_converter_time_days: "d",
        unit_converter_time_weeks: "w",
        unit_converter_time_years: "a",
        unit_converter_time_result: "Ergebnis:",
        unit_converter_length_input: "Eingabe:",
        unit_converter_length_quectometers: "qm{pow}",
        unit_converter_length_rontometers: "rm{pow}",
        unit_converter_length_yoctometers: "ym{pow}",
        unit_converter_length_zeptometers: "zm{pow}",
        unit_converter_length_attometers: "am{pow}",
        unit_converter_length_femtometers: "fm{pow}",
        unit_converter_length_picometers: "pm{pow}",
        unit_converter_length_nanometers: "nm{pow}",
        unit_converter_length_micrometers: "µm{pow}",
        unit_converter_length_millimeters: "mm{pow}",
        unit_converter_length_centimeters: "cm{pow}",
        unit_converter_length_decimeters: "dm{pow}",
        unit_converter_length_meters: "m{pow}",
        unit_converter_length_decameters: "dam{pow}",
        unit_converter_length_hectometers: "hm{pow}",
        unit_converter_length_kilometers: "km{pow}",
        unit_converter_length_megameters: "Mm{pow}",
        unit_converter_length_gigameters: "Gm{pow}",
        unit_converter_length_terameters: "Tm{pow}",
        unit_converter_length_petameters: "Pm{pow}",
        unit_converter_length_exameters: "Em{pow}",
        unit_converter_length_zettameters: "Zm{pow}",
        unit_converter_length_yottameters: "Ym{pow}",
        unit_converter_length_ronnameters: "Rm{pow}",
        unit_converter_length_quettameters: "Qm{pow}",
        unit_converter_length_lightquectoseconds: "lqs{pow}",
        unit_converter_length_lightrontoseconds: "lrs{pow}",
        unit_converter_length_lightyoctoseconds: "lys{pow}",
        unit_converter_length_lightzeptoseconds: "lzs{pow}",
        unit_converter_length_lightattoseconds: "las{pow}",
        unit_converter_length_lightfemtoseconds: "lfs{pow}",
        unit_converter_length_lightpicoseconds: "lps{pow}",
        unit_converter_length_lightnanoseconds: "lns{pow}",
        unit_converter_length_lightmicroseconds: "lµs{pow}",
        unit_converter_length_lightmilliseconds: "lms{pow}",
        unit_converter_length_lightcentiseconds: "lcs{pow}",
        unit_converter_length_lightdeciseconds: "lds{pow}",
        unit_converter_length_lightseconds: "ls{pow}",
        unit_converter_length_lightdecaseconds: "ldas{pow}",
        unit_converter_length_lighthectoseconds: "lhs{pow}",
        unit_converter_length_lightkiloseconds: "lks{pow}",
        unit_converter_length_lightmegaseconds: "lMs{pow}",
        unit_converter_length_lightgigaseconds: "lGs{pow}",
        unit_converter_length_lightteraseconds: "lTs{pow}",
        unit_converter_length_lightpetaseconds: "lPs{pow}",
        unit_converter_length_lightexaseconds: "lEs{pow}",
        unit_converter_length_lightzettaseconds: "lZs{pow}",
        unit_converter_length_lightyottaseconds: "lYs{pow}",
        unit_converter_length_lightronnaseconds: "lRs{pow}",
        unit_converter_length_lightquettaseconds: "lQs{pow}",
        unit_converter_length_lightminutes: "lmin{pow}",
        unit_converter_length_lighthours: "lh{pow}",
        unit_converter_length_lightdays: "ld{pow}",
        unit_converter_length_lightweeks: "lw{pow}",
        unit_converter_length_lightyears: "la{pow}",
        unit_converter_length_astronomical_units: "au{pow}",
        unit_converter_length_inches: "Zoll{pow}",
        unit_converter_length_feet: "Fuß{pow}",
        unit_converter_length_yards: "Yard{pow}",
        unit_converter_length_miles: "Meilen{pow}",
        unit_converter_length_result: "Ergebnis:",
        unit_converter_area_input: "Eingabe:",
        unit_converter_area_result: "Ergebnis:",
        unit_converter_volume_input: "Eingabe:",
        unit_converter_volume_result: "Ergebnis:",
        unit_converter_time: "Zeit",
        unit_converter_length: "Länge",
        unit_converter_area: "Fläche",
        unit_converter_volume: "Volumen"
    }, 
    en: {
        title: "Random Tools",
        description: "Welcome to the Random Tools page! Here you can find various tools.",
        random_number_generator: "Random Number",
        generic_back: "Back",
        random_number_generator_generate_description: "Click the button to generate a random number!",
        random_number_generator_generate_button: "Generate",
        random_number_generator_result: "Generated number: {value}",
        random_number_generator_type_integer: "Integer",
        random_number_generator_type_float: "Float",
        random_number_generator_digits: "Number of digits:",
        random_string_generator: "Random String",
        random_string_generator_description: "Click the button to generate a random string!",
        random_string_generator_generate_button: "Generate",
        random_string_generator_result: "Generated string: {value}",
        random_string_generator_special_characters: "Special Characters",
        random_string_generator_limit_to_ascii: "Limit to ASCII",
        random_string_generator_copy: "Copy",
        unit_converter_description: "Convert between different units.",
        unit_converter: "Unit Converter",
        unit_converter_time_input: "Input:",
        unit_converter_time_quectoseconds: "qs",
        unit_converter_time_rontoseconds: "rs",
        unit_converter_time_yoctoseconds: "ys",
        unit_converter_time_zeptoseconds: "zs",
        unit_converter_time_attoseconds: "as",
        unit_converter_time_femtoseconds: "fs",
        unit_converter_time_picoseconds: "ps",
        unit_converter_time_nanoseconds: "ns",
        unit_converter_time_microseconds: "µs",
        unit_converter_time_milliseconds: "ms",
        unit_converter_time_centiseconds: "cs",
        unit_converter_time_deciseconds: "ds",
        unit_converter_time_seconds: "s",
        unit_converter_time_decaseconds: "das",
        unit_converter_time_hectoseconds: "hs",
        unit_converter_time_kiloseconds: "ks",
        unit_converter_time_megaseconds: "Ms",
        unit_converter_time_gigaseconds: "Gs",
        unit_converter_time_teraseconds: "Ts",
        unit_converter_time_petaseconds: "Ps",
        unit_converter_time_exaseconds: "Es",
        unit_converter_time_zettaseconds: "Zs",
        unit_converter_time_yottaseconds: "Ys",
        unit_converter_time_ronnaseconds: "Rs",
        unit_converter_time_quettaseconds: "Qs",
        unit_converter_time_minutes: "min",
        unit_converter_time_hours: "h",
        unit_converter_time_days: "d",
        unit_converter_time_weeks: "w",
        unit_converter_time_years: "y",
        unit_converter_result: "Result:",
        unit_converter_length_input: "Input:",
        unit_converter_length_quectometers: "qm{pow}",
        unit_converter_length_rontometers: "rm{pow}",
        unit_converter_length_yoctometers: "ym{pow}",
        unit_converter_length_zeptometers: "zm{pow}",
        unit_converter_length_attometers: "am{pow}",
        unit_converter_length_femtometers: "fm{pow}",
        unit_converter_length_picometers: "pm{pow}",
        unit_converter_length_nanometers: "nm{pow}",
        unit_converter_length_micrometers: "µm{pow}",
        unit_converter_length_millimeters: "mm{pow}",
        unit_converter_length_centimeters: "cm{pow}",
        unit_converter_length_decimeters: "dm{pow}",
        unit_converter_length_meters: "m{pow}",
        unit_converter_length_decameters: "dam{pow}",
        unit_converter_length_hectometers: "hm{pow}",
        unit_converter_length_kilometers: "km{pow}",
        unit_converter_length_megameters: "Mm{pow}",
        unit_converter_length_gigameters: "Gm{pow}",
        unit_converter_length_terameters: "Tm{pow}",
        unit_converter_length_petameters: "Pm{pow}",
        unit_converter_length_exameters: "Em{pow}",
        unit_converter_length_zettameters: "Zm{pow}",
        unit_converter_length_yottameters: "Ym{pow}",
        unit_converter_length_ronnameters: "Rm{pow}",
        unit_converter_length_quettameters: "Qm{pow}",
        unit_converter_length_lightquectoseconds: "lqs{pow}",
        unit_converter_length_lightrontoseconds: "lrs{pow}",
        unit_converter_length_lightyoctoseconds: "lys{pow}",
        unit_converter_length_lightzeptoseconds: "lzs{pow}",
        unit_converter_length_lightattoseconds: "las{pow}",
        unit_converter_length_lightfemtoseconds: "lfs{pow}",
        unit_converter_length_lightpicoseconds: "lps{pow}",
        unit_converter_length_lightnanoseconds: "lns{pow}",
        unit_converter_length_lightmicroseconds: "lµs{pow}",
        unit_converter_length_lightmilliseconds: "lms{pow}",
        unit_converter_length_lightcentiseconds: "lcs{pow}",
        unit_converter_length_lightdeciseconds: "lds{pow}",
        unit_converter_length_lightseconds: "ls{pow}",
        unit_converter_length_lightdecaseconds: "ldas{pow}",
        unit_converter_length_lighthectoseconds: "lhs{pow}",
        unit_converter_length_lightkiloseconds: "lks{pow}",
        unit_converter_length_lightmegaseconds: "lMs{pow}",
        unit_converter_length_lightgigaseconds: "lGs{pow}",
        unit_converter_length_lightteraseconds: "lTs{pow}",
        unit_converter_length_lightpetaseconds: "lPs{pow}",
        unit_converter_length_lightexaseconds: "lEs{pow}",
        unit_converter_length_lightzettaseconds: "lZs{pow}",
        unit_converter_length_lightyottaseconds: "lYs{pow}",
        unit_converter_length_lightronnaseconds: "lRs{pow}",
        unit_converter_length_lightquettaseconds: "lQs{pow}",
        unit_converter_length_lightminutes: "lmin{pow}",
        unit_converter_length_lighthours: "lh{pow}",
        unit_converter_length_lightdays: "ld{pow}",
        unit_converter_length_lightweeks: "lw{pow}",
        unit_converter_length_lightyears: "ly{pow}",
        unit_converter_length_astronomical_units: "au{pow}",
        unit_converter_length_inches: "Inches{pow}",
        unit_converter_length_feet: "Feet{pow}",
        unit_converter_length_yards: "Yards{pow}",
        unit_converter_length_miles: "Miles{pow}",
        unit_converter_length_output: "Result:",
        unit_converter_area_input: "Input:",
        unit_converter_area_result: "Result:",
        unit_converter_volume_input: "Input:",
        unit_converter_volume_result: "Result:",
        unit_converter_time: "Time",
        unit_converter_length: "Length",
        unit_converter_area: "Area",
        unit_converter_volume: "Volume"
    }
};

const languageSelect = document.querySelector("#language");

languageSelect.addEventListener("change", event => {
    saveLanguage(event.target.value);
    translatePage();
});

function translateElement(element) {
    const key = element.dataset.i18n;
    var translation = translations[document.documentElement.lang]?.[key];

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