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

function fillSelections() {
	const timeInput = document.getElementById("time_from") as HTMLSelectElement;
	const timeOutput = document.getElementById("time_to") as HTMLSelectElement;

	Object.keys(TimeUnits).filter(key => isNaN(Number(key))).forEach(unit => {
		const inputOption = new Option();
		inputOption.value = unit;
		inputOption.dataset.i18n = "unit_converter_time_" + unit;
		inputOption.value = unit;
		inputOption.defaultSelected = unit == "seconds";
		timeInput.add(inputOption);
		
		const outputOption = new Option();
		outputOption.value = unit;
		outputOption.dataset.i18n = "unit_converter_time_" + unit;
		outputOption.value = unit;
		outputOption.defaultSelected = unit == "seconds";
		timeOutput.add(outputOption);
	});

	const lengthInput = document.getElementById("length_from") as HTMLSelectElement;
	const lengthOutput = document.getElementById("length_to") as HTMLSelectElement;

	Object.keys(LengthUnits).filter(key => isNaN(Number(key))).forEach(unit => {
		const inputOption = new Option();
		inputOption.value = unit;
		inputOption.dataset.i18n = "unit_converter_length_" + unit;
		inputOption.value = unit;
		inputOption.defaultSelected = unit == "meters";
		lengthInput.add(inputOption);
		
		const outputOption = new Option();
		outputOption.value = unit;
		outputOption.dataset.i18n = "unit_converter_length_" + unit;
		outputOption.value = unit;
		outputOption.defaultSelected = unit == "meters";
		lengthOutput.add(outputOption);
	});

	translatePage();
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
			const length = document.getElementById("length") as HTMLDivElement;
			length.querySelectorAll("*").forEach(element => {
				(element as HTMLElement).dataset.i19n = '{"pow": ""}'
				translateElement(element as HTMLElement);
			})
			length.hidden = false;
			break;
		case "area":
			const area = document.getElementById("length") as HTMLDivElement;
			area.querySelectorAll("*").forEach(element => {
				(element as HTMLElement).dataset.i19n = '{"pow": "²"}'
				translateElement(element as HTMLElement);
			})
			area.hidden = false;
			break;
		case "volume":
			const volume = document.getElementById("length") as HTMLDivElement;
			volume.querySelectorAll("*").forEach(element => {
				(element as HTMLElement).dataset.i19n = '{"pow": "³"}'
				translateElement(element as HTMLElement);
			})
			volume.hidden = false;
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
	const result = input * ratio(length_from, length_to);
	(document.getElementById("length_output") as HTMLOutputElement).value = String(result);
}

function ratio(length_from: number, length_to: number): number {
	const unit_type = (document.getElementById("unit_type") as HTMLSelectElement).value;
	switch (unit_type) {
		case "length":
			return length_from / length_to;
		case "area":
			return (length_from * length_from) / (length_to * length_to);
		case "volume":
			return (length_from * length_from * length_from) / (length_to * length_to * length_to);
	}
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

fillSelections();
updateDisplay();