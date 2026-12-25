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

document.getElementById("gif_frame_creator")?.addEventListener("click", function() {
    saveUsage("gif_frame_creator");
    window.location.href = "tools/gif_frame_creator.html";
});

document.getElementById("chess")?.addEventListener("click", function() {
    saveUsage("chess");
    window.location.href = "tools/chess.html";
});

function saveUsage(toolId: string) {
    const saved = Number(localStorage.getItem(toolId)) || 0;
    try {
        localStorage.setItem(toolId, String(saved + 1));
    }
    catch (e) {
        console.error("Failed to save usage:", e);
        alert("Failed to save usage. Your browser may not support localStorage or it may be disabled.");
    }
}

function loadUsage(toolId: string) {
    try {
        return Number(localStorage.getItem(toolId)) || 0;
    }
    catch (e) {
        console.error("Failed to load usage:", e);
        alert("Failed to load usage. Your browser may not support localStorage or it may be disabled.");
    }

    return 0;
}

document.querySelectorAll(".rectangle").forEach(rectangle => {
    (rectangle as HTMLElement).style.order = String(-loadUsage(rectangle.id));
});