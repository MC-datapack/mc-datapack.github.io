document.getElementById("random_number_generator").addEventListener("click", function() {
    saveUsage("random_number_generator");
    window.location.href = "tools/random_number_generator.html";
});

document.getElementById("random_string_generator").addEventListener("click", function() {
    saveUsage("random_string_generator");
    window.location.href = "tools/random_string_generator.html";
});

document.getElementById("unit_converter").addEventListener("click", function() {
    saveUsage("unit_converter");
    window.location.href = "tools/unit_converter.html";
});

function saveUsage(toolId) {
    const saved = localStorage.getItem(toolId) | 0;
    try {
        localStorage.setItem(toolId, saved + 1);
    }
    catch (e) {
        console.error("Failed to save usage:", e);
        alert("Failed to save usage. Your browser may not support localStorage or it may be disabled.");
    }
}

function loadUsage(toolId) {
    try {
        return localStorage.getItem(toolId) | 0;
    }
    catch (e) {
        console.error("Failed to load usage:", e);
        alert("Failed to load usage. Your browser may not support localStorage or it may be disabled.");
    }

    return 0;
}

document.querySelectorAll(".rectangle").forEach(rectangle => {
    rectangle.style.order = -loadUsage(rectangle.id);
});