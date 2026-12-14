(() => {
	const knowledge = [
		{title:"Le site Maroc, mémoire vivante",keywords:["site","projet","patrimoine","maroc","présentation"],text:"Le site invite à découvrir l’histoire, l’art, les villes et le patrimoine vivant du Maroc. Il propose des repères historiques, des traditions culturelles, des musiques, des informations sur plusieurs villes, une carte interactive et un atelier de zellige.",href:"index.html"},
		{title:"Histoire du Maroc",keywords:["histoire","dynasties","almoravides","almohades","mérinides","saadiens","alaouites","indépendance","1956"],text:"Les peuples amazighs habitent le territoire depuis l’Antiquité. L’islam s’implante au Maroc au VIIIe siècle et Fès est fondée à la fin de ce siècle. Les dynasties almoravide, almohade, mérinide et saadienne bâtissent villes, mosquées et médersas. La dynastie alaouite façonne le royaume moderne. Le Maroc accède à l’indépendance en 1956.",href:"index.html#histoire"},
		{title:"Artisanat et zellige",keywords:["artisanat","zellige","tesselles","céramique","cuir","bois","tissage","tapis","atelier"],text:"Le zellige est une mosaïque géométrique composée de tesselles de terre cuite taillées à la main. Fès et Meknès sont notamment associées au zellige et au travail du cuir. Le site propose un atelier interactif pour choisir un motif et une palette, afficher les lignes de construction, simuler le relief et exporter le motif en SVG.",href:"index.html#atelier-zellige"},
		{title:"Arts et cultures du Maroc",keywords:["culture","cultures","arts","danse","langues","architecture","vêtements","caftan","ahwach","ahidus","tifinaghe"],text:"Le site présente l’artisanat, la musique, la danse et les fêtes, les vêtements et parures, les langues et l’oralité, ainsi que l’architecture. L’arabe et l’amazighe sont les langues officielles. L’ahwach est associé notamment au Souss et au Haut Atlas, l’ahidous au Moyen Atlas, et la guedra au Sud. Les pratiques varient selon les communautés et restent vivantes.",href:"culture.html"},
		{title:"Musique arabo-andalouse",keywords:["musique","arabo-andalouse","ala","nouba","oud","rebab","qanun","raml","briouel","raïs"],text:"Al-âla est un répertoire savant où poésie chantée et ensembles instrumentaux suivent une architecture musicale précise. La nouba enchaîne plusieurs mouvements rythmiques. Oud, rebab, qanun, violon et tambour sur cadre accompagnent des poèmes. Fès, Tétouan et Rabat sont des villes importantes de cette tradition.",href:"musique.html#ala"},
		{title:"Musique gnaoua",keywords:["gnaoua","guembri","qraqeb","lila","maâlem","mahmoud","guinia","essaouira"],text:"La culture gnaoua réunit musique, chants, pratiques confrériques et rituels. Le guembri, luth à trois cordes, mène le motif grave ; les qraqeb métalliques en dessinent les pulsations. Une lila alterne invocations, rythmes et réponses chorales. Cette tradition est particulièrement liée à Essaouira et Marrakech, et a été inscrite par l’UNESCO en 2019.",href:"musique.html#gnawa"},
		{title:"Musiques amazighes",keywords:["amazigh","amazighe","ahwach","ahidous","rwaïs","rwais","bendir","tachelhit","tarifit","lotar"],text:"Les musiques amazighes sont des traditions orales diverses. L’ahwach est associé notamment au Souss et au Haut Atlas, l’ahidous au Moyen Atlas, et les rwaïs au Souss. Les chants, la poésie dialoguée, le bendir et les rythmes collectifs varient selon les régions.",href:"musique.html#amazigh"},
		{title:"Malhoun",keywords:["malhoun","malhun","poésie","poesie","qçaydes","toulali","meknès","meknes"],text:"Le Malhoun est un art populaire poético-musical où le texte, la voix et les instruments racontent la société marocaine. Les qçaydes sont chantées en arabe marocain, parfois en hébreu, et peuvent être épiques, amoureuses, sociales, religieuses ou humoristiques. Haj Houcine Toulali en est une voix majeure. Le Malhoun a été inscrit à l’UNESCO en 2023.",href:"musique.html#malhun"},
		{title:"Aïta et chaâbi",keywords:["aita","aïta","chaâbi","chaabi","hajja","hamdaouia","fatna","nass","ghiwan"],text:"L’Aïta, qui signifie « l’appel », est une tradition chantée issue notamment des plaines atlantiques. Le chaâbi urbain s’inspire de répertoires ruraux et d’influences citadines. Voix expressive, chœur, bendir et violon caractérisent plusieurs formes d’Aïta. Hajja Hamdaouia et Fatna Bent Lhoucine ont marqué ce répertoire.",href:"musique.html#aita"},
		{title:"Marrakech",keywords:["marrakech","koutoubia","jemaa","jemaâ","fna","bahia","saadiens","tanjia"],text:"Marrakech, la ville rouge, est fondée par les Almoravides vers 1070–1072. À visiter : la médina et la place Jemaa el-Fna, la Koutoubia, le palais Bahia, les tombeaux saadiens et les jardins de la Ménara. Le cœur historique se visite à pied. La tanjia marrakchia est une spécialité de viande longuement mijotée dans une jarre en terre.",href:"villes.html#marrakech"},
		{title:"Fès",keywords:["fès","fes","fassi","médina","medina","boujloud","bou inania","idrisside","pastilla"],text:"Fès est fondée par la dynastie idrisside entre 789 et 808. Sa médina comprend Fès el-Bali, Fès Jdid, des souks, des médersas et des quartiers artisanaux. Bab Boujloud est une entrée pratique pour explorer la médina ; la médersa Bou Inania est un monument mérinide du XIVe siècle. La pastilla fassie est une spécialité sucrée-salée.",href:"villes.html#fes"},
		{title:"Rabat",keywords:["rabat","capitale","oudayas","hassan","chellah","bouregreg","unesco","pastilla","gastronomie","cuisine","spécialité"],text:"Rabat est la capitale du Maroc. La kasbah des Oudayas et les vestiges de la tour Hassan rappellent le projet urbain almohade. À découvrir aussi : Chellah, la médina et les quartiers modernes. Côté gastronomie, la pastilla est une spécialité proposée sur la carte. Le site « Rabat, capitale moderne et ville historique : un patrimoine en partage » est inscrit au patrimoine mondial de l’UNESCO depuis 2012.",href:"villes.html#rabat"},
		{title:"Chefchaouen",keywords:["chefchaouen","chaouen","rif","akchour","talassemtane","bleue"],text:"Chefchaouen est une ville de montagne du Rif, traditionnellement datée de 1471. La place Outa el Hammam, la kasbah et les ruelles de la médina sont à découvrir à pied. Akchour et le parc national de Talassemtane offrent des excursions nature ; il faut vérifier la météo et l’état des sentiers avant de partir.",href:"villes.html#chefchaouen"},
		{title:"Carte interactive et gastronomie des villes",keywords:["carte","villes","régions","regions","repères","reperes","gastronomie","cuisine","plat","plats","spécialité","spécialités","couscous","tajine","tagine","pastilla","tanjia","poisson","chermoula","sardines","Tanger","Tétouan","Essaouira","Agadir","Dakhla"],text:"La carte permet de rechercher les villes, de filtrer par région et de cliquer sur un repère pour afficher son nom, une description et une spécialité gastronomique. Exemples : poissons à la chermoula à Tanger et Agadir, tajines du Nord à Tétouan, cuisine du Rif à Chefchaouen, pastilla à Fès et Rabat, couscous à Meknès, Casablanca et Tinghir, poisson à El Jadida, sardines grillées à Essaouira, tanjia à Marrakech, pastilla au poisson à Béni Mellal, tajines des oasis à Ouarzazate et produits de la pêche à Dakhla.",href:"carte.html"},
		{title:"Conseils pratiques",keywords:["visiter","voyage","visite","saison","printemps","automne","transport","train","respect","photographier"],text:"Le printemps et l’automne offrent souvent des températures agréables, mais le climat varie selon les régions et l’altitude. Train, bus et taxis relient les principales villes. Dans les médinas, prenez le temps de marcher et de vous orienter. Demandez l’autorisation avant de photographier une personne et adoptez une tenue adaptée dans les lieux de culte.",href:"index.html#pratique"}
	];
	const stopWords = new Set("alors au aucun aussi autre aux avec avoir bon car ce cela ces ceux chaque comme comment dans des du dedans dehors depuis devrait doit donc dos début elle elles en encore essai est et eu fait faites fois font hors ici il ils je juste la le les leur lui ma maintenant mais mes mine moins mon mot même ni nom notre nous ou où par parce pas peut peux plupart pour pourquoi quand que quel quelle quelles quels qui sa sans ses seulement si sien son sont sous suis sur ta tandis tellement tels tes ton tous tout toute toutes très tu un une vos votre vous".split(" "));
	const normalize = value => value.toLocaleLowerCase("fr").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[’']/g," ").replace(/[^a-z0-9\s-]/g," ").replace(/\s+/g," ").trim();
	const tokenize = value => normalize(value).split(" ").filter(word => word.length > 2 && !stopWords.has(word));

	function collectPageContent() {
		const page = window.location.pathname.split("/").pop() || "index.html";
		return [...document.querySelectorAll("main section, main article")]
			.map(section => {
				const heading = section.querySelector("h1,h2,h3,h4");
				const text = (section.innerText || "").replace(/\s+/g," ").trim();
				if (!heading || text.length < 80) return null;
				return {
					title:heading.innerText.trim(),
					keywords:[],
					text:text.slice(0,5000),
					href:page + (section.id ? `#${section.id}` : "")
				};
			})
			.filter(Boolean);
	}

	function findAnswer(question, documents) {
		const terms = tokenize(question);
		if (!terms.length) return null;
		const ranked = documents.map(document => {
			const title = normalize(document.title);
			const keywords = normalize(document.keywords.join(" "));
			const text = normalize(document.text);
			const score = terms.reduce((total, term) =>
				total + (title.includes(term) ? 4 : 0) +
					(keywords.includes(term) ? 3 : 0) +
					(text.includes(term) ? 1 : 0), 0
			);
			return {document,score};
		}).filter(item => item.score > 0).sort((a,b) => b.score - a.score);
		if (!ranked.length || ranked[0].score < 2) return null;
		return ranked[0].document;
	}

	const toggle = document.createElement("button");
	toggle.className = "site-assistant-toggle";
	toggle.type = "button";
	toggle.setAttribute("aria-label","Ouvrir l’assistant du site");
	toggle.setAttribute("aria-expanded","false");
	toggle.setAttribute("aria-controls","site-assistant-panel");
	toggle.textContent = "?";

	const panel = document.createElement("section");
	panel.className = "site-assistant-panel";
	panel.id = "site-assistant-panel";
	panel.setAttribute("aria-label","Assistant du site");
	panel.hidden = true;
	panel.innerHTML = '<header class="site-assistant-header"><div><h2 class="site-assistant-heading">Assistant Maroc</h2><p class="site-assistant-subtitle">Réponses à partir du contenu du site, sans service externe.</p></div><button class="site-assistant-close" type="button" aria-label="Fermer l’assistant">×</button></header><div class="site-assistant-messages" role="log" aria-live="polite" aria-relevant="additions"></div><div class="site-assistant-suggestions" aria-label="Exemples de questions"><button class="site-assistant-suggestion" type="button">Que visiter à Fès ?</button><button class="site-assistant-suggestion" type="button">Qu’est-ce que le zellige ?</button><button class="site-assistant-suggestion" type="button">Parle-moi de la musique gnaoua</button></div><form class="site-assistant-form"><label class="sr-only" for="site-assistant-input">Votre question</label><input class="site-assistant-input" id="site-assistant-input" type="text" placeholder="Posez une question…" autocomplete="off" required><button class="site-assistant-send" type="submit">Envoyer</button></form>';

	document.body.append(toggle,panel);
	const messages = panel.querySelector(".site-assistant-messages");
	const input = panel.querySelector(".site-assistant-input");
	const documents = [...knowledge,...collectPageContent()];

	function addMessage(text,role,href) {
		const message = document.createElement("div");
		message.className = `site-assistant-message site-assistant-message--${role}`;
		message.textContent = text;
		if (href) {
			const source = document.createElement("a");
			source.className = "site-assistant-source";
			source.href = href;
			source.textContent = "Consulter cette page";
			message.append(document.createElement("br"),source);
		}
		messages.append(message);
		messages.scrollTop = messages.scrollHeight;
	}

	addMessage("Bonjour ! Je peux vous aider à explorer l’histoire, les villes, les arts et les musiques du Maroc. Mes réponses se limitent aux informations présentes sur le site.", "assistant");

	function submitQuestion(question) {
		const value = question.trim();
		if (!value) return;
		addMessage(value,"user");
		const result = findAnswer(value,documents);
		if (result) {
			const answer = result.text.length > 560 ? `${result.text.slice(0,557).replace(/\s+\S*$/,"")}…` : result.text;
			addMessage(answer,"assistant",result.href);
		}
		else addMessage("Je ne trouve pas cette information dans le contenu du site pour le moment. Essayez une question sur l’histoire, une ville, le patrimoine, les arts ou les musiques du Maroc.","assistant","index.html");
	}

	toggle.addEventListener("click",() => {
		const opening = panel.hidden;
		panel.hidden = !opening;
		toggle.setAttribute("aria-expanded",String(opening));
		toggle.setAttribute("aria-label",opening ? "Fermer l’assistant du site" : "Ouvrir l’assistant du site");
		if (opening) input.focus();
	});
	panel.querySelector(".site-assistant-close").addEventListener("click",() => {
		panel.hidden = true;
		toggle.setAttribute("aria-expanded","false");
		toggle.setAttribute("aria-label","Ouvrir l’assistant du site");
		toggle.focus();
	});
	panel.querySelector(".site-assistant-form").addEventListener("submit",event => {
		event.preventDefault();
		submitQuestion(input.value);
		input.value = "";
		input.focus();
	});
	panel.addEventListener("keydown",event => {
		if (event.key === "Escape") {
			panel.hidden = true;
			toggle.setAttribute("aria-expanded","false");
			toggle.setAttribute("aria-label","Ouvrir l’assistant du site");
			toggle.focus();
		}
	});
	panel.querySelectorAll(".site-assistant-suggestion").forEach(button => {
		button.addEventListener("click",() => submitQuestion(button.textContent));
	});
})();
