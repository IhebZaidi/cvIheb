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
    "x1.2": "Whisper pour l’audio, BLIP et Tesseract pour les images, LLaVA pour la vidéo",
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
    "p2.d": "Entraîne quatre modèles de prévision sur un fichier de ventes et compare leurs résultats.",
    "p3.t": "Mises à jour automatiques",
    "p3.d": "Montre comment Renovate garde à jour les bibliothèques d’une API et de sa base de données.",
    "p4.t": "Gestion de stages, ESPRIT",
    "p4.d": "Application web en microservices, architecture hexagonale, connexion avec Keycloak et fichiers stockés dans MinIO.",
    "p5.t": "Trocit, ESPRIT",
    "p5.d": "Application desktop et mobile pour les communautés, les clubs et les avis, réalisée par une équipe de six.",
    "s0": "IA et machine learning",
    "s1": "Données",
    "s2": "Backend",
    "s3": "Frontend",
    "s4": "Bases de données",
    "s5": "Déploiement",
    "s6": "Supervision",
    "s7": "Langues parlées",
    "s7v": "Arabe (langue maternelle), français (courant), anglais (professionnel)",
    "skip": "Aller au contenu",
    "n1": "Parcours",
    "n2": "Projets",
    "n3": "Compétences",
    "n4": "Contact",
    "h1": "Iheb Zaidi",
    "role": "Software Data Engineer",
    "about": "Je transforme des documents, des enregistrements et des données brutes en applications que l’on peut interroger. Je travaille sur toute la chaîne : l’API Python, les modèles d’IA, l’interface web et le déploiement sur Kubernetes.",
    "mail": "M’écrire",
    "wa": "Discuter sur WhatsApp",
    "f.t": "Posez une question, la réponse vient de vos propres fichiers",
    "f.d": "C’est le système que j’ai construit pour mon projet de fin d’études chez Elyadata. Il lit du texte, de l’audio, des images et de la vidéo, puis répond à partir de ce qu’il a trouvé.",
    "a.t": "Essayez avec des questions sur moi",
    "a.d": "J’ai écrit ces réponses à l’avance, à partir de mon CV.",
    "e.t": "Études et expérience, côte à côte",
    "e.d": "J’ai travaillé en entreprise pendant mes études, puis rejoint Elyadata à plein temps en novembre 2025. Ouvrez une ligne pour voir le détail.",
    "l1": "Poste actuel",
    "l2": "Stages",
    "l3": "Études",
    "p.t": "Projets",
    "m.t": "Masque-données",
    "m.d": "Un outil open source qui retire les données personnelles d’un fichier avant de le partager. Tout se passe sur votre ordinateur, et une même donnée reçoit toujours la même étiquette.",
    "m.n": "Nom",
    "m.e": "E-mail",
    "m.p": "Téléphone",
    "k.t": "Compétences",
    "c.t": "Certifications",
    "c4": "British Council Aptis, anglais, 2021",
    "c5": "Certificat Voltaire, français, 2021",
    "q.t": "Un poste ou un projet data à me proposer ?",
    "q.d": "Écrivez-moi en français, en anglais ou en arabe.",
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
    "x1.2": "Whisper للصوت، وBLIP وTesseract للصور، وLLaVA للفيديو",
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
    "p2.d": "يدرّب أربعة نماذج توقع على ملف مبيعات ويقارن نتائجها.",
    "p3.t": "تحديث تلقائي للمكتبات",
    "p3.d": "يبيّن كيف يحافظ Renovate على تحديث مكتبات واجهة برمجية وقاعدة بياناتها.",
    "p4.t": "إدارة التربصات، ESPRIT",
    "p4.d": "تطبيق ويب بخدمات مصغرة وهندسة سداسية، مع تسجيل الدخول عبر Keycloak وتخزين الملفات في MinIO.",
    "p5.t": "Trocit، ESPRIT",
    "p5.d": "تطبيق مكتبي وجوال للمجتمعات والنوادي والتقييمات، أنجزه فريق من ستة أعضاء.",
    "s0": "الذكاء الاصطناعي وتعلم الآلة",
    "s1": "البيانات",
    "s2": "الخلفية",
    "s3": "الواجهات",
    "s4": "قواعد البيانات",
    "s5": "النشر",
    "s6": "المراقبة",
    "s7": "اللغات",
    "s7v": "العربية (اللغة الأم)، الفرنسية (بطلاقة)، الإنجليزية (مستوى مهني)",
    "skip": "انتقل إلى المحتوى",
    "n1": "المسيرة",
    "n2": "المشاريع",
    "n3": "المهارات",
    "n4": "التواصل",
    "h1": "Iheb Zaidi",
    "role": "مهندس برمجيات وبيانات",
    "about": "أحوّل الوثائق والتسجيلات والبيانات الخام إلى تطبيقات يمكن طرح الأسئلة عليها. أعمل على السلسلة كاملة: واجهة Python البرمجية ونماذج الذكاء الاصطناعي وواجهة الويب والنشر على Kubernetes.",
    "mail": "راسلني",
    "wa": "تحدث معي على WhatsApp",
    "f.t": "اطرح سؤالا واحصل على إجابة من ملفاتك",
    "f.d": "هذا هو النظام الذي أنجزته في مشروع ختم الدراسة لدى Elyadata. يقرأ النصوص والصوت والصور والفيديو ثم يجيب انطلاقا مما وجده.",
    "a.t": "جرّب بأسئلة عني",
    "a.d": "كتبت هذه الإجابات مسبقا انطلاقا من سيرتي الذاتية.",
    "e.t": "الدراسة والعمل جنبا إلى جنب",
    "e.d": "عملت في شركات خلال دراستي، ثم التحقت بـ Elyadata بدوام كامل في نوفمبر 2025. افتح أي سطر لعرض التفاصيل.",
    "l1": "العمل الحالي",
    "l2": "التربصات",
    "l3": "الدراسة",
    "p.t": "المشاريع",
    "m.t": "إخفاء البيانات",
    "m.d": "أداة مفتوحة المصدر تزيل البيانات الشخصية من الملف قبل مشاركته. تعمل بالكامل على حاسوبك، وتحصل المعلومة نفسها دائما على الرمز نفسه.",
    "m.n": "الاسم",
    "m.e": "البريد",
    "m.p": "الهاتف",
    "k.t": "المهارات",
    "c.t": "الشهادات",
    "c4": "British Council Aptis، الإنجليزية، 2021",
    "c5": "Certificat Voltaire، الفرنسية، 2021",
    "q.t": "هل لديك وظيفة أو مشروع بيانات للنقاش؟",
    "q.d": "راسلني بالعربية أو الفرنسية أو الإنجليزية.",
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
      [
        "Read",
        [
          "Whisper, BLIP,",
          "Tesseract, LLaVA"
        ]
      ],
      [
        "Index",
        [
          "Embeddings,",
          "ChromaDB"
        ]
      ],
      [
        "Answer",
        [
          "LLMs with",
          "LangChain"
        ]
      ]
    ],
    "alt": "Documents, audio, images and video are read, indexed, then used by a language model to answer.",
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
    ]
  },
  "fr": {
    "pause": "Mettre l’animation en pause",
    "play": "Relancer l’animation",
    "mask": "Masquer les données",
    "show": "Afficher l’original",
    "copy": "Copier l’adresse",
    "copied": "Adresse copiée",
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
      [
        "Lire",
        [
          "Whisper, BLIP,",
          "Tesseract, LLaVA"
        ]
      ],
      [
        "Indexer",
        [
          "Embeddings,",
          "ChromaDB"
        ]
      ],
      [
        "Répondre",
        [
          "LLM avec",
          "LangChain"
        ]
      ]
    ],
    "alt": "Les documents, l’audio, les images et la vidéo sont lus, indexés, puis utilisés par un modèle de langage pour répondre.",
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
    ]
  },
  "ar": {
    "pause": "إيقاف الحركة",
    "play": "تشغيل الحركة",
    "mask": "إخفاء البيانات",
    "show": "عرض الأصل",
    "copy": "نسخ العنوان",
    "copied": "تم نسخ العنوان",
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
      [
        "قراءة",
        [
          "Whisper, BLIP,",
          "Tesseract, LLaVA"
        ]
      ],
      [
        "فهرسة",
        [
          "Embeddings,",
          "ChromaDB"
        ]
      ],
      [
        "إجابة",
        [
          "LLM + LangChain"
        ]
      ]
    ],
    "alt": "تُقرأ الوثائق والصوت والصور والفيديو ثم تُفهرس ويستعملها نموذج لغوي للإجابة.",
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
    ]
  }
};
