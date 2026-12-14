/* University Diagnostic Scan — map index.
   ILLUSTRATIVE SEED DATA demonstrating the methodology — not assessments of the named institutions.
   The scheduled scanning task (runs locally in Claude) replaces/extends these records over time.
   Record schema: { id, name, country, lat, lng, note, scores:{drift,epistemic,encroach,governance,attune,purpose}, evidence:[{signal,url,date}], updated } */
window.SCAN_INDEX = [
  {
    "id": "vu-amsterdam",
    "name": "Vrije Universiteit Amsterdam",
    "country": "Netherlands",
    "lat": 52.334,
    "lng": 4.8666,
    "note": "Comprehensive research university, Amsterdam - refreshed 2026-11-13: positive NVAO institutional audit (2026) singles out the value-driven 'A Broader Mind' vision; Community Service Learning and a religion-and-sustainability centre extend practice-based and beyond-category work",
    "scores": {
      "drift": 3.9,
      "epistemic": 3.9,
      "encroach": 3.2,
      "governance": 3.2,
      "attune": 3.6,
      "purpose": 4
    },
    "evidence": [
      {
        "signal": "Published institutional strategy with explicit societal-mission revision",
        "url": "https://vu.nl/en/about-vu",
        "date": "2026-06-11"
      },
      {
        "signal": "Active public dialogue programs on contested topics",
        "url": "https://vu.nl/en",
        "date": "2026-06-11"
      },
      {
        "signal": "Committee structure depth typical of Dutch governance model",
        "url": "https://vu.nl/en/about-vu/organisation",
        "date": "2026-06-11"
      },
      {
        "signal": "Official 'A Broader Mind': every student is challenged to look beyond their discipline, at society and at themselves, via the Broader Mind Course, Community Service Learning and VU Dream Teams",
        "url": "https://vu.nl/en/about-vu/more-about/a-broader-mind",
        "date": "2026-11-13"
      },
      {
        "signal": "Official: Community Service Learning connects students with societal actors on real-world challenges and the SDGs; lecturers are encouraged to embed it in courses",
        "url": "https://vu.nl/en/about-vu/more-about/transform-your-education-with-community-service-learning",
        "date": "2026-11-13"
      },
      {
        "signal": "Official: the Amsterdam Centre for Religion and Sustainable Development seeks 'a dynamic interaction between religion, theology, scientific disciplines and societal partners' through research, education and societal projects",
        "url": "https://vu.nl/en/about-vu/research-institutes/amsterdam-centre-for-religion-and-sustainable-development",
        "date": "2026-11-13"
      },
      {
        "signal": "IXA: knowledge transfer runs through a shared valorisation office of four Amsterdam institutions (Amsterdam UMC, HvA, UvA, VU)",
        "url": "https://www.ixa.nl/about/",
        "date": "2026-11-13"
      },
      {
        "signal": "VU news (2026): NVAO's independent ITK panel judged VU positive on all four standards, praised 'A Broader Mind' as ambitious and value-driven, and found the vision broadly recognised by students and staff; recognition runs to 2 September 2032",
        "url": "https://vu.nl/nl/nieuws/2026/positieve-itk-voor-vu-erkenning-en-aanmoediging-onderwijsvisie-en-kwaliteitscultuur",
        "date": "2026-11-13"
      },
      {
        "signal": "Regulator: NVAO's 2020 decision granted VU the institutional quality-assurance recognition (ITK) - the prior cycle the 2026 audit renewed",
        "url": "https://assets.vu.nl/d8b6f1f5-816c-005b-1dc1-e363dd7ce9a5/ce686a32-5c15-4051-854f-334505ebbc49/Besluit%20ITK%20VU.pdf",
        "date": "2026-11-13"
      },
      {
        "signal": "Official governance page: three-member Executive Board under a Supervisory Board; mission and core values 'scientific and value-driven education, research and valorisation, with responsibility for people and the planet'",
        "url": "https://vu.nl/en/about-vu/more-about/governance-of-vu-amsterdam",
        "date": "2026-11-13"
      }
    ],
    "updated": "2026-11-13"
  },
  { id: "nyenrode", name: "Nyenrode Business University", country: "Netherlands", lat: 52.1747, lng: 5.0163,
    note: "Private business university, Breukelen — refreshed 2026-10-13: B Corp (score 90.3, May 2025), stewardship as a defining theme, AACSB added 2026 (Triple Crown); commercial-encroachment exposure remains inherent to the model",
    scores: { drift: 3.9, epistemic: 3.2, encroach: 2.9, governance: 3.9, attune: 3.9, purpose: 4.2 },
    evidence: [
      { signal: "Official stewardship impact case: responsibility for 'long-term sustainable interests for people, the environment and society'; ethics as 'moral compass'", url: "https://www.nyenrode.nl/en/faculty-research/research/impact-cases/stewardship", date: "2026-10-13" },
      { signal: "B Lab: Certified B Corporation, overall B Impact Score 90.3 (May 2025); governance 8.1, workers 22.1, community 23.3 - independent corroboration of institution-level stewardship", url: "https://www.bcorporation.net/en-us/find-a-b-corp/company/nyenrode-business-universiteit/", date: "2026-10-13" },
      { signal: "Official accreditations page: EQUIS (2000), AMBA (2001), AACSB (2026); NVAO programme assessment every six years", url: "https://www.nyenrode.nl/en/about-us/about-nyenrode/accreditations-rankings", date: "2026-10-13" },
      { signal: "Trade press (Accountancy van Morgen): AACSB completes a multi-year evaluation, all three frameworks seen as a mark of broad, consistent quality", url: "https://www.accountancyvanmorgen.nl/2026/02/26/nyenrode-bij-top-1-van-business-schools-die-triple-crown-geaccrediteerd-zijn/", date: "2026-10-13" }
    ], updated: "2026-10-13" },
  {
    "id": "tu-delft",
    "name": "Delft University of Technology",
    "country": "Netherlands",
    "lat": 52.0022,
    "lng": 4.3736,
    "note": "Technical university, Delft - refreshed 2026-11-13: positive NVAO institutional audit (2025) with a strong quality culture, but flagged study-duration, inclusion and policy-overload concerns; deep public-private innovation exposure",
    "scores": {
      "drift": 3.5,
      "epistemic": 3,
      "encroach": 2.5,
      "governance": 3.1,
      "attune": 3.1,
      "purpose": 3.5
    },
    "evidence": [
      {
        "signal": "High industry-partnership intensity (encroachment exposure)",
        "url": "https://www.tudelft.nl/en/",
        "date": "2026-06-11"
      },
      {
        "signal": "Visible strategy refresh cycles tied to technology shifts",
        "url": "https://www.tudelft.nl/en/",
        "date": "2026-06-11"
      },
      {
        "signal": "Official Vision on Education (2024): aims to nurture 'reflective engineers who are ethically minded', with meaningful reflection and responsibility built into the curriculum",
        "url": "https://filelist.tudelft.nl/TUDelft/About/Strategie/Vision%20on%20Education_DigitalVersion_Final_2024%2010%2016.pdf",
        "date": "2026-11-13"
      },
      {
        "signal": "Official Innovation & Impact: start-up investment, the YES!Delft incubator, a patent portfolio and a campus positioned as a public-private innovation hub",
        "url": "https://www.tudelft.nl/en/innovation-impact",
        "date": "2026-11-13"
      },
      {
        "signal": "Regulator (NVAO ITK advisory report, 5 Sept 2025): positive on all four standards; strong quality culture and closed PDCA cycle, but concern about long study duration, inclusion of first-generation and international students, and the many simultaneous policy initiatives amid budget cuts",
        "url": "https://www.nvao.net/files/attachments/.13808/Rapport_ITK_TU_Delft.pdf",
        "date": "2026-11-13"
      }
    ],
    "updated": "2026-11-13"
  },
  { id: "iit-bhu", name: "IIT (BHU) Varanasi", country: "India", lat: 25.2620, lng: 82.9913,
    note: "Institute of technology within a century-old university campus",
    scores: { drift: 3.2, epistemic: 3.6, encroach: 3.4, governance: 2.7, attune: 3.1, purpose: 3.6 },
    evidence: [
      { signal: "Long-standing integration of Indic knowledge traditions alongside engineering canon (K1–K4 breadth)", url: "https://www.iitbhu.ac.in/", date: "2026-06-11" },
      { signal: "National regulatory framework adds governance layers", url: "https://www.education.gov.in/en/higher_education", date: "2026-06-11" }
    ], updated: "2026-06-11" },
  { id: "harvard", name: "Harvard University", country: "United States", lat: 42.3770, lng: -71.1167,
    note: "Private research university, Cambridge MA. 2026-12-13 refresh: resisted federal funding coercion in court (funding cuts ruled unconstitutional Sept 2025, under appeal; Title VI suit dismissed Aug 2026) while adopting institutional-voice and civil-discourse reforms; encroachment pressure remains severe.",
    scores: { drift: 2.8, epistemic: 3.3, encroach: 2.9, governance: 2.7, attune: 2.9, purpose: 3.2 },
    evidence: [
      { signal: "Sustained political and donor pressure episodes (encroachment signals)", url: "https://www.harvard.edu/", date: "2026-06-11" },
      { signal: "Highly publicized truth-vs-voice controversies", url: "https://www.thecrimson.com/", date: "2026-06-11" },
      { signal: "Deep committee/compliance structure", url: "https://www.harvard.edu/about/leadership-and-governance/", date: "2026-06-11" },
      { signal: "Harvard Gazette (official): federal district court struck down the $2.2bn research-funding cancellation as unconstitutional, a defence of academic freedom against governance, hiring and admissions demands (Sept 2025; government appeal pending)", url: "https://news.harvard.edu/gazette/story/2025/09/court-victory-for-harvard-in-research-funding-fight", date: "2026-12-13" },
      { signal: "Harvard Magazine: Judge Burroughs rules the funding cuts violated Harvard's First Amendment rights; court notes Harvard 'could (and should) have done a better job' on antisemitism", url: "https://www.harvardmagazine.com/harvard-standoff/harvard-judge-rules-funding-cuts-illegal", date: "2026-12-13" },
      { signal: "Harvard Magazine (Aug 2026): government Title VI suit dismissed; Harvard had already revised protest guidelines, discipline and viewpoint-diversity measures", url: "https://www.harvardmagazine.com/index%2Ephp/harvard-in-the-crosshairs/government-antisemitism-case-dismissed", date: "2026-12-13" },
      { signal: "Bloomberg via Insurance Journal (Aug 2026): independent report of the dismissal; Harvard, unlike Columbia and Brown, has not settled", url: "https://amp.insurancejournal.com/news/east/2026/08/14/881574.htm", date: "2026-12-13" },
      { signal: "Official task-force implementation page (Nov 2026): civil-discourse fellows working with General Education, curriculum review, HDS Islamic-studies courses and an externally reviewed Religion and Public Life program", url: "https://www.harvard.edu/task-force-on-anti-muslim-and-anti-arab-bias/academic-life", date: "2026-12-13" }
    ], updated: "2026-12-13" },
  { id: "uct", name: "University of Cape Town", country: "South Africa", lat: -33.9577, lng: 18.4612,
    note: "Public research university, Cape Town",
    scores: { drift: 3.1, epistemic: 4.0, encroach: 3.0, governance: 2.6, attune: 3.2, purpose: 3.4 },
    evidence: [
      { signal: "Leading decolonization-of-curriculum work (DDEI sequence visible)", url: "https://www.uct.ac.za/", date: "2026-06-11" },
      { signal: "Funding volatility pressures", url: "https://www.universitiessa.ac.za/", date: "2026-06-11" }
    ], updated: "2026-06-11" },
  { id: "edinburgh", name: "University of Edinburgh", country: "United Kingdom", lat: 55.9445, lng: -3.1892,
    note: "Ancient research university amid major restructuring; purpose dimension single-source (official strategy)",
    scores: { drift: 2.5, epistemic: 2.5, encroach: 2.0, governance: 2.0, attune: 2.0, purpose: 3.0 },
    evidence: [
      { signal: "Strategy 2030 published: values-rooted vision centred on people, research, teaching and civic responsibility", url: "https://strategy-2030.ed.ac.uk/", date: "2026-06-12" },
      { signal: "Corporate governance statement 2024-25: Court oversight of strategy delivery amid financial pressure", url: "https://uoe-finance.ed.ac.uk/annual-report-and-accounts/corporate-governance-statement", date: "2026-06-12" },
      { signal: "Staff backed strike action over GBP 140m cuts and up to 1,800 posts at risk; protracted industrial dispute since Feb 2025", url: "https://news.stv.tv/east-central/edinburgh-university-staff-back-strike-action-over-140m-cuts-and-threat-to-jobs", date: "2026-06-12" },
      { signal: "Marking boycott called in ongoing cuts dispute (sector press)", url: "https://www.timeshighereducation.com/news/edinburgh-marking-boycott-called-more-universities-face-strikes", date: "2026-06-12" },
      { signal: "Insufficient public signal on epistemic-architecture dimension; scored at default", url: "https://strategy-2030.ed.ac.uk/", date: "2026-06-12" }
    ], updated: "2026-06-12" },
  { id: "asu", name: "Arizona State University", country: "United States", lat: 33.4242, lng: -111.9281,
    note: "New American University model; inclusion charter. 2026-12-13 refresh: governance now triangulated (Ithaka S+R analysis plus the HLC 2023 peer-review report); charter alignment corroborated by the accreditor; 200,000+ enrolled in 2025-26.",
    scores: { drift: 4.3, epistemic: 3.0, encroach: 2.0, governance: 3.3, attune: 3.0, purpose: 4.2 },
    evidence: [
      { signal: "Charter measures the university by whom it includes and assumes responsibility for community health", url: "https://www.asu.edu/about/charter-mission", date: "2026-06-12" },
      { signal: "Analyst account of ASU's streamlined, non-traditional governance approach", url: "https://sr.ithaka.org/blog/a-different-appoach-to-governance-at-asu/", date: "2026-06-12" },
      { signal: "Scholarly review of the New American University model (Crow & Dabars) noting design strengths and trade-offs", url: "https://lareviewofbooks.org/article/new-new-american-university/", date: "2026-06-12" },
      { signal: "Sector critique of commercialization/corporatization in the model (encroachment exposure)", url: "https://www.insidehighered.com/blogs/just-visiting/asu-new-american-university-its-terrifying", date: "2026-06-12" },
      { signal: "Higher Learning Commission 2023 comprehensive evaluation (independent peer review): charter corroborated by stakeholders as informing instruction, research and service; social-embeddedness roles verified; Board hears Faculty Senate; institution 'sufficiently autonomous'; no interim monitoring", url: "https://provost.asu.edu/sites/default/files/2024-06/2023%20ASU%20Final%20Report.pdf", date: "2026-12-13" },
      { signal: "State of ASU presentation to the Arizona Board of Regents (Feb 2026): 'The ASU Charter drives all we do'; design aspirations incl. Principled Innovation; financial incentives for colleges to advance the charter; 435,000+ learners reached yearly", url: "https://president.asu.edu/sites/g/files/litvpz3266/files/2026-03/ABOR_State_of_ASU_Public_Enterprise_Whats_New_OFR_FINAL_EDITED_021926.pdf", date: "2026-12-13" },
      { signal: "ASU News (Aug 2026): more than 200,000 students enrolled in 2025-26, 119,300 through ASU Online taught by the same faculty", url: "https://news.asu.edu/20260810-university-news-asu-reaches-milestone-enrollment", date: "2026-12-13" }
    ], updated: "2026-12-13" },
  { id: "utrecht", name: "Utrecht University", country: "Netherlands", lat: 52.0857, lng: 5.1750,
    note: "Comprehensive research university, Utrecht; national pioneer of Recognition & Rewards / open science",
    scores: { drift: 4.0, epistemic: 4.0, encroach: 2.5, governance: 3.0, attune: 3.0, purpose: 4.0 },
    evidence: [
      { signal: "Strategic Plan 2030 'Open mind, open attitude, open science' frames open science as the institution's societal mission", url: "https://www.uu.nl/sites/default/files/UtrechtUniversity-StrategicPlan2030.pdf", date: "2026-06-15" },
      { signal: "Open Science strategic theme: open access, FAIR data/software, public engagement and a reformed Recognition & Rewards system", url: "https://www.uu.nl/en/organisation/strategic-plan-2030/the-plan/open-science", date: "2026-06-15" },
      { signal: "Independent press (Nature): UU abandoned the journal impact factor in all hiring and promotion, judging scholars on teamwork and open science (DORA-aligned)", url: "https://www.nature.com/articles/d41586-021-01759-5", date: "2026-06-15" },
      { signal: "Strategic Plan 2025 sets out the guiding principles and the move to team science and reduced individual competition", url: "https://www.uu.nl/en/organisation/strategic-plan-2025", date: "2026-06-15" }
    ], updated: "2026-06-15" },
  { id: "ku-leuven", name: "KU Leuven", country: "Belgium", lat: 50.8777, lng: 4.7005,
    note: "Catholic research university, Leuven; governance dimension reflects layered Association network (depth, not simplicity)",
    scores: { drift: 3.5, epistemic: 3.0, encroach: 2.5, governance: 2.5, attune: 2.5, purpose: 3.5 },
    evidence: [
      { signal: "Strategic plan 'At a Crossroads, for a Sustainable Society' aligns strategy with societal and sustainability transitions", url: "https://www.kuleuven.be/english/about-kuleuven/strategic-plan", date: "2026-06-15" },
      { signal: "Sustainability pillar of the strategic plan ties institutional direction to long-term societal purpose", url: "https://www.kuleuven.be/english/about-kuleuven/strategic-plan/sustainability", date: "2026-06-15" },
      { signal: "KU Leuven Association governance: layered General Assembly / Board / Executive Committee coordinating six partner institutions (structural depth)", url: "https://associatie.kuleuven.be/eng/our-governance", date: "2026-06-15" },
      { signal: "Independent press: KU Leuven rose to 43rd in the 2025 THE World University Rankings and is repeatedly named Europe's most innovative university (Reuters)", url: "https://nieuws.kuleuven.be/en/content/2024/ku-leuven-rises-to-43rd-place-in-the-2025-times-higher-education-world-university-rankings", date: "2026-06-15" }
    ], updated: "2026-06-15" },
  { id: "wageningen-ur", name: "Wageningen University & Research", country: "Netherlands", lat: 51.9692, lng: 5.6654,
    note: "Life-sciences university + research institute, Wageningen; SDG-aligned mission with strong agri-food industry coupling",
    scores: { drift: 4.0, epistemic: 3.0, encroach: 2.5, governance: 2.5, attune: 3.0, purpose: 4.0 },
    evidence: [
      { signal: "Official strategy: Strategic Plan 2025-2028 'Shape responsible change' organises the institution around six SDG-aligned themes; mission 'to explore the potential of nature to improve the quality of life'", url: "https://www.wur.nl/en/about-wur/strategy.htm", date: "2026-06-29" },
      { signal: "Official sustainability programme embeds the societal mission across research, education and operations (values include responsibility, trust, courage, curiosity)", url: "https://www.wur.nl/en/about-wur/sustainability.htm", date: "2026-06-29" },
      { signal: "Scholarly article ('Universities in the Era of Green Transition: Governing Innovation Ecosystems at WUR'): university-industry coupling in the green transition raises commercial-encroachment exposure", url: "https://ejceel.com/index.php/journal/article/download/328/233/", date: "2026-06-29" }
    ], updated: "2026-06-29" },
  { id: "stanford", name: "Stanford University", country: "United States", lat: 37.4275, lng: -122.1697,
    note: "Private research university, Stanford CA; record anchored on the 2023 presidential research-integrity case and the board's governance response",
    scores: { drift: 3.0, epistemic: 2.5, encroach: 2.5, governance: 2.5, attune: 2.5, purpose: 3.0 },
    evidence: [
      { signal: "Stanford official (Best Practices in Science): account of the Tessier-Lavigne investigation and corrective measures taken", url: "https://bps.stanford.edu/home/instances-scientific-misconduct/marc-tessier-lavigne", date: "2026-06-29" },
      { signal: "Independent press (Inside Higher Ed, governance desk): president to step down after a Board of Trustees special-committee investigation found lab-oversight failures", url: "https://www.insidehighered.com/news/governance/executive-leadership/2023/07/19/stanford-president-step-down-wake-investigation", date: "2026-06-29" },
      { signal: "Independent press (NPR): president resigned after a panel confirmed manipulated data in co-authored papers; three retractions planned (mixed epistemic-integrity signal)", url: "https://www.npr.org/2023/07/19/1188828810/stanford-university-president-resigns", date: "2026-06-29" },
      { signal: "Official history/mission page read for higher-purpose orientation (founding aim of usefulness and reputation)", url: "https://www.stanford.edu/about/history/", date: "2026-06-29" }
    ], updated: "2026-06-29" },
  { id: "maastricht", name: "Maastricht University", country: "Netherlands", lat: 50.8477, lng: 5.6889,
    note: "Dutch public university (est. 1976) known for problem-based learning and small-scale education; Strategic Programme 2022-2026 'The European University of the Netherlands'; drift, epistemic and purpose dimensions single-source",
    scores: { drift: 3, epistemic: 3, encroach: 2.5, governance: 2.5, attune: 4, purpose: 3 },
    evidence: [
      { signal: "Official Strategic Programme 2022-2026 positions UM as 'the European university of the Netherlands' with sustainability, digitalisation and a 'caring university' agenda", url: "https://www.maastrichtuniversity.nl/strategic-programme-2022-2026", date: "2026-07-02" },
      { signal: "Institution-wide Recognition & Rewards programme balancing qualitative and quantitative assessment; UM reports 89% open-access publications by 2022 and rector-level championing of national R&R reform", url: "https://www.maastrichtuniversity.nl/about-um/what-we-stand-for/recognition-rewards", date: "2026-07-02" },
      { signal: "Official rankings page documents Keuzegids student-satisfaction results, with multiple UM programmes rated excellent or well above the Dutch national average, tied to small-group PBL teaching", url: "https://www.maastrichtuniversity.nl/education/rankings-numbers", date: "2026-07-02" },
      { signal: "UM publishes a dedicated public Social Safety Annual Report 2024 describing strengthened reporting structures, manager training and visibility of support professionals", url: "https://www.maastrichtuniversity.nl/sites/default/files/2025-09/20250522%20Jaarverslag%20Sociale%20veiligheid%202024_ENG.pdf", date: "2026-07-02" },
      { signal: "Peer-reviewed editorial (Advances in Health Sciences Education, 2019, co-authored at Maastricht) marks 50 years of problem-based learning including Maastricht's central role in its development", url: "https://doi.org/10.1007/s10459-019-09947-9", date: "2026-07-02" },
      { signal: "Insufficient public signal found for encroachment resilience and governance simplicity dimensions (institutional strategy page searched)", url: "https://www.maastrichtuniversity.nl/strategic-programme-2022-2026", date: "2026-07-02" }
    ], updated: "2026-07-02" },
  { id: "uva-amsterdam", name: "University of Amsterdam", country: "Netherlands", lat: 52.3684, lng: 4.8898,
    note: "Large Dutch research university; Strategic Plan 2021-2026 'Inspiring Generations'; 2024-25 campus occupations and a sensitive-partnerships advisory committee shaped recent governance; drift and epistemic dimensions single-source",
    scores: { drift: 3, epistemic: 3, encroach: 2, governance: 2, attune: 2.5, purpose: 2 },
    evidence: [
      { signal: "Official Strategic Plan 2021-2026 'Inspiring Generations' sets six-year ambitions on research, students, partners, responsibility, staff and organisational agility", url: "https://www.uva.nl/en/about-the-uva/policy-and-regulations/general/strategic-plan/strategic-plan.html", date: "2026-07-02" },
      { signal: "UvA Recognition & Rewards programme with a chair, ten faculty ambassadors and a committee advising the board on diversifying academic career paths", url: "https://www.uva.nl/en/about-the-uva/policy-and-regulations/general/recognition-and-rewards.html", date: "2026-07-02" },
      { signal: "Official Open Science programme 2025-2029 committing to open data, reduced dependence on commercial publishers, citizen knowledge exchange and R&R linkage", url: "https://www.uva.nl/en/research/research-environment/vision/open-science-programme.html", date: "2026-07-02" },
      { signal: "Documented 2024 pro-Palestinian campus occupations at UvA with property damage and police interventions, indicating sustained governance and community strain", url: "https://en.wikipedia.org/wiki/2024_University_of_Amsterdam_pro-Palestinian_campus_occupations", date: "2026-07-02" },
      { signal: "Press coverage of UvA following its sensitive-partnerships advisory committee to suspend ties with Hebrew University in 2025, drawing criticism from politicians and alumni over external-pressure influence on board decisions", url: "https://www.timesofisrael.com/critics-says-violent-anti-israel-protests-led-u-of-amsterdam-to-cut-ties-with-hebrew-u/", date: "2026-07-02" },
      { signal: "Insufficient public signal found for attunement and craftsmanship dimension (institutional strategy page searched)", url: "https://www.uva.nl/en/about-the-uva/policy-and-regulations/general/strategic-plan/strategic-plan.html", date: "2026-07-02" }
    ], updated: "2026-07-02" },
  { id: "aalto", name: "Aalto University", country: "Finland", lat: 60.1863, lng: 24.8285,
    note: "Finnish foundation university formed by a 2010 three-way merger; community-co-created 'living strategy' Shaping a Sustainable Future; CoARA signatory; QS #1 in Finland; drift, epistemic, governance and purpose dimensions single-source",
    scores: { drift: 3, epistemic: 3, encroach: 2.5, governance: 3, attune: 2.5, purpose: 3 },
    evidence: [
      { signal: "Official announcement of the 'living strategy' Shaping a Sustainable Future, co-created with staff, students and stakeholders and regularly reviewed rather than fixed for a full cycle", url: "https://www.aalto.fi/en/news/shaping-a-sustainable-future-new-strategy-published", date: "2026-07-02" },
      { signal: "Aalto's published Commitments to Developing the CoARA Action Plan (2024, Zenodo) documenting reform of research and researcher assessment beyond metrics", url: "https://zenodo.org/records/10985757", date: "2026-07-02" },
      { signal: "Aalto reports retaining Finland's #1 position in QS World University Rankings (114th globally in QS 2026), with strengths in employability, sustainability and art & design (9th)", url: "https://www.aalto.fi/en/news/aalto-university-retains-finlands-1-spot-in-qs-ranking", date: "2026-07-02" },
      { signal: "Peer-reviewed literature review (Tertiary Education and Management, 2021) analysing micro-level processes in higher-education mergers including the three-way Aalto merger", url: "https://doi.org/10.1007/s11233-021-09074-4", date: "2026-07-02" },
      { signal: "Insufficient public signal found for encroachment resilience and attunement dimensions (official strategy news page searched)", url: "https://www.aalto.fi/en/news/shaping-a-sustainable-future-new-strategy-published", date: "2026-07-02" }
    ], updated: "2026-07-02" },
  { id: "eth-zurich", name: "ETH Zurich", country: "Switzerland", lat: 47.3763, lng: 8.5476,
    note: "Swiss federal technical university; multi-year Institutional Priorities 2025-2036 and a subsidiary, department-led governance culture; encroachment-resilience and attunement dimensions single-source",
    scores: { drift: 4, epistemic: 3, encroach: 2.5, governance: 3, attune: 2.5, purpose: 3 },
    evidence: [
      { signal: "Official ETH News announcement (Feb 2025) presents the Institutional Priorities 2025-2036 and Development Plan 2025-2028 set after a multi-year strategy process", url: "https://ethz.ch/en/news-and-events/eth-news/news/2025/02/how-eth-zurich-plans-to-develop.html", date: "2026-07-06" },
      { signal: "Institutional Priorities 2025-2036 (official PDF) lays out twelve-year strategic direction across research, education, sustainability and infrastructure", url: "https://ethz.ch/content/dam/ethz/main/eth-zurich/portraet/Strategie/institutional-priorities-25-36/PDF/eth-institutional-priorities-2025-2036.pdf", date: "2026-07-06" },
      { signal: "ETH organisation page documents academic autonomy, comprehensive participation rights and a subsidiary management culture where quality processes rest with academic departments", url: "https://ethz.ch/en/the-eth-zurich/organisation.html", date: "2026-07-06" },
      { signal: "ETH Board (federal oversight body) Strategic Plan 2025-2028 for the ETH Domain independently frames ETH Zurich's public mission, net-zero and AI commitments", url: "https://ethrat.ch/wp-content/uploads/2022/11/Text_SP25-28_final_12.10.22.pdf", date: "2026-07-06" },
      { signal: "Insufficient public signal for encroachment-resilience and attunement dimensions (official strategy pages searched)", url: "https://ethz.ch/en/the-eth-zurich/portrait.html", date: "2026-07-06" }
    ], updated: "2026-07-06" },
  { id: "groningen", name: "University of Groningen", country: "Netherlands", lat: 53.2194, lng: 6.5665,
    note: "Dutch research university; Strategic Plan 2021-2026 plus new 2026-2031 Institutional Plan 'Creating impact together'; strong open-science and recognition-and-rewards agenda; governance-simplicity dimension single-source",
    scores: { drift: 4, epistemic: 4, encroach: 3, governance: 2.5, attune: 3, purpose: 3 },
    evidence: [
      { signal: "Official Institutional/Strategic Plan 2021-2026 centres innovation, an open perspective and commitment to society", url: "https://www.rug.nl/about-ug/policy-and-strategy/strategic-plan/", date: "2026-07-06" },
      { signal: "New 2026-2031 Institutional Plan 'Creating impact together' published, signalling continuity of strategic direction into the next cycle", url: "https://www.rug.nl/about-ug/policy-and-strategy/future-ug/?lang=en", date: "2026-07-06" },
      { signal: "UG Open Science Programme 2024-2026 aims to embed open science in research and teaching culture and reduce dependence on commercial publishers", url: "https://www.rug.nl/research/openscience/ug-open-science-program/?lang=en", date: "2026-07-06" },
      { signal: "Recognition & Rewards programme diversifies how academics are assessed, valuing team science, teaching and societal impact beyond narrow metrics", url: "https://www.rug.nl/about-ug/policy-and-strategy/recognition-rewards/?lang=en", date: "2026-07-06" },
      { signal: "Insufficient public signal for governance-simplicity dimension (institutional strategy pages searched)", url: "https://www.rug.nl/about-ug/policy-and-strategy/strategic-plan/", date: "2026-07-06" }
    ], updated: "2026-07-06" },
  { id: "trinity-dublin", name: "Trinity College Dublin", country: "Ireland", lat: 53.3438, lng: -6.2546,
    note: "Ireland's oldest university; consecutive strategic plans (2020-2025 'Community and Connection', 2025-2030) rooting a pluralist education in academic freedom; independent HEA governance oversight; attunement and encroachment dimensions single-source",
    scores: { drift: 4, epistemic: 3, encroach: 2.5, governance: 3, attune: 2.5, purpose: 3 },
    evidence: [
      { signal: "Official Strategy page presents Strategy 2025-2030 succeeding the 2020-2025 plan, evidencing sustained strategic direction", url: "https://www.tcd.ie/strategy/", date: "2026-07-06" },
      { signal: "Provost's announcement of the Strategic Plan 2025-2030 setting mission across research, education and civic engagement", url: "https://www.tcd.ie/provost/news/news-articles/strategic-plan-2025-2030/", date: "2026-07-06" },
      { signal: "Ireland's Higher Education Authority (independent regulator) publishes Trinity's governance information, including HEA governance-code compliance and student participation in governance", url: "https://hea.ie/higher-education-institutions/trinity-college-dublin/governance/", date: "2026-07-06" },
      { signal: "Insufficient public signal for attunement and encroachment-resilience dimensions (official strategy pages searched)", url: "https://www.tcd.ie/strategy/", date: "2026-07-06" }
    ], updated: "2026-07-06" },
  { id: "ghent-university", name: "Ghent University", country: "Belgium", lat: 51.0466, lng: 3.7270,
    note: "Flemish comprehensive university; its 2018 career and evaluation model for professorial staff replaced quantitative output targets and annual reporting with a five-yearly, narrative, coaching-based review, and the university signed the Agreement on Responsible Research Assessment (CoARA) in 2022; encroachment-resilience dimension single-source",
    scores: { drift: 3.5, epistemic: 4, encroach: 2.5, governance: 4, attune: 3.5, purpose: 3 },
    evidence: [
      { signal: "Official career and evaluation policy for professorial staff: model based on trust, intrinsic motivation, open feedback culture and collaboration; evaluations every five years (the legal minimum) and a personalised HR committee for each professor, with 'a minimum of accountability and administrative burden'", url: "https://www.ugent.be/en/work/mobility-career/career-aspects/professorial-staff", date: "2026-07-13" },
      { signal: "Independent case study (DORA / American Society for Cell Biology): Ghent replaced an evaluation culture 'overly reliant on quantitative indicators' with a qualitative framework balancing indicator- and peer-review-driven assessment; Vision Statement 2016, new career model 2018, CoARA signatory 2022, principles updated 2024", url: "https://sfdora.org/case-study/ghent-university/", date: "2026-07-13" },
      { signal: "Independent press (Inside Higher Ed, 'Stepping Out of the Rat Race'): Ghent de-emphasised quantitative metrics and annual progress reports in faculty evaluation, with rector Rik Van de Walle stating the university no longer wishes to participate in the ranking of people", url: "https://www.insidehighered.com/news/2019/01/23/ghent-university-belgium-embraces-new-approach-faculty-evaluation-less-focused", date: "2026-07-13" },
      { signal: "Insufficient public signal for the encroachment-resilience dimension (official career, evaluation and research-strategy pages searched)", url: "https://www.ugent.be/en/work/mobility-career/career-aspects/professorial-staff", date: "2026-07-13" }
    ], updated: "2026-07-13" },
  { id: "columbia-university", name: "Columbia University", country: "United States", lat: 40.8075, lng: -73.9626,
    note: "Private research university, New York; record anchored on the March 2025 federal funding action and the July 2025 Resolution Agreement — a documented external-pressure episode read on the encroachment dimension. The university states the agreement preserves its academic autonomy; independent free-expression organisations dispute this. Attunement dimension single-source",
    scores: { drift: 2.5, epistemic: 2, encroach: 1.5, governance: 2, attune: 2.5, purpose: 2.5 },
    evidence: [
      { signal: "Official (Columbia): Federal Resolution Agreement of 23 July 2025 resolving multiple federal investigations — a $200m settlement over three years plus $21m to the EEOC, restoring access to federal grants; the university states the agreement 'preserves Columbia's autonomy and authority over faculty hiring, admissions, and academic decision-making', and an independent Resolution Monitor oversees compliance", url: "https://www.columbia.edu/content/federal-resolution-agreement", date: "2026-07-13" },
      { signal: "Independent press (NPR): about $1.3bn in federal funding restored under the settlement, with the $200m fine and $21m EEOC payment, and no admission of fault", url: "https://www.npr.org/2025/07/25/nx-s1-5479240/columbia-trump-administration-settlement-details", date: "2026-07-13" },
      { signal: "Independent free-expression organisation (PEN America, March 2025): characterises the concessions — a new senior vice provost to review regional-studies programmes 'starting immediately with the Middle East', and searches to broaden faculty 'intellectual diversity' — as striking at core principles of academic freedom and self-governance, following cancellation of $400m in federal contracts and grants", url: "https://pen.org/press-release/columbia-universitys-concessions-strike-at-core-principles-of-academic-freedom-and-self-governance/", date: "2026-07-13" },
      { signal: "Insufficient public signal for the attunement-and-craftsmanship dimension (official resolution and governance pages searched)", url: "https://www.columbia.edu/content/federal-resolution-agreement", date: "2026-07-13" }
    ], updated: "2026-07-13" },
  { id: "anu", name: "Australian National University", country: "Australia", lat: -35.2777, lng: 149.1185,
    note: "Australia's national university, Canberra; record anchored on the Renew ANU cost-reduction programme and the external governance scrutiny of the Australian higher-education sector during 2025, which the university's own annual report acknowledges. Epistemic-health and attunement dimensions have no usable public signal",
    scores: { drift: 2.5, epistemic: 2.5, encroach: 2.5, governance: 2, attune: 2.5, purpose: 2.5 },
    evidence: [
      { signal: "Official (ANU): Renew ANU FAQ sets out the programme to reduce the university's operating costs and restructure its academic and professional organisation", url: "https://www.anu.edu.au/about/renew-anu/faqs-renew-anu", date: "2026-07-13" },
      { signal: "Official (ANU Annual Report 2025): the university describes 2025 as 'a year of significant challenge and heightened scrutiny for the University and the higher education sector more broadly, including a number of external inquiries into governance and institutional practices'", url: "https://www.anu.edu.au/about/strategic-planning/annual-report-2025", date: "2026-07-13" },
      { signal: "Independent (Parliament of Australia): Senate Education and Employment Committee inquiry 'Quality of governance at Australian higher education providers', final report December 2025 — recommends that establishing acts and governing-body composition be reviewed to restore 'the primacy of public research and education', with a dedicated chapter on the corporatisation of Australian universities; ANU was among the universities that made submissions", url: "https://www.aph.gov.au/Parliamentary_Business/Committees/Senate/Education_and_Employment/UniversityGovernance48/Final_report", date: "2026-07-13" },
      { signal: "Insufficient public signal for the epistemic-health and attunement dimensions (official strategy and annual-report pages searched)", url: "https://www.anu.edu.au/about/strategic-planning/annual-report-2025", date: "2026-07-13" }
    ], updated: "2026-07-13" },
  { id: "university-of-melbourne", name: "University of Melbourne", country: "Australia", lat: -37.7983, lng: 144.9611, note: "Sandstone research university, Parkville, Melbourne; record anchored on the December 2024 Enforceable Undertaking with the Fair Work Ombudsman and the ~A$72m staff back-pay programme covering roughly 25,000 staff (2014-2024), which the regulator attributed to systemic failures in compliance, oversight and governance, together with the 2025 Australian Senate inquiry into higher-education governance. Epistemic-health and higher-purpose-leadership dimensions have no usable public signal and stay at the 2.5 default.", scores: { drift: 2.5, epistemic: 2.5, encroach: 2.5, governance: 2, attune: 2, purpose: 2.5 }, evidence: [
      { signal: "Independent (press, Accounting Times): the University agreed to back-pay staff about A$72m in a landmark agreement following the Fair Work Ombudsman investigation into a decade of underpayments", url: "https://www.accountingtimes.com.au/profession/university-of-melbourne-to-back-pay-staff-72m-in-landmark-agreement", date: "2026-07-20" },
      { signal: "Independent (press, HR Leader): the University will pay ~A$72m in compensation after an Enforceable Undertaking with the Fair Work Ombudsman; the regulator found systemic failures in compliance, oversight and governance processes over more than a decade, affecting ~25,000 staff, and required a dedicated Employment Compliance Directorate and worker-voice mechanism", url: "https://www.hrleader.com.au/learning/26286-university-of-melbourne-to-pay-72m-in-staff-compensation-after-enforceable-undertaking", date: "2026-07-20" },
      { signal: "Independent (government, Parliament of Australia): Senate Education and Employment Committee inquiry 'Quality of governance at Australian higher education providers', final report December 2025, with a dedicated chapter on the corporatisation of Australian universities - the sector-wide governance context in which the University sits", url: "https://www.aph.gov.au/Parliamentary_Business/Committees/Senate/Education_and_Employment/UniversityGovernance48/Final_report", date: "2026-07-20" },
      { signal: "Insufficient public signal for the epistemic-health and higher-purpose-leadership dimensions from the sources consulted; both stay at the 2.5 default", url: "https://www.aph.gov.au/Parliamentary_Business/Committees/Senate/Education_and_Employment/UniversityGovernance48/Final_report", date: "2026-07-20" }
    ], updated: "2026-07-20" },
  { id: "leiden-university", name: "Leiden University", country: "Netherlands", lat: 52.1601, lng: 4.497, note: "Comprehensive research university, Leiden (established 1575); record anchored on the 'Innovating and Connecting' Strategic Plan 2022-2027 and its stated values of connecting, innovating, responsible and free, corroborated on research standing by Times Higher Education. Governance-simplicity and encroachment-resilience dimensions rest on a single strategy source (single-source) and stay near the default.", scores: { drift: 3, epistemic: 3, encroach: 2.5, governance: 2.5, attune: 3, purpose: 3 }, evidence: [
      { signal: "Official (Leiden University): the university's strategy 'Innovating and Connecting' (2022-2027) is built on core values of connecting, innovating, responsible and free, with an emphasis on connections between disciplines and between the university and society", url: "https://www.universiteitleiden.nl/en/about-us/profile/leiden-university-strategy", date: "2026-07-20" },
      { signal: "Official (Strategic Plan 2022-2027 PDF): six strategic ambitions including measures to make workload manageable and to protect space for independent and fundamental research, and a teaching vision based on inquiry-based learning", url: "https://strategischplan.universiteitleiden.nl/documents/strategisch-plan-en.pdf", date: "2026-07-20" },
      { signal: "Independent (Times Higher Education): Leiden is placed in the THE World University Rankings (around position 70 in the October 2025 edition), external corroboration of its research standing and epistemic strength", url: "https://www.timeshighereducation.com/world-university-rankings/leiden-university", date: "2026-07-20" }
    ], updated: "2026-07-20" },
  { id: "university-of-oxford", name: "University of Oxford", country: "United Kingdom", lat: 51.7548, lng: -1.2544, note: "Collegiate research university, Oxford; record anchored on the University's Strategic Plan 2018-24 and its externally recognised research standing (Times Higher Education). The collegiate constitution (Congregation as sovereign body, Council, and self-governing colleges) is deliberately plural, so the governance-simplicity dimension scores low by design rather than as a fault.", scores: { drift: 3, epistemic: 3.5, encroach: 3, governance: 2, attune: 3, purpose: 3 }, evidence: [
      { signal: "Official (University of Oxford Strategic Plan 2018-24): three core commitments across education, research and engagement, supported by four enablers including governance, with substantial planned investment in the research environment by 2024", url: "https://governance.admin.ox.ac.uk/sitefiles/strategic-plan-2018-24.pdf", date: "2026-07-20" },
      { signal: "Independent (Times Higher Education): Oxford has been placed at the top of the THE World University Rankings for multiple consecutive years, external recognition of research excellence and epistemic health", url: "https://www.timeshighereducation.com/world-university-rankings/university-oxford", date: "2026-07-20" },
      { signal: "Independent (encyclopedic reference): Oxford's collegiate governance - Congregation as the sovereign governing body, the Council, and around 39 self-governing colleges - is structurally complex, relevant to a low governance-simplicity reading", url: "https://en.wikipedia.org/wiki/University_of_Oxford", date: "2026-07-20" }
    ], updated: "2026-07-20" }
];
