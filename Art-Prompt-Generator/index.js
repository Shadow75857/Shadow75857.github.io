let seed = 0;
let current_set_name = "Tojestjaktentober 2026";
let date;

function onload() {
	fillSelect();

	updateCurrentSetName();
	resetDate();

	generate();
}

function generate() {
	let day = date / (24 * 60 * 60 * 1000);

	//day -= Math.floor(Math.random() * 1000);

	seed = Math.floor(day);

	let current_set = DATA[current_set_name];

	let NOUNS = current_set.nouns;
	let VERBS = current_set.verbs;
	let ADJECTIVES = current_set.adjectives;

	let noun_1 = NOUNS[rng() % NOUNS.length];
	let noun_2 = NOUNS[rng() % NOUNS.length];

	let adjective_1 = ADJECTIVES[rng() % ADJECTIVES.length];
	let adjective_2 = ADJECTIVES[rng() % ADJECTIVES.length];
	let adjective_3 = ADJECTIVES[rng() % ADJECTIVES.length];
	let adjective_4 = ADJECTIVES[rng() % ADJECTIVES.length];

	let verb = VERBS[rng() % VERBS.length];

	let r_verb = rng() % 2 == 0;

	let r_noun_2;
	if(r_verb) {
		r_noun_2 = rng() % 4 == 0;
	}

	let r_adjective_1 = rng() % 4 == 0;
	let r_adjective_3 = rng() % 4 == 0;

	let r_adjective_2 = rng() % 8 == 0;
	let r_adjective_4 = rng() % 8 == 0;

	if(!r_adjective_1) {
		adjective_1 = "";
	}

	if(!r_adjective_2) {
		adjective_2 = "";
	}

	if(!r_adjective_3) {
		adjective_3 = "";
	}

	if(!r_adjective_4) {
		adjective_4 = "";
	}

	let escape_second_noun = verb[verb.length - 1] == "&";

	if(r_verb && escape_second_noun) {
		r_noun_2 = true;
	}

	if(escape_second_noun) {
		verb = verb.substring(0, verb.length - 1);
	}

	/*
	if(r_verb && (verb == "Dressed Up As" || verb == "Hitting")) {
		r_noun_2 = true;
	}
	*/

	if(r_verb) {
		if(r_noun_2) {
			prompt = `${adjective_1} ${adjective_2} ${noun_1} ${verb}, ${adjective_3} ${adjective_4} ${noun_2}`;
		} else {
			prompt = `${adjective_1} ${adjective_2} ${noun_1} ${verb}`;
		}
	} else {
		prompt = `${adjective_1} ${adjective_2} ${noun_1}`;
	}

	document.getElementById("result").innerHTML = prompt;
}

function rng() {
	let original_length = seed.toString().length;

	let str = (seed * seed * seed).toString();
	let l = str.length/3;

	let random = parseInt(str.substring(l, l + original_length + 1));
	seed = random;

	return random;
}

function fillSelect() {
	let content = "";
	/*
	for(let i = 0; i < Object.keys(DATA).length; i++) {
		content += `<option value = "${DATA[i]}">${DATA[i]}</option>`;
	}*/

	for(let key in DATA) {
		content += `<option value = "${key}">${key}</option>`;
	}

	document.getElementById("select_current_set").innerHTML = content;
}

function updateCurrentSetName() {
	current_set_name = document.getElementById("select_current_set").value;
}

function updateDate() {
	date = document.getElementById("input_date").valueAsNumber;
	if(isNaN(date)) {
		resetDate();
	}
}

function resetDate() {
	date = Date.now();
	document.getElementById("input_date").valueAsNumber = date;
}

function inputDateOnChange() { updateDate(); generate(); }
function selectCurrentSetOnChange() { updateCurrentSetName(); generate(); }
function buttonResetOnClick() { resetDate(); generate(); }