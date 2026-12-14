// Visitor pages written in the visitor's own language. Each one pairs with an English page (hreflang).
// Have a native speaker review wording before relying on it for advertising.

export interface NativePage {
  lang: 'ar' | 'de' | 'fr' | 'ru' | 'zh';
  path: string;
  enPath: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  sections: { heading: string; text: string }[];
  faqs: { q: string; a: string }[];
  labels: { cars: string; car: string; month: string; day: string; ask: string; faq: string; whatsapp: string; call: string; company: string; licence: string; reviews: string; english: string };
  message: string;
}

export const NATIVE_PAGES: NativePage[] = [
  {
    lang: 'ar',
    path: '/ar/visitors/saudi-arabia/',
    enPath: '/visitors/saudi-arabia/',
    title: 'تأجير سيارات في دبي للسعوديين | نجد لتأجير السيارات',
    description: 'تأجير سيارات في دبي للزوار من السعودية برخصة القيادة السعودية، مع توصيل مجاني لأي مكان في دبي، وسيارات عائلية وفاخرة.',
    h1: 'تأجير سيارات في دبي للزوار من السعودية',
    lead: 'قادم من الرياض أو جدة أو الدمام؟ نوصل لك السيارة مجاناً إلى أي مكان في دبي.',
    sections: [
      { heading: 'الرخصة والمستندات', text: 'رخص القيادة الصادرة من دول مجلس التعاون، ومنها السعودية، مقبولة للزوار. أحضر الرخصة الأصلية وهويتك الوطنية أو جواز السفر. أما المقيمون في الإمارات فيحتاجون إلى رخصة قيادة إماراتية.' },
      { heading: 'سيارات تتسع للعائلة', text: 'لدينا سيارات دفع رباعي بسبعة وثمانية مقاعد تناسب العائلة وأمتعتها. احجز مبكراً في الإجازات المدرسية والأعياد، وأخبرنا إذا كنت تنوي الخروج بالسيارة من الإمارات.' },
      { heading: 'طريقة الحجز', text: 'أرسل لنا عبر واتساب تاريخ الوصول ومكان الإقامة والسيارة التي تفضلها، فنؤكد لك السعر وموعد التسليم قبل تأكيد الحجز.' },
    ],
    faqs: [
      { q: 'هل أحتاج إلى رخصة دولية مع الرخصة السعودية؟', a: 'لا تحتاج إليها في الزيارة إذا كانت رخصتك السعودية سارية.' },
      { q: 'هل التوصيل مجاني؟', a: 'نعم، التوصيل مجاني إلى أي مكان في دبي، إلى الفندق أو الشقة أو المكتب.' },
    ],
    labels: { cars: 'سيارات مناسبة وأسعارها', car: 'السيارة', month: 'شهرياً', day: 'يومياً', ask: 'اطلب السعر', faq: 'أسئلة شائعة', whatsapp: 'احجز عبر واتساب', call: 'اتصل بنا', company: 'شركة مرخصة في دبي منذ عام 2002، رخصة تجارية رقم 532541.', licence: 'الترخيص', reviews: 'آراء العملاء', english: 'English' },
    message: 'السلام عليكم، أرغب في استئجار سيارة في دبي. تاريخ الوصول:',
  },
  {
    lang: 'de',
    path: '/de/visitors/germany/',
    enPath: '/visitors/germany/',
    title: 'Mietwagen in Dubai für Gäste aus Deutschland | Najd',
    description: 'Mietwagen in Dubai mit kostenloser Zustellung im gesamten Stadtgebiet: Audi, BMW, Mercedes, Porsche und SUVs.',
    h1: 'Mietwagen in Dubai für Gäste aus Deutschland',
    lead: 'Deutsche Limousine oder großer SUV: Wir bringen Ihren Wagen kostenlos an jeden Ort in Dubai.',
    sections: [
      { heading: 'Ihr Führerschein', text: 'Deutsche Führerscheine werden für Besucher in der Regel anerkannt. Bringen Sie den Kartenführerschein mit. Bei einem alten Papierführerschein empfiehlt sich zusätzlich ein internationaler Führerschein. Senden Sie uns vorab ein Foto zur Prüfung. Wer seinen Wohnsitz in den VAE hat, braucht einen VAE-Führerschein.' },
      { heading: 'Verkehr in Dubai', text: 'Überall gelten Tempolimits, und feste Radarkameras sind häufig. Die Maut Salik wird dem Mieter berechnet. Halten Sie mehr Abstand, als Sie es von zu Hause gewohnt sind.' },
      { heading: 'So buchen Sie', text: 'Schreiben Sie uns über WhatsApp Ankunftsdatum, Unterkunft und Wunschfahrzeug. Preis und Übergabezeit bestätigen wir, bevor die Buchung gilt.' },
    ],
    faqs: [
      { q: 'Kostet die Zustellung etwas?', a: 'Nein. Die Zustellung ist in ganz Dubai kostenlos.' },
      { q: 'Haben die Fahrzeuge Automatik?', a: 'Ja, die Fahrzeuge in unserer Liste haben ein Automatikgetriebe.' },
    ],
    labels: { cars: 'Passende Fahrzeuge und Preise', car: 'Fahrzeug', month: 'pro Monat', day: 'pro Tag', ask: 'auf Anfrage', faq: 'Häufige Fragen', whatsapp: 'Per WhatsApp buchen', call: 'Anrufen', company: 'Lizenziertes Unternehmen in Dubai seit 2002, Handelslizenz Nr. 532541.', licence: 'Lizenz', reviews: 'Bewertungen', english: 'English' },
    message: 'Hallo, ich möchte in Dubai einen Wagen mieten. Ankunftsdatum:',
  },
  {
    lang: 'fr',
    path: '/fr/visitors/france/',
    enPath: '/visitors/france/',
    title: 'Location de voiture à Dubaï pour les Français | Najd',
    description: 'Location de voiture à Dubaï avec livraison gratuite partout dans la ville : voitures familiales, SUV et berlines.',
    h1: 'Location de voiture à Dubaï pour les voyageurs français',
    lead: 'Du SUV compact à la voiture sept places, nous livrons gratuitement partout à Dubaï.',
    sections: [
      { heading: 'Votre permis de conduire', text: 'Le permis français est généralement accepté pour les visiteurs. Si vous avez encore l’ancien permis rose, emportez aussi un permis international. Envoyez-nous une photo avant le départ. Les résidents des Émirats doivent avoir un permis des Émirats.' },
      { heading: 'Vacances en famille', text: 'Les vacances scolaires françaises tombent souvent pendant les mois agréables à Dubaï. Réservez tôt les grands véhicules et précisez vos besoins en sièges enfants.' },
      { heading: 'Comment réserver', text: 'Envoyez-nous sur WhatsApp votre date d’arrivée, votre hôtel et la voiture souhaitée. Nous confirmons le tarif et l’heure de remise avant toute réservation.' },
    ],
    faqs: [
      { q: 'La livraison est-elle payante ?', a: 'Non, la livraison est gratuite partout à Dubaï.' },
      { q: 'Les péages sont-ils inclus ?', a: 'Les péages Salik sont facturés au locataire.' },
    ],
    labels: { cars: 'Voitures proposées et tarifs', car: 'Voiture', month: 'par mois', day: 'par jour', ask: 'sur demande', faq: 'Questions fréquentes', whatsapp: 'Réserver sur WhatsApp', call: 'Appeler', company: 'Société agréée à Dubaï depuis 2002, licence commerciale n° 532541.', licence: 'Licence', reviews: 'Avis clients', english: 'English' },
    message: 'Bonjour, je souhaite louer une voiture à Dubaï. Date d’arrivée :',
  },
  {
    lang: 'ru',
    path: '/ru/visitors/russia/',
    enPath: '/visitors/russia/',
    title: 'Аренда авто в Дубае для гостей из России | Najd',
    description: 'Аренда автомобиля в Дубае с бесплатной доставкой по всему городу: внедорожники, премиальные седаны и семейные машины.',
    h1: 'Аренда автомобиля в Дубае для гостей из России',
    lead: 'Бесплатно доставим внедорожник или седан в любое место Дубая.',
    sections: [
      { heading: 'Водительские права', text: 'Возьмите с собой российское водительское удостоверение вместе с международным водительским удостоверением и заранее пришлите нам фото обоих документов для проверки. Резидентам ОАЭ нужны права ОАЭ.' },
      { heading: 'Оплата и залог', text: 'Многие российские банковские карты в ОАЭ не принимаются. До поездки уточните у нас, какими способами можно оплатить аренду и внести залог.' },
      { heading: 'Как забронировать', text: 'Напишите нам в WhatsApp дату прилёта, адрес проживания и желаемую машину. Цену и время передачи мы подтверждаем до оформления брони.' },
    ],
    faqs: [
      { q: 'Сколько стоит доставка?', a: 'Доставка по Дубаю бесплатная.' },
      { q: 'Когда лучше бронировать на зиму?', a: 'Как только известны даты: с ноября по март спрос высокий.' },
    ],
    labels: { cars: 'Подходящие автомобили и цены', car: 'Автомобиль', month: 'в месяц', day: 'в день', ask: 'по запросу', faq: 'Частые вопросы', whatsapp: 'Забронировать в WhatsApp', call: 'Позвонить', company: 'Лицензированная компания в Дубае с 2002 года, торговая лицензия № 532541.', licence: 'Лицензия', reviews: 'Отзывы', english: 'English' },
    message: 'Здравствуйте, хочу арендовать машину в Дубае. Дата прилёта:',
  },
  {
    lang: 'zh',
    path: '/zh/visitors/china/',
    enPath: '/visitors/china/',
    title: '迪拜租车（中国游客）| Najd Rent a Car',
    description: '中国游客在迪拜租车：迪拜市内任意地点免费送车，提供自动挡轿车、SUV和七座车型。Najd公司自2002年起在迪拜持牌经营，预订前会与您确认价格和交车时间，欢迎通过邮件或WhatsApp咨询。',
    h1: '中国游客迪拜租车',
    lead: '无论商务出行还是家庭旅行，我们都可将车辆免费送到迪拜市内任意地点。',
    sections: [
      { heading: '驾照要求', text: '请携带中国驾照以及国际驾照或官方翻译件，并在出发前把照片发给我们，以便确认是否可用。阿联酋居民必须持阿联酋驾照驾驶。' },
      { heading: '出行提示', text: '当地路牌使用阿拉伯语和英语。离开机场前请设置好地图导航，并确认手机在阿联酋可以正常上网。过路费（Salik）由租车人承担。' },
      { heading: '预订方式', text: '请告诉我们到达日期、住宿地址和想租的车型。我们会在确认预订之前回复价格和交车时间。' },
    ],
    faqs: [
      { q: '送车收费吗？', a: '迪拜市内免费送车。' },
      { q: '车辆是自动挡吗？', a: '是的，列表中的车辆均为自动挡。' },
    ],
    labels: { cars: '推荐车型与价格', car: '车型', month: '每月', day: '每天', ask: '请咨询', faq: '常见问题', whatsapp: '通过 WhatsApp 预订', call: '致电', company: '迪拜持牌公司，自2002年经营，商业执照号532541。', licence: '营业执照', reviews: '客户评价', english: 'English' },
    message: '您好，我想在迪拜租车。到达日期：',
  },
];
