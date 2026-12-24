enum TimeUnits {
	quectoseconds = 1e-30,
	rontoseconds = 1e-27,
    yoctoseconds = 1e-24,
	zeptoseconds = 1e-21,
	attoseconds = 1e-18,
	femtoseconds = 1e-15,
	picoseconds = 1e-12,
	nanoseconds = 1e-9,
	microseconds = 1e-6,
	milliseconds = 1e-3,
	centiseconds = 1e-2,
	deciseconds = 1e-1,
	seconds = 1,
	decaseconds = 1e1,
	hectoseconds = 1e2,
	kiloseconds = 1e3,
	megaseconds = 1e6,
	gigaseconds = 1e9,
	teraseconds = 1e12,
	petaseconds = 1e15,
	exaseconds = 1e18,
	zettaseconds = 1e21,
	yottaseconds = 1e24,
	ronnaseconds = 1e27,
	quettaseconds = 1e30,
	minutes = 60,
	hours = 3600,
	days = 86400,
	weeks = 604800,
	years = 31536000
}

enum LengthUnits {
	quectometers = 1e-30,
	rontometers = 1e-27,
	yoctometers = 1e-24,
	zeptometers = 1e-21,
	attometers = 1e-18,
	femtometers = 1e-15,
	picometers = 1e-12,
	nanometers = 1e-9,
	micrometers = 1e-6,
	millimeters = 1e-3,
	centimeters = 1e-2,
	decimeters = 1e-1,
	meters = 1,
	decameters = 1e1,
	hectometers = 1e2,
	kilometers = 1e3,
	megameters = 1e6,
	gigameters = 1e9,
	terameters = 1e12,
	petameters = 1e15,
	exameters = 1e18,
	zettameters = 1e21,
	yottameters = 1e24,
	ronnameters = 1e27,
	quettameters = 1e30,
	lightquectoseconds = 299792458e-30,
	lightrontoseconds = 299792458e-27,
	lightyoctoseconds = 299792458e-24,
	lightzeptoseconds = 299792458e-21,
	lightattoseconds = 299792458e-18,
	lightfemtoseconds = 299792458e-15,
	lightpicoseconds = 299792458e-12,
	lightnanoseconds = 299792458e-9,
	lightmicroseconds = 299792458e-6,
	lightmilliseconds = 299792458e-3,
	lightcentiseconds = 299792458e-2,
	lightdeciseconds = 299792458e-1,
	lightseconds = 299792458,
	lightdecaseconds = 299792458e1,
	lighthectoseconds = 299792458e2,
	lightkiloseconds = 299792458e3,
	lightmegaseconds = 299792458e6,
	lightgigaseconds = 299792458e9,
	lightteraseconds = 299792458e12,
	lightpetaseconds = 299792458e15,
	lightexaseconds = 299792458e18,
	lightzettaseconds = 299792458e21,
	lightyottaseconds = 299792458e24,
	lightronnaseconds = 299792458e27,
	lightquettaseconds = 299792458e30,
	lightminutes = 17987547480,
	lighthours = 1079252848800,
	lightdays = 25902068371200,
	lightweeks = 604800 * 299792458,
	lightyears = 9454254955488000,
	astronomical_units = 149597871000,
	inches = 0.0254,
	feet = 0.3048,
	yards = 0.9144,
	miles = 1609.344
}

function updateDisplay() {
	document.querySelectorAll(".unit_group").forEach(group => {
		(group as HTMLElement).hidden = true;
	});

	const unit_type = (document.getElementById("unit_type") as HTMLSelectElement).value;
	switch (unit_type) {
		case "time":
			(document.getElementById("time") as HTMLElement).hidden = false;
			break;
		case "length":
			(document.getElementById("length") as HTMLElement).hidden = false;
			break;
		case "area":
			(document.getElementById("area") as HTMLElement).hidden = false;
			break;
		case "volume":
			(document.getElementById("volume") as HTMLElement).hidden = false;
			break;
	}
}

function updateTime() {
	const time_from = TimeUnits[(document.getElementById("time_from") as HTMLSelectElement).value];
	const time_to = TimeUnits[(document.getElementById("time_to") as HTMLSelectElement).value];
	
	const input = parseFloat((document.getElementById("time_input") as HTMLInputElement).value) || 1;
	const result = input * time_from / time_to;
	(document.getElementById("time_output") as HTMLOutputElement).value = String(result);
}

document.getElementById("back").addEventListener("click", function() {
    window.location.href = "../index.html";
});

function updateLength() {
	const length_from = LengthUnits[(document.getElementById("length_from") as HTMLSelectElement).value];
	const length_to = LengthUnits[(document.getElementById("length_to") as HTMLSelectElement).value];

	const input = parseFloat((document.getElementById("length_input") as HTMLInputElement).value) || 1;
	const result = input * length_from / length_to;
	(document.getElementById("length_output") as HTMLOutputElement).value = String(result);
}

function updateArea() {
	const area_from = LengthUnits[(document.getElementById("area_from") as HTMLSelectElement).value];
	const area_to = LengthUnits[(document.getElementById("area_to") as HTMLSelectElement).value];

	const input = parseFloat((document.getElementById("area_input") as HTMLInputElement).value) || 1;
	const result = input * (area_from / area_to) * (area_from / area_to);
	(document.getElementById("area_output") as HTMLOutputElement).value = String(result);
}

function updateVolume() {
	const volume_from = LengthUnits[(document.getElementById("volume_from") as HTMLSelectElement).value];
	const volume_to = LengthUnits[(document.getElementById("volume_to") as HTMLSelectElement).value];

	const input = parseFloat((document.getElementById("volume_input") as HTMLInputElement).value) || 1;
	const result = input * (volume_from / volume_to) * (volume_from / volume_to) * (volume_from / volume_to);
	(document.getElementById("volume_output") as HTMLOutputElement).value = String(result);
}

document.getElementById("unit_type").addEventListener("change", updateDisplay);
document.getElementById("time_from").addEventListener("change", updateTime);
document.getElementById("time_input").addEventListener("input", updateTime);
document.getElementById("time_input").addEventListener("change", updateTime);
document.getElementById("time_to").addEventListener("change", updateTime);
document.getElementById("length_from").addEventListener("change", updateLength);
document.getElementById("length_input").addEventListener("input", updateLength);
document.getElementById("length_input").addEventListener("change", updateLength);
document.getElementById("length_to").addEventListener("change", updateLength);
document.getElementById("area_from").addEventListener("change", updateArea);
document.getElementById("area_input").addEventListener("input", updateArea);
document.getElementById("area_input").addEventListener("change", updateArea);
document.getElementById("area_to").addEventListener("change", updateArea);
document.getElementById("volume_from").addEventListener("change", updateVolume);
document.getElementById("volume_input").addEventListener("input", updateVolume);
document.getElementById("volume_input").addEventListener("change", updateVolume);
document.getElementById("volume_to").addEventListener("change", updateVolume);

updateDisplay();