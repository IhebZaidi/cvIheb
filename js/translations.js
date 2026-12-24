// Page text in French and Arabic. English lives in index.html.
// Each key matches a data-i attribute.
const TEXT = {
  "fr": {
    "x0.0": "Applications full-stack avec Python, FastAPI, Angular et Next.js",
    "x0.1": "Systèmes RAG : pipelines d’embeddings, bases vectorielles et LLM via LangChain",
    "x0.2": "Docker, Kubernetes avec Helm, CI/CD et supervision avec Prometheus et Grafana",
    "x0.3": "Revues de code et planification Scrum sous Jira",
    "x0.t": "Software Data Engineer",
    "x0.m": "Elyadata, nov. 2025 – aujourd’hui",
    "x1.0": "Questions-réponses sur du texte, de l’audio, des images et de la vidéo",
    "x1.1": "Llama 2, Mistral, Gemma et Qwen2 déployés avec Ollama et Hugging Face",
    "x1.2": "Whisper pour l’audio, BLIP et Tesseract pour les images, FFmpeg et LLaVA pour la vidéo",
    "x1.3": "FastAPI et Angular, avec Prometheus, Grafana et Jaeger pour la supervision",
    "x1.t": "Stage de fin d’études : RAG multimodal",
    "x1.m": "Elyadata, févr. – juil. 2025",
    "x2.0": "Modèles LSTM, Random Forest, LightGBM et XGBoost sur des séries temporelles",
    "x2.1": "Backend FastAPI, interface web et déploiement avec Docker",
    "x2.t": "Stage machine learning : prévision des ventes",
    "x2.m": "Elyadata, juin – août 2024",
    "x3.0": "Refonte de l’espace d’administration du registre national, pour les bureaux d’enregistrement",
    "x3.1": "MySQL et PHP, déploiement sur CentOS 7 avec certificat SSL",
    "x3.t": "Stage développement et données",
    "x3.m": "Agence tunisienne d’Internet (ATI), juil. – août 2023",
    "x4.0": "Supervision en direct d’une application d’annotation audio",
    "x4.1": "Kafka et Spark Streaming, API Python, interface Angular, Docker",
    "x4.t": "Stage développement et données : supervision en temps réel",
    "x4.m": "Elyadata, janv. – juin 2022",
    "x5.0": "API REST avec FastAPI et bases de données MySQL",
    "x5.t": "Stage développement et données",
    "x5.m": "Elyadata, juin – août 2021",
    "x6.0": "Spécialité génie logiciel",
    "x6.t": "Diplôme d’ingénieur en informatique",
    "x6.m": "ESPRIT, Tunis, 2022 – 2025",
    "x7.0": "Big data et analyse de données, à l’École Centrale Supérieure Privée d’Informatique et Télécommunications",
    "x7.t": "Licence appliquée en informatique",
    "x7.m": "École Centrale, Tunis, 2019 – 2022",
    "code": "Voir le code sur GitHub",
    "p1.t": "Questions sur un CV",
    "p1.d": "Envoyez un CV en PDF ou DOCX, posez une question et obtenez une réponse tirée du document.",
    "p2.t": "Prévision des ventes",
    "p2.d": "Entraîne quatre modèles de prévision sur un fichier de ventes et compare leurs résultats. Réalisé chez Elyadata en 2024.",
    "p3.t": "Mises à jour automatiques",
    "p3.d": "Montre comment Renovate garde à jour les bibliothèques d’une API et de sa base de données.",
    "p4.t": "Gestion de stages, ESPRIT",
    "p4.d": "Application web en microservices, architecture hexagonale, connexion avec Keycloak et fichiers stockés dans MinIO.",
    "p5.t": "Trocit, ESPRIT",
    "p5.d": "Application desktop et mobile pour les communautés, les clubs et les avis, réalisée par une équipe de six.",
    "codem": "Version mobile",
    "p6.t": "RAG multimodal",
    "p6.d": "Répond à des questions à partir de textes, d’audio, d’images et de vidéos. Mon projet de fin d’études chez Elyadata, en 2025.",
    "p7.t": "Supervision en temps réel",
    "p7.d": "Affiche en direct l’activité d’une application d’annotation audio. Réalisé chez Elyadata en 2022.",
    "p8.t": "Administration du registre national",
    "p8.d": "Refonte de l’espace d’administration des bureaux d’enregistrement, à l’Agence tunisienne d’Internet en 2023.",
    "s0": "IA et machine learning",
    "s1": "Données",
    "s2": "Backend",
    "s3": "Frontend",
    "s4": "Bases de données",
    "s5": "Déploiement",
    "s6": "Supervision",
    "s7": "Langues parlées",
    "s7v": "Arabe (langue maternelle), français (courant), anglais (professionnel)",
    "m.t": "Masque-données",
    "m.d": "Un outil open source qui retire les données personnelles d’un fichier avant de le partager. Tout se passe sur votre ordinateur, et une même donnée reçoit toujours la même étiquette.",
    "m.n": "Nom",
    "m.e": "E-mail",
    "m.p": "Téléphone",
    "r.d": "Une application web où l’on envoie un CV en PDF ou DOCX pour lui poser des questions. Elle trouve les passages les plus proches, puis un modèle de langage écrit la réponse à partir de ceux-ci.",
    "r.n": "Exemple avec un CV fictif et des réponses préparées. Choisissez une question.",
    "r.1": "Alice Exemple, analyste de données",
    "r.2": "2022 – 2025 : analyste dans une entreprise de commerce. Rapports de ventes avec Power BI.",
    "r.3": "2020 – 2022 : assistante dans une entreprise de logistique. Nettoyage des données de stock avec Python.",
    "r.4": "Master en statistiques, 2020.",
    "r.5": "Langues : français, anglais et espagnol.",
    "mm.n": "Exemple avec des fichiers fictifs et des réponses préparées. Choisissez un fichier.",
    "mm.t": "RAG multimodal",
    "mm.d": "Répond à des questions à partir de textes, d’audio, d’images et de vidéos. Mon projet de fin d’études chez Elyadata, en 2025.",
    "sh.n": "Enregistrements de la vraie application, avec des données de test.",
    "sh.t": "Boutique en ligne internationale",
    "sh.d": "Une boutique complète en 10 langues : paiement par carte ou en espèces, livraisons suivies sur une carte, assistant IA pour les clients et administration sécurisée.",
    "tv.n": "Exemple simplifié, dessiné pour cette page. Aucune course n’est réservée.",
    "mine": "Mon rôle",
    "tv.r": "J’ai lancé le projet, réalisé le site web et apporté des idées pour le produit. Un collègue a ensuite fait évoluer l’application.",
    "team": "Projet d’équipe",
    "tv.t": "Travioo, réservation de chauffeurs",
    "tv.d": "Application mobile et site web pour les clients, les chauffeurs et l’administration. Le prix est connu avant la course, et le client suit le chauffeur en direct sur la carte.",
    "rg.n": "Exemple simplifié. Rien n’est vraiment réservé.",
    "rg.s": "1. Choisissez un service",
    "rg.h": "2. Choisissez une heure",
    "rg.r": "Je l’ai développé avec un collègue.",
    "rg.t": "Re-Glow, salon de coiffure et spa",
    "rg.d": "Les clients réservent en ligne, cumulent des points de fidélité et achètent des produits. Le salon gère ses rendez-vous, services, employés et statistiques.",
    "gi.t": "Pendant mes stages",
    "gi.d": "Cinq stages dans deux organismes, de 2021 à 2025.",
    "gp.t": "Projets personnels et en équipe",
    "gp.d": "Réalisés seul ou avec d’autres développeurs. Essayez les exemples ci-dessous.",
    "ga.t": "Projets académiques",
    "ga.d": "Projets d’équipe pendant mes études d’ingénieur à ESPRIT.",
    "skip": "Aller au contenu",
    "n0": "À propos",
    "n1": "Parcours",
    "n2": "Projets",
    "n3": "Compétences",
    "n4": "Contact",
    "h1": "Iheb Zaidi",
    "role": "Software Data Engineer",
    "about": "Je transforme des documents, des enregistrements et des données brutes en applications que l’on peut interroger. Je travaille sur toute la chaîne : l’API Python, les modèles d’IA, l’interface web et le déploiement sur Kubernetes.",
    "li": "Voir mon LinkedIn",
    "wa": "Discuter sur WhatsApp",
    "mail": "M’écrire",
    "b.t": "À propos de moi",
    "b.1": "Je suis ingénieur en informatique, en Tunisie, spécialisé en génie logiciel, avec une première formation en big data. J’aime les projets où les deux se rencontrent : des logiciels utiles, construits sur les données et l’IA.",
    "b.2": "J’ai commencé par un stage chez Elyadata en 2021, j’y suis revenu trois fois, puis j’ai rejoint l’équipe en 2025. Je travaille avec rigueur, seul comme en équipe.",
    "b.x": "Expérience en logiciel et données",
    "b.xd": "20 mois de stages, puis un poste à plein temps depuis novembre 2025",
    "b.s": "Études",
    "b.s1": "Diplôme d’ingénieur, génie logiciel",
    "b.s2": "Licence, big data et analyse de données",
    "b.l": "Langues",
    "b.ld": "Arabe, français et anglais",
    "f.t": "Posez une question, la réponse vient de vos propres fichiers",
    "f.d": "C’est le système que j’ai construit pour mon projet de fin d’études chez Elyadata. Il lit du texte, de l’audio, des images et de la vidéo, puis répond à partir de ce qu’il a trouvé.",
    "x.t": "Voyez-le marcher avec chaque type de fichier",
    "x.d": "Les fichiers sont fictifs. Le texte du panneau a vraiment été lu par Tesseract. Les autres résultats ont été écrits à l’avance.",
    "a.t": "Essayez avec des questions sur moi",
    "a.d": "J’ai écrit ces réponses à l’avance, à partir de mon CV.",
    "e.t": "Études et expérience, côte à côte",
    "e.d": "J’ai travaillé en entreprise pendant mes études, puis rejoint Elyadata à plein temps en novembre 2025. Ouvrez une ligne pour voir le détail.",
    "l1": "Poste actuel",
    "l2": "Stages",
    "l3": "Études",
    "p.t": "Projets",
    "k.t": "Compétences",
    "c.t": "Certifications",
    "c4": "British Council Aptis, anglais, 2021",
    "c5": "Certificat Voltaire, français, 2021",
    "q.t": "Un poste ou un projet data à me proposer ?",
    "q.d": "Écrivez-moi en français, en anglais ou en arabe.",
    "li2": "Voir mon profil LinkedIn",
    "o.n": "Votre nom",
    "o.e": "Votre e-mail",
    "o.s": "Sujet",
    "o.m": "Message",
    "o.b": "Envoyer le message",
    "foot": "Iheb Zaidi, Tunisie"
  },
  "ar": {
    "x0.0": "تطبيقات متكاملة باستعمال Python وFastAPI وAngular وNext.js",
    "x0.1": "أنظمة RAG: معالجة التضمينات وقواعد بيانات متجهية ونماذج لغوية عبر LangChain",
    "x0.2": "Docker وKubernetes مع Helm وCI/CD والمراقبة عبر Prometheus وGrafana",
    "x0.3": "مراجعة الشيفرة والتخطيط بمنهجية Scrum على Jira",
    "x0.t": "مهندس برمجيات وبيانات",
    "x0.m": "Elyadata، نوفمبر 2025 – إلى اليوم",
    "x1.0": "الإجابة عن الأسئلة انطلاقا من النصوص والصوت والصور والفيديو",
    "x1.1": "نشر Llama 2 وMistral وGemma وQwen2 عبر Ollama وHugging Face",
    "x1.2": "Whisper للصوت، وBLIP وTesseract للصور، وFFmpeg وLLaVA للفيديو",
    "x1.3": "FastAPI وAngular، مع Prometheus وGrafana وJaeger للمراقبة",
    "x1.t": "تربص ختم الدراسة: نظام RAG متعدد الوسائط",
    "x1.m": "Elyadata، فيفري – جويلية 2025",
    "x2.0": "نماذج LSTM وRandom Forest وLightGBM وXGBoost على سلاسل زمنية",
    "x2.1": "خادم FastAPI وواجهة ويب ونشر عبر Docker",
    "x2.t": "تربص في تعلم الآلة: توقع المبيعات",
    "x2.m": "Elyadata، جوان – أوت 2024",
    "x3.0": "إعادة بناء فضاء إدارة السجل الوطني الخاص بمكاتب التسجيل",
    "x3.1": "MySQL وPHP، مع النشر على CentOS 7 وشهادة SSL",
    "x3.t": "تربص في البرمجيات والبيانات",
    "x3.m": "الوكالة التونسية للإنترنت، جويلية – أوت 2023",
    "x4.0": "مراقبة مباشرة لتطبيق توسيم الملفات الصوتية",
    "x4.1": "Kafka وSpark Streaming وواجهة برمجية Python وواجهة Angular وDocker",
    "x4.t": "تربص في البرمجيات والبيانات: مراقبة آنية",
    "x4.m": "Elyadata، جانفي – جوان 2022",
    "x5.0": "واجهات REST باستعمال FastAPI وقواعد بيانات MySQL",
    "x5.t": "تربص في البرمجيات والبيانات",
    "x5.m": "Elyadata، جوان – أوت 2021",
    "x6.0": "اختصاص هندسة البرمجيات",
    "x6.t": "شهادة مهندس في الإعلامية",
    "x6.m": "ESPRIT، تونس، 2022 – 2025",
    "x7.0": "البيانات الضخمة وتحليل البيانات، بالمدرسة المركزية الخاصة للإعلامية والاتصالات",
    "x7.t": "الإجازة التطبيقية في الإعلامية",
    "x7.m": "École Centrale، تونس، 2019 – 2022",
    "code": "عرض الشيفرة على GitHub",
    "p1.t": "أسئلة حول سيرة ذاتية",
    "p1.d": "حمّل سيرة ذاتية بصيغة PDF أو DOCX واطرح سؤالا لتحصل على إجابة من الوثيقة.",
    "p2.t": "توقع المبيعات",
    "p2.d": "يدرّب أربعة نماذج توقع على ملف مبيعات ويقارن نتائجها. أُنجز لدى Elyadata سنة 2024.",
    "p3.t": "تحديث تلقائي للمكتبات",
    "p3.d": "يبيّن كيف يحافظ Renovate على تحديث مكتبات واجهة برمجية وقاعدة بياناتها.",
    "p4.t": "إدارة التربصات، ESPRIT",
    "p4.d": "تطبيق ويب بخدمات مصغرة وهندسة سداسية، مع تسجيل الدخول عبر Keycloak وتخزين الملفات في MinIO.",
    "p5.t": "Trocit، ESPRIT",
    "p5.d": "تطبيق مكتبي وجوال للمجتمعات والنوادي والتقييمات، أنجزه فريق من ستة أعضاء.",
    "codem": "النسخة المحمولة",
    "p6.t": "نظام RAG متعدد الوسائط",
    "p6.d": "يجيب عن الأسئلة انطلاقا من النصوص والصوت والصور والفيديو. مشروع ختم دراستي لدى Elyadata سنة 2025.",
    "p7.t": "مراقبة آنية",
    "p7.d": "يعرض مباشرة نشاط تطبيق لتوسيم الملفات الصوتية. أُنجز لدى Elyadata سنة 2022.",
    "p8.t": "إدارة السجل الوطني",
    "p8.d": "إعادة بناء فضاء إدارة مكاتب التسجيل، لدى الوكالة التونسية للإنترنت سنة 2023.",
    "s0": "الذكاء الاصطناعي وتعلم الآلة",
    "s1": "البيانات",
    "s2": "الخلفية",
    "s3": "الواجهات",
    "s4": "قواعد البيانات",
    "s5": "النشر",
    "s6": "المراقبة",
    "s7": "اللغات",
    "s7v": "العربية (اللغة الأم)، الفرنسية (بطلاقة)، الإنجليزية (مستوى مهني)",
    "m.t": "إخفاء البيانات",
    "m.d": "أداة مفتوحة المصدر تزيل البيانات الشخصية من الملف قبل مشاركته. تعمل بالكامل على حاسوبك، وتحصل المعلومة نفسها دائما على الرمز نفسه.",
    "m.n": "الاسم",
    "m.e": "البريد",
    "m.p": "الهاتف",
    "r.d": "تطبيق ويب تحمّل فيه سيرة ذاتية بصيغة PDF أو DOCX وتطرح أسئلة عنها. يجد المقاطع الأقرب ثم يكتب نموذج لغوي الإجابة انطلاقا منها.",
    "r.n": "مثال بسيرة ذاتية خيالية وإجابات معدّة مسبقا. اختر سؤالا.",
    "r.1": "Alice Exemple، محللة بيانات",
    "r.2": "2022 – 2025: محللة في شركة تجارية. أعدت تقارير المبيعات باستعمال Power BI.",
    "r.3": "2020 – 2022: مساعدة في شركة لوجستية. نظفت بيانات المخزون باستعمال Python.",
    "r.4": "ماجستير في الإحصاء، 2020.",
    "r.5": "اللغات: الفرنسية والإنجليزية والإسبانية.",
    "mm.n": "مثال بملفات خيالية وإجابات معدّة مسبقا. اختر ملفا.",
    "mm.t": "نظام RAG متعدد الوسائط",
    "mm.d": "يجيب عن الأسئلة انطلاقا من النصوص والصوت والصور والفيديو. مشروع ختم دراستي لدى Elyadata سنة 2025.",
    "sh.n": "تسجيلات من التطبيق الحقيقي ببيانات تجريبية.",
    "sh.t": "متجر إلكتروني دولي",
    "sh.d": "متجر متكامل بعشر لغات: الدفع بالبطاقة أو نقدا، وتتبع التوصيل على الخريطة، ومساعد ذكي للعملاء، وفضاء إدارة مؤمّن.",
    "tv.n": "مثال مبسط رُسم لهذه الصفحة. لا يُحجز أي مشوار.",
    "mine": "دوري",
    "tv.r": "أطلقت المشروع وأنجزت موقع الويب وقدمت أفكارا للمنتج. ثم واصل زميل تطوير التطبيق.",
    "team": "مشروع جماعي",
    "tv.t": "Travioo، حجز سائق خاص",
    "tv.d": "تطبيق جوال وموقع ويب للعملاء والسائقين والإدارة. السعر معروف قبل الرحلة، ويتابع العميل السائق مباشرة على الخريطة.",
    "rg.n": "مثال مبسط. لا يتم أي حجز فعلي.",
    "rg.s": "1. اختر خدمة",
    "rg.h": "2. اختر وقتا",
    "rg.r": "طورته مع زميل.",
    "rg.t": "Re-Glow، صالون حلاقة وسبا",
    "rg.d": "يحجز العملاء عبر الإنترنت ويجمعون نقاط الوفاء ويشترون المنتجات. ويدير الصالون المواعيد والخدمات والموظفين والإحصائيات.",
    "gi.t": "خلال التربصات",
    "gi.d": "خمسة تربصات في مؤسستين، من 2021 إلى 2025.",
    "gp.t": "مشاريع شخصية وجماعية",
    "gp.d": "أنجزتها بمفردي أو مع مطورين آخرين. جرّب الأمثلة أدناه.",
    "ga.t": "مشاريع جامعية",
    "ga.d": "مشاريع جماعية خلال دراستي الهندسية في ESPRIT.",
    "skip": "انتقل إلى المحتوى",
    "n0": "من أنا",
    "n1": "المسيرة",
    "n2": "المشاريع",
    "n3": "المهارات",
    "n4": "التواصل",
    "h1": "Iheb Zaidi",
    "role": "مهندس برمجيات وبيانات",
    "about": "أحوّل الوثائق والتسجيلات والبيانات الخام إلى تطبيقات يمكن طرح الأسئلة عليها. أعمل على السلسلة كاملة: واجهة Python البرمجية ونماذج الذكاء الاصطناعي وواجهة الويب والنشر على Kubernetes.",
    "li": "حسابي على LinkedIn",
    "wa": "تحدث معي على WhatsApp",
    "mail": "راسلني",
    "b.t": "من أنا",
    "b.1": "أنا مهندس إعلامية من تونس، مختص في هندسة البرمجيات، مع تكوين أول في البيانات الضخمة. أحب المشاريع التي تجمع بينهما: برمجيات مفيدة مبنية على البيانات والذكاء الاصطناعي.",
    "b.2": "بدأت بتربص لدى Elyadata سنة 2021، وعدت إليها ثلاث مرات، ثم انضممت إلى الفريق سنة 2025. أعمل بدقة، بمفردي أو ضمن فريق.",
    "b.x": "الخبرة في البرمجيات والبيانات",
    "b.xd": "20 شهرا من التربصات، ثم عمل بدوام كامل منذ نوفمبر 2025",
    "b.s": "الدراسة",
    "b.s1": "شهادة مهندس، هندسة البرمجيات",
    "b.s2": "إجازة، البيانات الضخمة وتحليل البيانات",
    "b.l": "اللغات",
    "b.ld": "العربية والفرنسية والإنجليزية",
    "f.t": "اطرح سؤالا واحصل على إجابة من ملفاتك",
    "f.d": "هذا هو النظام الذي أنجزته في مشروع ختم الدراسة لدى Elyadata. يقرأ النصوص والصوت والصور والفيديو ثم يجيب انطلاقا مما وجده.",
    "x.t": "شاهده يعمل مع كل نوع من الملفات",
    "x.d": "الملفات خيالية. نص اللافتة قرأه Tesseract فعلا. أما النتائج الأخرى فقد كُتبت مسبقا.",
    "a.t": "جرّب بأسئلة عني",
    "a.d": "كتبت هذه الإجابات مسبقا انطلاقا من سيرتي الذاتية.",
    "e.t": "الدراسة والعمل جنبا إلى جنب",
    "e.d": "عملت في شركات خلال دراستي، ثم التحقت بـ Elyadata بدوام كامل في نوفمبر 2025. افتح أي سطر لعرض التفاصيل.",
    "l1": "العمل الحالي",
    "l2": "التربصات",
    "l3": "الدراسة",
    "p.t": "المشاريع",
    "k.t": "المهارات",
    "c.t": "الشهادات",
    "c4": "British Council Aptis، الإنجليزية، 2021",
    "c5": "Certificat Voltaire، الفرنسية، 2021",
    "q.t": "هل لديك وظيفة أو مشروع بيانات للنقاش؟",
    "q.d": "راسلني بالعربية أو الفرنسية أو الإنجليزية.",
    "li2": "عرض ملفي على LinkedIn",
    "o.n": "اسمك",
    "o.e": "بريدك الإلكتروني",
    "o.s": "الموضوع",
    "o.m": "الرسالة",
    "o.b": "إرسال الرسالة",
    "foot": "Iheb Zaidi، تونس"
  }
};

// Buttons and animated diagram, in the three languages.
const UI = {
  "en": {
    "pause": "Pause the animation",
    "play": "Play the animation",
    "mask": "Mask the data",
    "show": "Show the original",
    "copy": "Copy the address",
    "copied": "Address copied",
    "dark": "Switch to dark mode",
    "light": "Switch to light mode",
    "sending": "Sending the message.",
    "sent": "Message sent. Thank you, I will reply by email.",
    "failed": "The message was not sent. Your text is still here: try again, or write to me on WhatsApp.",
    "hello": "Hello Iheb, I found your portfolio and would like to talk with you.",
    "title": "Iheb Zaidi, Software Data Engineer",
    "flow": [
      [
        "Documents",
        "Audio",
        "Images",
        "Video"
      ],
      "Read",
      "Index",
      "Answer"
    ],
    "alt": "Documents, audio, images and video are read with FFmpeg, Whisper, BLIP, Tesseract and LLaVA, indexed with embeddings and ChromaDB, then a language model answers with LangChain, Ollama and Hugging Face.",
    "qa": [
      [
        "What does he do today?",
        "I have been a Software Data Engineer at Elyadata since November 2025. I build full-stack applications and RAG systems, and I deploy them on Kubernetes."
      ],
      [
        "Has he worked with real-time data?",
        "Yes. In 2022 I built live monitoring for an audio annotation application, with Kafka, Spark Streaming, a Python API and an Angular interface."
      ],
      [
        "Which AI models has he deployed?",
        "Llama 2, Mistral, Gemma and Qwen2 with Ollama and Hugging Face. I also used Whisper for audio, BLIP and Tesseract for images, and LLaVA for video."
      ],
      [
        "Which languages does he speak?",
        "Arabic is my native language. I speak fluent French and professional English."
      ]
    ],
    "rag": [
      [
        "How many years of experience?",
        [
          1,
          2
        ],
        "Five years, from 2020 to 2025: first in logistics, then in retail."
      ],
      [
        "Does she know Python?",
        [
          2
        ],
        "Yes. She used Python to clean stock data between 2020 and 2022."
      ],
      [
        "Which languages does she speak?",
        [
          4
        ],
        "French, English and Spanish."
      ]
    ],
    "mm": [
      [
        "Document",
        "contract.pdf, page 4",
        "Who must be told about a delay?",
        "The client, within 48 hours, as clause 7 says."
      ],
      [
        "Audio",
        "meeting.mp3, at 2:14",
        "What did the team decide?",
        "To launch the new version in March."
      ],
      [
        "Image",
        "sign.jpg",
        "When is the shop closed?",
        "On Mondays, according to the sign."
      ],
      [
        "Video",
        "workshop.mp4, at 1:37",
        "When does the machine stop?",
        "At 1:37, just after the red light comes on."
      ]
    ],
    "found": "Found in",
    "sign": "Closed on Mondays",
    "clause": "7. Delays",
    "shop": [
      "Shop and payment",
      "AI assistant",
      "Administration",
      "Driver app"
    ],
    "ride": [
      "Station to airport. Price known in advance: €24.",
      "Looking for a driver.",
      "Driver found. Follow the car on the map.",
      "Your driver has arrived.",
      "On the way to the airport.",
      "You have arrived. You can now rate your driver."
    ],
    "book": "Book this ride",
    "again": "Start again",
    "services": [
      "Haircut, 30 min",
      "Colour, 90 min",
      "Spa treatment, 60 min"
    ],
    "pick": "Your appointment will appear here.",
    "pickTime": "Now choose a time.",
    "booked": "Booked: {s}, at {h}. You pay at the salon and earn 10 loyalty points.",
    "run": {
      "file": "The file",
      "page": "Text of the page",
      "near": "The question is closest to passage {n}.",
      "listen": "Listen",
      "stop": "Stop",
      "reads": "reads the text",
      "sees": "describes the picture",
      "cut": "cuts the video into images",
      "frames": "describes each image",
      "runs": [
        [
          [
            "page",
            "",
            "6. Payment within 30 days."
          ],
          [
            "page",
            "",
            "7. Delays: tell the client within 48 hours."
          ],
          [
            "page",
            "",
            "8. One month’s notice to end the contract."
          ]
        ],
        [
          [
            "whisper",
            "2:08",
            "The tests are finished."
          ],
          [
            "whisper",
            "2:14",
            "We launch the new version in March."
          ],
          [
            "whisper",
            "2:21",
            "We tell the customers in February."
          ]
        ],
        [
          [
            "tesseract",
            "",
            "Closed on Mondays"
          ],
          [
            "blip",
            "",
            "A sign in front of a shop"
          ]
        ],
        [
          [
            "llava",
            "1:20",
            "The machine is running."
          ],
          [
            "llava",
            "1:37",
            "The red light is on and the machine has stopped."
          ],
          [
            "llava",
            "1:52",
            "Someone opens the cover."
          ]
        ]
      ]
    }
  },
  "fr": {
    "pause": "Mettre l’animation en pause",
    "play": "Relancer l’animation",
    "mask": "Masquer les données",
    "show": "Afficher l’original",
    "copy": "Copier l’adresse",
    "copied": "Adresse copiée",
    "dark": "Passer en mode sombre",
    "light": "Passer en mode clair",
    "sending": "Envoi du message.",
    "sent": "Message envoyé. Merci, je vous répondrai par e-mail.",
    "failed": "Le message n’est pas parti. Votre texte est toujours là : réessayez, ou écrivez-moi sur WhatsApp.",
    "hello": "Bonjour Iheb, j’ai vu votre portfolio et j’aimerais échanger avec vous.",
    "title": "Iheb Zaidi, Software Data Engineer",
    "flow": [
      [
        "Documents",
        "Audio",
        "Images",
        "Vidéo"
      ],
      "Lire",
      "Indexer",
      "Répondre"
    ],
    "alt": "Les documents, l’audio, les images et la vidéo sont lus avec FFmpeg, Whisper, BLIP, Tesseract et LLaVA, indexés avec des embeddings et ChromaDB, puis un modèle de langage répond avec LangChain, Ollama et Hugging Face.",
    "qa": [
      [
        "Que fait-il aujourd’hui ?",
        "Je suis Software Data Engineer chez Elyadata depuis novembre 2025. Je construis des applications full-stack et des systèmes RAG, et je les déploie sur Kubernetes."
      ],
      [
        "A-t-il travaillé sur du temps réel ?",
        "Oui. En 2022, j’ai construit la supervision en direct d’une application d’annotation audio, avec Kafka, Spark Streaming, une API Python et une interface Angular."
      ],
      [
        "Quels modèles d’IA a-t-il déployés ?",
        "Llama 2, Mistral, Gemma et Qwen2 avec Ollama et Hugging Face. J’ai aussi utilisé Whisper pour l’audio, BLIP et Tesseract pour les images, et LLaVA pour la vidéo."
      ],
      [
        "Quelles langues parle-t-il ?",
        "L’arabe est ma langue maternelle. Je parle couramment français et j’ai un niveau professionnel en anglais."
      ]
    ],
    "rag": [
      [
        "Combien d’années d’expérience ?",
        [
          1,
          2
        ],
        "Cinq ans, de 2020 à 2025 : d’abord en logistique, puis dans le commerce."
      ],
      [
        "Connaît-elle Python ?",
        [
          2
        ],
        "Oui. Elle a utilisé Python pour nettoyer des données de stock entre 2020 et 2022."
      ],
      [
        "Quelles langues parle-t-elle ?",
        [
          4
        ],
        "Le français, l’anglais et l’espagnol."
      ]
    ],
    "mm": [
      [
        "Document",
        "contrat.pdf, page 4",
        "Qui prévenir en cas de retard ?",
        "Le client, sous 48 heures, d’après la clause 7."
      ],
      [
        "Audio",
        "reunion.mp3, à 2:14",
        "Qu’a décidé l’équipe ?",
        "De lancer la nouvelle version en mars."
      ],
      [
        "Image",
        "panneau.jpg",
        "Quand la boutique est-elle fermée ?",
        "Le lundi, d’après le panneau."
      ],
      [
        "Vidéo",
        "atelier.mp4, à 1:37",
        "Quand la machine s’arrête-t-elle ?",
        "À 1:37, juste après l’allumage du voyant rouge."
      ]
    ],
    "found": "Trouvé dans",
    "sign": "Fermé le lundi",
    "clause": "7. Retards",
    "shop": [
      "Boutique et paiement",
      "Assistant IA",
      "Administration",
      "Application livreur"
    ],
    "ride": [
      "De la gare à l’aéroport. Prix connu à l’avance : 24 €.",
      "Recherche d’un chauffeur.",
      "Chauffeur trouvé. Suivez la voiture sur la carte.",
      "Votre chauffeur est arrivé.",
      "En route vers l’aéroport.",
      "Vous êtes arrivé. Vous pouvez noter votre chauffeur."
    ],
    "book": "Réserver cette course",
    "again": "Recommencer",
    "services": [
      "Coupe, 30 min",
      "Couleur, 90 min",
      "Soin spa, 60 min"
    ],
    "pick": "Votre rendez-vous s’affichera ici.",
    "pickTime": "Choisissez maintenant une heure.",
    "booked": "Réservé : {s}, à {h}. Vous payez au salon et gagnez 10 points de fidélité.",
    "run": {
      "file": "Le fichier",
      "page": "Texte de la page",
      "near": "La question est la plus proche du passage {n}.",
      "listen": "Écouter",
      "stop": "Arrêter",
      "reads": "lit le texte",
      "sees": "décrit l’image",
      "cut": "découpe la vidéo en images",
      "frames": "décrit chaque image",
      "runs": [
        [
          [
            "page",
            "",
            "6. Paiement sous 30 jours."
          ],
          [
            "page",
            "",
            "7. Retards : prévenir le client sous 48 heures."
          ],
          [
            "page",
            "",
            "8. Un mois de préavis pour arrêter le contrat."
          ]
        ],
        [
          [
            "whisper",
            "2:08",
            "Les tests sont terminés."
          ],
          [
            "whisper",
            "2:14",
            "On lance la nouvelle version en mars."
          ],
          [
            "whisper",
            "2:21",
            "On prévient les clients en février."
          ]
        ],
        [
          [
            "tesseract",
            "",
            "Fermé le lundi"
          ],
          [
            "blip",
            "",
            "Un panneau devant une boutique"
          ]
        ],
        [
          [
            "llava",
            "1:20",
            "La machine fonctionne."
          ],
          [
            "llava",
            "1:37",
            "Le voyant rouge est allumé et la machine est arrêtée."
          ],
          [
            "llava",
            "1:52",
            "Quelqu’un ouvre le capot."
          ]
        ]
      ]
    }
  },
  "ar": {
    "pause": "إيقاف الحركة",
    "play": "تشغيل الحركة",
    "mask": "إخفاء البيانات",
    "show": "عرض الأصل",
    "copy": "نسخ العنوان",
    "copied": "تم نسخ العنوان",
    "dark": "الوضع الداكن",
    "light": "الوضع الفاتح",
    "sending": "جار إرسال الرسالة.",
    "sent": "تم إرسال الرسالة. شكرا، سأجيبك عبر البريد.",
    "failed": "لم تُرسل الرسالة. نصك ما زال هنا: أعد المحاولة أو راسلني على WhatsApp.",
    "hello": "مرحبا إيهاب، اطلعت على موقعك وأود التحدث معك.",
    "title": "Iheb Zaidi، مهندس برمجيات وبيانات",
    "flow": [
      [
        "وثائق",
        "صوت",
        "صور",
        "فيديو"
      ],
      "قراءة",
      "فهرسة",
      "إجابة"
    ],
    "alt": "تُقرأ الوثائق والصوت والصور والفيديو باستعمال FFmpeg وWhisper وBLIP وTesseract وLLaVA، ثم تُفهرس باستعمال embeddings وChromaDB، ثم يجيب نموذج لغوي باستعمال LangChain وOllama وHugging Face.",
    "qa": [
      [
        "ماذا يعمل اليوم؟",
        "أعمل مهندس برمجيات وبيانات لدى Elyadata منذ نوفمبر 2025. أبني تطبيقات متكاملة وأنظمة RAG وأنشرها على Kubernetes."
      ],
      [
        "هل عمل على البيانات الآنية؟",
        "نعم. في 2022 أنجزت مراقبة مباشرة لتطبيق توسيم صوتي باستعمال Kafka وSpark Streaming وواجهة برمجية Python وواجهة Angular."
      ],
      [
        "ما نماذج الذكاء الاصطناعي التي نشرها؟",
        "Llama 2 وMistral وGemma وQwen2 عبر Ollama وHugging Face. واستعملت أيضا Whisper للصوت وBLIP وTesseract للصور وLLaVA للفيديو."
      ],
      [
        "ما اللغات التي يتحدثها؟",
        "العربية لغتي الأم، وأتحدث الفرنسية بطلاقة والإنجليزية بمستوى مهني."
      ]
    ],
    "rag": [
      [
        "كم سنة من الخبرة لديها؟",
        [
          1,
          2
        ],
        "خمس سنوات، من 2020 إلى 2025: في اللوجستيات أولا ثم في التجارة."
      ],
      [
        "هل تعرف Python؟",
        [
          2
        ],
        "نعم. استعملت Python لتنظيف بيانات المخزون بين 2020 و2022."
      ],
      [
        "ما اللغات التي تتحدثها؟",
        [
          4
        ],
        "الفرنسية والإنجليزية والإسبانية."
      ]
    ],
    "mm": [
      [
        "وثيقة",
        "contract.pdf، الصفحة 4",
        "من يجب إعلامه عند التأخير؟",
        "العميل، خلال 48 ساعة، حسب البند 7."
      ],
      [
        "صوت",
        "meeting.mp3، عند 2:14",
        "ماذا قرر الفريق؟",
        "إطلاق النسخة الجديدة في مارس."
      ],
      [
        "صورة",
        "sign.jpg",
        "متى يغلق المتجر؟",
        "يوم الاثنين، حسب اللافتة."
      ],
      [
        "فيديو",
        "workshop.mp4، عند 1:37",
        "متى تتوقف الآلة؟",
        "عند 1:37، مباشرة بعد اشتعال الضوء الأحمر."
      ]
    ],
    "found": "وُجد في",
    "sign": "مغلق يوم الاثنين",
    "clause": "7. التأخير",
    "shop": [
      "المتجر والدفع",
      "المساعد الذكي",
      "الإدارة",
      "تطبيق الموصّل"
    ],
    "ride": [
      "من المحطة إلى المطار. السعر معروف مسبقا: 24 يورو.",
      "جار البحث عن سائق.",
      "تم العثور على سائق. تابع السيارة على الخريطة.",
      "وصل سائقك.",
      "في الطريق إلى المطار.",
      "لقد وصلت. يمكنك الآن تقييم السائق."
    ],
    "book": "احجز هذا المشوار",
    "again": "إعادة",
    "services": [
      "قص الشعر، 30 دقيقة",
      "صبغة، 90 دقيقة",
      "عناية سبا، 60 دقيقة"
    ],
    "pick": "سيظهر موعدك هنا.",
    "pickTime": "اختر الآن وقتا.",
    "booked": "تم الحجز: {s}، على الساعة {h}. الدفع في الصالون، وتربح 10 نقاط وفاء.",
    "run": {
      "file": "الملف",
      "page": "نص الصفحة",
      "near": "السؤال أقرب إلى المقطع {n}.",
      "listen": "استمع",
      "stop": "إيقاف",
      "reads": "يقرأ النص",
      "sees": "يصف الصورة",
      "cut": "يقسّم الفيديو إلى صور",
      "frames": "يصف كل صورة",
      "runs": [
        [
          [
            "page",
            "",
            "6. الدفع خلال 30 يوما."
          ],
          [
            "page",
            "",
            "7. التأخير: إعلام العميل خلال 48 ساعة."
          ],
          [
            "page",
            "",
            "8. إشعار بشهر واحد لإنهاء العقد."
          ]
        ],
        [
          [
            "whisper",
            "2:08",
            "انتهت الاختبارات."
          ],
          [
            "whisper",
            "2:14",
            "سنطلق النسخة الجديدة في مارس."
          ],
          [
            "whisper",
            "2:21",
            "سنعلم العملاء في فبراير."
          ]
        ],
        [
          [
            "tesseract",
            "",
            "مغلق يوم الاثنين"
          ],
          [
            "blip",
            "",
            "لافتة أمام متجر"
          ]
        ],
        [
          [
            "llava",
            "1:20",
            "الآلة تعمل."
          ],
          [
            "llava",
            "1:37",
            "الضوء الأحمر مشتعل والآلة متوقفة."
          ],
          [
            "llava",
            "1:52",
            "شخص يفتح الغطاء."
          ]
        ]
      ]
    }
  }
};
