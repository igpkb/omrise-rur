/* K-Coverage Scan — map index.
   How fully each university covers Nandram’s K1–K4 knowing spectrum across the three academic missions
   (Teaching, Research, Valorization). ILLUSTRATIVE SEED DATA demonstrating the methodology — not assessments
   of the named institutions. The scheduled scanning task refreshes these from the SAME public-signal pass that
   feeds data/scan-index.js (no data is pulled twice).
   Record schema: { id, name, country, lat, lng, note,
     scores:{ t1..t4, r1..r4, v1..v4 },  // mission × K-tier, each 0–5
     evidence:[{signal,url,date}], updated }
   Missions: t=Teaching, r=Research, v=Valorization.  K1 known/information · K2 knowable-unknown/knowledge ·
   K3 unknowable-unknown/wisdom-experience · K4 unexperienceable/oneness-beyond. *
   Re-scanned 2026-07-12 under the harmonized K-model (RUR Ch7 + Nandram K-model + Integrative Intelligence). */

window.KSCAN_INDEX = [
  {
    "id": "vu-amsterdam",
    "name": "Vrije Universiteit Amsterdam",
    "country": "Netherlands",
    "lat": 52.334,
    "lng": 4.8666,
    "note": "Comprehensive research university, Amsterdam",
    "scores": {
      "t1": 4.5,
      "t2": 3.5,
      "t3": 3.6,
      "t4": 3.9,
      "r1": 3.5,
      "r2": 4.5,
      "r3": 3,
      "r4": 3.2,
      "v1": 3.4,
      "v2": 3.5,
      "v3": 3.5,
      "v4": 2.3
    },
    "evidence": [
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
      }
    ],
    "updated": "2026-11-13"
  },
  {
    "id": "nyenrode",
    "name": "Nyenrode Business University",
    "country": "Netherlands",
    "lat": 52.1747,
    "lng": 5.0163,
    "note": "Private business university, Breukelen",
    "scores": {
      "t1": 4.5,
      "t2": 3.5,
      "t3": 3.3,
      "t4": 3.1,
      "r1": 2.9,
      "r2": 3.9,
      "r3": 2.4,
      "r4": 2.1,
      "v1": 3.4,
      "v2": 4.6,
      "v3": 2.5,
      "v4": 3.0
    },
    "evidence": [
      {
        "signal": "Stewardship is a defining research/education theme (dedicated impact case), lifting the ethics/meaning K4 column across teaching, research and valorization",
        "url": "https://www.nyenrode.nl/en/faculty-research/research/impact-cases/stewardship",
        "date": "2026-07-12"
      },
      {
        "signal": "Explicit 'Business Ethics in Context' MBA module plus Impact-MBA framing evidences ethics-across-curriculum / purpose formation (K4-Teaching)",
        "url": "https://www.nyenrode.nl/en/programs/bachelor/detail/business-ethics-in-context---mba-module-business-it",
        "date": "2026-07-12"
      },
      {
        "signal": "Certified B Corporation status independently corroborates institution-level ethical stewardship (K4-Valorization)",
        "url": "https://www.bcorporation.net/en-us/find-a-b-corp/company/nyenrode-business-universiteit/",
        "date": "2026-07-12"
      },
      {
        "signal": "Entrepreneurship impact case and executive/action-learning delivery support strong knowledge-transfer (v2) and practice-based teaching (t3)",
        "url": "https://www.nyenrode.nl/en/faculty-research/research/impact-cases/entrepreneurship",
        "date": "2026-07-12"
      },
      { "signal": "2026-10-13 refresh: stewardship impact case defines stewardship as a 'moral compass' and 'meaning and purpose' (t4, r4)", "url": "https://www.nyenrode.nl/en/faculty-research/research/impact-cases/stewardship", "date": "2026-10-13" },
      { "signal": "2026-10-13 refresh: B Lab B Impact Score 90.3 (May 2025) independently evidences cultural/ethical stewardship (v4)", "url": "https://www.bcorporation.net/en-us/find-a-b-corp/company/nyenrode-business-universiteit/", "date": "2026-10-13" }
    ],
    "updated": "2026-10-13"
  },
  {
    "id": "tu-delft",
    "name": "Delft University of Technology",
    "country": "Netherlands",
    "lat": 52.0022,
    "lng": 4.3736,
    "note": "Technical university, Delft",
    "scores": {
      "t1": 4.5,
      "t2": 3.8,
      "t3": 3.4,
      "t4": 2.6,
      "r1": 3.5,
      "r2": 5,
      "r3": 2.4,
      "r4": 1.7,
      "v1": 4,
      "v2": 5,
      "v3": 3.1,
      "v4": 1.9
    },
    "evidence": [
      {
        "signal": "'The Delft approach' embeds ethics/philosophy-of-technology teaching across engineering programmes via the EPT section, lifting meaning-and-purpose formation (t4).",
        "url": "https://www.tudelft.nl/ethics/ethics/the-delft-approach/",
        "date": "2026-07-12"
      },
      {
        "signal": "Digital Ethics Centre and the 4TU.Centre for Ethics and Technology anchor foundational philosophy / beyond-category inquiry and public ethics leadership (r4, v4).",
        "url": "https://www.tudelft.nl/en/digital-ethics-centre",
        "date": "2026-07-12"
      },
      {
        "signal": "Living-lab and challenge-based education (Living Education Lab, campus living labs for social issues) evidences experiential learning and community co-creation (t3, v3).",
        "url": "https://www.tudelft.nl/innovatie-impact/home-of-innovation/special/living-labs-important-for-solving-social-issues",
        "date": "2026-07-12"
      },
      {
        "signal": "Reported as national leader in deep-tech / value-creation spin-offs via Delft Enterprises, marking institution-defining knowledge transfer (v2); OpenCourseWare pioneer supports canon dissemination (v1).",
        "url": "https://www.tudelft.nl/en/innovation-impact/pioneering-tech/articles/tu-delft-leading-in-value-creation-spin-offs",
        "date": "2026-07-12"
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
  {
    "id": "iit-bhu",
    "name": "IIT (BHU) Varanasi",
    "country": "India",
    "lat": 25.262,
    "lng": 82.9913,
    "note": "Institute of technology within a century-old university campus",
    "scores": {
      "t1": 4.5,
      "t2": 3.5,
      "t3": 3.3,
      "t4": 3.0,
      "r1": 3.5,
      "r2": 4.5,
      "r3": 3.0,
      "r4": 3.0,
      "v1": 3.4,
      "v2": 4.0,
      "v3": 2.9,
      "v4": 2.4
    },
    "evidence": [
      {
        "signal": "I-3 (Ideation, Innovation & Incubation) Foundation plus MCIIE incubator and 2025 student patents — active knowledge-transfer/incubation pipeline (K2 valorization)",
        "url": "https://i3f-iitbhu.org/",
        "date": "2026-07-12"
      },
      {
        "signal": "Malviya Centre for Innovation, Incubation and Entrepreneurship (MCIIE) listed as a recognised technology-business incubator translating research to market (K2 valorization/research)",
        "url": "https://www.indiascienceandtechnology.gov.in/innovations/incubators/malviya-centre-innovation-incubation-and-entrepreneurship-mciie-indian-institute-technology-bhu",
        "date": "2026-07-12"
      },
      {
        "signal": "Department of Humanistic Studies delivers ethics, philosophy and humanities courses within the engineering curriculum — meaning/purpose formation (K4 teaching)",
        "url": "https://www.iitbhu.ac.in/dept/hss",
        "date": "2026-07-12"
      },
      {
        "signal": "Institute embedded in the BHU / Indian Knowledge Systems context (IKS national institutional network) linking it to indigenous/sacred-knowledge scholarship (K4 research)",
        "url": "https://iksindia.org/institutions.php",
        "date": "2026-07-12"
      }
    ],
    "updated": "2026-07-12"
  },
  {
    "id": "harvard",
    "name": "Harvard University",
    "country": "United States",
    "lat": 42.377,
    "lng": -71.1167,
    "note": "Private research university, Cambridge MA. 2026-12-13 refresh: resisted federal funding coercion in court (funding cuts ruled unconstitutional Sept 2025, under appeal; Title VI suit dismissed Aug 2026) while adopting institutional-voice and civil-discourse reforms; encroachment pressure remains severe.",
    "scores": {
      "t1": 4.5,
      "t2": 3.5,
      "t3": 2.7,
      "t4": 3.0,
      "r1": 3.8,
      "r2": 4.9,
      "r3": 2.6,
      "r4": 1.6,
      "v1": 4.0,
      "v2": 3.8,
      "v3": 2.3,
      "v4": 1.9
    },
    "evidence": [
      {
        "signal": "Embedded EthiCS @ Harvard embeds ethical-reasoning modules directly into standard CS courses across the SEAS curriculum, a scaled meaning/ethics-in-curriculum model (supports t4).",
        "url": "https://embeddedethics.seas.harvard.edu/about/",
        "date": "2026-07-12"
      },
      {
        "signal": "Peer-reviewed ACM account of the Embedded EthiCS approach documents ethics integration across CS education, triangulating the pedagogy beyond Harvard's own pages.",
        "url": "https://cacm.acm.org/research/embedded-ethics/",
        "date": "2026-07-12"
      },
      {
        "signal": "Harvard's contemplative-science ecosystem (HDS Insight into Mindfulness, MGH/Harvard Meditation Research Program) supports beyond-category/meaning inquiry and public contemplative programming (r4, v4).",
        "url": "https://meditation.mgh.harvard.edu/",
        "date": "2026-07-12"
      },
      {
        "signal": "Harvard Divinity School's contemplative-practice teaching and lifelong-learning programs extend meaning/whole-person work to public audiences (v4).",
        "url": "https://www.hds.harvard.edu/academics/nondegree-programs/insight-into-mindfulness",
        "date": "2026-07-12"
      },
      {
        "signal": "Official task-force implementation page (Nov 2026): Bok Center civil-discourse fellows working with the Program in General Education on civil-discourse pedagogy (t4); externally reviewed HDS Religion and Public Life program and new Islamic philosophy and mysticism courses (v4)",
        "url": "https://www.harvard.edu/task-force-on-anti-muslim-and-anti-arab-bias/academic-life",
        "date": "2026-12-13"
      },
      {
        "signal": "Harvard Gazette (Sept 2025): court restores $2.2bn in terminated research grants after the funding halt 'broadly and severely disrupted University research' (context for r2; score unchanged)",
        "url": "https://news.harvard.edu/gazette/story/2025/09/court-victory-for-harvard-in-research-funding-fight",
        "date": "2026-12-13"
      }
    ],
    "updated": "2026-12-13"
  },
  {
    "id": "uct",
    "name": "University of Cape Town",
    "country": "South Africa",
    "lat": -33.9577,
    "lng": 18.4612,
    "note": "Public research university, Cape Town",
    "scores": {
      "t1": 4.5,
      "t2": 3.5,
      "t3": 3.7,
      "t4": 2.6,
      "r1": 3.5,
      "r2": 4.5,
      "r3": 4.1,
      "r4": 2.7,
      "v1": 3.4,
      "v2": 3.5,
      "v3": 3.9,
      "v4": 2.4
    },
    "evidence": [
      {
        "signal": "Sustained curriculum-decolonisation research, policy and practice reshaping teaching toward situated meaning and African epistemologies (K4 teaching, K3 research)",
        "url": "https://open.uct.ac.za/handle/11427/37164",
        "date": "2026-07-12"
      },
      {
        "signal": "Centre for African Studies work on decolonising the 'capture of knowledge' and indigenous/African philosophy — beyond-category, indigenous-knowledge inquiry (K4 research)",
        "url": "https://humanities.uct.ac.za/african-studies/articles/2020-06-01-ga-re-rangatiratanga-dadirri-decolonizing-capture-knowledge",
        "date": "2026-07-12"
      },
      {
        "signal": "Annual Social Responsiveness report and community-engaged programmes (e.g. Philippi CityLab, community medical placements) evidence living-lab / co-creation (K3 valorization)",
        "url": "https://www.news.uct.ac.za/article/-2025-12-08-social-responsiveness-report",
        "date": "2026-07-12"
      },
      {
        "signal": "Institutional Innovation office supporting spin-offs and IP alongside NRF-rated frontier research (K1/K2 valorization and research)",
        "url": "https://uct.ac.za/research-innovation/innovation-uct",
        "date": "2026-07-12"
      }
    ],
    "updated": "2026-07-12"
  },
  {
    "id": "edinburgh",
    "name": "University of Edinburgh",
    "country": "United Kingdom",
    "lat": 55.9445,
    "lng": -3.1892,
    "note": "Ancient research university amid major restructuring; purpose dimension single-source (official strategy)",
    "scores": {
      "t1": 4.2,
      "t2": 3.2,
      "t3": 2.8,
      "t4": 2.2,
      "r1": 3.3,
      "r2": 4.3,
      "r3": 2.4,
      "r4": 2.1,
      "v1": 3.2,
      "v2": 4.1,
      "v3": 3.0,
      "v4": 1.9
    },
    "evidence": [
      {
        "signal": "Multi-Faith & Belief Chaplaincy runs structured Mindfulness & Compassion courses for students with a dedicated Mindfulness Chaplain, signalling contemplative, whole-person formation (t4).",
        "url": "https://chaplaincy.ed.ac.uk/mindfulness/mindfulness-and-compassion-courses",
        "date": "2026-07-12"
      },
      {
        "signal": "Edinburgh Innovations reports a record wave of data/AI spin-outs and a ~GBP113m economic lift, evidencing strong, scaled knowledge transfer (v2).",
        "url": "https://www.scotsman.com/business/spin-out-boost-as-university-of-edinburgh-innovations-arm-provides-ps113m-lift-5481164",
        "date": "2026-07-12"
      },
      {
        "signal": "School of Divinity offers a Science and Religion PhD/MTh, sustaining beyond-category inquiry into meaning, consciousness and the sacred (r4) and public theology (v4).",
        "url": "https://study.ed.ac.uk/programmes/postgraduate-research/925-science-and-religion",
        "date": "2026-07-12"
      },
      {
        "signal": "Living Lab and Citizen Science networks embed community-engaged, problem-based projects in the city, spanning experiential teaching (t3) and co-created engagement (v3).",
        "url": "https://sustainability.ed.ac.uk/teaching-learning/living-lab",
        "date": "2026-07-12"
      }
    ],
    "updated": "2026-07-12"
  },
  {
    "id": "asu",
    "name": "Arizona State University",
    "country": "United States",
    "lat": 33.4242,
    "lng": -111.9281,
    "note": "New American University model; inclusion charter. 2026-12-13 refresh: governance now triangulated (Ithaka S+R analysis plus the HLC 2023 peer-review report); charter alignment corroborated by the accreditor; 200,000+ enrolled in 2025-26.",
    "scores": {
      "t1": 4.9,
      "t2": 3.5,
      "t3": 3.6,
      "t4": 2.0,
      "r1": 3.5,
      "r2": 4.5,
      "r3": 2.4,
      "r4": 1.5,
      "v1": 4.7,
      "v2": 3.7,
      "v3": 3.8,
      "v4": 1.6
    },
    "evidence": [
      {
        "signal": "ASU launched a Work-Integrated Learning Accelerator (2025) scaling project-based, work-integrated experiential courses across programs (t3).",
        "url": "https://news.asu.edu/20250509-university-news-asu-launches-work-integrated-learning-accelerator-donor-support",
        "date": "2026-07-12"
      },
      {
        "signal": "ASU service-learning connects classroom work to community impact, evidencing community-engaged co-creation at scale (v3).",
        "url": "https://learning.asu.edu/newsroom/the-future-of-learning/asu-promotes-service-learning-for-educators-to-connect-classroom-learning-with-community-impact/",
        "date": "2026-07-12"
      },
      {
        "signal": "Lincoln Center for Applied Ethics anchors ethics teaching, digital-humanities and public ethics programming across ASU (t4, v4).",
        "url": "https://lincolncenter.asu.edu/",
        "date": "2026-07-12"
      },
      {
        "signal": "ASU Center for Mindfulness, Compassion and Resilience supports contemplative/whole-person research and practice (r4, t4).",
        "url": "https://health.asu.edu/center-mindfulness-compassion-and-resilience",
        "date": "2026-07-12"
      },
      {
        "signal": "HLC 2023 peer-review report: law clinics and externships near courts and agencies, and Arizona PBS as the journalism 'teaching hospital' (t3); verified social-embeddedness leadership roles and community partnerships (v3)",
        "url": "https://provost.asu.edu/sites/default/files/2024-06/2023%20ASU%20Final%20Report.pdf",
        "date": "2026-12-13"
      },
      {
        "signal": "State of ASU to the Board of Regents (Feb 2026): Principled Innovation named among the design aspirations (t4); 435,000+ learners connected to ASU assets each year and 36,000 K-12 learners through ASU Prep (v1)",
        "url": "https://president.asu.edu/sites/g/files/litvpz3266/files/2026-03/ABOR_State_of_ASU_Public_Enterprise_Whats_New_OFR_FINAL_EDITED_021926.pdf",
        "date": "2026-12-13"
      },
      {
        "signal": "ASU News (Aug 2026): 200,000+ students in 2025-26, 119,300 online with the same faculty and degree (v1)",
        "url": "https://news.asu.edu/20260810-university-news-asu-reaches-milestone-enrollment",
        "date": "2026-12-13"
      }
    ],
    "updated": "2026-12-13"
  },
  {
    "id": "utrecht",
    "name": "Utrecht University",
    "country": "Netherlands",
    "lat": 52.0857,
    "lng": 5.175,
    "note": "Comprehensive research university, Utrecht; national pioneer of Recognition & Rewards / open science",
    "scores": {
      "t1": 4.5,
      "t2": 3.7,
      "t3": 3.1,
      "t4": 2.0,
      "r1": 3.7,
      "r2": 4.5,
      "r3": 3.6,
      "r4": 1.4,
      "v1": 4.0,
      "v2": 3.5,
      "v3": 3.7,
      "v4": 2.0
    },
    "evidence": [
      {
        "signal": "A dedicated Centre for Living Labs treats the Utrecht region as a living lab for global transitions — institutionalised community-engaged, experiential co-creation.",
        "url": "https://www.uu.nl/en/organisation/centre-for-living-labs/about/about-living-labs",
        "date": "2026-07-12"
      },
      {
        "signal": "The Pathways to Sustainability strategic theme funds and awards explicitly transdisciplinary research projects that cross disciplinary and societal boundaries.",
        "url": "https://www.uu.nl/en/news/three-transdisciplinary-research-projects-selected-for-pathways-to-sustainability-award",
        "date": "2026-07-12"
      },
      {
        "signal": "Meaning/ethics formation is supported by a dedicated Applied Ethics master and University College Utrecht's liberal-arts core, complementing the honours track.",
        "url": "https://www.uu.nl/en/masters/applied-ethics",
        "date": "2026-07-12"
      },
      {
        "signal": "Public cultural stewardship through the Utrecht University Museum (UMU) and a structured public-engagement programme.",
        "url": "https://www.uu.nl/en/organisation/public-engagement-at-utrecht-university/umu-utrecht-university-museum",
        "date": "2026-07-12"
      }
    ],
    "updated": "2026-07-12"
  },
  {
    "id": "ku-leuven",
    "name": "KU Leuven",
    "country": "Belgium",
    "lat": 50.8777,
    "lng": 4.7005,
    "note": "Catholic research university, Leuven; governance dimension reflects layered Association network (depth, not simplicity)",
    "scores": {
      "t1": 4.5,
      "t2": 3.7,
      "t3": 2.4,
      "t4": 2.8,
      "r1": 3.5,
      "r2": 5.0,
      "r3": 2.6,
      "r4": 2.9,
      "v1": 3.4,
      "v2": 5.0,
      "v3": 2.5,
      "v4": 2.1
    },
    "evidence": [
      {
        "signal": "Reuters-ranked Europe's most innovative university; LRD is one of Europe's oldest tech-transfer offices with a large spin-off portfolio — exemplary knowledge transfer (v2=5)",
        "url": "https://lrd.kuleuven.be/en/news/reuters-ku-leuven-is-europes-most-innovative-university",
        "date": "2026-07-12"
      },
      {
        "signal": "World-renowned Institute of Philosophy (Husserl Archives) anchors foundational, beyond-category inquiry (K4-Research)",
        "url": "https://hiw.kuleuven.be/en",
        "date": "2026-07-12"
      },
      {
        "signal": "Faculty of Theology's Centre for Peace Ethics and the Catholic-thought tradition evidence ethics/meaning research and cultural stewardship (r4, v4)",
        "url": "https://theo.kuleuven.be/en/research/centres/centr_peace",
        "date": "2026-07-12"
      },
      {
        "signal": "University-wide Ethics@KU Leuven governance embeds ethics across curriculum and institutional purpose formation (K4-Teaching)",
        "url": "https://www.kuleuven.be/ethics-kuleuven/about-us",
        "date": "2026-07-12"
      }
    ],
    "updated": "2026-07-12"
  },
  {
    "id": "wageningen-ur",
    "name": "Wageningen University & Research",
    "country": "Netherlands",
    "lat": 51.9692,
    "lng": 5.6654,
    "note": "Life-sciences university + research institute, Wageningen; SDG-aligned mission with strong agri-food industry coupling",
    "scores": {
      "t1": 4.5,
      "t2": 3.7,
      "t3": 3.6,
      "t4": 2.4,
      "r1": 3.5,
      "r2": 4.8,
      "r3": 3.4,
      "r4": 2.1,
      "v1": 4.0,
      "v2": 4.6,
      "v3": 4.0,
      "v4": 2.2
    },
    "evidence": [
      {
        "signal": "Mandatory MSc internships plus extensive fieldwork across life-sciences programmes give strong practice-based experiential learning (t3).",
        "url": "https://www.wur.nl/en/education-programmes/current-students/study-abroad-and-exchange-students/incoming-students-to-wageningen-university/internships.htm",
        "date": "2026-07-12"
      },
      {
        "signal": "Dedicated Philosophy Group and courses like 'Ethics and Philosophy in Life Sciences' embed meaning/ethics teaching and support foundational inquiry (t4, r4).",
        "url": "https://www.wur.nl/en/chair-groups/cpte/philosophy",
        "date": "2026-07-12"
      },
      {
        "signal": "'Transformative Citizen Science for Sustainability' MOOC plus campus living labs and SPOTTERON partnership evidence exemplary community-engaged co-creation (v3).",
        "url": "https://www.edx.org/learn/sustainability/wageningen-university-research-transformative-citizen-science-for-sustainability",
        "date": "2026-07-12"
      },
      {
        "signal": "Strategic Plan 'Shape responsible change' 2025-2028 and planetary-health partnerships frame planetary/ethical stewardship, lifting cultural-stewardship valorization (v4, v1).",
        "url": "https://backend.wur.nl/sites/default/files/2026-03/WUR-strategic-plan-2026-UK.pdf",
        "date": "2026-07-12"
      }
    ],
    "updated": "2026-07-12"
  },
  {
    "id": "stanford",
    "name": "Stanford University",
    "country": "United States",
    "lat": 37.4275,
    "lng": -122.1697,
    "note": "Private research university, Stanford CA; record anchored on the 2023 presidential research-integrity case and the board's governance response",
    "scores": {
      "t1": 4.5,
      "t2": 3.8,
      "t3": 3.1,
      "t4": 1.8,
      "r1": 3.5,
      "r2": 5.0,
      "r3": 2.4,
      "r4": 1.5,
      "v1": 3.4,
      "v2": 4.8,
      "v3": 2.5,
      "v4": 1.5
    },
    "evidence": [
      {
        "signal": "Stanford d.school (Hasso Plattner Institute of Design) runs studio- and project-based experiential design courses and intensives, a distinctive practice-based pedagogy (t3).",
        "url": "https://dschool.stanford.edu/",
        "date": "2026-07-12"
      },
      {
        "signal": "CCARE (Center for Compassion and Altruism Research and Education) sustains contemplative/compassion science research, its 2025 Compassion Report evidencing active beyond-category inquiry (r4).",
        "url": "https://ccare.stanford.edu/",
        "date": "2026-07-12"
      },
      {
        "signal": "McCoy Family Center for Ethics in Society embeds ethics teaching and public ethical-leadership programming across the university (t4, v4).",
        "url": "https://ethicsinsociety.stanford.edu/",
        "date": "2026-07-12"
      },
      {
        "signal": "2025 d.school SGSI 'Adventures in Design' immersion for graduate students triangulates ongoing experiential-studio delivery (t3).",
        "url": "https://dschool.stanford.edu/events/sgsi-2025",
        "date": "2026-07-12"
      }
    ],
    "updated": "2026-07-12"
  },
  {
    "id": "maastricht",
    "name": "Maastricht University",
    "country": "Netherlands",
    "lat": 50.8477,
    "lng": 5.6889,
    "note": "Dutch public university (est. 1976) known for problem-based learning and small-scale education; Strategic Programme 2022-2026 'The European University of the Netherlands'; drift, epistemic and purpose dimensions single-source",
    "scores": {
      "t1": 4.5,
      "t2": 4.0,
      "t3": 5.0,
      "t4": 2.6,
      "r1": 3.5,
      "r2": 4.5,
      "r3": 2.7,
      "r4": 1.2,
      "v1": 3.4,
      "v2": 4.2,
      "v3": 3.3,
      "v4": 1.2
    },
    "evidence": [
      {
        "signal": "Problem-Based Learning is the institution's defining, university-wide pedagogy — exemplary experiential/embodied K3-Teaching",
        "url": "https://www.maastrichtuniversity.nl/pbl",
        "date": "2026-07-12"
      },
      {
        "signal": "Peer-reviewed account 'A Revolution in its Own Right: How Maastricht Reinvented PBL' independently corroborates PBL leadership (t3=5)",
        "url": "https://www.sciencedirect.com/science/article/pii/S2452301118302232",
        "date": "2026-07-12"
      },
      {
        "signal": "University College Maastricht liberal-arts core plus a dedicated Global Citizenship Education programme evidence meaning/purpose formation (K4-Teaching)",
        "url": "https://www.maastrichtuniversity.nl/education/bachelor/programmes/university-college-maastricht",
        "date": "2026-07-12"
      },
      {
        "signal": "Brightlands campuses and the Brightlands Institute for Smart Society drive spin-off knowledge transfer (v2) and living-lab community co-creation (v3)",
        "url": "https://www.maastrichtuniversity.nl/research/brightlands-institute-smart-society",
        "date": "2026-07-12"
      }
    ],
    "updated": "2026-07-12"
  },
  {
    "id": "uva-amsterdam",
    "name": "University of Amsterdam",
    "country": "Netherlands",
    "lat": 52.3684,
    "lng": 4.8898,
    "note": "Large Dutch research university; Strategic Plan 2021-2026 'Inspiring Generations'; 2024-25 campus occupations and a sensitive-partnerships advisory committee shaped recent governance; drift and epistemic dimensions single-source",
    "scores": {
      "t1": 4.5,
      "t2": 3.5,
      "t3": 2.6,
      "t4": 1.6,
      "r1": 3.5,
      "r2": 4.5,
      "r3": 3.0,
      "r4": 2.3,
      "v1": 3.7,
      "v2": 3.5,
      "v3": 2.8,
      "v4": 2.0
    },
    "evidence": [
      {
        "signal": "The Institute for Interdisciplinary Studies runs university-wide honours modules and interdisciplinary programmes, anchoring inquiry-based and cross-boundary teaching.",
        "url": "https://iis.uva.nl/en",
        "date": "2026-07-12"
      },
      {
        "signal": "Amsterdam Brain and Cognition and Pieter Roelfsema's ERC-recognised consciousness research give UvA a genuine beyond-category (consciousness science) research signal.",
        "url": "https://abc.uva.nl/",
        "date": "2026-07-12"
      },
      {
        "signal": "Cultural/ethical stewardship via the Allard Pierson museum and the AHM heritage-and-memory valorisation programme (incl. 'Artistic Knowing' arts-research) supports public humanities.",
        "url": "https://ahm.uva.nl/research/valorisation/ahm-valorisation.html",
        "date": "2026-07-12"
      },
      {
        "signal": "Sustained frontier discovery: repeated ERC Consolidator/Starting grant cohorts across UvA institutes.",
        "url": "https://www.uva.nl/shared-content/uva/en/news/news/2022/11/prestigious-erc-consolidator-grants-for-uva-researchers.html",
        "date": "2026-07-12"
      }
    ],
    "updated": "2026-07-12"
  },
  {
    "id": "aalto",
    "name": "Aalto University",
    "country": "Finland",
    "lat": 60.1863,
    "lng": 24.8285,
    "note": "Finnish foundation university formed by a 2010 three-way merger; community-co-created 'living strategy' Shaping a Sustainable Future; CoARA signatory; QS #1 in Finland; drift, epistemic, governance and purpose dimensions single-source",
    "scores": {
      "t1": 4.5,
      "t2": 3.8,
      "t3": 4.2,
      "t4": 2.0,
      "r1": 3.5,
      "r2": 4.7,
      "r3": 3.7,
      "r4": 1.5,
      "v1": 3.5,
      "v2": 4.2,
      "v3": 3.2,
      "v4": 2.0
    },
    "evidence": [
      {
        "signal": "Aalto Design Factory: cross-disciplinary studio, prototyping labs and problem-based product-development courses — an institution-defining experiential/embodied learning platform (K3 teaching)",
        "url": "https://www.aalto.fi/en/services/aalto-university-design-factory",
        "date": "2026-07-12"
      },
      {
        "signal": "Dedicated commercialisation/innovation portfolio 'turning world-class science into companies' via spin-offs and tech-transfer (K2 valorization)",
        "url": "https://www.aalto.fi/en/news/from-breakthrough-to-business-finlands-aalto-university-is-turning-world-class-science-into",
        "date": "2026-07-12"
      },
      {
        "signal": "Sustained ERC Advanced/Consolidator/Starting Grant successes confirm strong frontier-discovery research (K2 research)",
        "url": "https://www.aalto.fi/en/research-art/erc-advanced-grant-funding",
        "date": "2026-07-12"
      },
      {
        "signal": "Creative Sustainability master's and arts-and-design research integrate ecological/planetary and aesthetic meaning-making — transdisciplinary arts-research plus modest cultural/ethical stewardship (K3 research, K4 valorization)",
        "url": "https://www.aalto.fi/en/creative-sustainability",
        "date": "2026-07-12"
      }
    ],
    "updated": "2026-07-12"
  },
  {
    "id": "eth-zurich",
    "name": "ETH Zurich",
    "country": "Switzerland",
    "lat": 47.3763,
    "lng": 8.5476,
    "note": "Swiss federal technical university; multi-year Institutional Priorities 2025-2036 and a subsidiary, department-led governance culture; encroachment-resilience and attunement dimensions single-source",
    "scores": {
      "t1": 4.5,
      "t2": 3.8,
      "t3": 3.1,
      "t4": 2.0,
      "r1": 3.7,
      "r2": 5.0,
      "r3": 3.0,
      "r4": 1.8,
      "v1": 3.4,
      "v2": 5.0,
      "v3": 2.5,
      "v4": 1.7
    },
    "evidence": [
      {
        "signal": "ETH launched a record 46 spin-offs in 2025 (~CHF 540M raised), evidencing institution-defining, exemplary knowledge transfer (v2).",
        "url": "https://ethz.ch/en/news-and-events/eth-news/news/2025/01/start-up-boom-thriving.html",
        "date": "2026-07-12"
      },
      {
        "signal": "Mandatory Science in Perspective (D-GESS) breadth requirement embeds humanities, ethics and critical reflection for all degree students (t4).",
        "url": "https://gess.ethz.ch/en/studies/science-in-perspective.html",
        "date": "2026-07-12"
      },
      {
        "signal": "Collegium Helveticum transdisciplinary institute, the Turing Centre and a Consciousness Studies course support transdisciplinary (r3) and beyond-category inquiry (r4).",
        "url": "https://collegium.ethz.ch/",
        "date": "2026-07-12"
      },
      {
        "signal": "Student Project House and the Center for Project-Based Learning give students maker-space, hands-on experiential and practice-based learning (t3).",
        "url": "https://ethz.ch/en/the-eth-zurich/education/sph.html",
        "date": "2026-07-12"
      }
    ],
    "updated": "2026-07-12"
  },
  {
    "id": "groningen",
    "name": "University of Groningen",
    "country": "Netherlands",
    "lat": 53.2194,
    "lng": 6.5665,
    "note": "Dutch research university; Strategic Plan 2021-2026 plus new 2026-2031 Institutional Plan 'Creating impact together'; strong open-science and recognition-and-rewards agenda; governance-simplicity dimension single-source",
    "scores": {
      "t1": 4.5,
      "t2": 3.7,
      "t3": 3.4,
      "t4": 2.4,
      "r1": 3.7,
      "r2": 4.5,
      "r3": 3.0,
      "r4": 2.3,
      "v1": 3.8,
      "v2": 4.1,
      "v3": 3.9,
      "v4": 2.2
    },
    "evidence": [
      {
        "signal": "University College Groningen's liberal-arts-and-sciences core delivers whole-person, interdisciplinary meaning-and-purpose formation (t4).",
        "url": "https://www.rug.nl/ucg/education/",
        "date": "2026-07-12"
      },
      {
        "signal": "A full Faculty of Theology & Religious Studies (incl. Religion, Health and Wellbeing) sustains distinctive beyond-category / sacred-knowledge inquiry (r4, v4).",
        "url": "https://www.rug.nl/bachelors/religious-studies/?lang=en",
        "date": "2026-07-12"
      },
      {
        "signal": "Living Labs at Campus Fryslan pair students with local partners on societal problems, evidencing experiential learning and community co-creation (t3, v3).",
        "url": "https://www.rug.nl/news/2023/02/local-solutions-to-major-problems-at-living-labs-campus-fryslan?lang=en",
        "date": "2026-07-12"
      },
      {
        "signal": "Center of Entrepreneurship Value050 and the Campus Groningen ecosystem support spin-offs and start-and-grow programmes, strengthening knowledge transfer (v2).",
        "url": "https://campus.groningen.nl/en/entrepreneurship/start-grow/center-of-entrepreneurship-value050",
        "date": "2026-07-12"
      }
    ],
    "updated": "2026-07-12"
  },
  {
    "id": "trinity-dublin",
    "name": "Trinity College Dublin",
    "country": "Ireland",
    "lat": 53.3438,
    "lng": -6.2546,
    "note": "Ireland's oldest university; consecutive strategic plans (2020-2025 'Community and Connection', 2025-2030) rooting a pluralist education in academic freedom; independent HEA governance oversight; attunement and encroachment dimensions single-source",
    "scores": {
      "t1": 4.5,
      "t2": 3.5,
      "t3": 3.2,
      "t4": 2.7,
      "r1": 3.5,
      "r2": 4.5,
      "r3": 2.6,
      "r4": 2.4,
      "v1": 3.6,
      "v2": 4.2,
      "v3": 3.3,
      "v4": 2.3
    },
    "evidence": [
      {
        "signal": "Trinity Long Room Hub Arts & Humanities Research Institute anchors public humanities and meaning-focused scholarship, spanning beyond-category research (r4) and cultural stewardship (v4).",
        "url": "https://www.tcd.ie/trinitylongroomhub/about/",
        "date": "2026-07-12"
      },
      {
        "signal": "School of Religion, Theology & Peace Studies plus the Loyola Institute sustain a deep theology/philosophy tradition of beyond-category inquiry into meaning and the sacred (r4).",
        "url": "https://www.tcd.ie/loyola-institute/",
        "date": "2026-07-12"
      },
      {
        "signal": "Trinity spin-out ProVerum secured $80M in 2025 via Trinity Innovation, evidencing strong knowledge transfer and commercialisation (v2).",
        "url": "https://www.tcd.ie/news_events/articles/2025/trinity-spin-out-proverum/",
        "date": "2026-07-12"
      },
      {
        "signal": "Civic Engagement office (a Talloires Network member) and Trinity Access Programmes embed service-learning and community co-creation, spanning experiential teaching (t3) and engaged valorization (v3).",
        "url": "https://www.tcd.ie/civicengagement/",
        "date": "2026-07-12"
      }
    ],
    "updated": "2026-07-12"
  }
];
