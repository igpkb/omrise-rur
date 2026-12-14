/* Generic page renderer — bilingual EN/NL.
   Reads window.BOOK (EN) / window.BOOK_NL (NL) + CONCEPTS / CONCEPTS_NL / SCAN_INDEX / CONSULTANTS / SKILL_CONTEXT
   and renders the page named in <main id="app" data-page="...">. Identical across the three book sites. */
(function () {
  "use strict";

  var LANG = window.SITE_LANG || (function () {
    try { var l = localStorage.getItem("site_lang"); if (l) return l; } catch (e) {}
    return ((navigator.language || "en").toLowerCase().indexOf("nl") === 0) ? "nl" : "en";
  })();
  window.BOOK_EN = window.BOOK;
  if (LANG === "nl") {
    if (window.BOOK_NL) window.BOOK = window.BOOK_NL;
    if (window.CONCEPTS_NL) window.CONCEPTS = window.CONCEPTS_NL;
  }

  var I18N = {
    en: {
      connectDefault: "Want to take this further with the authors?",
      connectBtn: "Connect via LinkedIn →",
      keyNarratives: "Key narratives",
      argumentIn: function (n) { return "The argument of the book, in " + n + " moves"; },
      chapterByChapter: "Chapter by chapter", theChapters: " — the chapters",
      chapterWord: "Chapter", officialChapter: "Official chapter page ↗", bookPage: "Book page ↗",
      discussAuthors: "Discuss with the authors",
      conceptVocab: "Concept vocabulary",
      conceptsTitle: "Concepts, models, frameworks, theories, skills & practices",
      conceptsLede: function (n) { return "The complete working vocabulary of the book — " + n + " entries, each with its chapter reference. Filter by type or search."; },
      searchPh: "Search terms and definitions…", all: "All", noMatch: "No entries match.", of: "of",
      teachingKicker: "Teaching", teachingTitle: "Teach with the book",
      decksTitle: "Talk decks — pick your length", downloadDeck: "Download deck",
      exercisesTitle: "Practice exercises", exercisesLede: "Classroom- and workshop-ready. Each maps to a chapter.",
      workbooksTitle: "Workbooks & reading", download: "Download", open: "Open",
      teachingConnect: "Teaching a course with the book? The authors are glad to hear about it.",
      consultingKicker: "Consulting", consultingTitle: "Consult with the book",
      outcomes: "Outcomes:", caseVignettes: "Case vignettes", consultantKit: "Consultant & practitioner kit", getIt: "Get it",
      kitLockLede: "Below is what's in the consultant & practitioner kit. The downloads are shared on request — enter your access code to download them, or request a code from the authors.",
      teachLockLede: "Below is what's available to teach with the book. The downloadable resources are shared on request — enter your access code to download them, or request a code from the authors.",
      skillsLockLede: "The book's AI skills file (skills.md) is shared on request — enter your access code to download it, or request a code from the authors.",
      kitLocked: "🔒 Code required",
      kitCodePlaceholder: "6-character code",
      kitUnlockBtn: "Unlock kit",
      kitRequest: "Request a code from the authors →",
      kitBadCode: "That code wasn't recognised. Please check it, or request a fresh one from the authors.",
      kitUnlocked: "Kit unlocked — thank you. Your downloads are below.",
      kitNoCrypto: "To unlock the kit, please open this page over the web (the secure unlock feature is unavailable when the page is opened directly from disk). You can request access from the authors via the Contact page.",
      consultingNotice: 'Consulting based on this book? See the <a href="consultants.html">consultants map</a> and the listing process — then <a href="contact.html">contact the authors</a>.',
      scanKicker: "Diagnostic scan", methodTitle: "Methodology — fully disclosed",
      betaTag: "Beta",
      scanRequest: '<span class="disc-head">Institutions: request inclusion, correction, or removal.</span>If your organization appears in this scan — or believes it should — you may ask the authors to add, update, or remove its entry at any time. To guard against impersonation, a request will be considered only when it is sent from an official email address at the organization\'s own internet domain. <a href="contact.html">Contact the authors →</a>',
      betaDisclaimer: '<span class="disc-head">Beta — an experimental, work-in-progress research initiative.</span>This diagnostic scan is offered in a spirit of open, constructive research. Its findings are assembled from publicly available feeds and sources, and are therefore only as complete and accurate as those public feeds allow. A great deal of relevant detail is simply not publicly accessible, so the scan may not reflect the full or current picture of any organization, and individual scores or signals may be incomplete or mistaken. Nothing here is a definitive judgement, ranking, or statement of fact about any institution, company, or individual. We share these results humbly and warmly welcome corrections and additional context — the kind of constructive perspective a research initiative deserves. No harm to any organization or person is intended, and any errors or adverse impressions are wholly unintentional. By using this scan you acknowledge its experimental nature and agree, as the implied terms of use, that the authors accept no liability for any loss or damage — direct or indirect — arising from it, that its results are not to be relied upon as authoritative, and that they are not intended to give rise to any claim or dispute. We invite you to engage with this initiative in the same collaborative, good-faith spirit in which it is shared.',
      version: "Version:", frameworksUsed: "Frameworks used:", sources: "Sources:", scoring: "Scoring:",
      illustrativeData: "Illustrative data", illustrative: "Illustrative",
      scannedOnMap: function (t) { return "Scanned " + t + "s on the map"; },
      selfScanTitle: function (t) { return "Self-scan: run the diagnostic for your " + t; },
      selfScanLede: function (n) { return n + " statements, 0 (not at all) to 5 (fully true). Scores are computed in your browser only — nothing is uploaded."; },
      computeScan: "Compute my scan", printReport: "Download report (print / save as PDF)",
      yourResult: "Your scan result — ", evidence: "Evidence signals:", evidenceTitle: "Evidence signals",
      openReport: "Open detailed report →", overall: "overall",
      computedLocally: " · computed locally in your browser · ",
      discussResults: "Discuss results with the authors",
      scanConnect: "Want a facilitated scan with evidence-based scoring?",
      methodology: "Methodology", reportNotFound: "Report not found", backToScan: "← Back to the scan",
      reportKicker: "Diagnostic report · ", overallTitle: "Overall: ", dimDetail: "Dimension detail",
      frameworks: "Frameworks:", requestScan: "Request a facilitated scan",
      source: "source",
      mapCounter: function (n, loc) { return n + " mapped · " + loc + (loc === 1 ? " location" : " locations"); },
      orgCount: function (n) { return n + " organisations here"; },
      consultantCount: function (n) { return n + " consultants here"; },
      topScore: "top",
      clickBubble: "Click a bubble on the map — or a name below — to inspect an organization.",
      howTitle: "How the scan works",
      step1t: "Collect public signals", step1d: "Strategy documents, annual reports, governance news and satisfaction data — every signal is recorded with its source URL and access date. Nothing non-public is used.",
      step2t: "Score against the book", step2d: "Each of the six dimensions is scored 0\u20135 using the book's frameworks \u2014 conservatively when evidence is thin, and never as a ranking.",
      step3t: "Publish, fully traceable", step3d: "Every organization report lists its sources and the methodology version, so any reader can verify every score.",
      dimsTitle: "The six dimensions we score",
      sourcesTitle: "Sources consulted for this organization",
      sourcesNote: "All evidence signals derive from the public sources below, accessed on the dates shown. No non-public information is used.",
      consultantsKicker: "Consultants worldwide", consultantsTitle: "Who consults with this book",
      contactArrow: "Contact →", linkedin: "LinkedIn ↗",
      askKicker: "Ask AI", askTitle: "Chat with the book’s knowledge base",
      keyPanelTitle: "1 · Your AI provider & key",
      keyPanelText: "Your key is stored <strong>only in this browser</strong> (localStorage) and sent <strong>only to the provider you select</strong>. This site has no server and never sees your key. Clear it any time.",
      pasteKey: "Paste your API key", save: "Save", clear: "Clear", getKey: "Get a key:",
      keySaved: "Key saved ✓", noKey: "No key saved",
      chatHello: "The assistant answers from the book’s frameworks. Try a starter prompt below.",
      chatPh: "Ask anything about the book and how to apply it…", send: "Send",
      saveKeyFirst: "Save an API key first (panel above) — or use the skills.md route below.",
      chatError: function (m) { return "Error: " + m + " (check your key, or note that some browsers/networks block direct API calls — the skills.md route always works)."; },
      noKeyTitle: "No key? Use the book with your own AI",
      downloadSkills: "Download skills.md", starterPrompts: "Starter prompts", copy: "Copy",
      dlKicker: "Downloads", dlTitle: "Everything, in one place",
      dlLede: "Posters, decks, workbooks, figures — and the skill files that let any AI work with the book. Files marked PPT/PDF are synced into this site by launch.bat / deploy.bat.",
      dlHowTo: "How to use the skills with your AI",
      dlPrompts: 'Example prompts live on the <a href="ask-ai.html">Ask AI page</a>.',
      contactKicker: "Contact", contactTitle: "Connect with the authors",
      reasonsTitle: "Good reasons to reach out",
      orderKicker: "Order the book", orderTitle: "Get your copy — from the publisher",
      format: "Format", isbn: "ISBN", price: "Price", notes: "Notes",
      orderConnect: "Bulk or course orders? The authors can advise.",
      kscanKicker: "K-coverage scan",
      kModelTitle: "The K-model — a typology of knowing",
      kTierTitle: "The four tiers of knowing (K1–K4)",
      kMissionsTitle: "Across the three academic missions",
      kMetricsTitle: "The twelve coverage metrics",
      kFormulaeTitle: "Formulae & statistics",
      kMatrixTitle: "Coverage matrix — mission × K-tier",
      kMatrixHint: "Each cell 0–5. Rows are the three missions; columns are the four tiers of knowing. Warmer = fuller coverage.",
      kTierCovTitle: "K-tier coverage (K1–K4)",
      kMissionCovTitle: "Mission coverage",
      kci: "KCI", kciFull: "K-Coverage Index",
      gapLabel: "Transcendence Gap", gapHint: "mean(K1,K2) − mean(K3,K4). Positive = tilted to perceivable knowing.",
      balanceLabel: "Spectrum Balance", balanceHint: "1 = the four tiers are evenly covered; 0 = concentrated.",
      perceivable: "Perceivable (K1–K2)", beyond: "Beyond (K3–K4)",
      kHowTitle: "How the K-scan works",
      kStep1t: "One public-signal pass", kStep1d: "Teaching, research and valorization pages are read in the SAME scrape that feeds the main scan — each university's signals are gathered once, then read two ways. Every signal keeps its source URL and date.",
      kStep2t: "Score the 3 × 4 matrix", kStep2d: "Each mission × K-tier cell is scored 0–5 against the K-model — conservatively when evidence is thin, and never as a ranking. From the matrix we compute K-tier coverage, KCI, the Transcendence Gap and Spectrum Balance.",
      kStep3t: "Publish, fully traceable", kStep3d: "Every university report shows its full matrix, the derived statistics, its sources and the methodology version, so any reader can verify every score.",
      kReportKicker: "K-coverage report · ",
      answerInLang: ""
    },
    nl: {
      connectDefault: "Hierover doorpraten met de auteurs?",
      connectBtn: "Verbind via LinkedIn →",
      keyNarratives: "Kernverhalen",
      argumentIn: function (n) { return "Het betoog van het boek, in " + n + " stappen"; },
      chapterByChapter: "Hoofdstuk voor hoofdstuk", theChapters: " — de hoofdstukken",
      chapterWord: "Hoofdstuk", officialChapter: "Officiële hoofdstukpagina ↗", bookPage: "Boekpagina ↗",
      discussAuthors: "Bespreek met de auteurs",
      conceptVocab: "Begrippenkader",
      conceptsTitle: "Concepten, modellen, raamwerken, theorieën, vaardigheden & praktijken",
      conceptsLede: function (n) { return "Het volledige werkvocabulaire van het boek — " + n + " begrippen, elk met hoofdstukverwijzing. Filter op type of zoek."; },
      searchPh: "Zoek in termen en definities…", all: "Alle", noMatch: "Geen resultaten.", of: "van",
      teachingKicker: "Onderwijs", teachingTitle: "Doceren met het boek",
      decksTitle: "Presentaties — kies uw lengte", downloadDeck: "Download presentatie",
      exercisesTitle: "Praktijkoefeningen", exercisesLede: "Klaar voor collegezaal en workshop. Elke oefening hoort bij een hoofdstuk.",
      workbooksTitle: "Werkboeken & lezen", download: "Download", open: "Openen",
      teachingConnect: "Geeft u een vak met het boek? De auteurs horen het graag.",
      consultingKicker: "Consulting", consultingTitle: "Adviseren met het boek",
      outcomes: "Resultaten:", caseVignettes: "Casusvignetten", consultantKit: "Consultant- & practitionerkit", getIt: "Bekijk",
      kitLockLede: "Hieronder ziet u wat de consultant- & practitionerkit bevat. De downloads worden op aanvraag gedeeld — voer uw toegangscode in om ze te downloaden, of vraag een code aan bij de auteurs.",
      teachLockLede: "Hieronder ziet u wat er beschikbaar is om met het boek les te geven. De downloadbare materialen worden op aanvraag gedeeld — voer uw toegangscode in om ze te downloaden, of vraag een code aan bij de auteurs.",
      skillsLockLede: "Het AI-skills-bestand van het boek (skills.md) wordt op aanvraag gedeeld — voer uw toegangscode in om het te downloaden, of vraag een code aan bij de auteurs.",
      kitLocked: "🔒 Code vereist",
      kitCodePlaceholder: "6-tekenige code",
      kitUnlockBtn: "Kit ontgrendelen",
      kitRequest: "Vraag een code aan bij de auteurs →",
      kitBadCode: "Deze code werd niet herkend. Controleer hem, of vraag een nieuwe aan bij de auteurs.",
      kitUnlocked: "Kit ontgrendeld — dank u. Uw downloads staan hieronder.",
      kitNoCrypto: "Om de kit te ontgrendelen, opent u deze pagina via het web (de beveiligde ontgrendelfunctie is niet beschikbaar wanneer de pagina rechtstreeks vanaf schijf wordt geopend). U kunt toegang aanvragen bij de auteurs via de Contactpagina.",
      consultingNotice: 'Adviseert u op basis van dit boek? Zie de <a href="consultants.html">consultantskaart</a> en de aanmeldprocedure — en <a href="contact.html">neem contact op met de auteurs</a>.',
      scanKicker: "Diagnostische scan", methodTitle: "Methodologie — volledig transparant",
      betaTag: "Bèta",
      scanRequest: '<span class="disc-head">Instellingen: verzoek tot opname, correctie of verwijdering.</span>Als uw organisatie in deze scan voorkomt — of vindt dat dit zou moeten — kunt u de auteurs op elk moment vragen de vermelding toe te voegen, bij te werken of te verwijderen. Ter bescherming tegen misbruik wordt een verzoek alleen in behandeling genomen wanneer het wordt verzonden vanaf een officieel e-mailadres binnen het eigen internetdomein van de organisatie. <a href="contact.html">Neem contact op met de auteurs →</a>',
      betaDisclaimer: '<span class="disc-head">Bèta — een experimenteel onderzoeksinitiatief in ontwikkeling.</span>Deze diagnostische scan wordt aangeboden in een geest van open, constructief onderzoek. De bevindingen zijn samengesteld uit openbaar beschikbare bronnen en feeds, en zijn daarom slechts zo volledig en accuraat als die openbare bronnen toelaten. Veel relevante details zijn eenvoudigweg niet openbaar toegankelijk, dus de scan geeft mogelijk niet het volledige of actuele beeld van een organisatie, en afzonderlijke scores of signalen kunnen onvolledig of onjuist zijn. Niets hierin is een definitief oordeel, rangschikking of feitelijke uitspraak over een instelling, bedrijf of persoon. Wij delen deze resultaten met bescheidenheid en verwelkomen correcties en aanvullende context van harte — het soort constructieve perspectief dat een onderzoeksinitiatief verdient. Er is geen schade aan welke organisatie of persoon dan ook beoogd, en eventuele fouten of ongunstige indrukken zijn geheel onbedoeld. Door deze scan te gebruiken erkent u het experimentele karakter ervan en gaat u, als impliciete gebruiksvoorwaarden, ermee akkoord dat de auteurs geen aansprakelijkheid aanvaarden voor enige schade — direct of indirect — die eruit voortvloeit, dat de resultaten niet als gezaghebbend mogen worden beschouwd, en dat zij niet bedoeld zijn om aanleiding te geven tot enige claim of geschil. Wij nodigen u uit om met dit initiatief om te gaan in dezelfde samenwerkende, welwillende geest waarin het wordt gedeeld.',
      version: "Versie:", frameworksUsed: "Gebruikte raamwerken:", sources: "Bronnen:", scoring: "Scoring:",
      illustrativeData: "Illustratieve data", illustrative: "Illustratief",
      scannedOnMap: function (t) { return "Gescande organisaties op de kaart"; },
      selfScanTitle: function (t) { return "Zelfscan: voer de diagnose uit voor uw " + t; },
      selfScanLede: function (n) { return n + " stellingen, 0 (helemaal niet) tot 5 (volledig waar). Scores worden alleen in uw browser berekend — er wordt niets verzonden."; },
      computeScan: "Bereken mijn scan", printReport: "Rapport downloaden (printen / opslaan als PDF)",
      yourResult: "Uw scanresultaat — ", evidence: "Bewijssignalen:", evidenceTitle: "Bewijssignalen",
      openReport: "Open gedetailleerd rapport →", overall: "totaal",
      computedLocally: " · lokaal in uw browser berekend · ",
      discussResults: "Bespreek de resultaten met de auteurs",
      scanConnect: "Wilt u een begeleide scan met evidence-based scoring?",
      methodology: "Methodologie", reportNotFound: "Rapport niet gevonden", backToScan: "← Terug naar de scan",
      reportKicker: "Diagnostisch rapport · ", overallTitle: "Totaal: ", dimDetail: "Detail per dimensie",
      frameworks: "Raamwerken:", requestScan: "Vraag een begeleide scan aan",
      source: "bron",
      mapCounter: function (n, loc) { return n + " op de kaart · " + loc + (loc === 1 ? " locatie" : " locaties"); },
      orgCount: function (n) { return n + " organisaties hier"; },
      consultantCount: function (n) { return n + " consultants hier"; },
      topScore: "hoogste",
      clickBubble: "Klik op een bel op de kaart \u2014 of op een naam hieronder \u2014 om een organisatie te bekijken.",
      howTitle: "Hoe de scan werkt",
      step1t: "Openbare signalen verzamelen", step1d: "Strategiedocumenten, jaarverslagen, governance-nieuws en tevredenheidsdata \u2014 elk signaal wordt vastgelegd met bron-URL en raadpleegdatum. Niet-openbare informatie wordt nooit gebruikt.",
      step2t: "Scoren langs het boek", step2d: "Elk van de zes dimensies krijgt een score van 0\u20135 op basis van de raamwerken uit het boek \u2014 conservatief bij dun bewijs, en nooit als ranglijst.",
      step3t: "Publiceren, volledig herleidbaar", step3d: "Elk organisatierapport vermeldt zijn bronnen en de methodologieversie, zodat iedere lezer elke score kan verifi\u00ebren.",
      dimsTitle: "De zes dimensies die we scoren",
      sourcesTitle: "Geraadpleegde bronnen voor deze organisatie",
      sourcesNote: "Alle bewijssignalen zijn ontleend aan onderstaande openbare bronnen, geraadpleegd op de vermelde data. Er wordt geen niet-openbare informatie gebruikt.",
      consultantsKicker: "Consultants wereldwijd", consultantsTitle: "Wie adviseert met dit boek",
      contactArrow: "Contact →", linkedin: "LinkedIn ↗",
      askKicker: "Vraag AI", askTitle: "Chat met de kennisbank van het boek",
      keyPanelTitle: "1 · Uw AI-provider & sleutel",
      keyPanelText: "Uw sleutel wordt <strong>alleen in deze browser</strong> opgeslagen (localStorage) en <strong>alleen naar de gekozen provider</strong> verzonden. Deze site heeft geen server en ziet uw sleutel nooit. U kunt hem altijd wissen.",
      pasteKey: "Plak uw API-sleutel", save: "Opslaan", clear: "Wissen", getKey: "Sleutel aanvragen:",
      keySaved: "Sleutel opgeslagen ✓", noKey: "Geen sleutel opgeslagen",
      chatHello: "De assistent antwoordt vanuit de raamwerken van het boek. Probeer een startprompt hieronder.",
      chatPh: "Vraag wat u wilt over het boek en de toepassing ervan…", send: "Verstuur",
      saveKeyFirst: "Sla eerst een API-sleutel op (paneel hierboven) — of gebruik de skills.md-route hieronder.",
      chatError: function (m) { return "Fout: " + m + " (controleer uw sleutel; sommige browsers/netwerken blokkeren directe API-aanroepen — de skills.md-route werkt altijd)."; },
      noKeyTitle: "Geen sleutel? Gebruik het boek met uw eigen AI",
      downloadSkills: "Download skills.md", starterPrompts: "Startprompts", copy: "Kopieer",
      dlKicker: "Downloads", dlTitle: "Alles op één plek",
      dlLede: "Posters, presentaties, werkboeken, figuren — en de skill-bestanden waarmee elke AI met het boek kan werken. Bestanden gemarkeerd PPT/PDF worden door launch.bat / deploy.bat gesynchroniseerd.",
      dlHowTo: "Zo gebruikt u de skills met uw AI",
      dlPrompts: 'Voorbeeldprompts staan op de <a href="ask-ai.html">Vraag AI-pagina</a>.',
      contactKicker: "Contact", contactTitle: "Verbind met de auteurs",
      reasonsTitle: "Goede redenen om contact op te nemen",
      orderKicker: "Bestel het boek", orderTitle: "Uw exemplaar — via de uitgever",
      format: "Uitvoering", isbn: "ISBN", price: "Prijs", notes: "Opmerkingen",
      orderConnect: "Bulk- of cursusbestellingen? De auteurs adviseren graag.",
      kscanKicker: "K-dekkingsscan",
      kModelTitle: "Het K-model — een typologie van weten",
      kTierTitle: "De vier lagen van weten (K1–K4)",
      kMissionsTitle: "Over de drie academische missies",
      kMetricsTitle: "De twaalf dekkingsmetrieken",
      kFormulaeTitle: "Formules & statistieken",
      kMatrixTitle: "Dekkingsmatrix — missie × K-laag",
      kMatrixHint: "Elke cel 0–5. Rijen zijn de drie missies; kolommen de vier lagen van weten. Warmer = vollere dekking.",
      kTierCovTitle: "K-laagdekking (K1–K4)",
      kMissionCovTitle: "Missiedekking",
      kci: "KCI", kciFull: "K-Dekkingsindex",
      gapLabel: "Transcendentiekloof", gapHint: "gemiddelde(K1,K2) − gemiddelde(K3,K4). Positief = neigt naar waarneembaar weten.",
      balanceLabel: "Spectrumbalans", balanceHint: "1 = de vier lagen zijn gelijkmatig gedekt; 0 = geconcentreerd.",
      perceivable: "Waarneembaar (K1–K2)", beyond: "Voorbij (K3–K4)",
      kHowTitle: "Hoe de K-scan werkt",
      kStep1t: "Eén publieke-signaalronde", kStep1d: "Onderwijs-, onderzoeks- en valorisatiepagina's worden gelezen in DEZELFDE scrape die de hoofdscan voedt — de signalen van elke universiteit worden één keer verzameld en daarna op twee manieren gelezen. Elk signaal behoudt zijn bron-URL en datum.",
      kStep2t: "Scoor de 3 × 4-matrix", kStep2d: "Elke missie × K-laag-cel wordt 0–5 gescoord tegen het K-model — conservatief bij dun bewijs, en nooit als rangschikking. Uit de matrix berekenen we K-laagdekking, KCI, de Transcendentiekloof en Spectrumbalans.",
      kStep3t: "Publiceren, volledig herleidbaar", kStep3d: "Elk universiteitsrapport toont de volledige matrix, de afgeleide statistieken, de bronnen en de methodologieversie, zodat elke lezer elke score kan verifiëren.",
      kReportKicker: "K-dekkingsrapport · ",
      answerInLang: " Antwoord in het Nederlands."
    }
  };
  var T = I18N[LANG] || I18N.en;

  var B = window.BOOK || {};
  var esc = function (s) { return window.RU.escapeHtml(s); };

  function chips(arr, cls) {
    return (arr || []).map(function (t) { return '<span class="' + (cls || "card-tag") + '">' + esc(t) + "</span>"; }).join("");
  }
  function connectStrip(msg) {
    return '<div class="connect-strip"><strong>' + esc(msg || T.connectDefault) +
      '</strong> <a class="btn btn-small btn-primary" href="contact.html">' + T.connectBtn + "</a></div>";
  }

  /* ---------------- HOME ---------------- */
  function renderHome(app) {
    var h = B.hero || {};
    var html =
      '<section class="hero"><div class="wrap"><div class="hero-grid"><div>' +
      '<div class="kicker">' + esc(h.kicker || "") + "</div>" +
      "<h1>" + esc(B.title) + "</h1>" +
      '<p class="sub">' + esc(B.subtitle) + "</p>" +
      '<p class="authors">' + esc(B.authorsLine) + " · " + esc(B.publisher) + " " + B.year + "</p>" +
      '<p class="lede">' + esc(h.lede || "") + "</p>" +
      '<div class="btn-row">' + (h.ctas || []).map(function (c) {
        return '<a class="btn ' + c.cls + '" href="' + c.href + '">' + esc(c.label) + "</a>";
      }).join("") + "</div></div>" +
      '<div class="cover-frame"><img src="' + B.cover + '" alt="' + esc(B.title) + '" onerror="this.parentElement.innerHTML=\'<div class=map-fallback>Cover: run launch.bat to sync assets.</div>\'">' +
      '<div class="cover-credit">' + esc(B.coverCredit) + "</div></div>" +
      "</div></div></section>";

    if (B.stats && B.stats.length) {
      html += '<section class="band dark"><div class="wrap"><div class="grid cols-4">' +
        B.stats.map(function (s) {
          var inner = '<div class="story-num">' + esc(s.num) + "</div><div>" + esc(s.label) + "</div>";
          return s.href
            ? '<a class="stat-tile" href="' + s.href + '">' + inner + "</a>"
            : '<div class="stat-tile">' + inner + "</div>";
        }).join("") + "</div></div></section>";
    }

    html += '<section class="band"><div class="wrap">' +
      '<div class="section-kicker">' + T.keyNarratives + "</div><h2>" + T.argumentIn((B.narratives || []).length) + "</h2>";
    (B.narratives || []).forEach(function (n, i) {
      html += '<div class="story-row' + (i % 2 ? " flip" : "") + '">' +
        '<div><div class="story-num">' + esc(n.num) + "</div><h3>" + esc(n.title) + "</h3><p>" + esc(n.text) + "</p></div>" +
        '<div class="story-fig"><img src="' + n.fig + '" alt="' + esc(n.figCaption || n.title) + '" loading="lazy">' +
        (n.figCaption ? '<figcaption style="font-size:.82rem;color:var(--muted);margin-top:8px;font-style:italic">' + esc(n.figCaption) + "</figcaption>" : "") +
        "</div></div>";
    });
    html += connectStrip() + "</div></section>";
    app.innerHTML = html;
  }

  /* ---------------- CHAPTERS ---------------- */
  function renderChapters(app) {
    var html = '<section class="band"><div class="wrap">' +
      '<div class="section-kicker">' + T.chapterByChapter + "</div><h2>" + esc(B.title) + T.theChapters + "</h2>" +
      '<p class="lede">' + esc(B.chapterLinkNote || "") + "</p>";
    (B.parts || []).forEach(function (p) {
      html += '<div class="part-head"><div class="roman">' + esc(p.roman) + "</div><h2>" + esc(p.title) + "</h2></div>";
      p.chapters.forEach(function (c) {
        html += '<div class="chapter-card"><div class="ch-grid"><div class="ch-body">' +
          '<div class="ch-num">' + T.chapterWord + " " + c.n + "</div><h3>" + esc(c.title) + "</h3>" +
          "<p>" + esc(c.summary) + "</p>" +
          '<div class="ch-frameworks">' + chips(c.frameworks) + "</div>" +
          '<div class="ch-links">' +
          (c.url ? '<a class="btn btn-small btn-outline" href="' + c.url + '" target="_blank" rel="noopener">' + T.officialChapter + "</a> " : "") +
          '<a class="btn btn-small btn-outline" href="' + (B.productUrl || "order.html") + '" target="_blank" rel="noopener">' + T.bookPage + "</a> " +
          '<a class="btn btn-small btn-outline" href="contact.html">' + T.discussAuthors + "</a>" +
          "</div></div>" +
          (c.fig ? '<div class="ch-fig"><img src="' + c.fig + '" alt="Ch ' + c.n + '" loading="lazy"></div>' : "") +
          "</div></div>";
      });
    });
    html += "</div></section>";
    app.innerHTML = html;
  }

  /* ---------------- CONCEPTS ---------------- */
  function renderConcepts(app) {
    var data = window.CONCEPTS || [];
    var types = [];
    data.forEach(function (c) { if (types.indexOf(c.type) < 0) types.push(c.type); });
    types.sort();
    app.innerHTML = '<section class="band"><div class="wrap">' +
      '<div class="section-kicker">' + T.conceptVocab + "</div><h2>" + T.conceptsTitle + "</h2>" +
      '<p class="lede">' + T.conceptsLede(data.length) + "</p>" +
      '<div class="toolbar"><input id="q" type="search" placeholder="' + T.searchPh + '">' +
      '<div class="tag-row"><button class="tag active" data-t="">' + T.all + "</button>" +
      types.map(function (t) { return '<button class="tag" data-t="' + esc(t) + '">' + esc(t) + "</button>"; }).join("") +
      '</div><span class="count-note" id="count"></span></div>' +
      '<div class="grid cols-2" id="cards"></div></div></section>';

    var active = "", q = "";
    function draw() {
      var out = data.filter(function (c) {
        if (active && c.type !== active) return false;
        if (q && (c.term + " " + c.def + " " + c.ch).toLowerCase().indexOf(q) < 0) return false;
        return true;
      });
      document.getElementById("cards").innerHTML = out.map(function (c) {
        return '<div class="card"><div><span class="chip chip-navy">' + esc(c.type) + '</span><span class="card-tag">' + esc(c.ch) + "</span></div>" +
          "<h3>" + esc(c.term) + "</h3><p class='card-tagline'>" + esc(c.def) + "</p></div>";
      }).join("") || '<p class="empty-note">' + T.noMatch + "</p>";
      document.getElementById("count").textContent = out.length + " " + T.of + " " + data.length;
    }
    app.addEventListener("click", function (e) {
      var b = e.target.closest("button.tag"); if (!b) return;
      app.querySelectorAll("button.tag").forEach(function (x) { x.classList.remove("active"); });
      b.classList.add("active"); active = b.getAttribute("data-t"); draw();
    });
    document.getElementById("q").addEventListener("input", function (e) { q = e.target.value.toLowerCase(); draw(); });
    draw();
  }

  /* ---------------- TEACHING ---------------- */
  function renderTeaching(app) {
    var Tg = B.teaching || {};
    function build(unlocked, justUnlocked) {
      return '<section class="band"><div class="wrap">' +
        '<div class="section-kicker">' + T.teachingKicker + "</div><h2>" + T.teachingTitle + '</h2><p class="lede">' + esc(Tg.intro || "") + "</p>" +
        (justUnlocked ? '<p class="kit-ok">' + T.kitUnlocked + "</p>" : "") +
        "<h3>" + T.decksTitle + "</h3><div class='grid cols-3'>" +
        (Tg.decks || []).map(function (d) {
          return '<div class="card"><span class="chip chip-gold">' + esc(d.len) + "</span><h3>" + esc(d.title) + "</h3>" +
            '<p class="card-tagline">' + esc(d.desc) + "</p>" + gatedDownloadBtn(d.file, T.downloadDeck, unlocked) + "</div>";
        }).join("") + "</div><hr class='sep'>" +
        "<h3>" + T.exercisesTitle + "</h3><p class='lede'>" + T.exercisesLede + "</p><div class='grid cols-2'>" +
        (Tg.exercises || []).map(function (x, i) {
          return '<div class="card"><h3><span class="num-badge">' + (i + 1) + "</span>" + esc(x.title) + '</h3><p class="card-tagline">' + esc(x.text) + "</p></div>";
        }).join("") + "</div><hr class='sep'>" +
        "<h3>" + T.workbooksTitle + "</h3><div class='grid cols-2'>" +
        (Tg.workbooks || []).map(function (w) {
          return '<div class="card"><h3>' + esc(w.title) + '</h3><p class="card-tagline">' + esc(w.desc) + "</p>" + gatedDownloadBtn(w.file, T.download, unlocked) + "</div>";
        }).join("") + "</div>" +
        (unlocked ? "" : kitLockHtml(T.teachLockLede)) +
        connectStrip(T.teachingConnect) +
        "</div></section>";
    }
    app.innerHTML = build(kitUnlocked(), false);
    wireUnlockForm(app, function () { app.innerHTML = build(true, true); });
  }

  /* ---------------- CONSULTING ---------------- */
  function renderConsulting(app) {
    var C = B.consulting || {};
    app.innerHTML = '<section class="band"><div class="wrap">' +
      '<div class="section-kicker">' + T.consultingKicker + "</div><h2>" + T.consultingTitle + '</h2><p class="lede">' + esc(C.intro || "") + "</p>" +
      "<div class='grid cols-2'>" +
      (C.offerings || []).map(function (o) {
        return '<div class="card"><span class="chip chip-rust">' + esc(o.format) + "</span><h3>" + esc(o.title) + "</h3>" +
          '<p class="card-tagline">' + esc(o.desc) + '</p><p style="font-size:.85rem"><strong>' + T.outcomes + "</strong> " + esc(o.outcomes) + "</p></div>";
      }).join("") + "</div><hr class='sep'><h3>" + T.caseVignettes + "</h3><div class='grid cols-2'>" +
      (C.cases || []).map(function (c) {
        return '<div class="card"><h3>' + esc(c.title) + '</h3><p class="card-tagline">' + esc(c.text) + "</p></div>";
      }).join("") + "</div><hr class='sep'><h3>" + T.consultantKit + "</h3>" +
      '<div id="kit-zone"></div>' +
      '<div class="notice">' + T.consultingNotice + "</div>" +
      "</div></section>";
    mountKit(C.kit || []);
  }

  /* ---- consultant/practitioner kit: titles + descriptions ALWAYS visible; DOWNLOAD gated by code ---- */
  function kitUnlocked() {
    try { return localStorage.getItem("kit_unlocked") === "1"; } catch (e) { return false; }
  }
  function kitCardsHtml(kit, unlocked) {
    return '<div class="grid cols-3">' + (kit || []).map(function (k) {
      var action = unlocked
        ? '<a class="btn btn-small btn-outline" style="margin-top:auto" href="' + k.file + '">' + T.getIt + "</a>"
        : '<span class="btn btn-small btn-locked" style="margin-top:auto" aria-disabled="true">' + T.kitLocked + "</span>";
      return '<div class="card"><h3>' + esc(k.title) + '</h3><p class="card-tagline">' + esc(k.desc) + "</p>" + action + "</div>";
    }).join("") + "</div>";
  }
  function kitLockHtml(lede) {
    var noCrypto = !(window.crypto && window.crypto.subtle && window.ACCESS);
    return '<div class="kit-lock"><div class="kit-lock-icon" aria-hidden="true">&#128274;</div>' +
      '<p class="kit-lock-lede">' + (lede || T.kitLockLede) + "</p>" +
      (noCrypto
        ? '<p class="kit-lock-msg kit-lock-err">' + T.kitNoCrypto + "</p>"
        : '<form id="kit-form" class="kit-lock-form" autocomplete="off">' +
          '<input id="kit-code" type="text" maxlength="6" spellcheck="false" autocapitalize="characters" placeholder="' + T.kitCodePlaceholder + '" aria-label="' + T.kitCodePlaceholder + '">' +
          '<button type="submit" class="btn btn-gold">' + T.kitUnlockBtn + "</button>" +
          '</form><p class="kit-lock-msg" id="kit-msg" role="status"></p>') +
      '<p class="kit-lock-req"><a href="contact.html">' + T.kitRequest + "</a></p>" +
      "</div>";
  }
  function kitZoneHtml(kit, unlocked, justUnlocked) {
    return (justUnlocked ? '<p class="kit-ok">' + T.kitUnlocked + "</p>" : "") +
      kitCardsHtml(kit, unlocked) +
      (unlocked ? "" : kitLockHtml(T.kitLockLede));
  }
  function gatedDownloadBtn(file, label, unlocked) {
    return unlocked
      ? '<a class="btn btn-small btn-primary" style="margin-top:auto" href="' + file + '" download>' + label + "</a>"
      : '<span class="btn btn-small btn-locked" style="margin-top:auto" aria-disabled="true">' + T.kitLocked + "</span>";
  }
  function wireUnlockForm(scope, onSuccess) {
    var form = scope.querySelector("#kit-form");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var inp = scope.querySelector("#kit-code"), msg = scope.querySelector("#kit-msg");
      var code = (inp && inp.value || "").trim().toUpperCase();
      if (!code) return;
      if (msg) { msg.className = "kit-lock-msg"; msg.textContent = "…"; }
      verifyKitCode(code).then(function (ok) {
        if (ok) { try { localStorage.setItem("kit_unlocked", "1"); } catch (e2) {} onSuccess(); }
        else if (msg) { msg.className = "kit-lock-msg kit-lock-err"; msg.textContent = T.kitBadCode; }
      });
    });
  }
  function mountKit(kit) {
    var zone = document.getElementById("kit-zone");
    if (!zone) return;
    zone.innerHTML = kitZoneHtml(kit, kitUnlocked(), false);
    wireKitForm(zone, kit);
  }
  function wireKitForm(zone, kit) {
    var form = zone.querySelector("#kit-form");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var inp = zone.querySelector("#kit-code"), msg = zone.querySelector("#kit-msg");
      var code = (inp && inp.value || "").trim().toUpperCase();
      if (!code) return;
      if (msg) { msg.className = "kit-lock-msg"; msg.textContent = "…"; }
      verifyKitCode(code).then(function (ok) {
        if (ok) {
          try { localStorage.setItem("kit_unlocked", "1"); } catch (e2) {}
          zone.innerHTML = kitZoneHtml(kit, true, true);
        } else if (msg) {
          msg.className = "kit-lock-msg kit-lock-err";
          msg.textContent = T.kitBadCode;
        }
      });
    });
  }
  function verifyKitCode(code) {
    var A = window.ACCESS;
    if (!A || !window.crypto || !window.crypto.subtle) return Promise.resolve(false);
    var enc = new TextEncoder();
    return window.crypto.subtle.importKey("raw", enc.encode(code), { name: "PBKDF2" }, false, ["deriveBits"])
      .then(function (keyMat) {
        return window.crypto.subtle.deriveBits({ name: "PBKDF2", salt: enc.encode(A.salt), iterations: A.iters, hash: "SHA-256" }, keyMat, 256);
      })
      .then(function (bits) {
        var bytes = new Uint8Array(bits), bin = "";
        for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
        return (A.hashes || []).indexOf(btoa(bin)) !== -1;
      })
      .catch(function () { return false; });
  }

  /* ---------------- SCAN ---------------- */
  function dimBars(scores, dims) {
    return dims.map(function (d) {
      var v = scores[d.key] != null ? scores[d.key] : 0;
      return '<div class="dim-bar-row"><div title="' + esc(d.desc) + '">' + esc(d.label) + "</div>" +
        '<div class="dim-bar-track"><div class="dim-bar-fill" style="width:' + (v / 5 * 100) + '%"></div></div>' +
        "<div><strong>" + v.toFixed(1) + "</strong></div></div>";
    }).join("");
  }

  function renderScan(app) {
    var S = B.scan || {}, dims = S.dimensions || [], orgs = window.SCAN_INDEX || [];

    function avgOf(o) {
      var a = 0, n = 0;
      dims.forEach(function (d) { if (o.scores[d.key] != null) { a += o.scores[d.key]; n++; } });
      return n ? a / n : 0;
    }

    app.innerHTML = '<section class="band"><div class="wrap">' +
      '<div class="section-kicker">' + T.scanKicker + "</div><h2>" + esc(S.title) + ' <sup class="beta-badge">' + T.betaTag + '</sup></h2><p class="lede">' + esc(S.intro) + "</p>" +
      '<div class="scan-disclaimer">' + T.betaDisclaimer + "</div>" +
      '<div class="scan-disclaimer scan-request">' + T.scanRequest + "</div>" +
      /* ---- 1. MAP FIRST: map left, selected-organization panel right ---- */
      '<div class="scan-grid">' +
      '<div class="scan-map-col"><div id="map" class="leaflet-map scan-map"></div><div id="map-fb" class="map-fallback" style="display:none"></div>' +
      '<div class="map-counter" id="map-counter" style="font-size:.78rem;color:var(--muted);margin:6px 0 0;text-align:center"></div>' +
      '<div class="org-chips" id="org-chips"></div></div>' +
      '<aside class="scan-side" id="org-detail"><p class="empty-note">' + T.clickBubble + "</p></aside>" +
      "</div>" +
      /* ---- 2. METHODOLOGY: visual pipeline + dimensions + research detail ---- */
      "<hr class='sep'><div class='section-kicker'>" + T.methodology + "</div><h2>" + T.howTitle + "</h2>" +
      '<div class="grid cols-3 method-steps">' +
      [[T.step1t, T.step1d], [T.step2t, T.step2d], [T.step3t, T.step3d]].map(function (st, i) {
        return '<div class="card method-step"><div class="step-num">' + (i + 1) + "</div><h3>" + st[0] + '</h3><p class="card-tagline">' + st[1] + "</p></div>";
      }).join("") + "</div>" +
      "<h3 style='margin-top:34px'>" + T.dimsTitle + "</h3><div class='grid cols-3'>" +
      dims.map(function (d) {
        return '<div class="card dim-card"><span class="chip chip-gold">0–5</span><h3>' + esc(d.label) + '</h3><p class="card-tagline">' + esc(d.desc) + "</p></div>";
      }).join("") + "</div>" +
      '<div class="card method-meta"><h3>' + T.methodTitle + "</h3>" +
      '<div class="method-meta-grid"><div>' +
      "<p><strong>" + T.version + "</strong> " + esc(S.methodology.version) + "</p>" +
      "<p><strong>" + T.frameworksUsed + "</strong></p><ul>" + S.methodology.frameworks.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul>" +
      "</div><div>" +
      "<p><strong>" + T.sources + "</strong> " + esc(S.methodology.sources) + "</p>" +
      "<p><strong>" + T.scoring + "</strong> " + esc(S.methodology.scoring) + "</p>" +
      '<p><span class="badge-illustrative">' + T.illustrativeData + "</span> " + esc(S.methodology.disclaimer) + "</p>" +
      "</div></div></div>" +
      /* ---- 3. SELF-SCAN ---- */
      "<hr class='sep'><h3>" + T.selfScanTitle(esc(S.targetLabel)) + "</h3>" +
      "<p class='lede'>" + T.selfScanLede((S.questions || []).length) + "</p>" +
      '<form id="quiz">' +
      (S.questions || []).map(function (q, i) {
        var d = dims.filter(function (x) { return x.key === q.dim; })[0] || {};
        return '<div class="quiz-q"><div class="q-dim">' + esc(d.label || q.dim) + "</div><p><strong>" + (i + 1) + ".</strong> " + esc(q.q) + '</p><div class="quiz-scale">' +
          [0, 1, 2, 3, 4, 5].map(function (v) {
            return '<label><input type="radio" name="q' + i + '" value="' + v + '">' + v + "</label>";
          }).join("") + "</div></div>";
      }).join("") +
      '<div class="btn-row"><button type="submit" class="btn btn-gold">' + T.computeScan + "</button></div>" +
      "</form>" +
      '<div id="quiz-result"></div>' +
      connectStrip(T.scanConnect) +
      "</div></section>";

    /* ---- selected-organization side panel ---- */
    function showOrg(o, scroll) {
      var avg = avgOf(o);
      var det = document.getElementById("org-detail");
      det.innerHTML =
        '<div class="side-head"><span class="badge-illustrative">' + T.illustrative + "</span>" +
        '<div class="overall-num">' + avg.toFixed(1) + "<span>/5</span></div></div>" +
        "<h3>" + esc(o.name) + "</h3>" +
        '<p class="card-tagline">' + esc(o.country) + " · " + esc(o.note || "") + "</p>" +
        dimBars(o.scores, dims) +
        "<p style='margin:14px 0 6px'><strong>" + T.evidence + "</strong></p><ul class='evidence-list'>" +
        (o.evidence || []).slice(0, 4).map(function (e) {
          return "<li>" + esc(e.signal) + (e.url ? ' — <a href="' + e.url + '" target="_blank" rel="noopener">' + T.source + "</a>" : "") + "</li>";
        }).join("") + "</ul>" +
        '<a class="btn btn-small btn-gold" style="margin-top:8px" href="report.html?org=' + encodeURIComponent(o.id) + '">' + T.openReport + "</a>";
      document.querySelectorAll(".org-chip").forEach(function (c) {
        c.classList.toggle("active", c.getAttribute("data-org") === o.id);
      });
      if (scroll) det.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    /* ---- quick-select chips under the map ---- */
    document.getElementById("org-chips").innerHTML = orgs.map(function (o) {
      return '<button type="button" class="org-chip" data-org="' + esc(o.id) + '">' + esc(o.name) + " · " + avgOf(o).toFixed(1) + "</button>";
    }).join("");
    document.getElementById("org-chips").addEventListener("click", function (e) {
      var c = e.target.closest("[data-org]"); if (!c) return;
      var o = orgs.filter(function (x) { return x.id === c.getAttribute("data-org"); })[0];
      if (o) showOrg(o, false);
    });

    window.RU.initMap("map", "map-fb", function (map) {
      var bounds = [], groups = {};
      orgs.forEach(function (o) {
        if (o.lat == null) return;
        var key = (+o.lat).toFixed(3) + "," + (+o.lng).toFixed(3);
        if (!groups[key]) groups[key] = { lat: o.lat, lng: o.lng, items: [] };
        groups[key].items.push(o);
      });
      Object.keys(groups).forEach(function (key) {
        var g = groups[key];
        var items = g.items.slice().sort(function (a, b) { return avgOf(b) - avgOf(a); });
        var best = items[0], topAvg = avgOf(best), multi = items.length > 1;
        var m = L.circleMarker([g.lat, g.lng], {
          radius: 8 + topAvg * 2.2 + (items.length - 1) * 2.5, color: "#E0A000", weight: 2, fillColor: "#002040", fillOpacity: .78
        }).addTo(map);
        m.bindTooltip(
          multi ? "<strong>" + esc(T.orgCount(items.length)) + "</strong><br>" + T.topScore + " " + topAvg.toFixed(1) + "/5"
                : "<strong>" + esc(best.name) + "</strong><br>" + topAvg.toFixed(1) + "/5",
          { direction: "top", sticky: true, opacity: 0.95 }
        );
        var rows = items.map(function (o) {
          return '<div class="map-pop-row" data-org="' + esc(o.id) + '" style="cursor:pointer;display:flex;justify-content:space-between;gap:10px;align-items:center;padding:6px 8px;border-radius:6px;border:1px solid #eee;margin:4px 0">' +
            '<span style="font-weight:700;font-size:12px;color:#002040">' + esc(o.name) + '</span>' +
            '<span style="font-weight:800;font-size:12px;color:#C04020">' + avgOf(o).toFixed(1) + '/5</span></div>';
        }).join("");
        m.bindPopup(
          '<div style="font-size:12px;min-width:230px">' +
          '<div style="font-weight:800;color:#002040;font-size:14px;border-bottom:2px solid #E0A000;padding-bottom:5px;margin-bottom:8px">' +
          esc(multi ? T.orgCount(items.length) : best.name) + '</div>' +
          '<div style="max-height:240px;overflow-y:auto">' + rows + '</div>' +
          '<a href="report.html?org=' + encodeURIComponent(best.id) + '" style="display:block;text-align:center;margin-top:8px;padding:7px;background:#002040;color:#fff;border-radius:6px;text-decoration:none;font-size:11px;font-weight:700">' + esc(T.openReport) + '</a></div>',
          { maxWidth: 300, maxHeight: 380 }
        );
        m.on("click", function () { showOrg(best, false); });
        m.on("popupopen", function (e) {
          var el = e.popup.getElement(); if (!el) return;
          el.querySelectorAll("[data-org]").forEach(function (row) {
            row.addEventListener("click", function () {
              var o = items.filter(function (x) { return x.id === row.getAttribute("data-org"); })[0];
              if (o) { showOrg(o, false); map.closePopup(); }
            });
          });
        });
        bounds.push([g.lat, g.lng]);
      });
      if (bounds.length) map.fitBounds(bounds, { padding: [40, 40] }); else map.setView([30, 10], 2);
      var ctr = document.getElementById("map-counter");
      if (ctr) ctr.textContent = T.mapCounter(orgs.length, Object.keys(groups).length);
    });
    /* preselect the strongest organization so the panel is never empty */
    if (orgs.length) {
      var best = orgs.slice().sort(function (a, b) { return avgOf(b) - avgOf(a); })[0];
      showOrg(best, false);
    }

    document.getElementById("quiz").addEventListener("submit", function (e) {
      e.preventDefault();
      var per = {}, cnt = {};
      (S.questions || []).forEach(function (q, i) {
        var sel = document.querySelector('input[name="q' + i + '"]:checked');
        if (!sel) return;
        per[q.dim] = (per[q.dim] || 0) + Number(sel.value);
        cnt[q.dim] = (cnt[q.dim] || 0) + 1;
      });
      var scores = {}, total = 0, nd = 0;
      dims.forEach(function (d) {
        if (cnt[d.key]) { scores[d.key] = per[d.key] / cnt[d.key]; total += scores[d.key]; nd++; }
        else scores[d.key] = 0;
      });
      var avg = nd ? total / nd : 0;
      var band = (S.bands || []).filter(function (b) { return avg >= b.min; })[0] || { label: "—", advice: "" };
      try { localStorage.setItem("selfscan", JSON.stringify({ scores: scores, avg: avg, when: new Date().toISOString() })); } catch (err) {}
      document.getElementById("quiz-result").innerHTML =
        '<div class="scan-detail" id="self-result"><h3>' + T.yourResult + esc(band.label) + " (" + avg.toFixed(1) + "/5)</h3>" +
        dimBars(scores, dims) +
        "<p style='margin-top:14px'>" + esc(band.advice) + "</p>" +
        "<p style='font-size:.8rem;color:var(--muted)'>" + T.methodology + " " + esc(S.methodology.version) + T.computedLocally + new Date().toLocaleDateString(LANG === "nl" ? "nl-NL" : "en-GB") + "</p>" +
        '<div class="btn-row no-print"><button class="btn btn-gold" onclick="window.print()">' + T.printReport + "</button>" +
        '<a class="btn btn-outline" href="contact.html">' + T.discussResults + "</a></div></div>";
      document.getElementById("self-result").scrollIntoView({ behavior: "smooth" });
    });
  }

  /* ---------------- REPORT ---------------- */
  function renderReport(app) {
    var S = B.scan || {}, dims = S.dimensions || [];
    var id = window.RU.qsParam("org");
    var o = (window.SCAN_INDEX || []).filter(function (x) { return x.id === id; })[0];
    if (!o) { app.innerHTML = '<section class="band"><div class="wrap"><h2>' + T.reportNotFound + '</h2><p><a href="scan.html">' + T.backToScan + "</a></p></div></section>"; return; }
    var avg = 0, n = 0; dims.forEach(function (d) { if (o.scores[d.key] != null) { avg += o.scores[d.key]; n++; } });
    avg = n ? avg / n : 0;
    var band = (S.bands || []).filter(function (b) { return avg >= b.min; })[0] || { label: "—", advice: "" };
    app.innerHTML = '<section class="band"><div class="wrap">' +
      '<p class="no-print"><a href="scan.html">' + T.backToScan + "</a></p>" +
      '<div class="section-kicker">' + T.reportKicker + esc(S.methodology.version) + ' <sup class="beta-badge">' + T.betaTag + "</sup></div>" +
      "<h1>" + esc(o.name) + "</h1><p class='lede'>" + esc(o.country) + " · " + esc(o.note || "") + "</p>" +
      '<p><span class="badge-illustrative">' + T.illustrativeData + "</span> " + esc(S.methodology.disclaimer) + "</p>" +
      '<div class="scan-disclaimer">' + T.betaDisclaimer + "</div>" +
      '<div class="scan-detail"><h3>' + T.overallTitle + esc(band.label) + " (" + avg.toFixed(1) + "/5)</h3>" + dimBars(o.scores, dims) +
      "<p style='margin-top:14px'>" + esc(band.advice) + "</p></div>" +
      "<h3 style='margin-top:30px'>" + T.dimDetail + "</h3>" +
      dims.map(function (d) {
        var v = o.scores[d.key] != null ? o.scores[d.key] : 0;
        return '<div class="card" style="margin-bottom:14px"><h3>' + esc(d.label) + " — " + v.toFixed(1) + '/5</h3><p class="card-tagline">' + esc(d.desc) + "</p></div>";
      }).join("") +
      "<h3>" + T.evidenceTitle + "</h3><ul class='evidence-list'>" +
      (o.evidence || []).map(function (e) {
        return "<li>" + esc(e.signal) + (e.url ? ' — <a href="' + e.url + '" target="_blank" rel="noopener">' + T.source + "</a>" : "") + " <em>(" + esc(e.date) + ")</em></li>";
      }).join("") + "</ul>" +
      (function () {
        var seen = {}, srcs = [];
        (o.evidence || []).forEach(function (e) {
          if (!e.url) return;
          if (!seen[e.url]) { seen[e.url] = { url: e.url, dates: [] }; srcs.push(seen[e.url]); }
          if (seen[e.url].dates.indexOf(e.date) < 0) seen[e.url].dates.push(e.date);
        });
        if (!srcs.length) return "";
        return '<div class="card" style="margin:18px 0"><h3>' + T.sourcesTitle + "</h3><p style='font-size:.9rem'>" + T.sourcesNote + "</p><ol class='evidence-list'>" +
          srcs.map(function (s) {
            return '<li><a href="' + s.url + '" target="_blank" rel="noopener" style="word-break:break-all">' + esc(s.url) + "</a> <em>(" + s.dates.map(esc).join(", ") + ")</em></li>";
          }).join("") + "</ol></div>";
      })() +
      '<div class="card"><h3>' + T.methodology + "</h3><p><strong>" + T.frameworks + "</strong> " + S.methodology.frameworks.map(esc).join(" · ") + "</p>" +
      "<p><strong>" + T.sources + "</strong> " + esc(S.methodology.sources) + "</p><p><strong>" + T.scoring + "</strong> " + esc(S.methodology.scoring) + "</p></div>" +
      '<div class="btn-row no-print"><button class="btn btn-gold" onclick="window.print()">' + T.printReport + "</button>" +
      '<a class="btn btn-outline" href="contact.html">' + T.requestScan + "</a></div>" +
      "</div></section>";
  }

  /* ---------------- CONSULTANTS ---------------- */
  function renderConsultants(app) {
    var list = window.CONSULTANTS || [];
    app.innerHTML = '<section class="band"><div class="wrap">' +
      '<div class="section-kicker">' + T.consultantsKicker + "</div><h2>" + T.consultantsTitle + "</h2>" +
      '<p class="lede">' + esc((B.consultants || {}).intro || "") + "</p>" +
      '<div id="map" class="leaflet-map"></div><div id="map-fb" class="map-fallback" style="display:none"></div>' +
      '<div class="map-counter" id="map-counter" style="font-size:.78rem;color:var(--muted);margin:6px 0 10px;text-align:center"></div>' +
      '<div class="grid cols-3" style="margin-top:24px">' +
      list.map(function (c) {
        return '<div class="card"><h3>' + esc(c.name) + '</h3><p class="card-tagline">' + esc(c.region) + " · " + esc(c.focus) + "</p>" +
          (c.linkedin ? '<a class="btn btn-small btn-primary" style="margin-top:auto" href="' + c.linkedin + '" target="_blank" rel="noopener">' + T.linkedin + "</a>" : '<span class="card-tag">' + esc(c.note || "") + "</span>") +
          "</div>";
      }).join("") + "</div>" +
      '<div class="notice">' + esc((B.consultants || {}).becomeNote || "") + ' <a href="contact.html">' + T.contactArrow + "</a></div>" +
      "</div></section>";
    window.RU.initMap("map", "map-fb", function (map) {
      var bounds = [], groups = {}, shown = 0;
      list.forEach(function (c) {
        if (c.lat == null) return;
        shown++;
        var key = (+c.lat).toFixed(3) + "," + (+c.lng).toFixed(3);
        if (!groups[key]) groups[key] = { lat: c.lat, lng: c.lng, items: [] };
        groups[key].items.push(c);
      });
      Object.keys(groups).forEach(function (key) {
        var g = groups[key], items = g.items, multi = items.length > 1;
        var m = L.circleMarker([g.lat, g.lng], {
          radius: 9 + (items.length - 1) * 2.5, color: "#C04020", weight: 2, fillColor: "#E0A000", fillOpacity: .85
        }).addTo(map);
        m.bindTooltip(
          multi ? "<strong>" + esc(T.consultantCount(items.length)) + "</strong>"
                : "<strong>" + esc(items[0].name) + "</strong><br>" + esc(items[0].focus),
          { direction: "top", sticky: true, opacity: 0.95 }
        );
        var rows = items.map(function (c) {
          return '<div style="padding:6px 0;border-bottom:1px solid #f0f0f0">' +
            '<div style="font-weight:700;font-size:12px;color:#002040">' + esc(c.name) + '</div>' +
            '<div style="font-size:10px;color:#666;margin:2px 0">' + esc(c.region) + ' · ' + esc(c.focus) + '</div>' +
            (c.linkedin ? '<a href="' + c.linkedin + '" target="_blank" rel="noopener" style="font-size:11px;color:#C04020;font-weight:700">' + esc(T.linkedin) + '</a>'
                        : (c.note ? '<span style="font-size:10px;color:#888">' + esc(c.note) + '</span>' : '')) +
            '</div>';
        }).join("");
        m.bindPopup(
          '<div style="font-size:12px;min-width:220px">' +
          '<div style="font-weight:800;color:#002040;font-size:14px;border-bottom:2px solid #E0A000;padding-bottom:5px;margin-bottom:6px">' +
          esc(multi ? T.consultantCount(items.length) : items[0].name) + '</div>' +
          '<div style="max-height:240px;overflow-y:auto">' + rows + '</div></div>',
          { maxWidth: 280, maxHeight: 360 }
        );
        bounds.push([g.lat, g.lng]);
      });
      if (bounds.length) map.fitBounds(bounds, { padding: [60, 60], maxZoom: 6 }); else map.setView([30, 10], 2);
      var ctr = document.getElementById("map-counter");
      if (ctr) ctr.textContent = T.mapCounter(shown, Object.keys(groups).length);
    });
  }

  /* ---------------- ASK AI ---------------- */
  function renderAskAI(app) {
    var A = B.askai || {};
    app.innerHTML = '<section class="band"><div class="wrap">' +
      '<div class="section-kicker">' + T.askKicker + "</div><h2>" + T.askTitle + "</h2>" +
      '<p class="lede">' + esc(A.intro || "") + "</p>" +
      '<div class="key-panel"><h3>' + T.keyPanelTitle + "</h3>" +
      '<p style="font-size:.88rem">' + T.keyPanelText + "</p>" +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">' +
      '<select id="provider"><option value="anthropic">Anthropic (Claude)</option><option value="openai">OpenAI (GPT)</option></select>' +
      '<input id="apikey" type="password" placeholder="' + T.pasteKey + '" style="flex:1 1 240px">' +
      '<button class="btn btn-small btn-primary" id="savekey">' + T.save + "</button>" +
      '<button class="btn btn-small btn-outline" id="clearkey">' + T.clear + "</button>" +
      '<span id="keystate" style="font-size:.82rem;color:var(--muted)"></span></div>' +
      '<p style="font-size:.8rem;color:var(--muted);margin:8px 0 0">' + T.getKey + ' <a href="https://console.anthropic.com/" target="_blank" rel="noopener">console.anthropic.com</a> · <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener">platform.openai.com</a></p></div>' +
      '<div class="chat-shell"><div class="chat-log" id="log"><div class="msg sys">' + T.chatHello + "</div></div>" +
      '<div class="chat-input-row"><textarea id="chat-in" placeholder="' + T.chatPh + '"></textarea>' +
      '<button class="btn btn-gold" id="send">' + T.send + "</button></div></div>" +
      "<hr class='sep'><h3>" + T.noKeyTitle + "</h3><ol>" +
      ((B.aiUsage || {}).steps || []).map(function (s) { return "<li>" + s + "</li>"; }).join("") + "</ol>" +
      '<div id="skills-dl"></div>' +
      "<h3 style='margin-top:30px'>" + T.starterPrompts + "</h3><div class='grid cols-2'>" +
      (A.prompts || []).map(function (p, i) {
        return '<div class="card prompt-card"><h3>' + esc(p.title) + '</h3><pre id="pp' + i + '">' + esc(p.text) + "</pre>" +
          '<button class="copy-btn" data-copy-target="#pp' + i + '">' + T.copy + "</button></div>";
      }).join("") + "</div></div></section>";

    (function () {
      var sd = document.getElementById("skills-dl");
      if (!sd) return;
      function paint(unlocked, justUnlocked) {
        sd.innerHTML = (justUnlocked ? '<p class="kit-ok">' + T.kitUnlocked + "</p>" : "") +
          (unlocked
            ? '<p><a class="btn btn-small btn-primary" href="assets/downloads/skills.md" download>' + T.downloadSkills + "</a></p>"
            : '<p><span class="btn btn-small btn-locked" aria-disabled="true">' + T.kitLocked + "</span></p>" + kitLockHtml(T.skillsLockLede));
        wireUnlockForm(sd, function () { paint(true, true); });
      }
      paint(kitUnlocked(), false);
    })();

    var keyEl = document.getElementById("apikey"), provEl = document.getElementById("provider"), state = document.getElementById("keystate");
    function loadKey() {
      try {
        var k = localStorage.getItem("askai_key"), p = localStorage.getItem("askai_provider");
        if (p) provEl.value = p;
        state.textContent = k ? T.keySaved : T.noKey;
        return k;
      } catch (e) { return null; }
    }
    loadKey();
    document.getElementById("savekey").onclick = function () {
      try { localStorage.setItem("askai_key", keyEl.value.trim()); localStorage.setItem("askai_provider", provEl.value); } catch (e) {}
      keyEl.value = ""; loadKey();
    };
    document.getElementById("clearkey").onclick = function () {
      try { localStorage.removeItem("askai_key"); } catch (e) {} loadKey();
    };

    var history = [];
    function add(role, text) {
      var log = document.getElementById("log");
      var d = document.createElement("div");
      d.className = "msg " + role; d.textContent = text;
      log.appendChild(d); log.scrollTop = log.scrollHeight;
      return d;
    }
    function send() {
      var t = document.getElementById("chat-in").value.trim();
      if (!t) return;
      var key = null; try { key = localStorage.getItem("askai_key"); } catch (e) {}
      if (!key) { add("sys", T.saveKeyFirst); return; }
      document.getElementById("chat-in").value = "";
      add("user", t); history.push({ role: "user", content: t });
      var pending = add("ai", "…");
      var sys = (window.SKILL_CONTEXT || "You are a helpful assistant for the book " + B.title + ".") + T.answerInLang;
      var prov = provEl.value;
      var p;
      if (prov === "anthropic") {
        p = fetch("https://api.anthropic.com/v1/messages", {
          method: "POST",
          headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" },
          body: JSON.stringify({ model: "claude-sonnet-4-6", max_tokens: 1500, system: sys, messages: history })
        }).then(function (r) { return r.json(); }).then(function (j) {
          if (j.error) throw new Error(j.error.message || "API error");
          return j.content.map(function (c) { return c.text || ""; }).join("");
        });
      } else {
        p = fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: { "content-type": "application/json", "authorization": "Bearer " + key },
          body: JSON.stringify({ model: "gpt-4o-mini", max_tokens: 1500, messages: [{ role: "system", content: sys }].concat(history) })
        }).then(function (r) { return r.json(); }).then(function (j) {
          if (j.error) throw new Error(j.error.message || "API error");
          return j.choices[0].message.content;
        });
      }
      p.then(function (text) {
        pending.textContent = text; history.push({ role: "assistant", content: text });
      }).catch(function (err) {
        pending.className = "msg sys";
        pending.textContent = T.chatError(err.message);
      });
    }
    document.getElementById("send").onclick = send;
    document.getElementById("chat-in").addEventListener("keydown", function (e) {
      if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); }
    });
  }

  /* ---------------- DOWNLOADS ---------------- */
  function renderDownloads(app) {
    var html = '<section class="band"><div class="wrap">' +
      '<div class="section-kicker">' + T.dlKicker + "</div><h2>" + T.dlTitle + "</h2>" +
      '<p class="lede">' + T.dlLede + "</p>";
    (B.downloads || []).forEach(function (g) {
      html += "<h3>" + esc(g.group) + "</h3><div class='grid cols-2'>" +
        g.items.map(function (it) {
          return '<div class="card"><div class="dl-row"><div class="dl-icon">' + esc(it.kind) + '</div><div>' +
            "<h3 style='font-size:1.05rem'>" + esc(it.title) + '</h3><p class="card-tagline">' + esc(it.desc) + "</p>" +
            '<a class="btn btn-small btn-primary" href="' + it.file + '"' + (/\.(html)$/i.test(it.file) ? "" : " download") + ">" +
            (/\.(html)$/i.test(it.file) ? T.open : T.download) + "</a></div></div></div>";
        }).join("") + "</div>";
    });
    html += "<h3>" + T.dlHowTo + "</h3><ol>" +
      ((B.aiUsage || {}).steps || []).map(function (s) { return "<li>" + s + "</li>"; }).join("") + "</ol>" +
      "<p>" + T.dlPrompts + "</p>" +
      "</div></section>";
    app.innerHTML = html;
  }

  /* ---------------- CONTACT ---------------- */
  function renderContact(app) {
    var C = B.contact || {};
    app.innerHTML = '<section class="band"><div class="wrap">' +
      '<div class="section-kicker">' + T.contactKicker + "</div><h2>" + T.contactTitle + '</h2><p class="lede">' + esc(C.intro || "") + "</p>" +
      "<div class='grid cols-2'>" +
      (C.people || []).map(function (p) {
        return '<div class="card"><h3>' + esc(p.name) + '</h3><p class="card-tagline">' + esc(p.role) + "</p>" +
          '<div class="btn-row"><a class="btn btn-small btn-primary" href="' + p.linkedin + '" target="_blank" rel="noopener">' + T.linkedin + "</a>" +
          (p.links || []).map(function (l) { return '<a class="btn btn-small btn-outline" href="' + l.url + '" target="_blank" rel="noopener">' + esc(l.label) + " ↗</a>"; }).join("") +
          "</div></div>";
      }).join("") + "</div>" +
      "<h3 style='margin-top:34px'>" + T.reasonsTitle + "</h3><ul>" +
      (C.reasons || []).map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("") + "</ul>" +
      "</div></section>";
  }

  /* ---------------- ORDER ---------------- */
  function renderOrder(app) {
    var O = B.order || {};
    app.innerHTML = '<section class="band"><div class="wrap">' +
      '<div class="section-kicker">' + T.orderKicker + "</div><h2>" + T.orderTitle + "</h2>" +
      '<p class="lede">' + esc(O.intro || "") + "</p>" +
      (O.promo ? '<div class="notice promo-notice">' + O.promo + "</div>" : "") +
      '<table class="tbl"><tr><th>' + T.format + "</th><th>" + T.isbn + "</th><th>" + T.price + "</th><th>" + T.notes + "</th></tr>" +
      (O.formats || []).map(function (f) {
        return "<tr><td><strong>" + esc(f.format) + "</strong></td><td>" + esc(f.isbn) + "</td><td>" + esc(f.price) + "</td><td>" + esc(f.note) + "</td></tr>";
      }).join("") + "</table>" +
      '<div class="btn-row" style="margin-top:24px">' +
      (O.links || []).map(function (l) { return '<a class="btn btn-gold" href="' + l.url + '" target="_blank" rel="noopener">' + esc(l.label) + " ↗</a>"; }).join("") + "</div>" +
      '<div class="notice">' + esc(O.note || "") + "</div>" +
      connectStrip(T.orderConnect) +
      "</div></section>";
  }

  /* ---------------- K-COVERAGE SCAN ---------------- */
  var KMISS = ["t", "r", "v"];
  function kStats(sc) {
    var K = [1, 2, 3, 4].map(function (j) { return (num(sc["t" + j]) + num(sc["r" + j]) + num(sc["v" + j])) / 3; });
    var M = {}; KMISS.forEach(function (m) { M[m] = (num(sc[m + "1"]) + num(sc[m + "2"]) + num(sc[m + "3"]) + num(sc[m + "4"])) / 4; });
    var kci = (K[0] + K[1] + K[2] + K[3]) / 4;
    var P = (K[0] + K[1]) / 2, Bd = (K[2] + K[3]) / 2, gap = P - Bd;
    var mx = Math.max.apply(null, K), mn = Math.min.apply(null, K);
    var beta = 1 - (mx - mn) / 5;
    return { K: K, M: M, kci: kci, P: P, B: Bd, gap: gap, beta: beta };
  }
  function num(x) { return x != null ? x : 0; }
  function kCellColor(v) { return "rgba(224,160,0," + (0.06 + (v / 5) * 0.9).toFixed(3) + ")"; }
  function kMatrix(sc, S, st) {
    var tiers = S.model.tiers, missions = S.missions;
    var head = '<tr><th class="kx-corner"></th>' +
      tiers.map(function (t) { return '<th title="' + esc(t.gloss) + '">' + esc((t.label.split("·")[0] || t.label).trim()) + "</th>"; }).join("") +
      '<th class="kx-mission">' + esc((T.kMissionCovTitle.split(" ")[0])) + "</th></tr>";
    var rows = missions.map(function (m) {
      var cells = tiers.map(function (t, j) {
        var v = num(sc[m.key + (j + 1)]);
        return '<td class="kx-cell" style="background:' + kCellColor(v) + '" title="' + esc(m.label + " · " + t.label) + '">' + v.toFixed(1) + "</td>";
      }).join("");
      return '<tr><th class="kx-row">' + esc(m.label) + "</th>" + cells + '<td class="kx-mcov">' + st.M[m.key].toFixed(1) + "</td></tr>";
    }).join("");
    var foot = '<tr><th class="kx-row kx-foot">' + esc((T.kTierCovTitle.split(" ")[0])) + "</th>" +
      st.K.map(function (k) { return '<td class="kx-tcov">' + k.toFixed(1) + "</td>"; }).join("") +
      '<td class="kx-corner"></td></tr>';
    return '<table class="k-matrix">' + head + rows + foot + "</table>";
  }
  function kTierDims(S) { return (S.model.tiers || []).map(function (t) { return { key: t.key, label: t.label, desc: t.desc }; }); }
  function kTierScores(st) { return { k1: st.K[0], k2: st.K[1], k3: st.K[2], k4: st.K[3] }; }
  function kMiniStats(st) {
    return '<div class="k-mini">' +
      '<div class="k-mini-cell" title="' + esc(T.gapHint) + '"><span class="k-mini-lab">' + T.gapLabel + '</span><span class="k-mini-val">' + (st.gap >= 0 ? "+" : "") + st.gap.toFixed(2) + "</span></div>" +
      '<div class="k-mini-cell" title="' + esc(T.balanceHint) + '"><span class="k-mini-lab">' + T.balanceLabel + '</span><span class="k-mini-val">' + st.beta.toFixed(2) + "</span></div>" +
      '<div class="k-mini-cell"><span class="k-mini-lab">' + T.perceivable + '</span><span class="k-mini-val">' + st.P.toFixed(1) + "</span></div>" +
      '<div class="k-mini-cell"><span class="k-mini-lab">' + T.beyond + '</span><span class="k-mini-val">' + st.B.toFixed(1) + "</span></div>" +
      "</div>";
  }

  function renderKScan(app) {
    var S = B.kscan || {}, orgs = window.KSCAN_INDEX || [], tiers = S.model ? S.model.tiers : [];
    var tierDims = kTierDims(S);
    function kci(o) { return kStats(o.scores).kci; }

    app.innerHTML = '<section class="band"><div class="wrap">' +
      '<div class="section-kicker">' + T.kscanKicker + "</div><h2>" + esc(S.title) + ' <sup class="beta-badge">' + T.betaTag + '</sup></h2><p class="lede">' + esc(S.intro) + "</p>" +
      '<div class="scan-disclaimer">' + T.betaDisclaimer + "</div>" +
      '<div class="scan-disclaimer scan-request">' + T.scanRequest + "</div>" +
      /* map + selected-org panel */
      '<div class="scan-grid">' +
      '<div class="scan-map-col"><div id="map" class="leaflet-map scan-map"></div><div id="map-fb" class="map-fallback" style="display:none"></div>' +
      '<div class="map-counter" id="map-counter" style="font-size:.78rem;color:var(--muted);margin:6px 0 0;text-align:center"></div>' +
      '<div class="org-chips" id="org-chips"></div></div>' +
      '<aside class="scan-side" id="org-detail"><p class="empty-note">' + T.clickBubble + "</p></aside>" +
      "</div>" +
      /* the K-model */
      "<hr class='sep'><div class='section-kicker'>" + T.methodology + "</div><h2>" + T.kModelTitle + "</h2>" +
      "<p class='lede'>" + esc((S.model || {}).lede || "") + "</p>" +
      "<h3 style='margin-top:8px'>" + T.kTierTitle + "</h3><div class='grid cols-4'>" +
      tiers.map(function (t, i) {
        return '<div class="card k-tier-card k-tier-' + (i + 1) + '"><span class="chip chip-navy">' + esc((t.label.split("·")[0] || "").trim() || t.label) + '</span><h3>' + esc((t.label.split("·")[1] || t.label).trim()) + '</h3><p class="k-tier-gloss">' + esc(t.gloss) + '</p><p class="card-tagline">' + esc(t.desc) + "</p></div>";
      }).join("") + "</div>" +
      /* missions */
      "<h3 style='margin-top:30px'>" + T.kMissionsTitle + "</h3><div class='grid cols-3'>" +
      (S.missions || []).map(function (m) {
        return '<div class="card"><span class="chip chip-gold">' + esc(m.label) + '</span><p class="card-tagline">' + esc(m.desc) + "</p></div>";
      }).join("") + "</div>" +
      /* how it works */
      "<h3 style='margin-top:30px'>" + T.kHowTitle + "</h3><div class='grid cols-3 method-steps'>" +
      [[T.kStep1t, T.kStep1d], [T.kStep2t, T.kStep2d], [T.kStep3t, T.kStep3d]].map(function (st, i) {
        return '<div class="card method-step"><div class="step-num">' + (i + 1) + "</div><h3>" + st[0] + '</h3><p class="card-tagline">' + st[1] + "</p></div>";
      }).join("") + "</div>" +
      /* the 12 metrics */
      "<h3 style='margin-top:30px'>" + T.kMetricsTitle + "</h3><div class='grid cols-2'>" +
      (S.metrics || []).map(function (mx) {
        return '<div class="card k-metric"><span class="chip chip-rust">' + esc(mx.label) + '</span><p class="card-tagline">' + esc(mx.signal) + "</p></div>";
      }).join("") + "</div>" +
      /* formulae */
      "<h3 style='margin-top:30px'>" + T.kFormulaeTitle + "</h3><div class='grid cols-2'>" +
      (S.formulae || []).map(function (f) {
        return '<div class="card k-formula"><h3>' + esc(f.name) + '</h3><p class="card-tagline">' + esc(f.def) + "</p></div>";
      }).join("") + "</div>" +
      /* research detail */
      '<div class="card method-meta" style="margin-top:24px"><h3>' + T.methodTitle + "</h3>" +
      '<div class="method-meta-grid"><div>' +
      "<p><strong>" + T.version + "</strong> " + esc(S.methodology.version) + "</p>" +
      "<p><strong>" + T.frameworksUsed + "</strong></p><ul>" + S.methodology.frameworks.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul>" +
      "</div><div>" +
      "<p><strong>" + T.sources + "</strong> " + esc(S.methodology.sources) + "</p>" +
      "<p><strong>" + T.scoring + "</strong> " + esc(S.methodology.scoring) + "</p>" +
      '<p><span class="badge-illustrative">' + T.illustrativeData + "</span> " + esc(S.methodology.disclaimer) + "</p>" +
      "</div></div></div>" +
      /* self-scan */
      "<hr class='sep'><h3>" + T.selfScanTitle(esc(S.targetLabel)) + "</h3>" +
      "<p class='lede'>" + T.selfScanLede((S.questions || []).length) + "</p>" +
      '<form id="quiz">' +
      (S.questions || []).map(function (q, i) {
        var lab = kQLabel(S, q.dim);
        return '<div class="quiz-q"><div class="q-dim">' + esc(lab) + "</div><p><strong>" + (i + 1) + ".</strong> " + esc(q.q) + '</p><div class="quiz-scale">' +
          [0, 1, 2, 3, 4, 5].map(function (v) { return '<label><input type="radio" name="q' + i + '" value="' + v + '">' + v + "</label>"; }).join("") + "</div></div>";
      }).join("") +
      '<div class="btn-row"><button type="submit" class="btn btn-gold">' + T.computeScan + "</button></div>" +
      "</form><div id=\"quiz-result\"></div>" +
      connectStrip(T.scanConnect) +
      "</div></section>";

    function showOrg(o, scroll) {
      var st = kStats(o.scores);
      var det = document.getElementById("org-detail");
      det.innerHTML =
        '<div class="side-head"><span class="badge-illustrative">' + T.illustrative + "</span>" +
        '<div class="overall-num">' + st.kci.toFixed(1) + "<span>/5 " + T.kci + "</span></div></div>" +
        "<h3>" + esc(o.name) + "</h3>" +
        '<p class="card-tagline">' + esc(o.country) + " · " + esc(o.note || "") + "</p>" +
        kMiniStats(st) +
        "<p class='k-sub'>" + T.kMatrixTitle + "</p>" + kMatrix(o.scores, S, st) +
        "<p class='k-sub'>" + T.kTierCovTitle + "</p>" + dimBars(kTierScores(st), tierDims) +
        "<p style='margin:14px 0 6px'><strong>" + T.evidence + "</strong></p><ul class='evidence-list'>" +
        (o.evidence || []).slice(0, 4).map(function (e) {
          return "<li>" + esc(e.signal) + (e.url ? ' — <a href="' + e.url + '" target="_blank" rel="noopener">' + T.source + "</a>" : "") + "</li>";
        }).join("") + "</ul>" +
        '<a class="btn btn-small btn-gold" style="margin-top:8px" href="kreport.html?org=' + encodeURIComponent(o.id) + '">' + T.openReport + "</a>";
      document.querySelectorAll(".org-chip").forEach(function (c) { c.classList.toggle("active", c.getAttribute("data-org") === o.id); });
      if (scroll) det.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    document.getElementById("org-chips").innerHTML = orgs.map(function (o) {
      return '<button type="button" class="org-chip" data-org="' + esc(o.id) + '">' + esc(o.name) + " · " + kci(o).toFixed(1) + "</button>";
    }).join("");
    document.getElementById("org-chips").addEventListener("click", function (e) {
      var c = e.target.closest("[data-org]"); if (!c) return;
      var o = orgs.filter(function (x) { return x.id === c.getAttribute("data-org"); })[0];
      if (o) showOrg(o, false);
    });

    window.RU.initMap("map", "map-fb", function (map) {
      var bounds = [], groups = {};
      orgs.forEach(function (o) {
        if (o.lat == null) return;
        var key = (+o.lat).toFixed(3) + "," + (+o.lng).toFixed(3);
        if (!groups[key]) groups[key] = { lat: o.lat, lng: o.lng, items: [] };
        groups[key].items.push(o);
      });
      Object.keys(groups).forEach(function (key) {
        var g = groups[key];
        var items = g.items.slice().sort(function (a, b) { return kci(b) - kci(a); });
        var best = items[0], topK = kci(best), multi = items.length > 1;
        var m = L.circleMarker([g.lat, g.lng], {
          radius: 8 + topK * 2.2 + (items.length - 1) * 2.5, color: "#E0A000", weight: 2, fillColor: "#002040", fillOpacity: .78
        }).addTo(map);
        m.bindTooltip(
          multi ? "<strong>" + esc(T.orgCount(items.length)) + "</strong><br>" + T.topScore + " " + topK.toFixed(1) + "/5"
                : "<strong>" + esc(best.name) + "</strong><br>" + topK.toFixed(1) + "/5 " + T.kci,
          { direction: "top", sticky: true, opacity: 0.95 }
        );
        var rows = items.map(function (o) {
          return '<div class="map-pop-row" data-org="' + esc(o.id) + '" style="cursor:pointer;display:flex;justify-content:space-between;gap:10px;align-items:center;padding:6px 8px;border-radius:6px;border:1px solid #eee;margin:4px 0">' +
            '<span style="font-weight:700;font-size:12px;color:#002040">' + esc(o.name) + '</span>' +
            '<span style="font-weight:800;font-size:12px;color:#C04020">' + kci(o).toFixed(1) + '/5</span></div>';
        }).join("");
        m.bindPopup(
          '<div style="font-size:12px;min-width:230px">' +
          '<div style="font-weight:800;color:#002040;font-size:14px;border-bottom:2px solid #E0A000;padding-bottom:5px;margin-bottom:8px">' +
          esc(multi ? T.orgCount(items.length) : best.name) + '</div>' +
          '<div style="max-height:240px;overflow-y:auto">' + rows + '</div>' +
          '<a href="kreport.html?org=' + encodeURIComponent(best.id) + '" style="display:block;text-align:center;margin-top:8px;padding:7px;background:#002040;color:#fff;border-radius:6px;text-decoration:none;font-size:11px;font-weight:700">' + esc(T.openReport) + '</a></div>',
          { maxWidth: 300, maxHeight: 380 }
        );
        m.on("click", function () { showOrg(best, false); });
        m.on("popupopen", function (e) {
          var el = e.popup.getElement(); if (!el) return;
          el.querySelectorAll("[data-org]").forEach(function (row) {
            row.addEventListener("click", function () {
              var o = items.filter(function (x) { return x.id === row.getAttribute("data-org"); })[0];
              if (o) { showOrg(o, false); map.closePopup(); }
            });
          });
        });
        bounds.push([g.lat, g.lng]);
      });
      if (bounds.length) map.fitBounds(bounds, { padding: [40, 40] }); else map.setView([30, 10], 2);
      var ctr = document.getElementById("map-counter");
      if (ctr) ctr.textContent = T.mapCounter(orgs.length, Object.keys(groups).length);
    });
    if (orgs.length) { var best = orgs.slice().sort(function (a, b) { return kci(b) - kci(a); })[0]; showOrg(best, false); }

    document.getElementById("quiz").addEventListener("submit", function (e) {
      e.preventDefault();
      var sc = {};
      (S.questions || []).forEach(function (q, i) {
        var sel = document.querySelector('input[name="q' + i + '"]:checked');
        sc[q.dim] = sel ? Number(sel.value) : 0;
      });
      var st = kStats(sc);
      var band = (S.bands || []).filter(function (b) { return st.kci >= b.min; })[0] || { label: "—", advice: "" };
      try { localStorage.setItem("kselfscan", JSON.stringify({ scores: sc, kci: st.kci, when: new Date().toISOString() })); } catch (err) {}
      document.getElementById("quiz-result").innerHTML =
        '<div class="scan-detail" id="self-result"><h3>' + T.yourResult + esc(band.label) + " (" + st.kci.toFixed(1) + "/5 " + T.kci + ")</h3>" +
        kMiniStats(st) +
        "<p class='k-sub'>" + T.kMatrixTitle + "</p>" + kMatrix(sc, S, st) +
        "<p class='k-sub'>" + T.kTierCovTitle + "</p>" + dimBars(kTierScores(st), tierDims) +
        "<p style='margin-top:14px'>" + esc(band.advice) + "</p>" +
        "<p style='font-size:.8rem;color:var(--muted)'>" + T.methodology + " " + esc(S.methodology.version) + T.computedLocally + new Date().toLocaleDateString(LANG === "nl" ? "nl-NL" : "en-GB") + "</p>" +
        '<div class="btn-row no-print"><button class="btn btn-gold" onclick="window.print()">' + T.printReport + "</button>" +
        '<a class="btn btn-outline" href="contact.html">' + T.discussResults + "</a></div></div>";
      document.getElementById("self-result").scrollIntoView({ behavior: "smooth" });
    });
  }
  function kQLabel(S, dim) {
    var mk = dim.charAt(0), tj = dim.charAt(1);
    var m = (S.missions || []).filter(function (x) { return x.key === mk; })[0];
    var t = (S.model.tiers || [])[Number(tj) - 1];
    return (m ? m.label : mk) + " · " + (t ? (t.label.split("·")[0] || "").trim() || t.label : "K" + tj);
  }

  /* ---------------- K-COVERAGE REPORT ---------------- */
  function renderKReport(app) {
    var S = B.kscan || {};
    var id = window.RU.qsParam("org");
    var o = (window.KSCAN_INDEX || []).filter(function (x) { return x.id === id; })[0];
    if (!o) { app.innerHTML = '<section class="band"><div class="wrap"><h2>' + T.reportNotFound + '</h2><p><a href="kscan.html">' + T.backToScan + "</a></p></div></section>"; return; }
    var st = kStats(o.scores);
    var band = (S.bands || []).filter(function (b) { return st.kci >= b.min; })[0] || { label: "—", advice: "" };
    var tierDims = kTierDims(S);
    app.innerHTML = '<section class="band"><div class="wrap">' +
      '<p class="no-print"><a href="kscan.html">' + T.backToScan + "</a></p>" +
      '<div class="section-kicker">' + T.kReportKicker + esc(S.methodology.version) + ' <sup class="beta-badge">' + T.betaTag + "</sup></div>" +
      "<h1>" + esc(o.name) + "</h1><p class='lede'>" + esc(o.country) + " · " + esc(o.note || "") + "</p>" +
      '<p><span class="badge-illustrative">' + T.illustrativeData + "</span> " + esc(S.methodology.disclaimer) + "</p>" +
      '<div class="scan-disclaimer">' + T.betaDisclaimer + "</div>" +
      '<div class="scan-detail"><h3>' + T.overallTitle + esc(band.label) + " (" + st.kci.toFixed(1) + "/5 " + T.kci + ")</h3>" +
      kMiniStats(st) +
      "<p class='k-sub'>" + T.kMatrixTitle + "</p>" + kMatrix(o.scores, S, st) +
      "<p class='k-sub'>" + T.kTierCovTitle + "</p>" + dimBars(kTierScores(st), tierDims) +
      "<p style='margin-top:14px'>" + esc(band.advice) + "</p></div>" +
      "<h3 style='margin-top:30px'>" + T.kTierTitle + "</h3>" +
      (S.model.tiers || []).map(function (t, i) {
        return '<div class="card" style="margin-bottom:14px"><h3>' + esc(t.label) + " — " + st.K[i].toFixed(1) + '/5</h3><p class="k-tier-gloss">' + esc(t.gloss) + '</p><p class="card-tagline">' + esc(t.desc) + "</p></div>";
      }).join("") +
      "<h3>" + T.evidenceTitle + "</h3><ul class='evidence-list'>" +
      (o.evidence || []).map(function (e) {
        return "<li>" + esc(e.signal) + (e.url ? ' — <a href="' + e.url + '" target="_blank" rel="noopener">' + T.source + "</a>" : "") + " <em>(" + esc(e.date) + ")</em></li>";
      }).join("") + "</ul>" +
      (function () {
        var seen = {}, srcs = [];
        (o.evidence || []).forEach(function (e) {
          if (!e.url) return;
          if (!seen[e.url]) { seen[e.url] = { url: e.url, dates: [] }; srcs.push(seen[e.url]); }
          if (seen[e.url].dates.indexOf(e.date) < 0) seen[e.url].dates.push(e.date);
        });
        if (!srcs.length) return "";
        return '<div class="card" style="margin:18px 0"><h3>' + T.sourcesTitle + "</h3><p style='font-size:.9rem'>" + T.sourcesNote + "</p><ol class='evidence-list'>" +
          srcs.map(function (s) { return '<li><a href="' + s.url + '" target="_blank" rel="noopener" style="word-break:break-all">' + esc(s.url) + "</a> <em>(" + s.dates.map(esc).join(", ") + ")</em></li>"; }).join("") + "</ol></div>";
      })() +
      '<div class="card"><h3>' + T.methodology + "</h3><p><strong>" + T.frameworks + "</strong> " + S.methodology.frameworks.map(esc).join(" · ") + "</p>" +
      "<p><strong>" + T.sources + "</strong> " + esc(S.methodology.sources) + "</p><p><strong>" + T.scoring + "</strong> " + esc(S.methodology.scoring) + "</p></div>" +
      '<div class="btn-row no-print"><button class="btn btn-gold" onclick="window.print()">' + T.printReport + "</button>" +
      '<a class="btn btn-outline" href="contact.html">' + T.requestScan + "</a></div>" +
      "</div></section>";
  }

  /* ---------------- boot ---------------- */
  var renderers = {
    home: renderHome, chapters: renderChapters, concepts: renderConcepts,
    teaching: renderTeaching, consulting: renderConsulting, scan: renderScan,
    report: renderReport, consultants: renderConsultants, askai: renderAskAI,
    downloads: renderDownloads, contact: renderContact, order: renderOrder,
    kscan: renderKScan, kreport: renderKReport
  };
  function boot() {
    var app = document.getElementById("app");
    if (!app) return;
    var page = app.getAttribute("data-page");
    var fn = renderers[page];
    if (fn) fn(app);
    document.documentElement.setAttribute("lang", LANG);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
