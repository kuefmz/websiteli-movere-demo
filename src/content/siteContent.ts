export type Language = "it" | "en" | "es" | "fr";

export const languages: Language[] = ["it", "en", "es", "fr"];

export const languageMeta: Record<Language, { label: string; flag: string; tag: string; locale: string; path: string }> = {
  it: { label: "Italiano", flag: "🇮🇹", tag: "it", locale: "it_IT", path: "/" },
  en: { label: "English", flag: "🇬🇧", tag: "en-GB", locale: "en_GB", path: "/en/" },
  es: { label: "Español", flag: "🇪🇸", tag: "es", locale: "es_ES", path: "/es/" },
  fr: { label: "Français", flag: "🇫🇷", tag: "fr", locale: "fr_FR", path: "/fr/" }
};

const commonConditions = {
  it: [
    {
      title: "Mal di schiena, lombalgia e sciatica",
      text: "Valutazione del dolore, della mobilità e dei carichi quotidiani per costruire un recupero graduale e sostenibile."
    },
    {
      title: "Dolore al collo, cervicalgia, spalle e postura",
      text: "Trattamento delle tensioni e delle limitazioni che influenzano lavoro, riposo, postura e movimento delle spalle."
    },
    {
      title: "Ginocchio, anca, caviglia e lesioni da corsa",
      text: "Percorsi per dolore articolare, sovraccarico e ritorno progressivo alla camminata, corsa o attività sportiva."
    },
    {
      title: "Polso, gomito, mano e movimenti ripetitivi",
      text: "Supporto per sintomi legati a lavoro, sport o gesti ripetuti, con strategie per ridurre irritazione e recidive."
    },
    {
      title: "Infortuni sportivi, palestra e tensioni muscolari",
      text: "Recupero orientato alla performance, con gestione del carico e progressioni adatte al livello di attività."
    },
    {
      title: "Disturbi neurologici, incluso esiti di ictus",
      text: "Riabilitazione mirata a coordinazione, equilibrio, cammino e autonomia nella vita quotidiana."
    },
    {
      title: "Equilibrio, instabilità e rischio di caduta",
      text: "Lavoro su sicurezza, forza e controllo per muoversi con maggiore fiducia a casa e fuori."
    }
  ],
  en: [
    {
      title: "Back pain, low back pain and sciatica",
      text: "Assessment of pain, mobility and daily load to build a gradual, sustainable recovery pathway."
    },
    {
      title: "Neck pain, shoulders and posture-related issues",
      text: "Treatment for tension and restrictions that affect work, rest, posture and shoulder movement."
    },
    {
      title: "Knee, hip, ankle pain and running injuries",
      text: "Care for joint pain, overload and progressive return to walking, running or sport."
    },
    {
      title: "Wrist, elbow, hand and repetitive movement overload",
      text: "Support for symptoms linked to work, sport or repeated gestures, with strategies to reduce irritation and recurrence."
    },
    {
      title: "Sports injuries, gym-related pain and muscle tension",
      text: "Performance-oriented recovery with load management and progressions matched to your activity level."
    },
    {
      title: "Neurological conditions, including stroke recovery",
      text: "Rehabilitation focused on coordination, balance, walking and autonomy in everyday life."
    },
    {
      title: "Balance problems, instability and risk of falls",
      text: "Build strength and improve control to move with more confidence at home and outdoors."
    }
  ],
  es: [
    {
      title: "Dolor de espalda, lumbalgia y ciática",
      text: "Valoración del dolor, la movilidad y las cargas diarias para construir una recuperación gradual y sostenible."
    },
    {
      title: "Dolor cervical, hombros y alteraciones posturales",
      text: "Tratamiento de tensiones y limitaciones que afectan trabajo, descanso, postura y movimiento del hombro."
    },
    {
      title: "Rodilla, cadera, tobillo y lesiones por carrera",
      text: "Atención para dolor articular, sobrecarga y vuelta progresiva a caminar, correr o practicar deporte."
    },
    {
      title: "Muñeca, codo, mano y movimientos repetitivos",
      text: "Apoyo para síntomas ligados al trabajo, deporte o gestos repetidos, reduciendo irritación y recaídas."
    },
    {
      title: "Lesiones deportivas, gimnasio y tensión muscular",
      text: "Recuperación orientada al rendimiento, con control de carga y progresiones adaptadas al nivel de actividad."
    },
    {
      title: "Trastornos neurológicos, incluidos ictus",
      text: "Rehabilitación enfocada en coordinación, equilibrio, marcha y autonomía en la vida diaria."
    },
    {
      title: "Equilibrio, inestabilidad y riesgo de caídas",
      text: "Trabajo sobre seguridad, fuerza y control para moverse con más confianza dentro y fuera de casa."
    }
  ],
  fr: [
    {
      title: "Mal de dos, lombalgie et sciatique",
      text: "Évaluation de la douleur, de la mobilité et des charges quotidiennes pour construire une récupération progressive."
    },
    {
      title: "Douleur cervicale, épaules et posture",
      text: "Traitement des tensions et limitations qui influencent travail, repos, posture et mouvement de l'épaule."
    },
    {
      title: "Genou, hanche, cheville et blessures liées à la course",
      text: "Prise en charge de douleur articulaire, surcharge et retour progressif à la marche, course ou activité sportive."
    },
    {
      title: "Poignet, coude, main et gestes répétitifs",
      text: "Accompagnement des symptômes liés au travail, au sport ou aux gestes répétés, avec prévention des récidives."
    },
    {
      title: "Blessures sportives, salle de sport et tensions musculaires",
      text: "Récupération orientée performance, avec gestion de charge et progressions adaptées au niveau d'activité."
    },
    {
      title: "Troubles neurologiques, y compris suites d'AVC",
      text: "Rééducation centrée sur coordination, équilibre, marche et autonomie dans la vie quotidienne."
    },
    {
      title: "Équilibre, instabilité et risque de chute",
      text: "Travail sur sécurité, force et contrôle pour bouger avec plus de confiance à domicile et à l'extérieur."
    }
  ]
};

const commonTreatments = {
  it: [
    {
      id: "approach",
      title: "Approccio terapeutico",
      items: [
        {
          title: "Terapia manuale",
          text: "Tecniche mirate per ridurre dolore e rigidità, migliorare la mobilità articolare e preparare il corpo al movimento attivo."
        },
        {
          title: "Manipolazione fasciale",
          text: "Lavoro manuale mirato sulla fascia e sui tessuti molli, integrato in un percorso personalizzato di mobilità e movimento."
        },
        {
          title: "Esercizio terapeutico",
          text: "Esercizi progressivi e personalizzati per recuperare forza, controllo, equilibrio e sicurezza nei gesti quotidiani."
        },
        {
          title: "Osteopatia",
          text: "Valutazione e trattamento manuale delle relazioni tra mobilità, postura e funzione, con un approccio globale alla persona."
        }
      ]
    },
    {
      id: "rehabilitation",
      title: "Programmi di riabilitazione",
      items: [
        {
          title: "Riabilitazione post-operatoria",
          text: "Percorsi graduali dopo interventi ortopedici, con obiettivi chiari per mobilità, carico, forza e ritorno all'autonomia."
        },
        {
          title: "Riabilitazione sportiva",
          text: "Programmi per rientrare ad allenamento e sport con progressioni misurabili, gestione del carico e prevenzione delle recidive."
        },
        {
          title: "Riabilitazione neurologica",
          text: "Supporto per equilibrio, coordinazione, cammino e autonomia nelle condizioni neurologiche, inclusi esiti di ictus."
        },
        {
          title: "Fisioterapia geriatrica",
          text: "Trattamenti dedicati a mobilità, forza, sicurezza nel cammino e prevenzione delle cadute nelle persone anziane."
        }
      ]
    },
    {
      id: "independence",
      title: "Salute e autonomia",
      items: [
        {
          title: "Prevenzione e mantenimento",
          text: "Sedute e programmi per mantenere i risultati, migliorare le abitudini di movimento e ridurre il rischio di nuovi episodi."
        },
        {
          title: "Fisioterapia a domicilio",
          text: "Assistenza fisioterapica quando spostarsi è difficile, con obiettivi pratici per recupero, autonomia e qualità della vita."
        }
      ]
    }
  ],
  en: [
    {
      id: "approach",
      title: "Therapeutic approach",
      items: [
        {
          title: "Manual therapy",
          text: "Targeted hands-on techniques to reduce pain and stiffness, improve joint mobility and prepare the body for active movement."
        },
        {
          title: "Fascial Manipulation",
          text: "Targeted manual work on the fascia and surrounding soft tissues as part of a personalised movement and mobility plan."
        },
        {
          title: "Therapeutic exercise",
          text: "Progressive, personalised exercises to rebuild strength, control, balance and confidence in everyday movement."
        },
        {
          title: "Osteopathy",
          text: "Manual assessment and treatment of mobility, posture and function, with a whole-person clinical perspective."
        }
      ]
    },
    {
      id: "rehabilitation",
      title: "Rehabilitation programmes",
      items: [
        {
          title: "Post-operative rehabilitation",
          text: "Step-by-step recovery after orthopaedic surgery, with clear goals for mobility, loading, strength and independence."
        },
        {
          title: "Sports rehabilitation",
          text: "Return-to-training and return-to-sport programmes with measurable progressions, load management and recurrence prevention."
        },
        {
          title: "Neurological rehabilitation",
          text: "Support for balance, coordination, walking and autonomy in neurological conditions, including stroke recovery."
        },
        {
          title: "Geriatric physiotherapy",
          text: "Care focused on mobility, strength, walking safely and preventing falls in older adults."
        }
      ]
    },
    {
      id: "independence",
      title: "Health and independence",
      items: [
        {
          title: "Prevention and maintenance",
          text: "Sessions and programmes to maintain results, improve movement habits and reduce the risk of recurring symptoms."
        },
        {
          title: "Home physiotherapy",
          text: "Physiotherapy support when travel is difficult, with practical goals for recovery, autonomy and quality of life."
        }
      ]
    }
  ],
  es: [
    {
      id: "approach",
      title: "Enfoque terapéutico",
      items: [
        {
          title: "Terapia manual",
          text: "Técnicas específicas para reducir dolor y rigidez, mejorar la movilidad articular y preparar el cuerpo para el movimiento activo."
        },
        {
          title: "Manipulación fascial",
          text: "Trabajo manual específico sobre la fascia y los tejidos blandos, integrado en un plan personalizado de movilidad y movimiento."
        },
        {
          title: "Ejercicio terapéutico",
          text: "Ejercicios progresivos y personalizados para recuperar fuerza, control, equilibrio y seguridad en la vida diaria."
        },
        {
          title: "Osteopatía",
          text: "Evaluación y tratamiento manual de movilidad, postura y función, con una visión clínica global de la persona."
        }
      ]
    },
    {
      id: "rehabilitation",
      title: "Programas de rehabilitación",
      items: [
        {
          title: "Rehabilitación postoperatoria",
          text: "Recuperación gradual tras cirugía ortopédica, con objetivos claros de movilidad, carga, fuerza y autonomía."
        },
        {
          title: "Rehabilitación deportiva",
          text: "Programas para volver al entrenamiento y al deporte con progresiones medibles, control de carga y prevención de recaídas."
        },
        {
          title: "Rehabilitación neurológica",
          text: "Apoyo para equilibrio, coordinación, marcha y autonomía en condiciones neurológicas, incluidos ictus."
        },
        {
          title: "Fisioterapia geriátrica",
          text: "Tratamientos centrados en movilidad, fuerza, seguridad al caminar y prevención de caídas en personas mayores."
        }
      ]
    },
    {
      id: "independence",
      title: "Salud y autonomía",
      items: [
        {
          title: "Prevención y mantenimiento",
          text: "Sesiones y programas para mantener resultados, mejorar hábitos de movimiento y reducir el riesgo de nuevos episodios."
        },
        {
          title: "Fisioterapia a domicilio",
          text: "Atención fisioterapéutica cuando desplazarse es difícil, con objetivos prácticos de recuperación, autonomía y calidad de vida."
        }
      ]
    }
  ],
  fr: [
    {
      id: "approach",
      title: "Approche thérapeutique",
      items: [
        {
          title: "Thérapie manuelle",
          text: "Techniques ciblées pour réduire douleur et raideur, améliorer la mobilité articulaire et préparer le corps au mouvement actif."
        },
        {
          title: "Manipulation fasciale",
          text: "Travail manuel ciblé sur le fascia et les tissus mous, intégré à un parcours personnalisé de mobilité et de mouvement."
        },
        {
          title: "Exercice thérapeutique",
          text: "Exercices progressifs et personnalisés pour retrouver force, contrôle, équilibre et confiance dans les gestes quotidiens."
        },
        {
          title: "Ostéopathie",
          text: "Évaluation et traitement manuel de la mobilité, de la posture et de la fonction, avec une approche globale de la personne."
        }
      ]
    },
    {
      id: "rehabilitation",
      title: "Programmes de rééducation",
      items: [
        {
          title: "Rééducation post-opératoire",
          text: "Récupération graduelle après chirurgie orthopédique, avec objectifs clairs de mobilité, charge, force et autonomie."
        },
        {
          title: "Rééducation sportive",
          text: "Programmes de retour à l'entraînement et au sport avec progressions mesurables, gestion de charge et prévention des récidives."
        },
        {
          title: "Rééducation neurologique",
          text: "Accompagnement de l'équilibre, de la coordination, de la marche et de l'autonomie, y compris après AVC."
        },
        {
          title: "Physiothérapie gériatrique",
          text: "Soins centrés sur mobilité, force, sécurité à la marche et prévention des chutes chez les personnes âgées."
        }
      ]
    },
    {
      id: "independence",
      title: "Santé et autonomie",
      items: [
        {
          title: "Prévention et entretien",
          text: "Séances et programmes pour maintenir les résultats, améliorer les habitudes de mouvement et limiter les récidives."
        },
        {
          title: "Physiothérapie à domicile",
          text: "Physiothérapie lorsque se déplacer est difficile, avec des objectifs concrets de récupération, autonomie et qualité de vie."
        }
      ]
    }
  ]
};

export const siteContent = {
  it: {
    seo: {
      title: "MOVERE | Fisioterapia e Osteopatia",
      description:
        "MOVERE offre fisioterapia, osteopatia e riabilitazione personalizzata per dolore, postura, sport, neurologia e trattamenti a domicilio.",
      keywords:
        "fisioterapia, osteopatia, riabilitazione sportiva, mal di schiena, cervicalgia, sciatica, terapia manuale, fisioterapia geriatrica"
    },
    nav: {
      home: "Home",
      conditions: "Patologie e disturbi",
      treatments: "Trattamenti",
      about: "Chi sono",
      locations: "Sedi"
    },
    accessibility: {
      skip: "Vai al contenuto principale",
      navigation: "Navigazione principale",
      menu: "Menu di navigazione",
      benefits: "Vantaggi",
      qualifications: "Qualifiche"
    },
    cta: {
      appointment: "Appuntamento",
      treatments: "Vedi trattamenti"
    },
    hero: {
      eyebrow: "MOVERE",
      title: "Movere",
      tagline: "movimento è vita",
      service: "Fisioterapia e Osteopatia",
      serviceLocation: "a Firenze",
      serviceIntro: "Percorsi personalizzati per ridurre il dolore, recuperare la mobilità, tornare alle attività che ami e migliorare la qualità della vita.",
      imageAlt: "Jamal assiste una paziente durante uno squat in palestra",
      note: "Prima visita accurata, spiegazioni chiare e un piano di lavoro concreto."
    },
    trust: ["Percorsi su misura", "Fisioterapia e Osteopatia", "Sport, postura, riabilitazione", "Trattamenti a domicilio"],
    conditions: {
      eyebrow: "Patologie e disturbi",
      title: "Dal dolore quotidiano al recupero sportivo: individuiamo cosa limita il movimento.",
      intro:
        "Il punto di partenza è capire la causa del problema, non solo il punto in cui senti dolore. La valutazione considera sintomi, mobilità, forza, postura, abitudini e richieste della tua vita quotidiana.",
      items: commonConditions.it
    },
    treatments: {
      eyebrow: "Trattamenti",
      title: "Trattamenti mirati, progressivi e facili da seguire.",
      intro:
        "Ogni piano combina le tecniche più adatte alla tua situazione: terapia manuale, osteopatia, esercizio terapeutico, educazione al movimento e strategie di prevenzione.",
      groups: commonTreatments.it
    },
    about: {
      eyebrow: "Chi sono",
      title: "Jamal Alzaidy",
      subtitle: "Fisioterapista e Osteopata",
      intro: "Un approccio clinico e umano per recuperare autonomia, movimento e qualità di vita.",
      credentials: [
        { degree: "Laurea in Fisioterapia", university: "Università degli Studi di Firenze", location: "Firenze, Italia" },
        { degree: "MSc in Osteopatia", university: "University College of Osteopathy", location: "Londra, Regno Unito" },
        { degree: "Master in Neuroriabilitazione", university: "Universidad Pablo de Olavide", location: "Siviglia, Spagna" }
      ],
      body: [
        "Sono Jamal, fisioterapista ed osteopata. Accompagno ogni persona nel recupero della **funzionalità** e del **benessere** con trattamenti personalizzati, basati sulle più recenti evidenze scientifiche e su un ascolto attento delle **esigenze individuali**.",
        "Ho lavorato sia in ambito ospedaliero sia ambulatoriale, seguendo pazienti con bisogni diversi e spesso complessi: riabilitazione post-operatoria e sportiva, disturbi neurologici, patologie dell'età geriatrica e percorsi di **recupero funzionale**.",
        "Ogni percorso viene costruito con **obiettivi condivisi**, integrando terapia manuale, manipolazione fasciale, esercizio terapeutico e **collaborazione** con altri professionisti sanitari quando serve."
      ],
      points: [
        {
          label: "Esperienza",
          title: "Ospedale e ambulatorio",
          text: "Percorsi per casi semplici e complessi, dal dolore quotidiano alla riabilitazione post-operatoria."
        },
        {
          label: "Specializzazione",
          title: "Neuro-riabilitazione",
          text: "Valutazione e trattamento dei disturbi neurologici con programmi progressivi e personalizzati."
        },
        {
          label: "Accoglienza",
          title: "Cinque lingue",
          text: "Assistenza in italiano, inglese, francese, spagnolo e tedesco per una comunicazione chiara e inclusiva."
        }
      ]
    },
    locations: {
      eyebrow: "Sedi",
      title: "Trattamenti in studio e a domicilio",
      text: "Puoi prenotare un trattamento in una delle due sedi di Firenze oppure concordare una visita a domicilio.",
      highlights: ["Trattamenti in studio", "Percorsi per sportivi, lavoro e vita quotidiana", "Visite a domicilio"],
      medicalOffice: "Studio medico",
      mapTitle: "Mappa interattiva di Google",
      openMap: "Apri in Google Maps",
      directions: "Indicazioni stradali"
    },
    appointment: {
      message: "Buongiorno Jamal, vorrei prenotare un appuntamento presso MOVERE. Potresti indicarmi le tue disponibilità? Grazie!",
      eyebrow: "Prenota",
      title: "Raccontaci cosa vuoi migliorare e prenota una valutazione.",
      text:
        "Scrivi o chiama per richiedere un appuntamento. Ti aiuteremo a capire il passo più adatto: prima valutazione, trattamento, riabilitazione o percorso di prevenzione.",
      fields: ["Dolore, infortunio o obiettivo", "Da quanto tempo è presente", "Sport, lavoro o necessità specifiche"]
    },
    footer: {
      contact: "Contatti",
      legal: "Privacy e note legali",
      language: "Lingua",
      navigation: "Navigazione"
    }
  },
  en: {
    seo: {
      title: "MOVERE | Physiotherapy and Osteopathy",
      description:
        "MOVERE provides personalised physiotherapy, osteopathy and rehabilitation for pain, posture, sport and neurological recovery, with home visits available.",
      keywords:
        "physiotherapy, osteopathy, sports rehabilitation, back pain, neck pain, sciatica, manual therapy, geriatric physiotherapy"
    },
    nav: {
      home: "Home",
      conditions: "Conditions",
      treatments: "Treatments",
      about: "About",
      locations: "Locations"
    },
    accessibility: {
      skip: "Skip to main content",
      navigation: "Main navigation",
      menu: "Navigation menu",
      benefits: "Benefits",
      qualifications: "Qualifications"
    },
    cta: {
      appointment: "Appointment",
      treatments: "View treatments"
    },
    hero: {
      eyebrow: "MOVERE",
      title: "Movere",
      tagline: "movement is life",
      service: "Physiotherapy and Osteopathy",
      serviceLocation: "in Florence",
      serviceIntro: "Personalised treatment plans to reduce pain, restore mobility, return to the activities you love and improve your quality of life.",
      imageAlt: "Jamal supports a patient during a squat in the gym",
      note: "A thorough initial assessment, clear explanations and a practical treatment plan."
    },
    trust: ["Tailored care pathways", "Physiotherapy and Osteopathy", "Rehabilitation and prevention", "Home visits available"],
    conditions: {
      eyebrow: "Conditions",
      title: "From daily pain to sports recovery: we identify what limits your movement.",
      intro:
        "The starting point is understanding the cause of the problem, not only where you feel pain. Assessment considers symptoms, mobility, strength, posture, habits and the demands of your everyday life.",
      items: commonConditions.en
    },
    treatments: {
      eyebrow: "Treatments",
      title: "Targeted, progressive treatments that are easy to follow.",
      intro:
        "Each plan combines the most appropriate tools for your situation: manual therapy, osteopathy, therapeutic exercise, movement education and prevention strategies.",
      groups: commonTreatments.en
    },
    about: {
      eyebrow: "About",
      title: "Jamal Alzaidy",
      subtitle: "Physiotherapist and Osteopath",
      intro: "A clinical, human approach to restore autonomy, movement and quality of life.",
      credentials: [
        { degree: "BSc in Physiotherapy", university: "University of Florence", location: "Florence, Italy" },
        { degree: "MSc in Osteopathy", university: "University College of Osteopathy", location: "London, United Kingdom" },
        { degree: "Master’s in Neurorehabilitation", university: "Pablo de Olavide University", location: "Seville, Spain" }
      ],
      body: [
        "I am Jamal, a physiotherapist and osteopath. I help each person regain **function** and **wellbeing** through personalised treatments based on the latest scientific evidence and careful attention to **individual needs**.",
        "I have worked in both hospital and outpatient settings, caring for patients with varied and often complex needs: post-operative and sports rehabilitation, neurological disorders, geriatric conditions and programmes for **functional recovery**.",
        "Each course of treatment is built around **shared goals**, combining manual therapy, fascial manipulation, therapeutic exercise and **collaboration** with other healthcare professionals when needed."
      ],
      points: [
        {
          label: "Experience",
          title: "Hospital and outpatient care",
          text: "Support for simple and complex cases, from daily pain to post-operative rehabilitation."
        },
        {
          label: "Specialisation",
          title: "Neuro-rehabilitation",
          text: "Assessment and treatment of neurological disorders with progressive, personalised programmes."
        },
        {
          label: "Communication",
          title: "Five languages",
          text: "Care in Italian, English, French, Spanish and German for clear, inclusive communication."
        }
      ]
    },
    locations: {
      eyebrow: "Locations",
      title: "In-Studio Treatments & Home Visits",
      text: "Book an appointment at either of the two Florence studios or arrange a home visit.",
      highlights: ["In-studio treatments", "Care for sport, work and everyday life", "Home visits"],
      medicalOffice: "Medical practice",
      mapTitle: "Interactive Google Map",
      openMap: "Open in Google Maps",
      directions: "Get directions"
    },
    appointment: {
      message: "Hello Jamal, I would like to book an appointment at MOVERE. Could you please let me know your availability? Thank you.",
      eyebrow: "Appointment",
      title: "Tell us what you want to improve and book an assessment.",
      text:
        "Write or call to request an appointment. We will help you understand the right next step: first assessment, treatment, rehabilitation or prevention pathway.",
      fields: ["Pain, injury or goal", "How long it has been present", "Sport, work or specific needs"]
    },
    footer: {
      contact: "Contact",
      legal: "Privacy and legal notes",
      language: "Language",
      navigation: "Navigation"
    }
  },
  es: {
    seo: {
      title: "MOVERE | Fisioterapia y Osteopatía",
      description:
        "MOVERE ofrece fisioterapia, osteopatía y rehabilitación personalizada para el dolor, la postura, el deporte, la recuperación neurológica y la atención a domicilio.",
      keywords:
        "fisioterapia, osteopatía, rehabilitación deportiva, dolor de espalda, cervicalgia, ciática, terapia manual, fisioterapia geriátrica"
    },
    nav: {
      home: "Inicio",
      conditions: "Patologías y molestias",
      treatments: "Tratamientos",
      about: "Quién soy",
      locations: "Sedes"
    },
    accessibility: {
      skip: "Saltar al contenido principal",
      navigation: "Navegación principal",
      menu: "Menú de navegación",
      benefits: "Ventajas",
      qualifications: "Titulaciones"
    },
    cta: {
      appointment: "Cita",
      treatments: "Ver tratamientos"
    },
    hero: {
      eyebrow: "MOVERE",
      title: "Movere",
      tagline: "movimiento es vida",
      service: "Fisioterapia y Osteopatía",
      serviceLocation: "en Florencia",
      serviceIntro: "Planes de tratamiento personalizados para reducir el dolor, recuperar la movilidad, volver a las actividades que te gustan y mejorar tu calidad de vida.",
      imageAlt: "Jamal ayuda a una paciente a hacer una sentadilla en el gimnasio",
      note: "Primera valoración precisa, explicaciones claras y un plan de trabajo concreto."
    },
    trust: ["Procesos a medida", "Fisioterapia y Osteopatía", "Rehabilitación y prevención", "Tratamientos a domicilio"],
    conditions: {
      eyebrow: "Patologías y molestias",
      title: "Del dolor diario a la recuperación deportiva: identificamos qué limita tu movimiento.",
      intro:
        "El punto de partida es entender la causa del problema, no solo dónde duele. La valoración considera síntomas, movilidad, fuerza, postura, hábitos y las exigencias de tu vida diaria.",
      items: commonConditions.es
    },
    treatments: {
      eyebrow: "Tratamientos",
      title: "Tratamientos específicos, progresivos y fáciles de seguir.",
      intro:
        "Cada plan combina las herramientas más adecuadas para tu situación: terapia manual, osteopatía, ejercicio terapéutico, educación del movimiento y estrategias de prevención.",
      groups: commonTreatments.es
    },
    about: {
      eyebrow: "Quién soy",
      title: "Jamal Alzaidy",
      subtitle: "Fisioterapeuta y Osteópata",
      intro: "Un enfoque clínico y humano para recuperar autonomía, movimiento y calidad de vida.",
      credentials: [
        { degree: "Grado en Fisioterapia", university: "Universidad de Florencia", location: "Florencia, Italia" },
        { degree: "MSc en Osteopatía", university: "University College of Osteopathy", location: "Londres, Reino Unido" },
        { degree: "Máster en Neurorrehabilitación", university: "Universidad Pablo de Olavide", location: "Sevilla, España" }
      ],
      body: [
        "Soy Jamal, fisioterapeuta y osteópata. Acompaño a cada persona en la recuperación de la **funcionalidad** y el **bienestar** con tratamientos personalizados, basados en la evidencia científica más reciente y en una escucha atenta de las **necesidades individuales**.",
        "He trabajado tanto en el ámbito hospitalario como en el ambulatorio, atendiendo a pacientes con necesidades diversas y a menudo complejas: rehabilitación postoperatoria y deportiva, trastornos neurológicos, patologías geriátricas y programas de **recuperación funcional**.",
        "Cada proceso se construye con **objetivos compartidos**, integrando terapia manual, manipulación fascial, ejercicio terapéutico y **colaboración** con otros profesionales sanitarios cuando es necesario."
      ],
      points: [
        {
          label: "Experiencia",
          title: "Hospital y consulta",
          text: "Procesos para casos simples y complejos, desde el dolor cotidiano hasta la rehabilitación postoperatoria."
        },
        {
          label: "Especialización",
          title: "Neuro-rehabilitación",
          text: "Valoración y tratamiento de trastornos neurológicos con programas progresivos y personalizados."
        },
        {
          label: "Comunicación",
          title: "Cinco idiomas",
          text: "Atención en italiano, inglés, francés, español y alemán para una comunicación clara e inclusiva."
        }
      ]
    },
    locations: {
      eyebrow: "Sedes",
      title: "Tratamientos en consulta y visitas a domicilio",
      text: "Puedes pedir cita en una de las dos consultas de Florencia o concertar una visita a domicilio.",
      highlights: ["Tratamientos en consulta", "Atención para el deporte, el trabajo y la vida diaria", "Visitas a domicilio"],
      medicalOffice: "Consulta médica",
      mapTitle: "Mapa interactivo de Google",
      openMap: "Abrir en Google Maps",
      directions: "Cómo llegar"
    },
    appointment: {
      message: "Buenos días, Jamal. Me gustaría reservar una cita en MOVERE. ¿Podrías decirme qué horarios tienes disponibles? ¡Gracias!",
      eyebrow: "Cita",
      title: "Cuéntanos qué quieres mejorar y reserva una valoración.",
      text:
        "Escribe o llama para solicitar una cita. Te ayudaremos a definir el siguiente paso: primera valoración, tratamiento, rehabilitación o prevención.",
      fields: ["Dolor, lesión u objetivo", "Desde cuándo está presente", "Deporte, trabajo o necesidades específicas"]
    },
    footer: {
      contact: "Contacto",
      legal: "Privacidad y notas legales",
      language: "Idioma",
      navigation: "Navegación"
    }
  },
  fr: {
    seo: {
      title: "MOVERE | Physiothérapie et Ostéopathie",
      description:
        "MOVERE propose des soins personnalisés en physiothérapie, ostéopathie et rééducation pour la douleur, la posture, le sport et les troubles neurologiques, ainsi que des soins à domicile.",
      keywords:
        "physiothérapie, ostéopathie, rééducation sportive, mal de dos, cervicalgie, sciatique, thérapie manuelle, physiothérapie gériatrique"
    },
    nav: {
      home: "Accueil",
      conditions: "Pathologies et troubles",
      treatments: "Traitements",
      about: "À propos",
      locations: "Lieux"
    },
    accessibility: {
      skip: "Aller au contenu principal",
      navigation: "Navigation principale",
      menu: "Menu de navigation",
      benefits: "Avantages",
      qualifications: "Qualifications"
    },
    cta: {
      appointment: "Rendez-vous",
      treatments: "Voir les traitements"
    },
    hero: {
      eyebrow: "MOVERE",
      title: "Movere",
      tagline: "le mouvement est la vie",
      service: "Physiothérapie et Ostéopathie",
      serviceLocation: "à Florence",
      serviceIntro: "Des parcours de soins personnalisés pour réduire la douleur, retrouver votre mobilité, reprendre les activités que vous aimez et améliorer votre qualité de vie.",
      imageAlt: "Jamal accompagne une patiente lors d’un squat en salle de sport",
      note: "Première évaluation attentive, explications claires et plan de travail concret."
    },
    trust: ["Parcours sur mesure", "Physiothérapie et Ostéopathie", "Rééducation et prévention", "Soins à domicile disponibles"],
    conditions: {
      eyebrow: "Pathologies et troubles",
      title: "De la douleur quotidienne au retour au sport : nous identifions ce qui limite le mouvement.",
      intro:
        "Le point de départ consiste à comprendre la cause du problème, pas seulement l'endroit où la douleur apparaît. L'évaluation considère symptômes, mobilité, force, posture, habitudes et exigences du quotidien.",
      items: commonConditions.fr
    },
    treatments: {
      eyebrow: "Traitements",
      title: "Traitements ciblés, progressifs et faciles à suivre.",
      intro:
        "Chaque plan associe les outils les plus adaptés : thérapie manuelle, ostéopathie, exercice thérapeutique, éducation au mouvement et stratégies de prévention.",
      groups: commonTreatments.fr
    },
    about: {
      eyebrow: "À propos",
      title: "Jamal Alzaidy",
      subtitle: "Physiothérapeute et Ostéopathe",
      intro: "Une approche clinique et humaine pour retrouver autonomie, mouvement et qualité de vie.",
      credentials: [
        { degree: "BSc en Physiothérapie", university: "Université de Florence", location: "Florence, Italie" },
        { degree: "MSc en Ostéopathie", university: "University College of Osteopathy", location: "Londres, Royaume-Uni" },
        { degree: "Master en Neurorééducation", university: "Université Pablo de Olavide", location: "Séville, Espagne" }
      ],
      body: [
        "Je suis Jamal, physiothérapeute et ostéopathe. J'accompagne chaque personne dans le rétablissement de ses **capacités fonctionnelles** et de son **bien-être** grâce à des traitements personnalisés, fondés sur les données scientifiques les plus récentes et une écoute attentive des **besoins individuels**.",
        "J'ai travaillé à la fois en milieu hospitalier et en consultation ambulatoire, auprès de patients aux besoins variés et souvent complexes : rééducation post-opératoire et sportive, troubles neurologiques, pathologies gériatriques et parcours de **récupération fonctionnelle**.",
        "Chaque parcours se construit autour d'**objectifs partagés**, en associant thérapie manuelle, manipulation fasciale, exercice thérapeutique et **collaboration** avec d'autres professionnels de santé lorsque c'est nécessaire."
      ],
      points: [
        {
          label: "Expérience",
          title: "Hôpital et cabinet",
          text: "Parcours pour situations simples ou complexes, de la douleur quotidienne à la rééducation post-opératoire."
        },
        {
          label: "Spécialisation",
          title: "Neuro-rééducation",
          text: "Évaluation et traitement des troubles neurologiques avec des programmes progressifs et personnalisés."
        },
        {
          label: "Communication",
          title: "Cinq langues",
          text: "Accompagnement en italien, anglais, français, espagnol et allemand pour une communication claire et inclusive."
        }
      ]
    },
    locations: {
      eyebrow: "Lieux",
      title: "Soins en cabinet et visites à domicile",
      text: "Vous pouvez prendre rendez-vous dans l’un des deux cabinets à Florence ou organiser une visite à domicile.",
      highlights: ["Soins en cabinet", "Soins pour le sport, le travail et le quotidien", "Visites à domicile"],
      medicalOffice: "Cabinet médical",
      mapTitle: "Carte Google interactive",
      openMap: "Ouvrir dans Google Maps",
      directions: "Itinéraire"
    },
    appointment: {
      message: "Bonjour Jamal, je souhaiterais prendre rendez-vous chez MOVERE. Pourriez-vous m’indiquer vos disponibilités ? Merci !",
      eyebrow: "Rendez-vous",
      title: "Dites-nous ce que vous souhaitez améliorer et réservez une évaluation.",
      text:
        "Écrivez ou appelez pour demander un rendez-vous. Nous vous aiderons à définir la suite : première évaluation, traitement, rééducation ou prévention.",
      fields: ["Douleur, blessure ou objectif", "Depuis combien de temps", "Sport, travail ou besoins spécifiques"]
    },
    footer: {
      contact: "Contact",
      legal: "Confidentialité et mentions légales",
      language: "Langue",
      navigation: "Navigation"
    }
  }
} as const;
