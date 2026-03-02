import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

export type Lang = "en" | "fr" | "ar";

const translations = {
  nav: {
    women: { en: "Women", fr: "Femmes", ar: "نساء" },
    men: { en: "Men", fr: "Hommes", ar: "رجال" },
    collection: { en: "Collection", fr: "Collection", ar: "المجموعة" },
    about: { en: "About", fr: "À Propos", ar: "من نحن" },
    signIn: { en: "Sign In", fr: "Connexion", ar: "تسجيل الدخول" },
    signOut: { en: "Sign Out", fr: "Déconnexion", ar: "تسجيل الخروج" },
    account: { en: "Account", fr: "Compte", ar: "الحساب" },
    dashboard: { en: "Dashboard", fr: "Tableau de Bord", ar: "لوحة التحكم" },
  },
  hero: {
    subtitle: { en: "Maison de Parfum", fr: "Maison de Parfum", ar: "دار العطور" },
    tagline: { en: "Where artistry meets essence. Fragrances sculpted for the extraordinary.", fr: "Là où l'art rencontre l'essence. Des fragrances sculptées pour l'extraordinaire.", ar: "حيث يلتقي الفن بالجوهر. عطور نُحتت لمن يبحث عن الاستثنائي." },
    shopWomen: { en: "Shop Women", fr: "Femmes", ar: "تسوّقي للنساء" },
    shopMen: { en: "Shop Men", fr: "Hommes", ar: "تسوّق للرجال" },
    scroll: { en: "Scroll", fr: "Défiler", ar: "مرّر" },
  },
  women: {
    label: { en: "Pour Elle", fr: "Pour Elle", ar: "لها" },
    title1: { en: "The Women's", fr: "La Collection", ar: "مجموعة" },
    title2: { en: "Collection", fr: "Femme", ar: "النساء" },
    desc: { en: "Sculptural glass artistry meets the soul of femininity. Each bottle is a unique objet d'art — flowing forms, embedded florals, and hand-finished details that transform fragrance into wearable sculpture.", fr: "L'art du verre sculptural rencontre l'âme de la féminité. Chaque flacon est un objet d'art unique — formes fluides, fleurs incrustées et détails finis à la main.", ar: "فن الزجاج النحتي يلتقي بروح الأنوثة. كل زجاجة تحفة فنية فريدة — أشكال انسيابية وزهور مُطعّمة وتفاصيل يدوية تحوّل العطر إلى منحوتة تُرتدى." },
    explore: { en: "Explore Women's", fr: "Explorer Femme", ar: "استكشفي مجموعة النساء" },
  },
  men: {
    label: { en: "Pour Lui", fr: "Pour Lui", ar: "له" },
    title1: { en: "The Men's", fr: "La Collection", ar: "مجموعة" },
    title2: { en: "Collection", fr: "Homme", ar: "الرجال" },
    desc: { en: "Bold. Unapologetic. Crafted from the rarest woods, smoky incense, and raw leather. These are fragrances that leave a mark — designed for men who write their own rules.", fr: "Audacieux. Sans compromis. Élaborés à partir des bois les plus rares, d'encens fumé et de cuir brut. Des fragrances qui marquent les esprits.", ar: "جريء. بلا اعتذار. مصنوع من أندر الأخشاب والبخور الدخاني والجلد الخام. عطور تترك أثراً — صُمّمت لرجال يكتبون قواعدهم الخاصة." },
    explore: { en: "Explore Men's", fr: "Explorer Homme", ar: "استكشف مجموعة الرجال" },
  },
  categories: {
    label: { en: "By Concentration", fr: "Par Concentration", ar: "حسب التركيز" },
    title: { en: "Find Your", fr: "Trouvez Votre", ar: "اعثر على" },
    titleAccent: { en: "Intensity", fr: "Intensité", ar: "شدّتك" },
    edp: { en: "Eau de Parfum", fr: "Eau de Parfum", ar: "أو دو بارفان" },
    edpDesc: { en: "Intense, long-lasting luxury. 15-20% concentration for a scent that stays with you from dawn to dusk.", fr: "Luxe intense et durable. 15-20% de concentration pour un parfum qui vous accompagne du matin au soir.", ar: "فخامة مكثفة وطويلة الأمد. تركيز 15-20% لعطر يرافقك من الفجر حتى الغسق." },
    parfum: { en: "Parfum", fr: "Parfum", ar: "بارفان" },
    parfumDesc: { en: "The purest expression. 20-30% concentration — the ultimate in luxury and longevity.", fr: "L'expression la plus pure. 20-30% de concentration — le summum du luxe et de la longévité.", ar: "أنقى تعبير. تركيز 20-30% — قمة الفخامة والثبات." },
    edt: { en: "Eau de Toilette", fr: "Eau de Toilette", ar: "أو دو تواليت" },
    edtDesc: { en: "Light, refreshing elegance. 5-15% concentration — perfect for everyday sophistication.", fr: "Élégance légère et rafraîchissante. 5-15% de concentration — parfait pour le quotidien.", ar: "أناقة خفيفة ومنعشة. تركيز 5-15% — مثالي للرقي اليومي." },
    discover: { en: "Discover", fr: "Découvrir", ar: "اكتشف" },
  },
  philosophy: {
    label: { en: "Our Philosophy", fr: "Notre Philosophie", ar: "فلسفتنا" },
    title1: { en: "The Pursuit of", fr: "La Quête de la", ar: "السعي نحو" },
    title2: { en: "Perfection", fr: "Perfection", ar: "الكمال" },
    p1: { en: "Each LIORZA fragrance is a masterwork of olfactory art, blending the rarest ingredients sourced from the world's most prestigious gardens and distilleries.", fr: "Chaque fragrance LIORZA est un chef-d'œuvre d'art olfactif, mêlant les ingrédients les plus rares issus des jardins et distilleries les plus prestigieux du monde.", ar: "كل عطر من ليورزا هو تحفة في فن العطور، يمزج أندر المكونات المستخرجة من أرقى الحدائق والمقطرات في العالم." },
    p2: { en: "Our master perfumers spend years refining each composition, ensuring that every note unfolds with precision, beauty, and an unmistakable sense of luxury.", fr: "Nos maîtres parfumeurs passent des années à perfectionner chaque composition, veillant à ce que chaque note se déploie avec précision, beauté et un sens du luxe inimitable.", ar: "يقضي صانعو عطورنا الأساتذة سنوات في صقل كل تركيبة، لضمان أن كل نوتة تنكشف بدقة وجمال وإحساس لا يُضاهى بالفخامة." },
    ingredients: { en: "Rare Ingredients", fr: "Ingrédients Rares", ar: "مكونات نادرة" },
    ateliers: { en: "Ateliers", fr: "Ateliers", ar: "محترفات" },
    noses: { en: "Master Noses", fr: "Maîtres Parfumeurs", ar: "أساتذة العطور" },
  },
  ateliersSection: {
    label: { en: "Our Ateliers", fr: "Nos Ateliers", ar: "محترفاتنا" },
    title: { en: "Three Cities, One", fr: "Trois Villes, Une", ar: "ثلاث مدن، رؤية" },
    titleAccent: { en: "Vision", fr: "Vision", ar: "واحدة" },
    parisRole: { en: "Creative Atelier", fr: "Atelier Créatif", ar: "المحترف الإبداعي" },
    parisDesc: { en: "The heart of our creation. Where our master perfumers compose each fragrance in the grand tradition of French haute parfumerie.", fr: "Le cœur de notre création. Là où nos maîtres parfumeurs composent chaque fragrance dans la grande tradition de la haute parfumerie française.", ar: "قلب إبداعنا. حيث يؤلف أساتذة العطور لدينا كل عطر وفق التقاليد العريقة لصناعة العطور الفرنسية الراقية." },
    beirutRole: { en: "Heritage & Inspiration", fr: "Héritage & Inspiration", ar: "التراث والإلهام" },
    beirutDesc: { en: "Where ancient aromatic traditions of the Levant — cedar, frankincense, and rose — infuse our compositions with depth and soul.", fr: "Là où les traditions aromatiques ancestrales du Levant — cèdre, encens et rose — insufflent profondeur et âme à nos compositions.", ar: "حيث تقاليد المشرق العطرية العريقة — الأرز واللبان والورد — تمنح تركيباتنا العمق والروح." },
    muscatRole: { en: "Rare Ingredients", fr: "Ingrédients Rares", ar: "المكونات النادرة" },
    muscatDesc: { en: "Source of the world's finest oud and frankincense. Our direct partnerships with Omani artisans ensure unparalleled ingredient quality.", fr: "Source du meilleur oud et encens au monde. Nos partenariats directs avec les artisans omanais garantissent une qualité d'ingrédients inégalée.", ar: "مصدر أجود العود واللبان في العالم. شراكاتنا المباشرة مع الحرفيين العُمانيين تضمن جودة مكونات لا مثيل لها." },
  },
  cta: {
    title: { en: "Begin Your", fr: "Commencez Votre", ar: "ابدأ" },
    titleAccent: { en: "Journey", fr: "Voyage", ar: "رحلتك" },
    desc: { en: "Discover the full LIORZA collection and find the fragrance that speaks to your soul.", fr: "Découvrez la collection complète LIORZA et trouvez le parfum qui parle à votre âme.", ar: "اكتشف مجموعة ليورزا الكاملة وابحث عن العطر الذي يخاطب روحك." },
    button: { en: "View Full Collection", fr: "Voir la Collection", ar: "عرض المجموعة الكاملة" },
  },
  collection: {
    explore: { en: "Explore", fr: "Explorer", ar: "استكشف" },
    theCollection: { en: "The Collection", fr: "La Collection", ar: "المجموعة" },
    womensCollection: { en: "Women's Collection", fr: "Collection Femme", ar: "مجموعة النساء" },
    mensCollection: { en: "Men's Collection", fr: "Collection Homme", ar: "مجموعة الرجال" },
    unisexCollection: { en: "Unisex Collection", fr: "Collection Mixte", ar: "مجموعة للجنسين" },
    all: { en: "All", fr: "Tout", ar: "الكل" },
    women: { en: "Women", fr: "Femmes", ar: "نساء" },
    menFilter: { en: "Men", fr: "Hommes", ar: "رجال" },
    unisex: { en: "Unisex", fr: "Mixte", ar: "للجنسين" },
    noResults: { en: "No fragrances found", fr: "Aucune fragrance trouvée", ar: "لم يُعثر على عطور" },
    tryFilters: { en: "Try adjusting your filters", fr: "Essayez d'ajuster vos filtres", ar: "حاول تعديل الفلاتر" },
    showing: { en: "Showing", fr: "Affichage de", ar: "عرض" },
    fragrance: { en: "fragrance", fr: "fragrance", ar: "عطر" },
    fragrances: { en: "fragrances", fr: "fragrances", ar: "عطور" },
  },
  product: {
    addToBag: { en: "Add to Bag", fr: "Ajouter au Panier", ar: "أضف إلى الحقيبة" },
    adding: { en: "Adding...", fr: "Ajout...", ar: "جارٍ الإضافة..." },
    outOfStock: { en: "Out of Stock", fr: "Rupture de Stock", ar: "نفدت الكمية" },
    inStock: { en: "In Stock", fr: "En Stock", ar: "متوفر" },
    addedToBag: { en: "Added to bag", fr: "Ajouté au panier", ar: "أُضيف إلى الحقيبة" },
    signInToAdd: { en: "Sign in to add items", fr: "Connectez-vous pour ajouter", ar: "سجّل الدخول للإضافة" },
    topNotes: { en: "Top Notes", fr: "Notes de Tête", ar: "النوتات العليا" },
    heartNotes: { en: "Heart Notes", fr: "Notes de Cœur", ar: "نوتات القلب" },
    baseNotes: { en: "Base Notes", fr: "Notes de Fond", ar: "النوتات الأساسية" },
    fragrancePyramid: { en: "Fragrance Pyramid", fr: "Pyramide Olfactive", ar: "هرم العطر" },
  },
  cart: {
    title: { en: "Your Bag", fr: "Votre Panier", ar: "حقيبتك" },
    empty: { en: "Your bag is empty", fr: "Votre panier est vide", ar: "حقيبتك فارغة" },
    startShopping: { en: "Start Shopping", fr: "Commencer vos Achats", ar: "ابدأ التسوق" },
    quantity: { en: "Quantity", fr: "Quantité", ar: "الكمية" },
    remove: { en: "Remove", fr: "Supprimer", ar: "إزالة" },
    orderSummary: { en: "Order Summary", fr: "Résumé de la Commande", ar: "ملخص الطلب" },
    subtotal: { en: "Subtotal", fr: "Sous-total", ar: "المجموع الفرعي" },
    shipping: { en: "Shipping", fr: "Livraison", ar: "الشحن" },
    complimentary: { en: "Complimentary", fr: "Offerte", ar: "مجاناً" },
    discount: { en: "Discount", fr: "Remise", ar: "الخصم" },
    total: { en: "Total", fr: "Total", ar: "الإجمالي" },
    checkout: { en: "Checkout", fr: "Passer la Commande", ar: "إتمام الشراء" },
    discountCode: { en: "Discount code", fr: "Code promo", ar: "كود الخصم" },
    apply: { en: "Apply", fr: "Appliquer", ar: "تطبيق" },
    discountApplied: { en: "Discount applied", fr: "Remise appliquée", ar: "تم تطبيق الخصم" },
    invalidCode: { en: "Invalid code", fr: "Code invalide", ar: "كود غير صالح" },
  },
  checkout: {
    title: { en: "Checkout", fr: "Paiement", ar: "الدفع" },
    shippingDetails: { en: "Shipping Details", fr: "Détails de Livraison", ar: "تفاصيل الشحن" },
    email: { en: "Email", fr: "Email", ar: "البريد الإلكتروني" },
    fullName: { en: "Full Name", fr: "Nom Complet", ar: "الاسم الكامل" },
    address: { en: "Address", fr: "Adresse", ar: "العنوان" },
    city: { en: "City", fr: "Ville", ar: "المدينة" },
    country: { en: "Country", fr: "Pays", ar: "البلد" },
    placeOrder: { en: "Place Order", fr: "Passer la Commande", ar: "تأكيد الطلب" },
    placingOrder: { en: "Placing Order...", fr: "Commande en cours...", ar: "جارٍ تأكيد الطلب..." },
    orderPlaced: { en: "Order placed successfully!", fr: "Commande passée avec succès !", ar: "تم تأكيد الطلب بنجاح!" },
    orderFailed: { en: "Order failed", fr: "Échec de la commande", ar: "فشل الطلب" },
    cashOnDelivery: { en: "Cash on Delivery", fr: "Paiement à la Livraison", ar: "الدفع عند الاستلام" },
    paymentMethod: { en: "Payment Method", fr: "Mode de Paiement", ar: "طريقة الدفع" },
  },
  auth: {
    welcomeBack: { en: "Welcome Back", fr: "Bon Retour", ar: "مرحباً بعودتك" },
    signInDesc: { en: "Sign in to your account", fr: "Connectez-vous à votre compte", ar: "سجّل الدخول إلى حسابك" },
    email: { en: "Email", fr: "Email", ar: "البريد الإلكتروني" },
    password: { en: "Password", fr: "Mot de passe", ar: "كلمة المرور" },
    noAccount: { en: "Don't have an account?", fr: "Pas encore de compte ?", ar: "ليس لديك حساب؟" },
    registerNow: { en: "Register now", fr: "S'inscrire", ar: "سجّل الآن" },
    signInButton: { en: "Sign In", fr: "Connexion", ar: "تسجيل الدخول" },
    signingIn: { en: "Signing in...", fr: "Connexion...", ar: "جارٍ التسجيل..." },
    signInFailed: { en: "Sign in failed", fr: "Échec de la connexion", ar: "فشل تسجيل الدخول" },
    createAccount: { en: "Create Account", fr: "Créer un Compte", ar: "إنشاء حساب" },
    joinLuxury: { en: "Join the world of luxury", fr: "Rejoignez le monde du luxe", ar: "انضم إلى عالم الفخامة" },
    fullName: { en: "Full Name", fr: "Nom Complet", ar: "الاسم الكامل" },
    haveAccount: { en: "Already have an account?", fr: "Vous avez déjà un compte ?", ar: "لديك حساب بالفعل؟" },
    loginNow: { en: "Login now", fr: "Se connecter", ar: "سجّل الدخول الآن" },
    creatingAccount: { en: "Creating Account...", fr: "Création...", ar: "جارٍ الإنشاء..." },
    registrationFailed: { en: "Registration failed", fr: "Échec de l'inscription", ar: "فشل التسجيل" },
  },
  account: {
    title: { en: "My Account", fr: "Mon Compte", ar: "حسابي" },
    profile: { en: "Profile", fr: "Profil", ar: "الملف الشخصي" },
    name: { en: "Name", fr: "Nom", ar: "الاسم" },
    email: { en: "Email", fr: "Email", ar: "البريد الإلكتروني" },
    orderHistory: { en: "Order History", fr: "Historique des Commandes", ar: "سجل الطلبات" },
    noOrders: { en: "No orders yet", fr: "Aucune commande", ar: "لا توجد طلبات بعد" },
    order: { en: "Order", fr: "Commande", ar: "طلب" },
  },
  about: {
    ourStory: { en: "Our Story", fr: "Notre Histoire", ar: "قصتنا" },
    title: { en: "The House of LIORZA", fr: "La Maison LIORZA", ar: "دار ليورزا" },
    heritage: { en: "Heritage", fr: "Héritage", ar: "التراث" },
    craftsmanship: { en: "Craftsmanship", fr: "Savoir-Faire", ar: "الحرفية" },
    promise: { en: "Our Promise", fr: "Notre Promesse", ar: "وعدنا" },
    compositions: { en: "Unique Compositions", fr: "Compositions Uniques", ar: "تركيبات فريدة" },
    perfumers: { en: "Master Perfumers", fr: "Maîtres Parfumeurs", ar: "أساتذة العطور" },
    countries: { en: "Countries Served", fr: "Pays Desservis", ar: "دول مخدومة" },
  },
  footer: {
    shop: { en: "Shop", fr: "Boutique", ar: "المتجر" },
    newArrivals: { en: "New Arrivals", fr: "Nouveautés", ar: "وصل حديثاً" },
    bestSellers: { en: "Best Sellers", fr: "Meilleures Ventes", ar: "الأكثر مبيعاً" },
    giftSets: { en: "Gift Sets", fr: "Coffrets Cadeaux", ar: "أطقم الهدايا" },
    ourStory: { en: "Our Story", fr: "Notre Histoire", ar: "قصتنا" },
    craftsmanship: { en: "Craftsmanship", fr: "Savoir-Faire", ar: "الحرفية" },
    sustainability: { en: "Sustainability", fr: "Durabilité", ar: "الاستدامة" },
    press: { en: "Press", fr: "Presse", ar: "الصحافة" },
    contact: { en: "Contact", fr: "Contact", ar: "اتصل بنا" },
    privacy: { en: "Privacy Policy", fr: "Politique de Confidentialité", ar: "سياسة الخصوصية" },
    terms: { en: "Terms of Service", fr: "Conditions d'Utilisation", ar: "شروط الخدمة" },
    shippingPolicy: { en: "Shipping", fr: "Livraison", ar: "الشحن" },
    tagline: { en: "Crafting extraordinary fragrances for the discerning. Each scent tells a story of artistry and passion.", fr: "Créer des fragrances extraordinaires pour les connaisseurs. Chaque parfum raconte une histoire d'art et de passion.", ar: "صناعة عطور استثنائية للذوّاقين. كل عطر يروي قصة فنّ وشغف." },
  },
  notFound: {
    title: { en: "Page Not Found", fr: "Page Introuvable", ar: "الصفحة غير موجودة" },
    desc: { en: "The page you are looking for does not exist.", fr: "La page que vous recherchez n'existe pas.", ar: "الصفحة التي تبحث عنها غير موجودة." },
    returnHome: { en: "Return Home", fr: "Retour à l'accueil", ar: "العودة للرئيسية" },
  },
  common: {
    error: { en: "Error", fr: "Erreur", ar: "خطأ" },
    loading: { en: "Loading...", fr: "Chargement...", ar: "جارٍ التحميل..." },
    continueShopping: { en: "Continue Shopping", fr: "Continuer vos Achats", ar: "متابعة التسوق" },
    phone: { en: "Phone", fr: "Téléphone", ar: "الهاتف" },
    phoneOptional: { en: "Phone (Optional)", fr: "Téléphone (Facultatif)", ar: "الهاتف (اختياري)" },
    zip: { en: "ZIP/Postal Code", fr: "Code Postal", ar: "الرمز البريدي" },
    payOnDelivery: { en: "Pay when your order arrives at your doorstep.", fr: "Payez à la réception de votre commande.", ar: "ادفع عند وصول طلبك." },
    orderConfirmed: { en: "Order Confirmed", fr: "Commande Confirmée", ar: "تم تأكيد الطلب" },
    thankYou: { en: "Thank you for your order. Your order number is", fr: "Merci pour votre commande. Votre numéro de commande est", ar: "شكراً لطلبك. رقم طلبك هو" },
    processOrder: { en: "We will process your order shortly. Payment will be collected upon delivery.", fr: "Nous traiterons votre commande prochainement. Le paiement sera encaissé à la livraison.", ar: "سنعالج طلبك قريباً. سيتم تحصيل المبلغ عند التسليم." },
    passwordMinLength: { en: "Password must be at least 6 characters", fr: "Le mot de passe doit contenir au moins 6 caractères", ar: "يجب أن تكون كلمة المرور 6 أحرف على الأقل" },
  },
} as const;

type Translations = typeof translations;
type Section = keyof Translations;
type Key<S extends Section> = keyof Translations[S];

interface I18nContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: <S extends Section>(section: S, key: Key<S>) => string;
  dir: "ltr" | "rtl";
}

const I18nContext = createContext<I18nContextType | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = localStorage.getItem("liorza-lang");
    return (saved === "fr" || saved === "ar") ? saved : "en";
  });

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("liorza-lang", l);
  };

  const dir = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
  }, [lang, dir]);

  const t = <S extends Section>(section: S, key: Key<S>): string => {
    const entry = translations[section]?.[key];
    if (!entry) return String(key);
    return (entry as any)[lang] || (entry as any).en || String(key);
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t, dir }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
