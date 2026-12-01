(function () {
  "use strict";

  // Paste the Apps Script web app URL here after deploying form-backend/Code.gs.
  // It ends with /exec. Leave this empty until then: the form shows a
  // not-connected message instead of sending.
  // The inbox address is not stored in this file.
  var FORM_ENDPOINT = "";
  // Optional. Sent only when the script property SHARED_SECRET is set to the same value.
  var FORM_TOKEN = "";
  var MAX_BYTES = 18 * 1024 * 1024;
  var MAX_FILES = 10;

  var KEY = "jb-lang";
  var LANGS = { en: "en", fr: "fr", es: "es", zh: "zh-Hans", "zh-Hans": "zh-Hans", "zh-CN": "zh-Hans" };
  var NAMES = { en: "English", fr: "Français", es: "Español", zh: "中文" };
  var LOCALES = { en: "en_US", fr: "fr_FR", es: "es_ES", zh: "zh_CN" };

  var I18N = {
    en: {
      "meta.title": "Jonathan Bijaoui",
      "meta.description": "Personal site of Jonathan Bijaoui.",
      "skip": "Skip to content",
      "nav.open": "Open menu",
      "nav.close": "Close menu",
      "nav.label": "Main",
      "nav.omun": "Omun",
      "nav.creative": "Creative",
      "nav.cv": "CV",
      "nav.contact": "Contact",
      "icon.nav": "Menu",
      "icon.home": "Home",
      "icon.omun": "Omun",
      "icon.creative": "Creative",
      "icon.cv": "CV",
      "icon.contact": "Contact",
      "lang.label": "Choose language",
      "footer.note": "Personal site",
      "legal.privacy": "Privacy",
      "nav.newTab": "Opens in a new tab",
      "creative.title": "Creative — Jonathan Bijaoui",
      "creative.description": "Visual work by Jonathan Bijaoui.",
      "creative.heading": "Creative",
      "creative.intro": "Visual work.",
      "creative.arts": "Arts",
      "creative.artsText": "Drawings, paintings, sculptures, and other work.",
      "creative.photography": "Photography",
      "creative.photoText": "Photographs.",
      "arts.title": "Arts — Jonathan Bijaoui",
      "arts.description": "Paintings, drawings, digital drawings, and sculptures by Jonathan Bijaoui.",
      "arts.heading": "Arts",
      "photography.title": "Photography — Jonathan Bijaoui",
      "photography.description": "Photographs by Jonathan Bijaoui.",
      "photography.heading": "Photography",
      "creative.filters": "Filters",
      "creative.filterAll": "All",
      "creative.drawings": "Drawings",
      "creative.paintings": "Paintings",
      "creative.sculptures": "Sculptures",
      "creative.digital": "Digital drawings",
      "creative.stage": "Stage {n} of {m}",
      "creative.sections": "Artwork sections",
      "creative.other": "Other",
      "creative.empty": "Work will be added here",
      "creative.instagram": "See more on Instagram",
      "creative.close": "Close",
      "creative.prev": "Previous",
      "creative.next": "Next",
      "creative.work": "Work",
      "cv.title": "CV — Jonathan Bijaoui",
      "cv.description": "Curriculum vitae of Jonathan Bijaoui.",
      "cv.portraitAlt": "Portrait of Jonathan Bijaoui",
      "cv.citizen": "French/EU citizen - Spanish NIE - Barcelona",
      "cv.background": "International background and experience (Asia - Europe - Canada)",
      "cv.touch": "Get in touch",
      "cv.download": "Download PDF",
      "cv.proficiency": "Proficiency",
      "cv.tools": "Adobe Suite (InDesign, Photoshop, Illustrator) - AI tools: Grok, Gemini, Cursor - Quick to learn new CRM/ERP systems.",
      "cv.p1": "Professional Communication",
      "cv.p2": "Web Design / UI / UX",
      "cv.p3": "CRM UI / UX",
      "cv.p4": "Project Management",
      "cv.p5": "International Risk Management",
      "cv.p6": "IT integration and scaling",
      "cv.p7": "Bilingual English / French",
      "cv.p8": "Conversational Spanish",
      "cv.p9": "Multicultural background",
      "cv.experience": "Experience",
      "cv.management": "Management",
      "cv.clientService": "Client Service",
      "cv.m1role": "OTC Specialist & UX/UI Consultant",
      "cv.m1detail": "In-house CRM (Activewhere) development and deployment",
      "cv.m2role": "Project Manager",
      "cv.m2detail": "Creation and builds of Art Gallery, Paris",
      "cv.m3org": "House renovation",
      "cv.m3role": "Project Manager",
      "cv.m3detail": "Interior design, landscaping & builds, Paris",
      "cv.m4role": "Digital Transition Consultant",
      "cv.m4detail": "Tourism, Austria",
      "cv.m5role": "Assistant COO",
      "cv.m5detail": "Risk Management Consultancy, Asia",
      "cv.m6role": "CRM Consultant",
      "cv.m6detail": "Pharmaceuticals, Malaysia",
      "cv.m7role": "Consultant",
      "cv.m7detail": "Security films for glass, Malaysia",
      "cv.c1role": "Moderator",
      "cv.c1detail": "Content moderation, Barcelona",
      "cv.c2role": "Client Services",
      "cv.c2detail": "Call Center, Barcelona",
      "cv.c3role": "Assistant Manager",
      "cv.c3detail": "Restaurant chain, Paris",
      "cv.c4role": "Service",
      "cv.c4detail": "American Restaurant, Paris",
      "cv.c5role": "Service",
      "cv.c5detail": "Italian Restaurant, Montreal",
      "cv.education": "Education",
      "cv.e1": "RMIT Bachelor's Communication (Minor Marketing Strategy, Vietnam/Australia, 2015)",
      "cv.e2": "McGill Bachelor's Business Commerce (Minor Project Management, Canada, 2010)",
      "cv.e3": "Open University Marketing Management 2013",
      "cv.e4": "IELTS International English Proficiency, France, 2008",
      "cv.e5": "Gobelins l'école de l'image, Graphics Industry, France, 2011",
      "cv.e6": "French Scientific Baccalaureate with distinction, France, 2007",
      "cv.skills": "Skills",
      "cv.interpersonal": "Interpersonal",
      "cv.social": "Social (Spontaneous, Curious, Listener)",
      "cv.professional": "Professional (Adaptable, Rigorous, Quick Learner)",
      "cv.organised": "Organised (Punctuality, Planning, Reactivity)",
      "cv.creativeGroup": "Creative",
      "cv.artsSkill": "Arts (Fine Arts, Digital, Music)",
      "cv.designSkill": "Design (Multimedia, Architecture, Branding)",
      "cv.entrepreneur": "Entrepreneur (Communication, Projects, Creative process)",
      "cv.active": "Active",
      "cv.martial": "Martial Arts (Self-defense, Self-management, Respect)",
      "cv.sports": "Sports (Player, Assistant Coach, Coach)",
      "cv.interests": "Interests (Chess, Space, Technology)",
"privacy.title": "Privacy policy — Jonathan Bijaoui",
      "privacy.description": "How this personal site handles the contact form, hosting, and language preference.",
      "privacy.heading": "Privacy policy",
      "notfound.title": "Page not found — Jonathan Bijaoui",
      "notfound.description": "This page does not exist.",
      "notfound.heading": "Page not found",
      "notfound.text": "This page does not exist or has moved.",
      "notfound.home": "Back to the homepage",
      "form.title": "Contact",
      "form.close": "Close",
      "form.name": "Name",
      "form.surname": "Surname",
      "form.email": "Email",
      "form.phone": "Phone",
      "form.optional": "optional",
      "form.message": "Message",
      "form.attach": "Attach files",
      "form.fileList": "Attached files",
      "form.remove": "Remove",
      "form.removeNamed": "Remove {name}",
      "form.total": "Total: {size} / 18 MB",
      "form.consentBefore": "I agree that my information may be used to answer this message, as described in the ",
      "form.privacy": "privacy policy",
      "form.consentAfter": ".",
      "form.notice": "The purpose is to answer your message. The legal basis is your consent. This site stores nothing: the message and files are sent by email and kept only as long as needed to reply, then deleted. To ask about your information (access, correction, deletion, and so on), use this form. You can also contact your local data protection authority.",
      "form.noticeAge": "If you are under 16, use this form only with permission from a parent or guardian.",
      "form.noticeSensitive": "Do not send sensitive information, or photos or videos of other people, without their permission.",
      "form.noticePolicy": "Privacy policy",
      "form.send": "Send",
      "form.sending": "Sending…",
      "form.success": "Message sent. Thank you.",
      "form.error": "Could not send. Please try again.",
      "form.wait": "Wait a few seconds, then send it again.",
      "form.rate": "Several messages were sent in a row. Please try again later.",
      "form.busy": "It cannot be sent right now. Please try again later.",
      "form.size": "The files are over 18 MB in total. For a larger video, send a link in the message.",
      "form.tooLarge": "The files are too large for email. Send a link in the message.",
      "form.type": "Only images, videos and PDFs are accepted.",
      "form.count": "You can attach up to 10 files.",
      "form.invalid": "Check the fields and try again.",
      "form.unconfigured": "The contact form is not connected yet."
    },
    fr: {
      "meta.title": "Jonathan Bijaoui",
      "meta.description": "Site personnel de Jonathan Bijaoui.",
      "skip": "Aller au contenu",
      "nav.open": "Ouvrir le menu",
      "nav.close": "Fermer le menu",
      "nav.label": "Principal",
      "nav.omun": "Omun",
      "nav.creative": "Création",
      "nav.cv": "CV",
      "nav.contact": "Contact",
      "icon.nav": "Menu",
      "icon.home": "Accueil",
      "icon.omun": "Omun",
      "icon.creative": "Création",
      "icon.cv": "CV",
      "icon.contact": "Contact",
      "lang.label": "Choisir la langue",
      "footer.note": "Site personnel",
      "legal.privacy": "Confidentialité",
      "nav.newTab": "S'ouvre dans un nouvel onglet",
      "creative.title": "Création — Jonathan Bijaoui",
      "creative.description": "Travaux visuels de Jonathan Bijaoui.",
      "creative.heading": "Création",
      "creative.intro": "Travaux visuels.",
      "creative.arts": "Arts",
      "creative.artsText": "Dessins, peintures, sculptures et autres œuvres.",
      "creative.photography": "Photographie",
      "creative.photoText": "Photographies.",
      "arts.title": "Arts — Jonathan Bijaoui",
      "arts.description": "Peintures, dessins, dessins numériques et sculptures de Jonathan Bijaoui.",
      "arts.heading": "Arts",
      "photography.title": "Photographie — Jonathan Bijaoui",
      "photography.description": "Photographies de Jonathan Bijaoui.",
      "photography.heading": "Photographie",
      "creative.filters": "Filtres",
      "creative.filterAll": "Tout",
      "creative.drawings": "Dessins",
      "creative.paintings": "Peintures",
      "creative.sculptures": "Sculptures",
      "creative.digital": "Dessins numériques",
      "creative.stage": "Étape {n} sur {m}",
      "creative.sections": "Sections",
      "creative.other": "Autre",
      "creative.empty": "Les œuvres seront ajoutées ici",
      "creative.instagram": "Voir plus sur Instagram",
      "creative.close": "Fermer",
      "creative.prev": "Précédent",
      "creative.next": "Suivant",
      "creative.work": "Œuvre",
      "cv.title": "CV — Jonathan Bijaoui",
      "cv.description": "Curriculum vitae de Jonathan Bijaoui.",
      "cv.portraitAlt": "Portrait de Jonathan Bijaoui",
      "cv.citizen": "Citoyen français/UE - NIE espagnol - Barcelone",
      "cv.background": "Parcours et expérience internationaux (Asie - Europe - Canada)",
      "cv.touch": "Prendre contact",
      "cv.download": "Télécharger le PDF",
      "cv.proficiency": "Aptitudes",
      "cv.tools": "Suite Adobe (InDesign, Photoshop, Illustrator) - Outils d'IA : Grok, Gemini, Cursor - Apprend rapidement les nouveaux systèmes CRM/ERP.",
      "cv.p1": "Communication professionnelle",
      "cv.p2": "Web design / UI / UX",
      "cv.p3": "CRM UI / UX",
      "cv.p4": "Gestion de projet",
      "cv.p5": "Gestion des risques internationaux",
      "cv.p6": "Intégration et mise à l'échelle informatiques",
      "cv.p7": "Bilingue anglais / français",
      "cv.p8": "Espagnol conversationnel",
      "cv.p9": "Parcours multiculturel",
      "cv.experience": "Expérience",
      "cv.management": "Management",
      "cv.clientService": "Service client",
      "cv.m1role": "Spécialiste OTC et consultant UX/UI",
      "cv.m1detail": "Développement et déploiement d'un CRM interne (Activewhere)",
      "cv.m2role": "Chef de projet",
      "cv.m2detail": "Création et construction d'une galerie d'art, Paris",
      "cv.m3org": "Rénovation de maison",
      "cv.m3role": "Chef de projet",
      "cv.m3detail": "Design d'intérieur, aménagement paysager et construction, Paris",
      "cv.m4role": "Consultant en transition numérique",
      "cv.m4detail": "Tourisme, Autriche",
      "cv.m5role": "Directeur des opérations adjoint",
      "cv.m5detail": "Conseil en gestion des risques, Asie",
      "cv.m6role": "Consultant CRM",
      "cv.m6detail": "Industrie pharmaceutique, Malaisie",
      "cv.m7role": "Consultant",
      "cv.m7detail": "Films de sécurité pour le verre, Malaisie",
      "cv.c1role": "Modérateur",
      "cv.c1detail": "Modération de contenu, Barcelone",
      "cv.c2role": "Service client",
      "cv.c2detail": "Centre d'appels, Barcelone",
      "cv.c3role": "Directeur adjoint",
      "cv.c3detail": "Chaîne de restaurants, Paris",
      "cv.c4role": "Service",
      "cv.c4detail": "Restaurant américain, Paris",
      "cv.c5role": "Service",
      "cv.c5detail": "Restaurant italien, Montréal",
      "cv.education": "Formation",
      "cv.e1": "RMIT, licence en communication (mineure stratégie marketing, Vietnam/Australie, 2015)",
      "cv.e2": "McGill, baccalauréat en commerce (mineure gestion de projet, Canada, 2010)",
      "cv.e3": "Open University, gestion marketing, 2013",
      "cv.e4": "IELTS, compétence internationale en anglais, France, 2008",
      "cv.e5": "Gobelins l'école de l'image, industrie graphique, France, 2011",
      "cv.e6": "Baccalauréat scientifique français avec mention, France, 2007",
      "cv.skills": "Compétences",
      "cv.interpersonal": "Relationnel",
      "cv.social": "Social (Spontané, Curieux, À l'écoute)",
      "cv.professional": "Professionnel (Adaptable, Rigoureux, Apprend vite)",
      "cv.organised": "Organisé (Ponctualité, Planification, Réactivité)",
      "cv.creativeGroup": "Créatif",
      "cv.artsSkill": "Arts (Beaux-arts, Numérique, Musique)",
      "cv.designSkill": "Design (Multimédia, Architecture, Image de marque)",
      "cv.entrepreneur": "Entrepreneur (Communication, Projets, Processus créatif)",
      "cv.active": "Actif",
      "cv.martial": "Arts martiaux (Défense personnelle, Maîtrise de soi, Respect)",
      "cv.sports": "Sports (Joueur, Entraîneur adjoint, Entraîneur)",
      "cv.interests": "Centres d'intérêt (Échecs, Espace, Technologie)",
"privacy.title": "Politique de confidentialité — Jonathan Bijaoui",
      "privacy.description": "Comment ce site personnel traite le formulaire de contact, l'hébergement et le choix de la langue.",
      "privacy.heading": "Politique de confidentialité",
      "notfound.title": "Page introuvable — Jonathan Bijaoui",
      "notfound.description": "Cette page n'existe pas.",
      "notfound.heading": "Page introuvable",
      "notfound.text": "Cette page n'existe pas ou a changé d'adresse.",
      "notfound.home": "Retour à l'accueil",
      "form.title": "Contact",
      "form.close": "Fermer",
      "form.name": "Prénom",
      "form.surname": "Nom",
      "form.email": "E-mail",
      "form.phone": "Téléphone",
      "form.optional": "facultatif",
      "form.message": "Message",
      "form.attach": "Joindre des fichiers",
      "form.fileList": "Fichiers joints",
      "form.remove": "Retirer",
      "form.removeNamed": "Retirer {name}",
      "form.total": "Total : {size} / 18 MB",
      "form.consentBefore": "J'accepte que mes informations soient utilisées pour répondre à ce message, selon la ",
      "form.privacy": "politique de confidentialité",
      "form.consentAfter": ".",
      "form.notice": "La finalité est de répondre à votre message. La base légale est votre consentement. Ce site ne conserve rien : le message et les fichiers sont envoyés par e-mail et conservés seulement le temps nécessaire pour répondre, puis supprimés. Pour toute demande sur vos informations (accès, rectification, effacement, etc.), utilisez ce formulaire. Vous pouvez aussi vous adresser à l'autorité de protection des données de votre pays.",
      "form.noticeAge": "Si vous avez moins de 16 ans, utilisez ce formulaire seulement avec l'autorisation d'un parent ou d'un tuteur.",
      "form.noticeSensitive": "N'envoyez pas d'informations sensibles, ni de photos ou de vidéos d'autres personnes, sans leur autorisation.",
      "form.noticePolicy": "Politique de confidentialité",
      "form.send": "Envoyer",
      "form.sending": "Envoi…",
      "form.success": "Message envoyé. Merci.",
      "form.error": "L'envoi a échoué. Veuillez réessayer.",
      "form.wait": "Attendez quelques secondes, puis envoyez-le de nouveau.",
      "form.rate": "Plusieurs messages ont été envoyés d'affilée. Veuillez réessayer plus tard.",
      "form.busy": "L'envoi est impossible pour le moment. Veuillez réessayer plus tard.",
      "form.size": "Les fichiers dépassent 18 MB au total. Pour une vidéo plus lourde, envoyez un lien dans le message.",
      "form.tooLarge": "Les fichiers sont trop volumineux pour l'e-mail. Envoyez un lien dans le message.",
      "form.type": "Seules les images, les vidéos et les PDF sont acceptés.",
      "form.count": "Vous pouvez joindre jusqu'à 10 fichiers.",
      "form.invalid": "Vérifiez les champs et réessayez.",
      "form.unconfigured": "Le formulaire de contact n'est pas encore connecté."
    },
    es: {
      "meta.title": "Jonathan Bijaoui",
      "meta.description": "Sitio personal de Jonathan Bijaoui.",
      "skip": "Saltar al contenido",
      "nav.open": "Abrir el menú",
      "nav.close": "Cerrar el menú",
      "nav.label": "Principal",
      "nav.omun": "Omun",
      "nav.creative": "Creación",
      "nav.cv": "CV",
      "nav.contact": "Contacto",
      "icon.nav": "Menú",
      "icon.home": "Inicio",
      "icon.omun": "Omun",
      "icon.creative": "Creación",
      "icon.cv": "CV",
      "icon.contact": "Contacto",
      "lang.label": "Elegir idioma",
      "footer.note": "Sitio personal",
      "legal.privacy": "Privacidad",
      "nav.newTab": "Se abre en una pestaña nueva",
      "creative.title": "Creación — Jonathan Bijaoui",
      "creative.description": "Trabajo visual de Jonathan Bijaoui.",
      "creative.heading": "Creación",
      "creative.intro": "Trabajo visual.",
      "creative.arts": "Artes",
      "creative.artsText": "Dibujos, pinturas, esculturas y otras obras.",
      "creative.photography": "Fotografía",
      "creative.photoText": "Fotografías.",
      "arts.title": "Artes — Jonathan Bijaoui",
      "arts.description": "Pinturas, dibujos, dibujos digitales y esculturas de Jonathan Bijaoui.",
      "arts.heading": "Artes",
      "photography.title": "Fotografía — Jonathan Bijaoui",
      "photography.description": "Fotografías de Jonathan Bijaoui.",
      "photography.heading": "Fotografía",
      "creative.filters": "Filtros",
      "creative.filterAll": "Todo",
      "creative.drawings": "Dibujos",
      "creative.paintings": "Pinturas",
      "creative.sculptures": "Esculturas",
      "creative.digital": "Dibujos digitales",
      "creative.stage": "Etapa {n} de {m}",
      "creative.sections": "Secciones",
      "creative.other": "Otros",
      "creative.empty": "Las obras se añadirán aquí",
      "creative.instagram": "Ver más en Instagram",
      "creative.close": "Cerrar",
      "creative.prev": "Anterior",
      "creative.next": "Siguiente",
      "creative.work": "Obra",
      "cv.title": "CV — Jonathan Bijaoui",
      "cv.description": "Currículum de Jonathan Bijaoui.",
      "cv.portraitAlt": "Retrato de Jonathan Bijaoui",
      "cv.citizen": "Ciudadano francés/UE - NIE español - Barcelona",
      "cv.background": "Trayectoria y experiencia internacionales (Asia - Europa - Canadá)",
      "cv.touch": "Contactar",
      "cv.download": "Descargar el PDF",
      "cv.proficiency": "Aptitudes",
      "cv.tools": "Suite de Adobe (InDesign, Photoshop, Illustrator) - Herramientas de IA: Grok, Gemini, Cursor - Aprende rápido nuevos sistemas CRM/ERP.",
      "cv.p1": "Comunicación profesional",
      "cv.p2": "Diseño web / UI / UX",
      "cv.p3": "CRM UI / UX",
      "cv.p4": "Gestión de proyectos",
      "cv.p5": "Gestión de riesgos internacionales",
      "cv.p6": "Integración y escalado de TI",
      "cv.p7": "Bilingüe inglés / francés",
      "cv.p8": "Español conversacional",
      "cv.p9": "Trasfondo multicultural",
      "cv.experience": "Experiencia",
      "cv.management": "Gestión",
      "cv.clientService": "Atención al cliente",
      "cv.m1role": "Especialista OTC y consultor UX/UI",
      "cv.m1detail": "Desarrollo y despliegue de un CRM interno (Activewhere)",
      "cv.m2role": "Jefe de proyecto",
      "cv.m2detail": "Creación y construcción de una galería de arte, París",
      "cv.m3org": "Reforma de vivienda",
      "cv.m3role": "Jefe de proyecto",
      "cv.m3detail": "Diseño de interiores, paisajismo y construcción, París",
      "cv.m4role": "Consultor de transición digital",
      "cv.m4detail": "Turismo, Austria",
      "cv.m5role": "Director de operaciones adjunto",
      "cv.m5detail": "Consultoría de gestión de riesgos, Asia",
      "cv.m6role": "Consultor CRM",
      "cv.m6detail": "Industria farmacéutica, Malasia",
      "cv.m7role": "Consultor",
      "cv.m7detail": "Láminas de seguridad para vidrio, Malasia",
      "cv.c1role": "Moderador",
      "cv.c1detail": "Moderación de contenido, Barcelona",
      "cv.c2role": "Atención al cliente",
      "cv.c2detail": "Centro de llamadas, Barcelona",
      "cv.c3role": "Subgerente",
      "cv.c3detail": "Cadena de restaurantes, París",
      "cv.c4role": "Servicio",
      "cv.c4detail": "Restaurante americano, París",
      "cv.c5role": "Servicio",
      "cv.c5detail": "Restaurante italiano, Montreal",
      "cv.education": "Formación",
      "cv.e1": "RMIT, grado en Comunicación (menor en estrategia de marketing, Vietnam/Australia, 2015)",
      "cv.e2": "McGill, grado en Comercio (menor en gestión de proyectos, Canadá, 2010)",
      "cv.e3": "Open University, gestión de marketing, 2013",
      "cv.e4": "IELTS, competencia internacional en inglés, Francia, 2008",
      "cv.e5": "Gobelins l'école de l'image, industria gráfica, Francia, 2011",
      "cv.e6": "Bachillerato científico francés con mención, Francia, 2007",
      "cv.skills": "Competencias",
      "cv.interpersonal": "Interpersonal",
      "cv.social": "Social (Espontáneo, Curioso, Escucha)",
      "cv.professional": "Profesional (Adaptable, Riguroso, Aprende rápido)",
      "cv.organised": "Organizado (Puntualidad, Planificación, Reactividad)",
      "cv.creativeGroup": "Creativo",
      "cv.artsSkill": "Artes (Bellas artes, Digital, Música)",
      "cv.designSkill": "Diseño (Multimedia, Arquitectura, Marca)",
      "cv.entrepreneur": "Emprendedor (Comunicación, Proyectos, Proceso creativo)",
      "cv.active": "Activo",
      "cv.martial": "Artes marciales (Defensa personal, Autogestión, Respeto)",
      "cv.sports": "Deporte (Jugador, Entrenador adjunto, Entrenador)",
      "cv.interests": "Intereses (Ajedrez, Espacio, Tecnología)",
"privacy.title": "Política de privacidad — Jonathan Bijaoui",
      "privacy.description": "Cómo trata este sitio personal el formulario de contacto, el alojamiento y la preferencia de idioma.",
      "privacy.heading": "Política de privacidad",
      "notfound.title": "Página no encontrada — Jonathan Bijaoui",
      "notfound.description": "Esta página no existe.",
      "notfound.heading": "Página no encontrada",
      "notfound.text": "Esta página no existe o ha cambiado de dirección.",
      "notfound.home": "Volver al inicio",
      "form.title": "Contacto",
      "form.close": "Cerrar",
      "form.name": "Nombre",
      "form.surname": "Apellidos",
      "form.email": "Correo electrónico",
      "form.phone": "Teléfono",
      "form.optional": "opcional",
      "form.message": "Mensaje",
      "form.attach": "Adjuntar archivos",
      "form.fileList": "Archivos adjuntos",
      "form.remove": "Quitar",
      "form.removeNamed": "Quitar {name}",
      "form.total": "Total: {size} / 18 MB",
      "form.consentBefore": "Acepto que mis datos se usen para responder a este mensaje, según la ",
      "form.privacy": "política de privacidad",
      "form.consentAfter": ".",
      "form.notice": "La finalidad es responder a tu mensaje. La base legal es tu consentimiento. Este sitio no guarda nada: el mensaje y los archivos se envían por correo y se conservan solo el tiempo necesario para responder, y después se borran. Para cualquier solicitud sobre tu información (acceso, rectificación, supresión, etc.) usa este formulario. También puedes dirigirte a la autoridad de protección de datos de tu país.",
      "form.noticeAge": "Si tienes menos de 16 años, usa este formulario solo con el permiso de tu padre, madre o tutor.",
      "form.noticeSensitive": "No envíes datos sensibles ni fotos o vídeos de otras personas sin su permiso.",
      "form.noticePolicy": "Política de privacidad",
      "form.send": "Enviar",
      "form.sending": "Enviando…",
      "form.success": "Mensaje enviado. Gracias.",
      "form.error": "No se ha podido enviar. Inténtalo de nuevo.",
      "form.wait": "Espera unos segundos y vuelve a enviarlo.",
      "form.rate": "Se han enviado varios mensajes seguidos. Inténtalo más tarde.",
      "form.busy": "No se puede enviar ahora. Inténtalo más tarde.",
      "form.size": "Los archivos superan 18 MB en total. Para un vídeo más grande, envía un enlace en el mensaje.",
      "form.tooLarge": "Los archivos son demasiado grandes para el correo. Envía un enlace en el mensaje.",
      "form.type": "Solo se admiten imágenes, vídeos y PDF.",
      "form.count": "Puedes adjuntar hasta 10 archivos.",
      "form.invalid": "Revisa los campos e inténtalo de nuevo.",
      "form.unconfigured": "El formulario de contacto aún no está conectado."
    },
    zh: {
      "meta.title": "Jonathan Bijaoui",
      "meta.description": "Jonathan Bijaoui 的个人网站。",
      "skip": "跳到内容",
      "nav.open": "打开菜单",
      "nav.close": "关闭菜单",
      "nav.label": "主导航",
      "nav.omun": "Omun",
      "nav.creative": "创作",
      "nav.cv": "简历",
      "nav.contact": "联系",
      "icon.nav": "菜单",
      "icon.home": "首页",
      "icon.omun": "Omun",
      "icon.creative": "创作",
      "icon.cv": "简历",
      "icon.contact": "联系",
      "lang.label": "选择语言",
      "footer.note": "个人网站",
      "legal.privacy": "隐私",
      "nav.newTab": "在新标签页中打开",
      "creative.title": "创作 — Jonathan Bijaoui",
      "creative.description": "Jonathan Bijaoui 的视觉作品。",
      "creative.heading": "创作",
      "creative.intro": "视觉作品。",
      "creative.arts": "艺术",
      "creative.artsText": "素描、绘画、雕塑及其他作品。",
      "creative.photography": "摄影",
      "creative.photoText": "摄影作品。",
      "arts.title": "艺术 — Jonathan Bijaoui",
      "arts.description": "Jonathan Bijaoui 的绘画、素描、数字素描和雕塑。",
      "arts.heading": "艺术",
      "photography.title": "摄影 — Jonathan Bijaoui",
      "photography.description": "Jonathan Bijaoui 的摄影作品。",
      "photography.heading": "摄影",
      "creative.filters": "筛选",
      "creative.filterAll": "全部",
      "creative.drawings": "素描",
      "creative.paintings": "绘画",
      "creative.sculptures": "雕塑",
      "creative.digital": "数字素描",
      "creative.stage": "第 {n} 阶段，共 {m} 阶段",
      "creative.sections": "作品分区",
      "creative.other": "其他",
      "creative.empty": "作品将添加在这里",
      "creative.instagram": "在 Instagram 上查看更多",
      "creative.close": "关闭",
      "creative.prev": "上一幅",
      "creative.next": "下一幅",
      "creative.work": "作品",
      "cv.title": "简历 — Jonathan Bijaoui",
      "cv.description": "Jonathan Bijaoui 的简历。",
      "cv.portraitAlt": "Jonathan Bijaoui 的肖像",
      "cv.citizen": "法国/欧盟公民 - 西班牙 NIE - 巴塞罗那",
      "cv.background": "国际背景与经验（亚洲 - 欧洲 - 加拿大）",
      "cv.touch": "取得联系",
      "cv.download": "下载 PDF",
      "cv.proficiency": "专长",
      "cv.tools": "Adobe 套件（InDesign、Photoshop、Illustrator）- AI 工具：Grok、Gemini、Cursor - 能快速学习新的 CRM/ERP 系统。",
      "cv.p1": "专业沟通",
      "cv.p2": "网页设计 / UI / UX",
      "cv.p3": "CRM UI / UX",
      "cv.p4": "项目管理",
      "cv.p5": "国际风险管理",
      "cv.p6": "信息技术整合与扩展",
      "cv.p7": "英法双语",
      "cv.p8": "西班牙语会话",
      "cv.p9": "多元文化背景",
      "cv.experience": "经历",
      "cv.management": "管理",
      "cv.clientService": "客户服务",
      "cv.m1role": "OTC 专员兼 UX/UI 顾问",
      "cv.m1detail": "内部 CRM（Activewhere）的开发与部署",
      "cv.m2role": "项目经理",
      "cv.m2detail": "艺术画廊的创建与建造，巴黎",
      "cv.m3org": "房屋翻新",
      "cv.m3role": "项目经理",
      "cv.m3detail": "室内设计、景观与建造，巴黎",
      "cv.m4role": "数字化转型顾问",
      "cv.m4detail": "旅游业，奥地利",
      "cv.m5role": "助理首席运营官",
      "cv.m5detail": "风险管理咨询，亚洲",
      "cv.m6role": "CRM 顾问",
      "cv.m6detail": "制药，马来西亚",
      "cv.m7role": "顾问",
      "cv.m7detail": "玻璃安全膜，马来西亚",
      "cv.c1role": "审核员",
      "cv.c1detail": "内容审核，巴塞罗那",
      "cv.c2role": "客户服务",
      "cv.c2detail": "呼叫中心，巴塞罗那",
      "cv.c3role": "副经理",
      "cv.c3detail": "连锁餐厅，巴黎",
      "cv.c4role": "服务",
      "cv.c4detail": "美式餐厅，巴黎",
      "cv.c5role": "服务",
      "cv.c5detail": "意大利餐厅，蒙特利尔",
      "cv.education": "教育",
      "cv.e1": "RMIT 传播学学士（辅修营销战略，越南/澳大利亚，2015）",
      "cv.e2": "麦吉尔大学商学学士（辅修项目管理，加拿大，2010）",
      "cv.e3": "开放大学营销管理，2013",
      "cv.e4": "IELTS 国际英语能力，法国，2008",
      "cv.e5": "Gobelins 图像学院，图形产业，法国，2011",
      "cv.e6": "法国科学类高中毕业会考（优异），法国，2007",
      "cv.skills": "技能",
      "cv.interpersonal": "人际",
      "cv.social": "社交（主动、好奇、倾听）",
      "cv.professional": "专业（适应、严谨、学习快）",
      "cv.organised": "有条理（守时、规划、反应快）",
      "cv.creativeGroup": "创意",
      "cv.artsSkill": "艺术（美术、数字、音乐）",
      "cv.designSkill": "设计（多媒体、建筑、品牌）",
      "cv.entrepreneur": "创业（沟通、项目、创作过程）",
      "cv.active": "行动",
      "cv.martial": "武术（自卫、自我管理、尊重）",
      "cv.sports": "运动（队员、助理教练、教练）",
      "cv.interests": "兴趣（国际象棋、太空、科技）",
"privacy.title": "隐私政策 — Jonathan Bijaoui",
      "privacy.description": "本个人网站如何处理联系表单、网站托管和语言偏好。",
      "privacy.heading": "隐私政策",
      "notfound.title": "未找到页面 — Jonathan Bijaoui",
      "notfound.description": "此页面不存在。",
      "notfound.heading": "未找到页面",
      "notfound.text": "此页面不存在或已更换地址。",
      "notfound.home": "返回首页",
      "form.title": "联系",
      "form.close": "关闭",
      "form.name": "名字",
      "form.surname": "姓氏",
      "form.email": "电子邮件",
      "form.phone": "电话",
      "form.optional": "可选",
      "form.message": "留言",
      "form.attach": "添加附件",
      "form.fileList": "附件",
      "form.remove": "移除",
      "form.removeNamed": "移除 {name}",
      "form.total": "合计：{size} / 18 MB",
      "form.consentBefore": "我同意按照",
      "form.privacy": "隐私政策",
      "form.consentAfter": "使用我的信息以回复此消息。",
      "form.notice": "目的是回复你的消息。法律依据是你的同意。本网站不保存任何内容：留言和文件通过电子邮件发送，只在回复所需的时间内保留，之后会删除。如需查询你的信息（访问、更正、删除等），请使用此表单。你也可以联系你所在地的数据保护机构。",
      "form.noticeAge": "如果未满 16 岁，请在父母或监护人允许后再使用此表单。",
      "form.noticeSensitive": "未经允许，请勿发送敏感信息，或他人的照片和视频。",
      "form.noticePolicy": "隐私政策",
      "form.send": "发送",
      "form.sending": "正在发送…",
      "form.success": "消息已发送。谢谢。",
      "form.error": "未能发送。请再试一次。",
      "form.wait": "请稍等几秒后再发送。",
      "form.rate": "刚刚连续发送了多条消息。请稍后再试。",
      "form.busy": "现在无法发送。请稍后再试。",
      "form.size": "文件合计超过 18 MB。较大的视频请在留言中发送链接。",
      "form.tooLarge": "文件太大，无法通过电子邮件发送。请在留言中发送链接。",
      "form.type": "仅接受图片、视频和 PDF。",
      "form.count": "最多可以附加 10 个文件。",
      "form.invalid": "请检查填写内容后再试。",
      "form.unconfigured": "联系表单尚未连接。"
    }
  };

  var current = "en";
  var afterApply = [];
  var formStarted = 0;
  var contactFiles = [];
  var contactSending = false;
  var contactStatusKey = "";
  var contactStatusTone = "";
  var contactSeq = 1;
  var ignoreOutsideUntil = 0;
  var lang = document.querySelector(".lang");
  var langBtn = document.getElementById("lang-btn");
  var langMenu = document.getElementById("lang-menu");
  var langOptions = langMenu.querySelectorAll("[data-lang]");
  var desc = document.querySelector('meta[name="description"]');

  function codeFrom(value) {
    if (!value) return "";
    if (value === "zh" || value === "zh-Hans" || value === "zh-CN") return "zh";
    if (value === "en" || value === "fr" || value === "es") return value;
    return "";
  }

  function htmlLang(code) {
    return LANGS[code] || "en";
  }

  function queryLang() {
    try {
      return codeFrom(new URLSearchParams(location.search).get("lang") || "");
    } catch (e) {
      return "";
    }
  }

  function setMeta(selector, attr, value) {
    var el = document.querySelector(selector);
    if (el && value) el.setAttribute(attr, value);
  }

  function apply(next) {
    var pack = I18N[next];
    if (!pack) return;
    current = next;
    document.documentElement.lang = htmlLang(next);
    var page = document.body.getAttribute("data-page");
    var titleKey = page ? page + ".title" : "meta.title";
    var descKey = page ? page + ".description" : "meta.description";
    document.title = pack[titleKey] || pack["meta.title"];
    if (desc && pack[descKey]) desc.setAttribute("content", pack[descKey]);
    setMeta('meta[property="og:title"]', "content", document.title);
    setMeta('meta[property="og:description"]', "content", pack[descKey] || "");
    setMeta('meta[property="og:locale"]', "content", LOCALES[next] || "en_US");
    document.querySelectorAll("[data-lang-block]").forEach(function (el) {
      el.hidden = el.getAttribute("data-lang-block") !== next;
    });
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (pack[key] != null) el.textContent = pack[key];
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      if (pack[key] != null) el.setAttribute("aria-label", pack[key]);
    });
    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-title");
      if (pack[key] != null) el.setAttribute("title", pack[key]);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-alt");
      if (pack[key] != null) el.setAttribute("alt", pack[key]);
    });
    document.querySelectorAll("[data-external]").forEach(function (el) {
      var name = pack[el.getAttribute("data-external")] || "";
      var extra = pack["nav.newTab"] || "";
      var label = extra ? name + ". " + extra : name;
      if (label) el.setAttribute("title", label);
      if (label && el.hasAttribute("data-external-aria")) el.setAttribute("aria-label", label);
    });
    if (langBtn) langBtn.setAttribute("aria-label", pack["lang.label"] + ": " + (NAMES[next] || next));
    langOptions.forEach(function (btn) {
      btn.setAttribute("aria-selected", btn.getAttribute("data-lang") === next ? "true" : "false");
    });
    afterApply.forEach(function (fn) { fn(); });
  }

  function t(key) {
    var pack = I18N[current];
    if (pack && pack[key] != null) return pack[key];
    return "";
  }

  function fill(template, token, value) {
    return String(template).split(token).join(value);
  }

  function remember(next) {
    try {
      localStorage.setItem(KEY, next);
    } catch (e) {}
  }

  function closeLang() {
    langMenu.hidden = true;
    langBtn.setAttribute("aria-expanded", "false");
  }

  function openLang() {
    closeContact(false);
    langMenu.hidden = false;
    langBtn.setAttribute("aria-expanded", "true");
  }

  langBtn.addEventListener("click", function () {
    if (langMenu.hidden) openLang();
    else closeLang();
  });

  langOptions.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = btn.getAttribute("data-lang");
      apply(next);
      remember(next);
      closeLang();
      langBtn.focus();
    });
  });

  langBtn.addEventListener("keydown", function (e) {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    openLang();
    var items = langMenu.querySelectorAll('[role="option"]');
    var target = e.key === "ArrowUp" ? items[items.length - 1] : items[0];
    target.focus();
  });

  langMenu.addEventListener("keydown", function (e) {
    var items = Array.prototype.slice.call(langMenu.querySelectorAll('[role="option"]'));
    var index = items.indexOf(document.activeElement);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      var dir = e.key === "ArrowDown" ? 1 : -1;
      items[(index + dir + items.length) % items.length].focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      items[0].focus();
    } else if (e.key === "End") {
      e.preventDefault();
      items[items.length - 1].focus();
    } else if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      closeLang();
      langBtn.focus();
    }
  });

  lang.addEventListener("focusout", function (e) {
    if (!lang.contains(e.relatedTarget)) closeLang();
  });

  document.addEventListener("click", function (e) {
    if (!lang.contains(e.target)) closeLang();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (closeContact(true)) {
      e.preventDefault();
      return;
    }
    if (!langMenu.hidden) {
      closeLang();
      langBtn.focus();
    }
  });

  function contactRoot() {
    return document.querySelector(".contact");
  }

  function syncContactLabel() {
    var btn = document.getElementById("contact-btn");
    if (!btn) return;
    var open = btn.getAttribute("aria-expanded") === "true";
    var key = open ? "form.close" : "icon.contact";
    btn.setAttribute("aria-label", t(key));
    btn.setAttribute("title", t(key));
  }

  function focusEl(el) {
    if (!el) return;
    try {
      el.focus({ preventScroll: true });
    } catch (err) {
      el.focus();
    }
  }

  function contactBackdrop() {
    var backdrop = document.getElementById("contact-backdrop");
    if (backdrop) return backdrop;
    var header = document.querySelector(".site-header");
    if (!header) return null;
    backdrop = document.createElement("button");
    backdrop.type = "button";
    backdrop.id = "contact-backdrop";
    backdrop.className = "contact-backdrop";
    backdrop.tabIndex = -1;
    backdrop.setAttribute("aria-hidden", "true");
    backdrop.hidden = true;
    header.appendChild(backdrop);
    backdrop.addEventListener("click", function () {
      closeContact(false);
    });
    return backdrop;
  }

  function openContact() {
    var panel = document.getElementById("contact-panel");
    var btn = document.getElementById("contact-btn");
    if (!panel || !btn) return;
    closeLang();
    if (!formStarted) formStarted = Date.now();
    var backdrop = contactBackdrop();
    if (backdrop) backdrop.hidden = false;
    panel.hidden = false;
    btn.setAttribute("aria-expanded", "true");
    syncContactLabel();
    focusEl(document.getElementById("contact-name"));
  }

  function closeContact(restoreFocus) {
    var panel = document.getElementById("contact-panel");
    var btn = document.getElementById("contact-btn");
    if (!panel || !btn || panel.hidden) return false;
    panel.hidden = true;
    var backdrop = document.getElementById("contact-backdrop");
    if (backdrop) backdrop.hidden = true;
    btn.setAttribute("aria-expanded", "false");
    syncContactLabel();
    if (restoreFocus) focusEl(btn);
    return true;
  }

  function setStatus(key, tone) {
    contactStatusKey = key || "";
    contactStatusTone = tone || "";
    var el = document.getElementById("contact-status");
    if (!el) return;
    el.textContent = contactStatusKey ? t(contactStatusKey) : "";
    el.className = "form-status" + (contactStatusTone ? " is-" + contactStatusTone : "");
  }

  function formatSize(bytes) {
    var mb = bytes / (1024 * 1024);
    var text = mb >= 0.1 ? mb.toFixed(1) : (bytes / 1024).toFixed(0) + " KB";
    if (mb >= 0.1 && current !== "en" && current !== "zh") text = text.replace(".", ",");
    if (mb < 0.1) return text;
    return text + " MB";
  }

  function fileExt(name) {
    var parts = String(name || "").toLowerCase().split(".");
    return parts.length > 1 ? parts.pop() : "";
  }

  function fileAllowed(file) {
    if (!file || !file.size) return false;
    var type = String(file.type || "").toLowerCase().split(";")[0].trim();
    var ext = fileExt(file.name);
    var images = { jpg: 1, jpeg: 1, png: 1, gif: 1, webp: 1, bmp: 1, heic: 1, heif: 1, avif: 1, svg: 1 };
    var videos = { mp4: 1, m4v: 1, webm: 1, mov: 1, avi: 1, mkv: 1, mpeg: 1, mpg: 1, "3gp": 1, ogv: 1 };
    if (ext === "pdf") return type === "application/pdf";
    if (images[ext]) return type.indexOf("image/") === 0;
    if (videos[ext]) return type.indexOf("video/") === 0;
    return false;
  }

  function renderFiles() {
    var list = document.getElementById("contact-files");
    var totalEl = document.getElementById("contact-total");
    if (!list) return;
    while (list.firstChild) list.removeChild(list.firstChild);
    var total = 0;
    contactFiles.forEach(function (item) {
      total += item.file.size;
      var li = document.createElement("li");
      var name = document.createElement("span");
      name.className = "file-name";
      name.textContent = item.file.name;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "file-remove";
      btn.setAttribute("data-id", String(item.id));
      btn.textContent = t("form.remove");
      btn.setAttribute("aria-label", fill(t("form.removeNamed"), "{name}", item.file.name));
      if (contactSending) btn.disabled = true;
      li.appendChild(name);
      li.appendChild(btn);
      list.appendChild(li);
    });
    if (!totalEl) return;
    if (!contactFiles.length) {
      totalEl.hidden = true;
      totalEl.textContent = "";
      return;
    }
    totalEl.hidden = false;
    totalEl.textContent = fill(t("form.total"), "{size}", formatSize(total));
  }

  function addFiles(list) {
    var incoming = Array.prototype.slice.call(list || []);
    if (!incoming.length) return;
    var next = contactFiles.slice();
    var rejectedType = false;
    var rejectedCount = false;
    var rejectedSize = false;
    incoming.forEach(function (file) {
      if (!fileAllowed(file)) {
        rejectedType = true;
        return;
      }
      if (next.length >= MAX_FILES) {
        rejectedCount = true;
        return;
      }
      var duplicate = next.some(function (item) {
        var prev = item.file;
        return prev.name === file.name && prev.size === file.size && prev.lastModified === file.lastModified;
      });
      if (duplicate) return;
      var total = file.size;
      next.forEach(function (item) { total += item.file.size; });
      if (total > MAX_BYTES) {
        rejectedSize = true;
        return;
      }
      next.push({ id: contactSeq++, file: file });
    });
    contactFiles = next;
    renderFiles();
    if (rejectedSize) setStatus("form.size", "error");
    else if (rejectedType) setStatus("form.type", "error");
    else if (rejectedCount) setStatus("form.count", "error");
    else if (contactStatusKey === "form.size" || contactStatusKey === "form.type" || contactStatusKey === "form.count") setStatus("", "");
  }

  function trimField(id) {
    var el = document.getElementById(id);
    if (!el) return "";
    var value = String(el.value || "").replace(/^\s+|\s+$/g, "");
    el.value = value;
    return value;
  }

  function readFile(file) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () {
        var raw = String(reader.result || "");
        var comma = raw.indexOf(",");
        resolve({
          name: file.name,
          type: file.type || "",
          data: comma >= 0 ? raw.slice(comma + 1) : raw
        });
      };
      reader.onerror = function () { reject(new Error("read")); };
      reader.readAsDataURL(file);
    });
  }

  function setBusy(on) {
    contactSending = on;
    var form = document.getElementById("contact-form");
    var sendBtn = document.getElementById("contact-send");
    if (form) form.setAttribute("aria-busy", on ? "true" : "false");
    if (sendBtn) {
      sendBtn.disabled = on;
      sendBtn.textContent = on ? t("form.sending") : t("form.send");
    }
    if (!form) return;
    var controls = form.querySelectorAll("input, textarea, button");
    Array.prototype.forEach.call(controls, function (control) {
      if (control === sendBtn) return;
      if (control.type === "file") return;
      control.disabled = on;
    });
  }

  function knownStatus(code) {
    if (code === "wait") return "form.wait";
    if (code === "rate") return "form.rate";
    if (code === "busy") return "form.busy";
    if (code === "size") return "form.size";
    if (code === "too_large") return "form.tooLarge";
    if (code === "invalid") return "form.invalid";
    return "form.error";
  }

  function initContact() {
    var root = contactRoot();
    var btn = document.getElementById("contact-btn");
    var panel = document.getElementById("contact-panel");
    var form = document.getElementById("contact-form");
    if (!root || !btn || !panel || !form) return;

    btn.addEventListener("click", function () {
      if (panel.hidden) openContact();
      else closeContact(false);
    });

    var closeBtn = document.getElementById("contact-close");
    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        closeContact(true);
      });
    }

    document.querySelectorAll(".js-contact").forEach(function (link) {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        openContact();
      });
    });

    document.addEventListener("click", function (e) {
      if (Date.now() < ignoreOutsideUntil) return;
      if (root.contains(e.target)) return;
      if (e.target.closest && e.target.closest(".js-contact")) return;
      closeContact(false);
    });

    root.addEventListener("focusout", function (e) {
      if (!e.relatedTarget) return;
      if (!root.contains(e.relatedTarget)) closeContact(false);
    });

    var fileInput = document.getElementById("contact-file");
    var attachBtn = document.getElementById("contact-attach");
    if (attachBtn && fileInput) {
      attachBtn.addEventListener("click", function () {
        ignoreOutsideUntil = Date.now() + 2000;
        fileInput.click();
      });
    }
    if (fileInput) {
      fileInput.addEventListener("change", function () {
        ignoreOutsideUntil = Date.now() + 500;
        addFiles(fileInput.files);
        fileInput.value = "";
      });
    }
    window.addEventListener("focus", function () {
      if (Date.now() < ignoreOutsideUntil) ignoreOutsideUntil = Date.now() + 400;
    });

    var fileList = document.getElementById("contact-files");
    if (fileList) {
      fileList.addEventListener("click", function (e) {
        var target = e.target.closest ? e.target.closest("button") : null;
        if (!target || !fileList.contains(target) || contactSending) return;
        var id = target.getAttribute("data-id");
        contactFiles = contactFiles.filter(function (item) { return String(item.id) !== id; });
        renderFiles();
        if (contactStatusKey === "form.size" || contactStatusKey === "form.type" || contactStatusKey === "form.count") {
          setStatus("", "");
        }
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (contactSending) return;
      trimField("contact-name");
      trimField("contact-surname");
      trimField("contact-email");
      trimField("contact-phone");
      trimField("contact-message");
      if (!form.reportValidity()) return;
      var total = 0;
      contactFiles.forEach(function (item) { total += item.file.size; });
      if (total > MAX_BYTES) {
        setStatus("form.size", "error");
        return;
      }
      if (!FORM_ENDPOINT) {
        setStatus("form.unconfigured", "error");
        return;
      }
      if (!formStarted || Date.now() - formStarted < 3000) {
        setStatus("form.wait", "error");
        return;
      }
      setStatus("", "");
      setBusy(true);
      Promise.all(contactFiles.map(function (item) { return readFile(item.file); }))
        .then(function (files) {
          var payload = {
            name: document.getElementById("contact-name").value,
            surname: document.getElementById("contact-surname").value,
            email: document.getElementById("contact-email").value,
            phone: document.getElementById("contact-phone").value,
            message: document.getElementById("contact-message").value,
            company: (document.getElementById("contact-company") || { value: "" }).value,
            lang: current || "en",
            started: formStarted,
            origin: location.origin,
            files: files
          };
          if (FORM_TOKEN) payload.token = FORM_TOKEN;
          // text/plain avoids a CORS preflight. Apps Script answers with a
          // redirect; the browser follows it and we read the final JSON.
          return fetch(FORM_ENDPOINT, {
            method: "POST",
            redirect: "follow",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify(payload)
          }).then(function (res) { return res.text(); });
        })
        .then(function (text) {
          var data;
          try {
            data = JSON.parse(text);
          } catch (err) {
            throw new Error("bad-response");
          }
          if (!data || data.ok !== true) {
            var failure = new Error("form");
            failure.code = data && data.error;
            throw failure;
          }
          form.reset();
          contactFiles = [];
          renderFiles();
          formStarted = Date.now();
          setStatus("form.success", "ok");
        })
        .catch(function (err) {
          setStatus(knownStatus(err && err.code), "error");
        })
        .then(function () {
          setBusy(false);
        });
    });

    afterApply.push(function () {
      syncContactLabel();
      renderFiles();
      var sendBtn = document.getElementById("contact-send");
      if (sendBtn) sendBtn.textContent = contactSending ? t("form.sending") : t("form.send");
      if (contactStatusKey) setStatus(contactStatusKey, contactStatusTone);
    });
  }

  initContact();

  var fromQuery = queryLang();
  if (fromQuery) {
    apply(fromQuery);
    remember(fromQuery);
  } else {
    var stored = "";
    try {
      stored = codeFrom(localStorage.getItem(KEY) || "");
    } catch (e) {}
    apply(stored || "en");
  }

  window.JB_I18N = {
    t: t,
    lang: function () { return current; }
  };
})();
