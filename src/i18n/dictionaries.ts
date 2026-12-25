import type { Locale } from "@/i18n/config";

export type FaqEntry = { q: string; a: string };

export type Dictionary = {
  meta: {
    homeTitle: string;
    homeDescription: string;
    keywords: string[];
    checkoutTitle: string;
    checkoutDescription: string;
    orderTitle: string;
  };
  brand: {
    name: string;
    legal: string;
    sub: string;
    tagline: string;
    description: string;
    logoAlt: string;
    homeAria: string;
  };
  common: {
    skipToMain: string;
    loading: string;
    home: string;
    signInFail: string;
    signInRequired: string;
    continueGoogle: string;
  };
  topbar: { location: string; delivery: string };
  header: {
    account: string;
    accountToast: string;
    accountAria: string;
    wishlist: string;
    wishlistAria: string;
    cart: string;
    cartAria: string;
    searchPlaceholder: string;
    searchAria: string;
    menu: string;
    openMenu: string;
    closeMenu: string;
    mobileMenu: string;
    languageLabel: string;
  };
  nav: {
    aria: string;
    home: string;
    allProducts: string;
    gomay: string;
    gomayAll: string;
    gowchaAll: string;
    sheniAll: string;
    smashanSheni: string;
    chappal: string;
    ghee: string;
    puja: string;
    pujaAll: string;
    about: string;
    faq: string;
    contact: string;
  };
  hero: {
    h1: string;
    sectionAria: string;
    carouselAria: string;
    prev: string;
    next: string;
    dotsAria: string;
    slideAria: string;
    slideDotAria: string;
  };
  trust: { aria: string; items: { top: string; bottom: string }[] };
  categories: { title: string; viewAria: string };
  products: {
    title: string;
    filterAria: string;
    chips: Record<
      "featured" | "all" | "gomay" | "ghee" | "puja" | "wishlist",
      string
    >;
    countTemplate: string;
    clear: string;
    queryResults: string;
    wishlistLabel: string;
    allLabel: string;
    featuredLabel: string;
    groupLabels: Record<
      "gomay" | "ghee" | "puja" | "gowcha" | "sheni" | "chappal",
      string
    >;
    emptyWishTitle: string;
    emptyWishText: string;
    emptySearchTitle: string;
    emptySearchText: string;
    viewAll: string;
    addToCart: string;
    buyNow: string;
    viewDetails: string;
    selectVariant: string;
    selectSizeFirst: string;
    wishlistAdd: string;
    wishlistRemove: string;
    addedToast: string;
    wishAddedToast: string;
    wishRemovedToast: string;
  };
  units: { piece: string; kg: string; gram: string; packet: string; pair: string };
  variant: { pack: string; bag: string; pcs: string; pair: string; packet: string };
  about: {
    imageAlt: string;
    caption: string;
    title: string;
    body: string;
    button: string;
    featuresTitle: string;
    features: string[];
    ctaTitle: string;
    ctaText: string;
    call: string;
    callAria: string;
    whatsapp: string;
    whatsappMsg: string;
  };
  faq: { title: string; lead: string; items: FaqEntry[] };
  footer: {
    logoAlt: string;
    linksTitle: string;
    linksAria: string;
    home: string;
    allProducts: string;
    gomay: string;
    ghee: string;
    puja: string;
    about: string;
    faq: string;
    productsTitle: string;
    productsAria: string;
    contactTitle: string;
    mapAria: string;
    delivery: string;
    orderInfo: string;
    whatsapp: string;
    whatsappMsg: string;
    rights: string;
    madeWith: string;
  };
  floating: { aria: string; whatsappMsg: string };
  cart: {
    title: string;
    closeAria: string;
    emptyTitle: string;
    emptyText: string;
    browse: string;
    qtyAria: string;
    decAria: string;
    incAria: string;
    removeAria: string;
    perksDelivery: string;
    perksPure: string;
    total: string;
    note: string;
    checkout: string;
    waHelp: string;
    waInfoMsg: string;
    waOrderIntro: string;
    call: string;
    clear: string;
    cleared: string;
  };
  product: {
    home: string;
    products: string;
    breadcrumbAria: string;
    descriptionTitle: string;
    detailsTitle: string;
    unitPriceLabel: string;
    optionsLabel: string;
    orderTypeLabel: string;
    madeToOrder: string;
    inStock: string;
    deliveryLabel: string;
    deliveryValue: string;
    courierNote: string;
    selectVariant: string;
    optionAria: string;
    quantity: string;
    decQty: string;
    incQty: string;
    addToCart: string;
    buyNow: string;
    wishlistAdd: string;
    wishlistRemove: string;
    whatsappAsk: string;
    waMsg: string;
    badgePure: string;
    badgeDelivery: string;
    badgePayment: string;
    addedToast: string;
    wishAddedToast: string;
    wishRemovedToast: string;
    relatedTitle: string;
    relatedLead: string;
    backToProducts: string;
    notFoundTitle: string;
    notFoundText: string;
  };
  checkout: {
    title: string;
    lead: string;
    stepsAria: string;
    stepCart: string;
    stepDetails: string;
    stepConfirm: string;
    emptyTitle: string;
    emptyText: string;
    browse: string;
    formTitle: string;
    contactTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    addressLabel: string;
    addressPlaceholder: string;
    useLocation: string;
    locating: string;
    locationError: string;
    locationHelp: string;
    paymentTitle: string;
    codTitle: string;
    codText: string;
    onlineTitle: string;
    onlineText: string;
    onlineNote: string;
    summaryTitle: string;
    itemsCount: string;
    subtotal: string;
    shippingNote: string;
    total: string;
    placeOrder: string;
    placing: string;
    paying: string;
    paymentFailed: string;
    paymentCancelled: string;
    secureNote: string;
    errName: string;
    errPhone: string;
    errAddress: string;
    errCart: string;
    backToCart: string;
    continueShopping: string;
    qtyLabel: string;
    locationAppended: string;
  };
  order: {
    confirmedTitle: string;
    pendingTitle: string;
    confirmedText: string;
    pendingText: string;
    idLabel: string;
    dateLabel: string;
    statusLabel: string;
    statusPlaced: string;
    statusPending: string;
    customerTitle: string;
    nameLabel: string;
    phoneLabel: string;
    addressLabel: string;
    paymentTitle: string;
    paymentCod: string;
    paymentOnline: string;
    itemsTitle: string;
    totalLabel: string;
    shippingNote: string;
    whatsappBtn: string;
    callBtn: string;
    continueShopping: string;
    upiTitle: string;
    upiPay: string;
    upiIdLabel: string;
    upiCopy: string;
    upiCopied: string;
    upiNote: string;
    onlineNoUpi: string;
    notFoundTitle: string;
    notFoundText: string;
    homeBtn: string;
    waGreeting: string;
    waIntro: string;
    waOutro: string;
  };
  orders: {
    title: string;
    subtitle: string;
    loading: string;
    refresh: string;
    refreshing: string;
    error: string;
    empty: string;
    emptyFiltered: string;
    filterAll: string;
    statusPending: string;
    statusShipped: string;
    statusCompleted: string;
    statusRejected: string;
    orderLabel: string;
    itemsTitle: string;
    totalLabel: string;
    cod: string;
    online: string;
    openMap: string;
    deleteBtn: string;
    deleting: string;
    deleteConfirm: string;
    productFallback: string;
  };
};

const mr: Dictionary = {
  meta: {
    homeTitle:
      "Shree Swami Samarth Gaushala | श्री स्वामी समर्थ गौशाळा – लावणगेरे, सातारा",
    homeDescription:
      "श्री स्वामी समर्थ गौशाळा, लावणगेरे, सातारा येथील शुद्ध, नैसर्गिक व सात्विक गोमय व गौउत्पादने. गोवऱ्या, गावठी शेणी, शुद्ध देशी गायीचे तूप, भीमसेनी कपूर, अखंड तांदूळ, हवन समिधा व गोमय चप्पल – ऑनलाइन ऑर्डर, संपूर्ण भारतात डिलिव्हरी.",
    keywords: [
      "श्री स्वामी समर्थ गौशाळा",
      "गौशाळा लावणगेरे सातारा",
      "गोमय उत्पादने",
      "गोमय उत्पादने सातारा",
      "गोवऱ्या",
      "गोवरी",
      "गोल गोवऱ्या",
      "गावठी शेणी",
      "भाकरी शेणी",
      "श्मशानभूमी शेणी",
      "गोमय चप्पल",
      "शुद्ध देशी गायीचे तूप",
      "तूप",
      "भीमसेनी कपूर",
      "अखंड तांदूळ",
      "हवन कुंड समिधा",
      "हवन समिधा",
      "गोमाता आधारित उत्पादने",
      "धार्मिक साहित्य",
      "पूजा साहित्य ऑनलाइन",
      "Shree Swami Samarth Gaushala",
      "Lavangaon Satara gaushala",
      "cow dung cakes online India",
      "desi cow ghee Maharashtra",
      "havan samagri online",
    ],
    checkoutTitle: "चेकआउट",
    checkoutDescription:
      "तुमची ऑर्डर पूर्ण करण्यासाठी नाव, फोन नंबर, पत्ता व पेमेंट पद्धत (Cash on Delivery किंवा Online Payment) निवडा.",
    orderTitle: "ऑर्डरची पुष्टी",
  },
  brand: {
    name: "श्री स्वामी समर्थ",
    legal: "श्री स्वामी समर्थ गौशाळा",
    sub: "गौशाळा, लावणगेरे, सातारा",
    tagline: "शुद्ध, नैसर्गिक व सात्विक गोमय व गौउत्पादने",
    description:
      "श्री स्वामी समर्थ गौशाळा, लावणगेरे, सातारा येथील शुद्ध, नैसर्गिक व सात्विक गोमय व गौउत्पादने. गोवऱ्या, गावठी शेणी, शुद्ध देशी गायीचे तूप, भीमसेनी कपूर, अखंड तांदूळ, हवन समिधा व गोमय चप्पल – संपूर्ण भारतात डिलिव्हरी.",
    logoAlt: "श्री स्वामी समर्थ गौशाळा लोगो – गोमाता",
    homeAria: "श्री स्वामी समर्थ गौशाळा – मुख्यपृष्ठ",
  },
  common: {
    skipToMain: "मुख्य मजकुरावर जा",
    loading: "लोड होत आहे...",
    home: "मुख्यपृष्ठ",
    signInFail: "साइन इन अयशस्वी",
    signInRequired: "ऑर्डर पाहण्यासाठी Google ने साइन इन करा.",
    continueGoogle: "Google ने साइन इन करा",
  },
  topbar: {
    location: "गौशाळा, लावणगेरे, सातारा",
    delivery: "संपूर्ण भारतात डिलिव्हरी",
  },
  header: {
    account: "माझे खाते",
    accountToast: "ऑर्डर व चौकशीसाठी {0} किंवा {1} वर कॉल करा",
    accountAria: "माझे खाते – फोनद्वारे संपर्क करा",
    wishlist: "आवडते",
    wishlistAria: "आवडते उत्पादन",
    cart: "कार्ट",
    cartAria: "कार्ट उघडा",
    searchPlaceholder: "उत्पादन शोधा... (उदा. गोवऱ्या, तूप...)",
    searchAria: "उत्पादन शोधा",
    menu: "मेनू",
    openMenu: "मेनू उघडा",
    closeMenu: "मेनू बंद करा",
    mobileMenu: "मोबाइल मेनू",
    languageLabel: "भाषा",
  },
  nav: {
    aria: "मुख्य मेनू",
    home: "होम",
    allProducts: "सर्व उत्पादने",
    gomay: "गोमय उत्पादने",
    gomayAll: "सर्व गोमय उत्पादने",
    gowchaAll: "सर्व गोवऱ्या (गोल)",
    sheniAll: "गावठी व श्मशानभूमी शेणी",
    smashanSheni: "श्मशानभूमी शेणी",
    chappal: "गोमय चप्पल",
    ghee: "गायीचे तूप",
    puja: "धार्मिक साहित्य",
    pujaAll: "सर्व धार्मिक साहित्य",
    about: "आमच्याबद्दल",
    faq: "सामान्य प्रश्न",
    contact: "संपर्क",
  },
  hero: {
    h1: "श्री स्वामी समर्थ गौशाळा, लावणगेरे, सातारा – शुद्ध, नैसर्गिक व सात्विक गोमय व गौउत्पादने",
    sectionAria: "श्री स्वामी समर्थ गौशाळा – परिचय",
    carouselAria: "श्री स्वामी समर्थ गौशाळेच्या उत्पादनांची झलक",
    prev: "मागील स्लाइड",
    next: "पुढील स्लाइड",
    dotsAria: "स्लाइड निवडा",
    slideAria: "स्लाइड {0} / {1}: {2}",
    slideDotAria: "स्लाइड {0}: {1}",
  },
  trust: {
    aria: "आमची वैशिष्ट्ये",
    items: [
      { top: "100% शुद्ध", bottom: "व नैसर्गिक" },
      { top: "गौशाळेतील", bottom: "उत्पादने" },
      { top: "रसायनमुक्त", bottom: "व सात्विक" },
      { top: "सुरक्षित पॅकिंग", bottom: "व जलद डिलिव्हरी" },
      { top: "विश्वासार्ह", bottom: "गुणवत्ता" },
    ],
  },
  categories: {
    title: "उत्पादनांच्या श्रेणी",
    viewAria: "{0} उत्पादने पहा",
  },
  products: {
    title: "लोकप्रिय उत्पादने",
    filterAria: "उत्पादने फिल्टर करा",
    chips: {
      featured: "लोकप्रिय",
      all: "सर्व उत्पादने",
      gomay: "गोमय उत्पादने",
      ghee: "गायीचे तूप",
      puja: "धार्मिक साहित्य",
      wishlist: "आवडते",
    },
    countTemplate: "{0} उत्पादने",
    clear: "फिल्टर काढा",
    queryResults: "“{0}” साठीची उत्पादने",
    wishlistLabel: "तुमची आवडती उत्पादने",
    allLabel: "सर्व उत्पादने",
    featuredLabel: "लोकप्रिय उत्पादने",
    groupLabels: {
      gomay: "गोमय उत्पादने",
      ghee: "गायीचे तूप",
      puja: "धार्मिक साहित्य",
      gowcha: "गोवऱ्या (गोल)",
      sheni: "शेणी",
      chappal: "गोमय चप्पल",
    },
    emptyWishTitle: "तुमची आवडती यादी रिकामी आहे",
    emptyWishText:
      "उत्पादनावरील हृदयाच्या चिन्हावर क्लिक करून आवडती उत्पादने जोडा.",
    emptySearchTitle: "कोणतेही उत्पादन सापडले नाही",
    emptySearchText: "कृपया दुसरा शब्द शोधा किंवा सर्व उत्पादने पहा.",
    viewAll: "सर्व उत्पादने पहा",
    addToCart: "कार्टमध्ये जोडा",
    buyNow: "आता खरेदी करा",
    viewDetails: "उत्पादन पहा",
    selectVariant: "पॅक / आकार निवडा",
    selectSizeFirst: "कृपया आधी साइज निवडा",
    wishlistAdd: "आवडत्यांमध्ये जोडा",
    wishlistRemove: "आवडत्यांमधून काढा",
    addedToast: "{0} कार्टमध्ये जोडले",
    wishAddedToast: "{0} आवडत्यांमध्ये जोडले",
    wishRemovedToast: "{0} आवडत्यांमधून काढले",
  },
  units: {
    piece: "प्रति नग",
    kg: "प्रति किलो",
    gram: "ग्रॅम",
    packet: "प्रति पॅकेट",
    pair: "प्रति जोडी",
  },
  variant: {
    pack: "{0} पीस पॅक ({1})",
    bag: "{0} पीसची गोणी ({1})",
    pcs: "{0} नग ({1})",
    pair: "{0} जोडी ({1})",
    packet: "{0} पॅकेट ({1})",
  },
  about: {
    imageAlt:
      "श्री स्वामी समर्थ गौशाळेतील देशी गाय आणि तिचे वासरू हिरव्या कुरणात",
    caption: "गौशाळा, लावणगेरे, सातारा",
    title: "आमच्याबद्दल",
    body: "श्री स्वामी समर्थ गौशाळा, लावणगेरे, सातारा – येथे गोमाता आधारित शुद्ध, नैसर्गिक व सात्विक उत्पादने तयार केली जातात. आमची सर्व उत्पादने धार्मिक, गृहस्थी व पारंपरिक उपयोगासाठी उपयुक्त आहेत.",
    button: "अधिक जाणून घ्या",
    featuresTitle: "आमची वैशिष्ट्ये",
    features: [
      "पूर्णतः नैसर्गिक उत्पादन",
      "गौशाळेतील शुद्ध स्रोत",
      "पर्यावरणपूरक",
      "धार्मिक व पूजेसाठी उपयुक्त",
    ],
    ctaTitle: "आजच ऑर्डर करा!",
    ctaText: "शुद्ध व सात्विक गोमय उत्पादने आपल्या घरी मागवा.",
    call: "फोन करा",
    callAria: "फोन करा {0}",
    whatsapp: "WhatsApp वर ऑर्डर करा",
    whatsappMsg:
      "नमस्कार, मला श्री स्वामी समर्थ गौशाळेच्या उत्पादनांबद्दल माहिती हवी आहे.",
  },
  faq: {
    title: "सामान्य प्रश्न",
    lead: "ऑर्डर, डिलिव्हरी व उत्पादनांबद्दल तुमच्या मनातील काही प्रश्न असतील तर खालील उत्तरे पहा.",
    items: [
      {
        q: "श्री स्वामी समर्थ गौशाळा कुठे आहे?",
        a: "श्री स्वामी समर्थ गौशाळा लावणगेरे, सातारा (महाराष्ट्र) येथे आहे. अधिक माहितीसाठी 9518728249 किंवा 7448283095 या क्रमांकावर संपर्क करा.",
      },
      {
        q: "येथील उत्पादने कशी तयार होतात?",
        a: "आमची सर्व उत्पादने गोमातेवर आधारित, शुद्ध, नैसर्गिक व सात्विक पद्धतीने तयार केली जातात. गोवऱ्या, शेणी, गोमय चप्पल, तूप, कपूर, तांदूळ व हवन समिधा यांचा त्यात समावेश आहे.",
      },
      {
        q: "ऑर्डर कशी करावी?",
        a: "वेबसाइटवर उत्पादन निवडा आणि 'कार्टमध्ये जोडा' किंवा 'आता खरेदी करा' वर क्लिक करा. चेकआउटमध्ये नाव, फोन नंबर व पत्ता भरा, Cash on Delivery किंवा Online Payment निवडा आणि ऑर्डर प्लेस करा. मदतीसाठी 9518728249 / 7448283095 वर फोन करा.",
      },
      {
        q: "डिलिव्हरी कुठे कुठे मिळते?",
        a: "आम्ही संपूर्ण भारतात डिलिव्हरी करतो. कुरियर व ट्रान्सपोर्ट चार्जेस वेगळे आकारले जातात. ऑर्डरची पुष्टी झाल्यानंतर डिलिव्हरीची अधिक माहिती तुम्हाला फोनवर कळवली जाईल.",
      },
      {
        q: "काही उत्पादने ऑर्डरप्रमाणे का तयार होतात?",
        a: "गोल गोवऱ्या, शेणी, गोमय चप्पल व हवन समिधा यांसारखी काही उत्पादने ऑर्डरप्रमाणे तयार केली जातात; त्यासाठी आगाऊ बुकिंग आवश्यक असते. वेबसाइटवरील दर १ ऑक्टोबर २०२६ पासून लागू आहेत. कुरियर व ट्रान्सपोर्ट चार्जेस वेगळे आकारले जातात.",
      },
      {
        q: "गोवऱ्या ऑनलाइन कुठे मिळतील?",
        a: "श्री स्वामी समर्थ गौशाळा, लावणगेरे, सातारा येथून तुम्ही शुद्ध गोमयाच्या गोवऱ्या ऑनलाइन मागवू शकता. चौकोनी, आयताकृती, ८ इंच, ६ इंच, ४ इंच, ३ इंच व २.५ इंच गोल गोवऱ्या पॅक व गोणीत उपलब्ध आहेत. हवन, अग्निहोत्र, यज्ञ व पूजेसाठी या गोवऱ्या उत्तम आहेत.",
      },
      {
        q: "गावठी शेणी व श्मशानभूमी शेणी कशासाठी वापरतात?",
        a: "गावठी शेणी (भाकरी शेणी) पारंपरिक चूल, होळी व धार्मिक विधींसाठी वापरली जाते. श्मशानभूमी शेणी जाड व मोठ्या आकाराची असून शवदाह व श्मशानविधीसाठी वापरली जाते. दोन्ही शेणी ऑनलाइन ऑर्डर करता येतात.",
      },
      {
        q: "गोमय चप्पल कशापासून बनते?",
        a: "बहुगुणी औषधी गोमय चप्पल शुद्ध गोमय व औषधी वनस्पतींपासून हाताने तयार केली जाते. ही चप्पल ऑर्डरप्रमाणे बनते; दर ₹३०० प्रति जोडी आहे.",
      },
      {
        q: "शुद्ध देशी गायीचे तूप किती दराने मिळते?",
        a: "गौशाळेतील देशी गाईंच्या दुधापासून पारंपरिक पद्धतीने तयार शुद्ध देशी गायीचे तूप ₹३,००० प्रति किलो दराने मिळते. १०० ग्रॅम (₹३००), २५० ग्रॅम (₹७५०) व ५०० ग्रॅम (₹१,५००) पॅक उपलब्ध आहेत.",
      },
      {
        q: "भीमसेनी कपूर व अखंड तांदूळ ऑनलाइन मिळतात का?",
        a: "होय. शुद्ध भीमसेनी कपूर ₹२,५०० प्रति किलो आणि अखंड तांदूळ ₹३०० प्रति किलो दराने ऑनलाइन उपलब्ध आहेत. १००, २५० व ५०० ग्रॅम पॅकमध्ये ऑर्डर करता येते.",
      },
      {
        q: "हवन कुंड समिधा व हवन सामग्री ऑनलाइन कुठे मिळेल?",
        a: "हवन कुंड समिधा (सुक्या समिधा, लाकड्या व औषधी पानांचे मिश्रण) श्री स्वामी समर्थ गौशाळेतून ऑनलाइन मिळते. १ पॅकेट ₹२०, ५ पॅकेट ₹१०० व १० पॅकेट ₹२०० दराने उपलब्ध आहे. गृहशांती, सत्यनारायण पूजा व यज्ञासाठी उपयुक्त.",
      },
      {
        q: "श्री स्वामी समर्थ गौशाळा सातारा येथून कोणकोणती उत्पादने मिळतात?",
        a: "गोवऱ्या (सर्व आकार), गावठी शेणी, श्मशानभूमी शेणी, औषधी गोमय चप्पल, शुद्ध देशी गायीचे तूप, भीमसेनी कपूर, अखंड तांदूळ व हवन कुंड समिधा – ही सर्व उत्पादने एकाच ठिकाणी ऑनलाइन ऑर्डर करता येतात.",
      },
      {
        q: "पेमेंटचे पर्याय कोणते आहेत?",
        a: "Cash on Delivery (COD) व Online Payment (UPI) हे दोन्ही पर्याय उपलब्ध आहेत. ऑर्डरची पुष्टी फोन किंवा WhatsApp वर केली जाते.",
      },
    ],
  },
  footer: {
    logoAlt: "श्री स्वामी समर्थ गौशाळा लोगो",
    linksTitle: "महत्त्वाच्या लिंक्स",
    linksAria: "महत्त्वाच्या लिंक्स",
    home: "होम",
    allProducts: "सर्व उत्पादने",
    gomay: "गोमय उत्पादने",
    ghee: "गायीचे तूप",
    puja: "धार्मिक साहित्य",
    about: "आमच्याबद्दल",
    faq: "सामान्य प्रश्न",
    productsTitle: "आमची उत्पादने",
    productsAria: "आमची उत्पादने",
    contactTitle: "संपर्क",
    mapAria: "गूगल मॅपवर लावणगेरे, सातारा पहा",
    delivery: "संपूर्ण भारतात डिलिव्हरी",
    orderInfo: "ऑर्डर व चौकशी: फोन किंवा WhatsApp वर",
    whatsapp: "WhatsApp वर ऑर्डर करा",
    whatsappMsg:
      "नमस्कार, मला श्री स्वामी समर्थ गौशाळेच्या उत्पादनांबद्दल माहिती हवी आहे.",
    rights: "सर्व हक्क राखीव.",
    madeWith: "गोमातेच्या सेवेत • लावणगेरे, सातारा, महाराष्ट्र",
  },
  floating: {
    aria: "WhatsApp वर संपर्क करा",
    whatsappMsg:
      "नमस्कार, मला श्री स्वामी समर्थ गौशाळेच्या उत्पादनांबद्दल माहिती हवी आहे.",
  },
  cart: {
    title: "तुमचे कार्ट",
    closeAria: "कार्ट बंद करा",
    emptyTitle: "तुमचे कार्ट रिकामे आहे",
    emptyText:
      "उत्पादने निवडून कार्टमध्ये जोडा आणि सहज ऑर्डर पूर्ण करा.",
    browse: "उत्पादने पहा",
    qtyAria: "{0} नग संख्या",
    decAria: "{0} संख्या कमी करा",
    incAria: "{0} संख्या वाढवा",
    removeAria: "{0} कार्टमधून काढा",
    perksDelivery: "संपूर्ण भारतात डिलिव्हरी",
    perksPure: "100% शुद्ध व नैसर्गिक उत्पादने",
    total: "एकूण रक्कम",
    note: "पुढील पानावर पत्ता व पेमेंट पद्धत भरा. कुरियर / ट्रान्सपोर्ट चार्जेस वेगळे.",
    checkout: "पेमेंट व डिलिव्हरी पुढे जा",
    waHelp: "सरळ WhatsApp वर ऑर्डर करायची?",
    waInfoMsg:
      "नमस्कार, मला श्री स्वामी समर्थ गौशाळेच्या उत्पादनांबद्दल माहिती हवी आहे.",
    waOrderIntro:
      "नमस्कार श्री स्वामी समर्थ गौशाळा 🙏\nमला खालील उत्पादने ऑर्डर करायची आहेत:",
    call: "{0} वर फोन करा",
    clear: "कार्ट रिकामे करा",
    cleared: "कार्ट रिकामे केले",
  },
  product: {
    home: "मुख्यपृष्ठ",
    products: "उत्पादने",
    breadcrumbAria: "ब्रेडक्रंब",
    descriptionTitle: "उत्पादनाबद्दल",
    detailsTitle: "उत्पादन तपशील",
    unitPriceLabel: "प्रति युनिट किंमत",
    optionsLabel: "उपलब्ध पर्याय",
    orderTypeLabel: "ऑर्डर प्रकार",
    madeToOrder: "ऑर्डरप्रमाणे तयार (बुकिंग आवश्यक)",
    inStock: "साठ्यात उपलब्ध",
    deliveryLabel: "डिलिव्हरी",
    deliveryValue: "संपूर्ण भारतात डिलिव्हरी",
    courierNote: "कुरियर / ट्रान्सपोर्ट चार्जेस वेगळे आकारले जातील.",
    selectVariant: "पर्याय निवडा",
    optionAria: "{0} पर्याय निवडा",
    quantity: "नग संख्या",
    decQty: "संख्या कमी करा",
    incQty: "संख्या वाढवा",
    addToCart: "कार्टमध्ये जोडा",
    buyNow: "आता खरेदी करा",
    wishlistAdd: "आवडत्यांमध्ये जोडा",
    wishlistRemove: "आवडत्यांमधून काढा",
    whatsappAsk: "WhatsApp वर चौकशी करा",
    waMsg: "नमस्कार, मला {0} बद्दल माहिती हवी आहे.",
    badgePure: "100% शुद्ध व नैसर्गिक",
    badgeDelivery: "संपूर्ण भारतात डिलिव्हरी",
    badgePayment: "COD व Online Payment",
    addedToast: "{0} कार्टमध्ये जोडले",
    wishAddedToast: "{0} आवडत्यांमध्ये जोडले",
    wishRemovedToast: "{0} आवडत्यांमधून काढले",
    relatedTitle: "इतर उत्पादने",
    relatedLead: "हे उत्पादन देखील पहा.",
    backToProducts: "सर्व उत्पादने पहा",
    notFoundTitle: "उत्पादन सापडले नाही",
    notFoundText: "हे उत्पादन आता उपलब्ध नाही.",
  },
  checkout: {
    title: "चेकआउट",
    lead: "तुमची ऑर्डर पूर्ण करण्यासाठी खालील माहिती भरा.",
    stepsAria: "ऑर्डरचे टप्पे",
    stepCart: "कार्ट",
    stepDetails: "माहिती व पेमेंट",
    stepConfirm: "पुष्टी",
    emptyTitle: "तुमचे कार्ट रिकामे आहे",
    emptyText: "आधी उत्पादने कार्टमध्ये जोडा आणि मग चेकआउट पूर्ण करा.",
    browse: "उत्पादने पहा",
    formTitle: "डिलिव्हरी व पेमेंट माहिती",
    contactTitle: "संपर्क व पत्ता",
    nameLabel: "पूर्ण नाव",
    namePlaceholder: "उदा. राहुल पाटील",
    phoneLabel: "फोन नंबर",
    phonePlaceholder: "10 अंकी मोबाइल नंबर",
    addressLabel: "सध्याचा पत्ता / लोकेशन",
    addressPlaceholder: "घर क्रमांक, रस्ता, गाव/शहर, तालुका, जिल्हा, पिनकोड",
    useLocation: "वर्तमान लोकेशन वापरा",
    locating: "लोकेशन शोधत आहे...",
    locationError:
      "लोकेशन मिळू शकले नाही. कृपया ब्राउझरमध्ये लोकेशनची परवानगी द्या किंवा पत्ता स्वतः लिहा.",
    locationHelp: "क्लिक केल्यास तुमचे सध्याचे लोकेशन पत्त्यात जोडले जाईल.",
    locationAppended: "सध्याचे लोकेशन पत्त्यात जोडले",
    paymentTitle: "पेमेंट पद्धत निवडा",
    codTitle: "Cash on Delivery (COD)",
    codText: "वस्तू मिळाल्यावर रोख रक्कम द्या.",
    onlineTitle: "Online Payment",
    onlineText: "UPI, कार्ड किंवा नेटबँकिंगने सुरक्षित ऑनलाइन पेमेंट करा.",
    onlineNote:
      "ऑर्डर प्लेस केल्यावर सुरक्षित पेमेंट पेज उघडेल. पेमेंट यशस्वी झाल्यावरच ऑर्डर नोंदवली जाईल.",
    summaryTitle: "ऑर्डर सारांश",
    itemsCount: "एकूण {0} वस्तू",
    subtotal: "उत्पादनांची रक्कम",
    shippingNote: "कुरियर / ट्रान्सपोर्ट चार्जेस वेगळे आकारले जातील.",
    total: "एकूण रक्कम",
    placeOrder: "ऑर्डर प्लेस करा",
    placing: "ऑर्डर नोंदवत आहे...",
    paying: "पेमेंट पूर्ण होत आहे...",
    paymentFailed: "पेमेंट पूर्ण झाले नाही. कृपया पुन्हा प्रयत्न करा.",
    paymentCancelled: "तुम्ही पेमेंट रद्द केले.",
    secureNote:
      "तुमची माहिती सुरक्षित आहे. ऑर्डरची पुष्टी फोन किंवा WhatsApp वर केली जाईल.",
    errName: "कृपया तुमचे पूर्ण नाव लिहा.",
    errPhone: "कृपया वैध 10 अंकी मोबाइल नंबर लिहा.",
    errAddress: "कृपया तुमचा पूर्ण पत्ता किंवा सध्याचे लोकेशन लिहा.",
    errCart: "तुमचे कार्ट रिकामे आहे.",
    backToCart: "कार्ट उघडा",
    continueShopping: "खरेदी सुरू ठेवा",
    qtyLabel: "नग संख्या",
  },
  order: {
    confirmedTitle: "ऑर्डर यशस्वीरित्या नोंदवली गेली!",
    pendingTitle: "ऑर्डर नोंदवली गेली – पेमेंट बाकी",
    confirmedText:
      "धन्यवाद! आमची टीम ऑर्डरची पुष्टी करण्यासाठी तुम्हाला फोन किंवा WhatsApp करेल.",
    pendingText:
      "धन्यवाद! खालील UPI किंवा WhatsApp द्वारे पेमेंट पूर्ण करा; पेमेंटनंतर ऑर्डरची पुष्टी केली जाईल.",
    idLabel: "ऑर्डर क्रमांक",
    dateLabel: "ऑर्डर दिनांक",
    statusLabel: "स्थिती",
    statusPlaced: "ऑर्डर निश्चित",
    statusPending: "पेमेंट बाकी",
    customerTitle: "ग्राहक माहिती",
    nameLabel: "नाव",
    phoneLabel: "फोन",
    addressLabel: "पत्ता",
    paymentTitle: "पेमेंट पद्धत",
    paymentCod: "Cash on Delivery (COD)",
    paymentOnline: "Online Payment (UPI)",
    itemsTitle: "ऑर्डरमधील उत्पादने",
    totalLabel: "एकूण रक्कम",
    shippingNote: "कुरियर / ट्रान्सपोर्ट चार्जेस वेगळे आकारले जातील.",
    whatsappBtn: "WhatsApp वर ऑर्डर पाठवा",
    callBtn: "फोन करा",
    continueShopping: "अजून खरेदी करा",
    upiTitle: "UPI ने पेमेंट करा",
    upiPay: "UPI ॲपमध्ये पेमेंट करा",
    upiIdLabel: "UPI आयडी",
    upiCopy: "कॉपी करा",
    upiCopied: "UPI आयडी कॉपी झाली",
    upiNote:
      "पेमेंट करताना ऑर्डर क्रमांक नोंदवा आणि पेमेंटनंतर स्क्रीनशॉट WhatsApp वर पाठवा.",
    onlineNoUpi:
      "ऑनलाइन पेमेंटसाठी आमच्या WhatsApp वर संपर्क करा. आम्ही तुम्हाला पेमेंट लिंक पाठवू.",
    notFoundTitle: "ऑर्डर सापडली नाही",
    notFoundText:
      "ही ऑर्डर या ब्राउझरमध्ये सापडली नाही. कृपया आमच्याशी WhatsApp किंवा फोनवर संपर्क करा.",
    homeBtn: "मुख्यपृष्ठावर जा",
    waGreeting: "नमस्कार श्री स्वामी समर्थ गौशाळा 🙏",
    waIntro: "मी खालील ऑर्डर दिली आहे:",
    waOutro: "कृपया ऑर्डरची पुष्टी करा.",
  },
  orders: {
    title: "माझे ऑर्डर",
    subtitle: "गेल्या ७ दिवसांतील ऑर्डरचा तपशील (जुन्या ऑर्डर आपोआप काढल्या जातात)",
    loading: "लोड होत आहे...",
    refresh: "🔄 Refresh",
    refreshing: "Loading...",
    error: "ऑर्डर लोड झाले नाहीत",
    empty: "अजून कोणतेही ऑर्डर नाहीत.",
    emptyFiltered: "या status मध्ये कोणतेही ऑर्डर नाहीत.",
    filterAll: "सर्व",
    statusPending: "प्रलंबित",
    statusShipped: "शिप केले",
    statusCompleted: "पूर्ण",
    statusRejected: "नाकारले",
    orderLabel: "ऑर्डर",
    itemsTitle: "उत्पादने",
    totalLabel: "एकूण रक्कम",
    cod: "कॅश ऑन डिलिव्हरी (COD)",
    online: "ऑनलाइन पेमेंट",
    openMap: "🗺️ Google Maps वर लोकेशन पहा",
    deleteBtn: "🗑️ Delete",
    deleting: "Deleting...",
    deleteConfirm: "ऑर्डर #{0} डेटाबेसवरून कायमचा काढायचा आहे का?",
    productFallback: "उत्पादन",
  },
};

const hi: Dictionary = {
  meta: {
    homeTitle:
      "श्री स्वामी समर्थ गौशाला | शुद्ध गोमय व गौउत्पाद – लावणगेरे, सातारा",
    homeDescription:
      "श्री स्वामी समर्थ गौशाला, लावणगेरे, सातारा के शुद्ध, प्राकृतिक और सात्विक गोमय व गौउत्पाद। गोवरी, गावठी शेणी, शुद्ध देशी गाय का घी, भीमसेनी कपूर, अखंड चावल, हवन समिधा और गोमय चप्पल – ऑनलाइन ऑर्डर, पूरे भारत में डिलीवरी।",
    keywords: [
      "श्री स्वामी समर्थ गौशाला",
      "गौशाला लावणगेरे सातारा",
      "गोमय उत्पाद",
      "गोवरी",
      "गोल गोवरी",
      "गावठी शेणी",
      "श्मशानभूमि शेणी",
      "गोमय चप्पल",
      "शुद्ध देशी गाय का घी",
      "भीमसेनी कपूर",
      "अखंड चावल",
      "हवन कुंड समिधा",
      "धार्मिक सामग्री",
      "Shree Swami Samarth Gaushala",
      "cow dung cakes online India",
      "desi cow ghee Maharashtra",
    ],
    checkoutTitle: "चेकआउट",
    checkoutDescription:
      "अपना ऑर्डर पूरा करने के लिए नाम, फोन नंबर, पता और पेमेंट का तरीका (Cash on Delivery या Online Payment) चुनें।",
    orderTitle: "ऑर्डर की पुष्टि",
  },
  brand: {
    name: "श्री स्वामी समर्थ",
    legal: "श्री स्वामी समर्थ गौशाला",
    sub: "गौशाला, लावणगेरे, सातारा",
    tagline: "शुद्ध, प्राकृतिक व सात्विक गोमय व गौउत्पाद",
    description:
      "श्री स्वामी समर्थ गौशाला, लावणगेरे, सातारा के शुद्ध, प्राकृतिक और सात्विक गोमय व गौउत्पाद। गोवरी, गावठी शेणी, शुद्ध देशी गाय का घी, भीमसेनी कपूर, अखंड चावल, हवन समिधा और गोमय चप्पल – पूरे भारत में डिलीवरी।",
    logoAlt: "श्री स्वामी समर्थ गौशाला लोगो – गोमाता",
    homeAria: "श्री स्वामी समर्थ गौशाला – मुख्य पृष्ठ",
  },
  common: {
    skipToMain: "मुख्य सामग्री पर जाएँ",
    loading: "लोड हो रहा है...",
    home: "होम",
    signInFail: "साइन इन विफल",
    signInRequired: "ऑर्डर देखने के लिए Google से साइन इन करें।",
    continueGoogle: "Google से साइन इन करें",
  },
  topbar: {
    location: "गौशाला, लावणगेरे, सातारा",
    delivery: "पूरे भारत में डिलीवरी",
  },
  header: {
    account: "मेरा खाता",
    accountToast: "ऑर्डर और जानकारी के लिए {0} या {1} पर कॉल करें",
    accountAria: "मेरा खाता – फोन से संपर्क करें",
    wishlist: "पसंदीदा",
    wishlistAria: "पसंदीदा उत्पाद",
    cart: "कार्ट",
    cartAria: "कार्ट खोलें",
    searchPlaceholder: "उत्पाद खोजें... (जैसे गोवरी, घी...)",
    searchAria: "उत्पाद खोजें",
    menu: "मेन्यू",
    openMenu: "मेन्यू खोलें",
    closeMenu: "मेन्यू बंद करें",
    mobileMenu: "मोबाइल मेन्यू",
    languageLabel: "भाषा",
  },
  nav: {
    aria: "मुख्य मेन्यू",
    home: "होम",
    allProducts: "सभी उत्पाद",
    gomay: "गोमय उत्पाद",
    gomayAll: "सभी गोमय उत्पाद",
    gowchaAll: "सभी गोवरी (गोल)",
    sheniAll: "गावठी व श्मशानभूमि शेणी",
    smashanSheni: "श्मशानभूमि शेणी",
    chappal: "गोमय चप्पल",
    ghee: "गाय का घी",
    puja: "धार्मिक सामग्री",
    pujaAll: "सभी धार्मिक सामग्री",
    about: "हमारे बारे में",
    faq: "सामान्य प्रश्न",
    contact: "संपर्क",
  },
  hero: {
    h1: "श्री स्वामी समर्थ गौशाला, लावणगेरे, सातारा – शुद्ध, प्राकृतिक व सात्विक गोमय एवं गौउत्पाद",
    sectionAria: "श्री स्वामी समर्थ गौशाला – परिचय",
    carouselAria: "श्री स्वामी समर्थ गौशाला के उत्पादों की झलक",
    prev: "पिछली स्लाइड",
    next: "अगली स्लाइड",
    dotsAria: "स्लाइड चुनें",
    slideAria: "स्लाइड {0} / {1}: {2}",
    slideDotAria: "स्लाइड {0}: {1}",
  },
  trust: {
    aria: "हमारी विशेषताएँ",
    items: [
      { top: "100% शुद्ध", bottom: "व प्राकृतिक" },
      { top: "गौशाला के", bottom: "उत्पाद" },
      { top: "रसायन मुक्त", bottom: "व सात्विक" },
      { top: "सुरक्षित पैकिंग", bottom: "व तेज डिलीवरी" },
      { top: "भरोसेमंद", bottom: "गुणवत्ता" },
    ],
  },
  categories: {
    title: "उत्पादों की श्रेणियाँ",
    viewAria: "{0} उत्पाद देखें",
  },
  products: {
    title: "लोकप्रिय उत्पाद",
    filterAria: "उत्पाद फ़िल्टर करें",
    chips: {
      featured: "लोकप्रिय",
      all: "सभी उत्पाद",
      gomay: "गोमय उत्पाद",
      ghee: "गाय का घी",
      puja: "धार्मिक सामग्री",
      wishlist: "पसंदीदा",
    },
    countTemplate: "{0} उत्पाद",
    clear: "फ़िल्टर हटाएँ",
    queryResults: "“{0}” के लिए उत्पाद",
    wishlistLabel: "आपके पसंदीदा उत्पाद",
    allLabel: "सभी उत्पाद",
    featuredLabel: "लोकप्रिय उत्पाद",
    groupLabels: {
      gomay: "गोमय उत्पाद",
      ghee: "गाय का घी",
      puja: "धार्मिक सामग्री",
      gowcha: "गोवरी (गोल)",
      sheni: "शेणी",
      chappal: "गोमय चप्पल",
    },
    emptyWishTitle: "आपकी पसंदीदा सूची खाली है",
    emptyWishText:
      "उत्पाद पर दिल (हार्ट) आइकन पर क्लिक करके पसंदीदा उत्पाद जोड़ें।",
    emptySearchTitle: "कोई उत्पाद नहीं मिला",
    emptySearchText: "कृपया दूसरा शब्द खोजें या सभी उत्पाद देखें।",
    viewAll: "सभी उत्पाद देखें",
    addToCart: "कार्ट में जोड़ें",
    buyNow: "अभी खरीदें",
    viewDetails: "उत्पाद देखें",
    selectVariant: "पैक / आकार चुनें",
    selectSizeFirst: "कृपया पहले साइज चुनें",
    wishlistAdd: "पसंदीदा में जोड़ें",
    wishlistRemove: "पसंदीदा से हटाएँ",
    addedToast: "{0} कार्ट में जोड़ा गया",
    wishAddedToast: "{0} पसंदीदा में जोड़ा गया",
    wishRemovedToast: "{0} पसंदीदा से हटाया गया",
  },
  units: {
    piece: "प्रति नग",
    kg: "प्रति किलो",
    gram: "ग्राम",
    packet: "प्रति पैकेट",
    pair: "प्रति जोड़ी",
  },
  variant: {
    pack: "{0} पीस पैक ({1})",
    bag: "{0} पीस की बोरी ({1})",
    pcs: "{0} नग ({1})",
    pair: "{0} जोड़ी ({1})",
    packet: "{0} पैकेट ({1})",
  },
  about: {
    imageAlt:
      "श्री स्वामी समर्थ गौशाला की देशी गाय और उसका बछड़ा हरे चरागाह में",
    caption: "गौशाला, लावणगेरे, सातारा",
    title: "हमारे बारे में",
    body: "श्री स्वामी समर्थ गौशाला, लावणगेरे, सातारा – यहाँ गोमाता आधारित शुद्ध, प्राकृतिक और सात्विक उत्पाद तैयार किए जाते हैं। हमारे सभी उत्पाद धार्मिक, घरेलू और पारंपरिक उपयोग के लिए उपयुक्त हैं।",
    button: "और जानें",
    featuresTitle: "हमारी विशेषताएँ",
    features: [
      "पूर्णतः प्राकृतिक उत्पाद",
      "गौशाला से शुद्ध स्रोत",
      "पर्यावरण के अनुकूल",
      "धार्मिक व पूजा के लिए उपयुक्त",
    ],
    ctaTitle: "आज ही ऑर्डर करें!",
    ctaText: "शुद्ध और सात्विक गोमय उत्पाद अपने घर मंगवाएँ।",
    call: "फोन करें",
    callAria: "फोन करें {0}",
    whatsapp: "WhatsApp पर ऑर्डर करें",
    whatsappMsg:
      "नमस्कार, मुझे श्री स्वामी समर्थ गौशाला के उत्पादों के बारे में जानकारी चाहिए।",
  },
  faq: {
    title: "सामान्य प्रश्न",
    lead: "ऑर्डर, डिलीवरी और उत्पादों के बारे में आपके मन में कोई प्रश्न हो तो नीचे दिए उत्तर देखें।",
    items: [
      {
        q: "श्री स्वामी समर्थ गौशाला कहाँ है?",
        a: "श्री स्वामी समर्थ गौशाला लावणगेरे, सातारा (महाराष्ट्र) में है। अधिक जानकारी के लिए 9518728249 या 7448283095 पर संपर्क करें।",
      },
      {
        q: "यहाँ के उत्पाद कैसे बनते हैं?",
        a: "हमारे सभी उत्पाद गोमाता पर आधारित, शुद्ध, प्राकृतिक और सात्विक तरीके से बनाए जाते हैं। इनमें गोवरी, शेणी, गोमय चप्पल, घी, कपूर, चावल और हवन समिधा शामिल हैं।",
      },
      {
        q: "ऑर्डर कैसे करें?",
        a: "वेबसाइट पर उत्पाद चुनें और 'कार्ट में जोड़ें' या 'अभी खरीदें' पर क्लिक करें। चेकआउट में नाम, फोन नंबर और पता भरें, Cash on Delivery या Online Payment चुनें और ऑर्डर प्लेस करें। मदद के लिए 9518728249 / 7448283095 पर कॉल करें।",
      },
      {
        q: "डिलीवरी कहाँ-कहाँ मिलती है?",
        a: "हम पूरे भारत में डिलीवरी करते हैं। कुरियर और ट्रांसपोर्ट चार्ज अलग से लिए जाते हैं। ऑर्डर की पुष्टि के बाद डिलीवरी की अधिक जानकारी आपको फोन पर बताई जाएगी।",
      },
      {
        q: "कुछ उत्पाद ऑर्डर के अनुसार क्यों तैयार होते हैं?",
        a: "गोल गोवरी, शेणी, गोमय चप्पल और हवन समिधा जैसे कुछ उत्पाद ऑर्डर के अनुसार तैयार किए जाते हैं; इनके लिए पहले बुकिंग आवश्यक है। वेबसाइट पर दिए दर 1 अक्टूबर 2026 से लागू हैं। कुरियर और ट्रांसपोर्ट चार्ज अलग से लिए जाते हैं।",
      },
    ],
  },
  footer: {
    logoAlt: "श्री स्वामी समर्थ गौशाला लोगो",
    linksTitle: "महत्वपूर्ण लिंक",
    linksAria: "महत्वपूर्ण लिंक",
    home: "होम",
    allProducts: "सभी उत्पाद",
    gomay: "गोमय उत्पाद",
    ghee: "गाय का घी",
    puja: "धार्मिक सामग्री",
    about: "हमारे बारे में",
    faq: "सामान्य प्रश्न",
    productsTitle: "हमारे उत्पाद",
    productsAria: "हमारे उत्पाद",
    contactTitle: "संपर्क",
    mapAria: "गूगल मैप पर लावणगेरे, सातारा देखें",
    delivery: "पूरे भारत में डिलीवरी",
    orderInfo: "ऑर्डर व जानकारी: फोन या WhatsApp पर",
    whatsapp: "WhatsApp पर ऑर्डर करें",
    whatsappMsg:
      "नमस्कार, मुझे श्री स्वामी समर्थ गौशाला के उत्पादों के बारे में जानकारी चाहिए।",
    rights: "सभी अधिकार सुरक्षित।",
    madeWith: "गोमाता की सेवा में • लावणगेरे, सातारा, महाराष्ट्र",
  },
  floating: {
    aria: "WhatsApp पर संपर्क करें",
    whatsappMsg:
      "नमस्कार, मुझे श्री स्वामी समर्थ गौशाला के उत्पादों के बारे में जानकारी चाहिए।",
  },
  cart: {
    title: "आपका कार्ट",
    closeAria: "कार्ट बंद करें",
    emptyTitle: "आपका कार्ट खाली है",
    emptyText: "उत्पाद चुनकर कार्ट में जोड़ें और आसानी से ऑर्डर पूरा करें।",
    browse: "उत्पाद देखें",
    qtyAria: "{0} की मात्रा",
    decAria: "{0} की मात्रा घटाएँ",
    incAria: "{0} की मात्रा बढ़ाएँ",
    removeAria: "{0} को कार्ट से हटाएँ",
    perksDelivery: "पूरे भारत में डिलीवरी",
    perksPure: "100% शुद्ध व प्राकृतिक उत्पाद",
    total: "कुल राशि",
    note: "अगले पेज पर पता और पेमेंट का तरीका भरें। कुरियर / ट्रांसपोर्ट चार्ज अलग से लिए जाएंगे।",
    checkout: "पेमेंट व डिलीवरी पर आगे बढ़ें",
    waHelp: "सीधे WhatsApp पर ऑर्डर करना है?",
    waInfoMsg:
      "नमस्कार, मुझे श्री स्वामी समर्थ गौशाला के उत्पादों के बारे में जानकारी चाहिए।",
    waOrderIntro:
      "नमस्कार श्री स्वामी समर्थ गौशाला 🙏\nमुझे निम्नलिखित उत्पाद ऑर्डर करने हैं:",
    call: "{0} पर फोन करें",
    clear: "कार्ट खाली करें",
    cleared: "कार्ट खाली किया गया",
  },
  product: {
    home: "होम",
    products: "उत्पाद",
    breadcrumbAria: "ब्रेडक्रंब",
    descriptionTitle: "उत्पाद के बारे में",
    detailsTitle: "उत्पाद विवरण",
    unitPriceLabel: "प्रति यूनिट कीमत",
    optionsLabel: "उपलब्ध विकल्प",
    orderTypeLabel: "ऑर्डर प्रकार",
    madeToOrder: "ऑर्डर के अनुसार तैयार (बुकिंग आवश्यक)",
    inStock: "स्टॉक में उपलब्ध",
    deliveryLabel: "डिलीवरी",
    deliveryValue: "पूरे भारत में डिलीवरी",
    courierNote: "कुरियर / ट्रांसपोर्ट चार्ज अलग से लिए जाएंगे।",
    selectVariant: "विकल्प चुनें",
    optionAria: "{0} विकल्प चुनें",
    quantity: "मात्रा",
    decQty: "मात्रा घटाएँ",
    incQty: "मात्रा बढ़ाएँ",
    addToCart: "कार्ट में जोड़ें",
    buyNow: "अभी खरीदें",
    wishlistAdd: "पसंदीदा में जोड़ें",
    wishlistRemove: "पसंदीदा से हटाएँ",
    whatsappAsk: "WhatsApp पर पूछें",
    waMsg: "नमस्कार, मुझे {0} के बारे में जानकारी चाहिए।",
    badgePure: "100% शुद्ध व प्राकृतिक",
    badgeDelivery: "पूरे भारत में डिलीवरी",
    badgePayment: "COD व Online Payment",
    addedToast: "{0} कार्ट में जोड़ा गया",
    wishAddedToast: "{0} पसंदीदा में जोड़ा गया",
    wishRemovedToast: "{0} पसंदीदा से हटाया गया",
    relatedTitle: "अन्य उत्पाद",
    relatedLead: "ये उत्पाद भी देखें।",
    backToProducts: "सभी उत्पाद देखें",
    notFoundTitle: "उत्पाद नहीं मिला",
    notFoundText: "यह उत्पाद अब उपलब्ध नहीं है।",
  },
  checkout: {
    title: "चेकआउट",
    lead: "अपना ऑर्डर पूरा करने के लिए नीचे जानकारी भरें।",
    stepsAria: "ऑर्डर के चरण",
    stepCart: "कार्ट",
    stepDetails: "जानकारी व पेमेंट",
    stepConfirm: "पुष्टि",
    emptyTitle: "आपका कार्ट खाली है",
    emptyText: "पहले उत्पाद कार्ट में जोड़ें, फिर चेकआउट पूरा करें।",
    browse: "उत्पाद देखें",
    formTitle: "डिलीवरी व पेमेंट जानकारी",
    contactTitle: "संपर्क व पता",
    nameLabel: "पूरा नाम",
    namePlaceholder: "जैसे राहुल पाटील",
    phoneLabel: "फोन नंबर",
    phonePlaceholder: "10 अंकों का मोबाइल नंबर",
    addressLabel: "वर्तमान पता / लोकेशन",
    addressPlaceholder: "मकान नंबर, गली, गांव/शहर, तालुका, जिला, पिनकोड",
    useLocation: "वर्तमान लोकेशन उपयोग करें",
    locating: "लोकेशन खोजी जा रही है...",
    locationError:
      "लोकेशन नहीं मिल सकी। कृपया ब्राउज़र में लोकेशन की अनुमति दें या पता खुद लिखें।",
    locationHelp: "क्लिक करने पर आपकी वर्तमान लोकेशन पते में जुड़ जाएगी।",
    locationAppended: "वर्तमान लोकेशन पते में जोड़ दी गई",
    paymentTitle: "पेमेंट का तरीका चुनें",
    codTitle: "Cash on Delivery (COD)",
    codText: "सामान मिलने पर नकद भुगतान करें।",
    onlineTitle: "Online Payment",
    onlineText: "UPI, कार्ड या नेटबैंकिंग द्वारा सुरक्षित ऑनलाइन भुगतान करें।",
    onlineNote:
      "ऑर्डर प्लेस करने पर सुरक्षित पेमेंट पेज खुलेगा। भुगतान सफल होने पर ही ऑर्डर दर्ज होगा।",
    summaryTitle: "ऑर्डर सारांश",
    itemsCount: "कुल {0} वस्तुएँ",
    subtotal: "उत्पादों की राशि",
    shippingNote: "कुरियर / ट्रांसपोर्ट चार्ज अलग से लिए जाएंगे।",
    total: "कुल राशि",
    placeOrder: "ऑर्डर प्लेस करें",
    placing: "ऑर्डर दर्ज हो रहा है...",
    paying: "भुगतान हो रहा है...",
    paymentFailed: "भुगतान पूरा नहीं हुआ। कृपया फिर कोशिश करें।",
    paymentCancelled: "आपने भुगतान रद्द कर दिया।",
    secureNote:
      "आपकी जानकारी सुरक्षित है। ऑर्डर की पुष्टि फोन या WhatsApp पर की जाएगी।",
    errName: "कृपया अपना पूरा नाम लिखें।",
    errPhone: "कृपया सही 10 अंकों का मोबाइल नंबर लिखें।",
    errAddress: "कृपया अपना पूरा पता या वर्तमान लोकेशन लिखें।",
    errCart: "आपका कार्ट खाली है।",
    backToCart: "कार्ट खोलें",
    continueShopping: "खरीदारी जारी रखें",
    qtyLabel: "मात्रा",
  },
  order: {
    confirmedTitle: "ऑर्डर सफलतापूर्वक दर्ज हो गया!",
    pendingTitle: "ऑर्डर दर्ज हुआ – पेमेंट बाकी",
    confirmedText:
      "धन्यवाद! हमारी टीम ऑर्डर की पुष्टि के लिए आपको फोन या WhatsApp करेगी।",
    pendingText:
      "धन्यवाद! नीचे दिए UPI या WhatsApp से पेमेंट पूरा करें; पेमेंट के बाद ऑर्डर की पुष्टि की जाएगी।",
    idLabel: "ऑर्डर नंबर",
    dateLabel: "ऑर्डर दिनांक",
    statusLabel: "स्थिति",
    statusPlaced: "ऑर्डर निश्चित",
    statusPending: "पेमेंट बाकी",
    customerTitle: "ग्राहक जानकारी",
    nameLabel: "नाम",
    phoneLabel: "फोन",
    addressLabel: "पता",
    paymentTitle: "पेमेंट तरीका",
    paymentCod: "Cash on Delivery (COD)",
    paymentOnline: "Online Payment (UPI)",
    itemsTitle: "ऑर्डर के उत्पाद",
    totalLabel: "कुल राशि",
    shippingNote: "कुरियर / ट्रांसपोर्ट चार्ज अलग से लिए जाएंगे।",
    whatsappBtn: "WhatsApp पर ऑर्डर भेजें",
    callBtn: "फोन करें",
    continueShopping: "और खरीदारी करें",
    upiTitle: "UPI से पेमेंट करें",
    upiPay: "UPI ऐप में पेमेंट करें",
    upiIdLabel: "UPI आईडी",
    upiCopy: "कॉपी करें",
    upiCopied: "UPI आईडी कॉपी हो गई",
    upiNote:
      "पेमेंट करते समय ऑर्डर नंबर लिखें और पेमेंट के बाद स्क्रीनशॉट WhatsApp पर भेजें।",
    onlineNoUpi:
      "ऑनलाइन पेमेंट के लिए हमारे WhatsApp पर संपर्क करें। हम आपको पेमेंट लिंक भेजेंगे।",
    notFoundTitle: "ऑर्डर नहीं मिला",
    notFoundText:
      "यह ऑर्डर इस ब्राउज़र में नहीं मिला। कृपया हमसे WhatsApp या फोन पर संपर्क करें।",
    homeBtn: "मुख्य पृष्ठ पर जाएँ",
    waGreeting: "नमस्कार श्री स्वामी समर्थ गौशाला 🙏",
    waIntro: "मैंने निम्नलिखित ऑर्डर दिया है:",
    waOutro: "कृपया ऑर्डर की पुष्टि करें।",
  },
  orders: {
    title: "मेरे ऑर्डर",
    subtitle: "पिछले 7 दिनों के ऑर्डर का विवरण (पुराने ऑर्डर अपने आप हटा दिए जाते हैं)",
    loading: "लोड हो रहा है...",
    refresh: "🔄 Refresh",
    refreshing: "Loading...",
    error: "ऑर्डर लोड नहीं हुए",
    empty: "अभी कोई ऑर्डर नहीं है।",
    emptyFiltered: "इस status में कोई ऑर्डर नहीं है।",
    filterAll: "सभी",
    statusPending: "लंबित",
    statusShipped: "शिप किया",
    statusCompleted: "पूर्ण",
    statusRejected: "अस्वीकृत",
    orderLabel: "ऑर्डर",
    itemsTitle: "उत्पाद",
    totalLabel: "कुल राशि",
    cod: "कैश ऑन डिलीवरी (COD)",
    online: "ऑनलाइन भुगतान",
    openMap: "🗺️ Google Maps पर लोकेशन देखें",
    deleteBtn: "🗑️ Delete",
    deleting: "Deleting...",
    deleteConfirm: "ऑर्डर #{0} डेटाबेस से हमेशा के लिए हटाना है?",
    productFallback: "उत्पाद",
  },
};

const en: Dictionary = {
  meta: {
    homeTitle:
      "Shree Swami Samarth Gaushala | Pure Cow Dung & Gau Products – Lavangaon, Satara",
    homeDescription:
      "Shree Swami Samarth Gaushala, Lavangaon, Satara offers pure, natural and satvik cow dung and gau products. Order gowri, gavthi sheni, pure desi cow ghee, bhimseni camphor, akhand rice, havan samidhi and gomay chappal online with delivery across India.",
    keywords: [
      "Shree Swami Samarth Gaushala",
      "Lavangaon Satara gaushala",
      "cow dung cakes online India",
      "cow dung cakes",
      "gowri",
      "round cow dung cakes",
      "gavthi sheni",
      "shmashanbhoomi sheni",
      "gomay chappal",
      "desi cow ghee Maharashtra",
      "pure cow ghee",
      "bhimseni camphor",
      "akhand rice",
      "havan kund samidhi",
      "havan samagri online",
      "puja samagri online",
      "गोवऱ्या",
      "गायीचे तूप",
      "गोमय उत्पादने",
    ],
    checkoutTitle: "Checkout",
    checkoutDescription:
      "Complete your order with your name, phone number, delivery address and payment method (Cash on Delivery or Online Payment).",
    orderTitle: "Order Confirmation",
  },
  brand: {
    name: "Shree Swami Samarth",
    legal: "Shree Swami Samarth Gaushala",
    sub: "Gaushala, Lavangaon, Satara",
    tagline: "Pure, natural and satvik cow dung and gau products",
    description:
      "Shree Swami Samarth Gaushala in Lavangaon, Satara offers pure, natural and satvik cow dung and gau products. Gowri, gavthi sheni, pure desi cow ghee, bhimseni camphor, akhand rice, havan samidhi and gomay chappal – delivered across India.",
    logoAlt: "Shree Swami Samarth Gaushala logo – Gomata",
    homeAria: "Shree Swami Samarth Gaushala – home",
  },
  common: {
    skipToMain: "Skip to main content",
    loading: "Loading...",
    home: "Home",
    signInFail: "Sign in failed",
    signInRequired: "Sign in with Google to view your orders.",
    continueGoogle: "Continue with Google",
  },
  topbar: {
    location: "Gaushala, Lavangaon, Satara",
    delivery: "Delivery across India",
  },
  header: {
    account: "My Account",
    accountToast: "For orders and enquiries, call {0} or {1}",
    accountAria: "My account – contact by phone",
    wishlist: "Wishlist",
    wishlistAria: "Wishlist products",
    cart: "Cart",
    cartAria: "Open cart",
    searchPlaceholder: "Search products... (e.g. gowri, ghee...)",
    searchAria: "Search products",
    menu: "Menu",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    mobileMenu: "Mobile menu",
    languageLabel: "Language",
  },
  nav: {
    aria: "Main menu",
    home: "Home",
    allProducts: "All Products",
    gomay: "Cow Dung Products",
    gomayAll: "All Cow Dung Products",
    gowchaAll: "All Gowri (Round Cakes)",
    sheniAll: "Gavthi & Shmashanbhoomi Sheni",
    smashanSheni: "Shmashanbhoomi Sheni",
    chappal: "Gomay Chappal",
    ghee: "Cow Ghee",
    puja: "Puja Samagri",
    pujaAll: "All Puja Samagri",
    about: "About Us",
    faq: "FAQ",
    contact: "Contact",
  },
  hero: {
    h1: "Shree Swami Samarth Gaushala, Lavangaon, Satara – pure, natural and satvik cow dung and gau products",
    sectionAria: "Shree Swami Samarth Gaushala – introduction",
    carouselAria: "A glimpse of products from Shree Swami Samarth Gaushala",
    prev: "Previous slide",
    next: "Next slide",
    dotsAria: "Choose a slide",
    slideAria: "Slide {0} of {1}: {2}",
    slideDotAria: "Slide {0}: {1}",
  },
  trust: {
    aria: "Our features",
    items: [
      { top: "100% Pure", bottom: "& Natural" },
      { top: "From our", bottom: "Gaushala" },
      { top: "Chemical Free", bottom: "& Satvik" },
      { top: "Safe Packing", bottom: "& Fast Delivery" },
      { top: "Trusted", bottom: "Quality" },
    ],
  },
  categories: {
    title: "Product Categories",
    viewAria: "View {0} products",
  },
  products: {
    title: "Popular Products",
    filterAria: "Filter products",
    chips: {
      featured: "Popular",
      all: "All Products",
      gomay: "Cow Dung Products",
      ghee: "Cow Ghee",
      puja: "Puja Samagri",
      wishlist: "Wishlist",
    },
    countTemplate: "Products: {0}",
    clear: "Clear filters",
    queryResults: "Products for “{0}”",
    wishlistLabel: "Your wishlist",
    allLabel: "All Products",
    featuredLabel: "Popular Products",
    groupLabels: {
      gomay: "Cow Dung Products",
      ghee: "Cow Ghee",
      puja: "Puja Samagri",
      gowcha: "Gowri (Round Cakes)",
      sheni: "Sheni",
      chappal: "Gomay Chappal",
    },
    emptyWishTitle: "Your wishlist is empty",
    emptyWishText: "Tap the heart icon on a product to save it here.",
    emptySearchTitle: "No products found",
    emptySearchText: "Try another search word or view all products.",
    viewAll: "View all products",
    addToCart: "Add to Cart",
    buyNow: "Buy Now",
    viewDetails: "View product",
    selectVariant: "Choose pack / size",
    selectSizeFirst: "Please select a size first",
    wishlistAdd: "Add to wishlist",
    wishlistRemove: "Remove from wishlist",
    addedToast: "{0} added to cart",
    wishAddedToast: "{0} added to wishlist",
    wishRemovedToast: "{0} removed from wishlist",
  },
  units: {
    piece: "per piece",
    kg: "per kg",
    gram: "g",
    packet: "per packet",
    pair: "per pair",
  },
  variant: {
    pack: "{0} pcs pack ({1})",
    bag: "{0} pcs bag ({1})",
    pcs: "{0} pcs ({1})",
    pair: "{0} pair ({1})",
    packet: "{0} {1}",
  },
  about: {
    imageAlt:
      "Desi cow and calf at Shree Swami Samarth Gaushala in a green pasture",
    caption: "Gaushala, Lavangaon, Satara",
    title: "About Us",
    body: "Shree Swami Samarth Gaushala, Lavangaon, Satara makes pure, natural and satvik products based on Gomata. All our products are useful for religious, household and traditional use.",
    button: "Learn more",
    featuresTitle: "Our Features",
    features: [
      "Fully natural products",
      "Pure source from our gaushala",
      "Eco-friendly",
      "Useful for rituals and puja",
    ],
    ctaTitle: "Order Today!",
    ctaText: "Get pure and satvik cow dung products delivered to your home.",
    call: "Call Now",
    callAria: "Call {0}",
    whatsapp: "Order on WhatsApp",
    whatsappMsg:
      "Hello, I would like to know more about the products of Shree Swami Samarth Gaushala.",
  },
  faq: {
    title: "Frequently Asked Questions",
    lead: "Have a question about orders, delivery or our products? See the answers below.",
    items: [
      {
        q: "Where is Shree Swami Samarth Gaushala located?",
        a: "Shree Swami Samarth Gaushala is in Lavangaon, Satara (Maharashtra). For more information, call 9518728249 or 7448283095.",
      },
      {
        q: "How are the products made?",
        a: "All our products are made in a pure, natural and satvik way based on Gomata. They include gowri, sheni, gomay chappal, ghee, camphor, rice and havan samidhi.",
      },
      {
        q: "How do I place an order?",
        a: "Choose a product on the website and click 'Add to Cart' or 'Buy Now'. In checkout, enter your name, phone number and address, select Cash on Delivery or Online Payment, and place the order. For help, call 9518728249 / 7448283095.",
      },
      {
        q: "Where do you deliver?",
        a: "We deliver across India. Courier and transport charges are extra. After order confirmation, we will share delivery details with you by phone.",
      },
      {
        q: "Why are some products made to order?",
        a: "Some products such as round gowri, sheni, gomay chappal and havan samidhi are made after you order, so advance booking is required. Website prices are effective from 1 October 2026. Courier and transport charges are extra.",
      },
    ],
  },
  footer: {
    logoAlt: "Shree Swami Samarth Gaushala logo",
    linksTitle: "Quick Links",
    linksAria: "Quick links",
    home: "Home",
    allProducts: "All Products",
    gomay: "Cow Dung Products",
    ghee: "Cow Ghee",
    puja: "Puja Samagri",
    about: "About Us",
    faq: "FAQ",
    productsTitle: "Our Products",
    productsAria: "Our products",
    contactTitle: "Contact",
    mapAria: "View Lavangaon, Satara on Google Maps",
    delivery: "Delivery across India",
    orderInfo: "Orders & enquiries: phone or WhatsApp",
    whatsapp: "Order on WhatsApp",
    whatsappMsg:
      "Hello, I would like to know more about the products of Shree Swami Samarth Gaushala.",
    rights: "All rights reserved.",
    madeWith: "In the service of Gomata • Lavangaon, Satara, Maharashtra",
  },
  floating: {
    aria: "Contact us on WhatsApp",
    whatsappMsg:
      "Hello, I would like to know more about the products of Shree Swami Samarth Gaushala.",
  },
  cart: {
    title: "Your Cart",
    closeAria: "Close cart",
    emptyTitle: "Your cart is empty",
    emptyText: "Choose products, add them to the cart and complete your order easily.",
    browse: "View products",
    qtyAria: "Quantity of {0}",
    decAria: "Decrease quantity of {0}",
    incAria: "Increase quantity of {0}",
    removeAria: "Remove {0} from cart",
    perksDelivery: "Delivery across India",
    perksPure: "100% pure and natural products",
    total: "Total",
    note: "Enter your address and payment method on the next page. Courier / transport charges are extra.",
    checkout: "Continue to payment & delivery",
    waHelp: "Prefer to order on WhatsApp?",
    waInfoMsg:
      "Hello, I would like to know more about the products of Shree Swami Samarth Gaushala.",
    waOrderIntro:
      "Namaskar Shree Swami Samarth Gaushala 🙏\nI would like to order these products:",
    call: "Call {0}",
    clear: "Clear cart",
    cleared: "Cart cleared",
  },
  product: {
    home: "Home",
    products: "Products",
    breadcrumbAria: "Breadcrumb",
    descriptionTitle: "About this product",
    detailsTitle: "Product Details",
    unitPriceLabel: "Unit price",
    optionsLabel: "Available options",
    orderTypeLabel: "Order type",
    madeToOrder: "Made to order (booking required)",
    inStock: "In stock",
    deliveryLabel: "Delivery",
    deliveryValue: "Delivery across India",
    courierNote: "Courier / transport charges will be charged separately.",
    selectVariant: "Choose an option",
    optionAria: "Choose option {0}",
    quantity: "Quantity",
    decQty: "Decrease quantity",
    incQty: "Increase quantity",
    addToCart: "Add to Cart",
    buyNow: "Buy Now",
    wishlistAdd: "Add to wishlist",
    wishlistRemove: "Remove from wishlist",
    whatsappAsk: "Ask on WhatsApp",
    waMsg: "Hello, I would like to know more about {0}.",
    badgePure: "100% pure & natural",
    badgeDelivery: "Delivery across India",
    badgePayment: "COD & Online Payment",
    addedToast: "{0} added to cart",
    wishAddedToast: "{0} added to wishlist",
    wishRemovedToast: "{0} removed from wishlist",
    relatedTitle: "More Products",
    relatedLead: "You may also like these products.",
    backToProducts: "View all products",
    notFoundTitle: "Product not found",
    notFoundText: "This product is not available now.",
  },
  checkout: {
    title: "Checkout",
    lead: "Fill in the details below to complete your order.",
    stepsAria: "Order steps",
    stepCart: "Cart",
    stepDetails: "Details & Payment",
    stepConfirm: "Confirmation",
    emptyTitle: "Your cart is empty",
    emptyText: "Add products to the cart first, then complete checkout.",
    browse: "View products",
    formTitle: "Delivery & Payment Details",
    contactTitle: "Contact & Address",
    nameLabel: "Full name",
    namePlaceholder: "e.g. Rahul Patil",
    phoneLabel: "Phone number",
    phonePlaceholder: "10-digit mobile number",
    addressLabel: "Current address / location",
    addressPlaceholder: "House no., street, village/city, taluka, district, PIN code",
    useLocation: "Use current location",
    locating: "Finding location...",
    locationError:
      "Could not get your location. Allow location access in the browser or type the address manually.",
    locationHelp: "On click, your current location will be added to the address.",
    locationAppended: "Current location added to address",
    paymentTitle: "Choose payment method",
    codTitle: "Cash on Delivery (COD)",
    codText: "Pay cash when the order is delivered.",
    onlineTitle: "Online Payment",
    onlineText: "Pay securely by UPI, card or netbanking.",
    onlineNote:
      "After you place the order, a secure payment page will open. The order is saved only after the payment succeeds.",
    summaryTitle: "Order Summary",
    itemsCount: "{0} items",
    subtotal: "Items total",
    shippingNote: "Courier / transport charges will be charged separately.",
    total: "Total",
    placeOrder: "Place Order",
    placing: "Placing order...",
    paying: "Completing payment...",
    paymentFailed: "Payment was not completed. Please try again.",
    paymentCancelled: "You cancelled the payment.",
    secureNote:
      "Your details are safe. We will confirm the order by phone or WhatsApp.",
    errName: "Please enter your full name.",
    errPhone: "Please enter a valid 10-digit mobile number.",
    errAddress: "Please enter your full address or current location.",
    errCart: "Your cart is empty.",
    backToCart: "Open cart",
    continueShopping: "Continue shopping",
    qtyLabel: "Quantity",
  },
  order: {
    confirmedTitle: "Order placed successfully!",
    pendingTitle: "Order placed – payment pending",
    confirmedText:
      "Thank you! Our team will call or message you on WhatsApp to confirm the order.",
    pendingText:
      "Thank you! Complete the payment using UPI or WhatsApp below. We will confirm the order after payment.",
    idLabel: "Order number",
    dateLabel: "Order date",
    statusLabel: "Status",
    statusPlaced: "Order confirmed",
    statusPending: "Payment pending",
    customerTitle: "Customer Details",
    nameLabel: "Name",
    phoneLabel: "Phone",
    addressLabel: "Address",
    paymentTitle: "Payment method",
    paymentCod: "Cash on Delivery (COD)",
    paymentOnline: "Online Payment (UPI)",
    itemsTitle: "Items in this order",
    totalLabel: "Total",
    shippingNote: "Courier / transport charges will be charged separately.",
    whatsappBtn: "Send order on WhatsApp",
    callBtn: "Call now",
    continueShopping: "Continue shopping",
    upiTitle: "Pay with UPI",
    upiPay: "Pay in a UPI app",
    upiIdLabel: "UPI ID",
    upiCopy: "Copy",
    upiCopied: "UPI ID copied",
    upiNote:
      "Add the order number in the payment note and send the payment screenshot on WhatsApp.",
    onlineNoUpi:
      "Contact us on WhatsApp for online payment. We will send you a payment link.",
    notFoundTitle: "Order not found",
    notFoundText:
      "This order was not found in this browser. Please contact us on WhatsApp or by phone.",
    homeBtn: "Go to home",
    waGreeting: "Namaskar Shree Swami Samarth Gaushala 🙏",
    waIntro: "I have placed the following order:",
    waOutro: "Please confirm my order.",
  },
  orders: {
    title: "My Orders",
    subtitle: "Orders from the last 7 days (old orders are removed automatically)",
    loading: "Loading...",
    refresh: "🔄 Refresh",
    refreshing: "Loading...",
    error: "Could not load orders",
    empty: "No orders yet.",
    emptyFiltered: "No orders with this status.",
    filterAll: "All",
    statusPending: "Pending",
    statusShipped: "Shipped",
    statusCompleted: "Completed",
    statusRejected: "Rejected",
    orderLabel: "Order",
    itemsTitle: "Items",
    totalLabel: "Total",
    cod: "Cash on Delivery (COD)",
    online: "Online Payment",
    openMap: "🗺️ View location on Google Maps",
    deleteBtn: "🗑️ Delete",
    deleting: "Deleting...",
    deleteConfirm: "Delete order #{0} from the database permanently?",
    productFallback: "Product",
  },
};

export const DICTIONARIES: Record<Locale, Dictionary> = { mr, hi, en };

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale];
}
