// farmer-lang.js

const farmerTranslations = {
  en: {
    farmerPanelTitle: "Farmer Panel",
    farmerPanelSubtitle: "Add & manage your products",
    navHome: "Home",
    navShop: "Shop",
    navFarmerPanel: "Farmer Panel",
    navAdmin: "Admin",
    navLogin: "Login",
    farmerHeroTitle: "Add your fresh produce in just a few taps.",
    farmerHeroSubtitle:
      "This screen is kept very simple so farmers can use it every day without confusion. Only the most important fields are shown.",
    farmerFormTitle: "Quick product entry",
    farmerFormSubtitle: 'Fill the basic details and hit "Save".',
    labelProductName: "Product name *",
    labelCategory: "Category *",
    catVegetables: "Vegetables",
    catFruits: "Fruits",
    catGrains: "Grains",
    catDairy: "Dairy",
    catOthers: "Others",
    labelPricePerKg: "Price per kg (₹) *",
    labelAvailableQty: "Available quantity (kg) *",
    labelIsOrganic: "Is this organic?",
    optionYes: "Yes",
    optionNo: "No",
    labelExpiryDate: "Approx. expiry / best before",
    labelDescription: "Short description (optional)",
    labelImage: "Product image (optional)",
    btnSaveProduct: "Save product",
    previewTitle: "Preview",
    previewSubtitle: "This shows how your product will look to customers.",
    previewEmpty: "No product yet. Fill the form to see preview.",
    todayProductsTitle: "Today’s added products",
    expiredLinkTitle: "Manage near-expiry items",
    expiredLinkSubtitle: "Send unsold items to fertilizer center to avoid waste.",
    btnGoToExpired: "Go to Fertilizer Center page",
    bestFarmersTitle: "Best performing farmers on GreenBasket",
    bestFarmersSubtitle:
      "These farmers consistently deliver high-quality produce with minimal waste.",
    farmer1Tag: "Top Seller • Vegetables",
    farmer1Location: "Coimbatore • Tamil Nadu",
    farmer1Stats: "120+ weekly orders • 98% on-time delivery • 0.5% wastage",
    farmer2Tag: "Organic Fruits Champion",
    farmer2Location: "Mysuru • Karnataka",
    farmer2Stats: "80+ weekly orders • 100% organic • 4.9★ customer rating",
    benefitsTitle: "Benefits for farmers",
    benefit1: "Direct connection to local customers.",
    benefit2: "AI highlights fresh & seasonal produce to boost sales.",
    benefit3: "Near-expiry products routed to fertilizer centers to reduce loss.",
    benefit4: "Simple multilingual interface: English, Tamil, Kannada.",
    benefitsNote:
      "Our AI assistant watches demand & freshness to suggest what to harvest more, and what to send for composting.",
  },

  ta: {
    farmerPanelTitle: "விவசாயி பலகை",
    farmerPanelSubtitle: "உங்கள் பொருட்களைச் சேர்த்து நிர்வகிக்கவும்",
    navHome: "முகப்பு",
    navShop: "கடை",
    navFarmerPanel: "விவசாயி பலகை",
    navAdmin: "நிர்வாகி",
    navLogin: "உள் நுழை",
    farmerHeroTitle: "சில கிளிக்கில் உங்கள் காய்கறிகளை சேர்க்கலாம்.",
    farmerHeroSubtitle:
      "தினமும் எளிதாகப் பயன்படுத்த இந்த திரை மிகவும் சுலபமாக வடிவமைக்கப்பட்டுள்ளது.",
    farmerFormTitle: "விரைவு பொருள் பதிவு",
    farmerFormSubtitle: 'அடிப்படை விவரங்களை நிரப்பி "சேமி" அழுத்துங்கள்.',
    labelProductName: "பொருள் பெயர் *",
    labelCategory: "வகை *",
    catVegetables: "காய்கறிகள்",
    catFruits: "பழங்கள்",
    catGrains: "தானியங்கள்",
    catDairy: "பால்வகைகள்",
    catOthers: "மற்றவை",
    labelPricePerKg: "ஒரு கிலோ விலை (₹) *",
    labelAvailableQty: "கிடைக்கும் அளவு (கிலோ) *",
    labelIsOrganic: "இது இயற்கை விளைச்சலா?",
    optionYes: "ஆம்",
    optionNo: "இல்லை",
    labelExpiryDate: "காலாவதி / மிகச் சிறந்த தேதி",
    labelDescription: "சுருக்கமான விளக்கம் (விரும்பினால்)",
    labelImage: "படம் (விரும்பினால்)",
    btnSaveProduct: "பொருளை சேமிக்கவும்",
    previewTitle: "முன்னோட்டம்",
    previewSubtitle: "உங்கள் பொருளை வாடிக்கையாளர்கள் எப்படி பார்க்கிறார்கள் என்பதை இங்கு காணலாம்.",
    previewEmpty: "இன்னும் பொருள் சேர்க்கவில்லை. படிவத்தை நிரப்புங்கள்.",
    todayProductsTitle: "இன்றைய சேர்க்கப்பட்ட பொருட்கள்",
    expiredLinkTitle: "காலாவதிக்குச் செல்லும் பொருட்கள்",
    expiredLinkSubtitle:
      "விற்கப்படாத பொருட்களை உர தொழிற்சாலைக்கு அனுப்பி வீணாவதைத் தடுக்கவும்.",
    btnGoToExpired: "உர் மையப் பக்கத்துக்கு செல்லவும்",
    bestFarmersTitle: "GreenBasket இல் சிறந்த விவசாயிகள்",
    bestFarmersSubtitle:
      "உயர்தர உற்பத்தியை குறைந்த வீணாவுடன் வழங்கும் விவசாயிகள்.",
    farmer1Tag: "சிறந்த விற்பனையாளர் • காய்கறிகள்",
    farmer1Location: "கோயம்புத்தூர் • தமிழ்நாடு",
    farmer1Stats: "வாரத்திற்கு 120+ ஆர்டர்கள் • 98% நேரம்கட்டி விநியோகம்",
    farmer2Tag: "இயற்கை பழங்களில் முன்னணி",
    farmer2Location: "மೈಸೂರು • கர்நாடகா",
    farmer2Stats: "வாரத்திற்கு 80+ ஆர்டர்கள் • 100% இயற்கை",
    benefitsTitle: "விவசாயிகளுக்கான நன்மைகள்",
    benefit1: "உங்கள் பகுதிக்கே உரிய நேரடி வாடிக்கையாளர்கள்.",
    benefit2: "புதிதாகவும் பருவத்திற்கேற்றவையும் உள்ள பொருட்களை AI முன்னிறுத்துகிறது.",
    benefit3: "காலாவதியாகும் பொருட்கள் உர மையத்திற்கு அனுப்பப்படுகின்றன.",
    benefit4: "பல மொழி இடைமுகம்: ஆங்கிலம், தமிழ், கன்னடம்.",
    benefitsNote:
      "தேவை மற்றும் تاز்கையை AI கண்காணித்து எந்த பயிரை அதிகமாக அறுக்க வேண்டும் என்று வழிகாட்டுகிறது.",
  },

  kn: {
    farmerPanelTitle: "ರೈತ ಫಲಕ",
    farmerPanelSubtitle: "ನಿಮ್ಮ ಉತ್ಪನ್ನಗಳನ್ನು ಸೇರಿಸಿ ಮತ್ತು ನಿರ್ವಹಿಸಿ",
    navHome: "ಮುಖಪುಟ",
    navShop: "ಖರೀದಿ",
    navFarmerPanel: "ರೈತ ಫಲಕ",
    navAdmin: "ನಿರ್ವಾಹಕ",
    navLogin: "ಲಾಗಿನ್",
    farmerHeroTitle: "ಕೆಲವೇ ಟ್ಯಾಪ್‌ಗಳಲ್ಲಿ ನಿಮ್ಮ ತಾಜಾ ಉತ್ಪನ್ನ ಸೇರಿಸಿ.",
    farmerHeroSubtitle:
      "ರೈತರು ಪ್ರತಿದಿನ ಬಳಸಲು ಸುಲಭವಾಗುವಂತೆ ಈ ಪರದೆ ಸರಳವಾಗಿ ವಿನ್ಯಾಸಗೊಳಿಸಲಾಗಿದೆ.",
    farmerFormTitle: "ವೇಗದ ಉತ್ಪನ್ನ ನೋಂದಣಿ",
    farmerFormSubtitle: '"ಸೇವ್" ಬಟನ್ ಒತ್ತುವ ಮೊದಲು ಮೂಲ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ.',
    labelProductName: "ಉತ್ಪನ್ನ ಹೆಸರು *",
    labelCategory: "ವರ್ಗ *",
    catVegetables: "ತರಕಾರಿಗಳು",
    catFruits: "ಹಣ್ಣುಗಳು",
    catGrains: "ಅನ್ನ ಧಾನ್ಯಗಳು",
    catDairy: "ಹಾಲು ಉತ್ಪನ್ನಗಳು",
    catOthers: "ಇತರೆ",
    labelPricePerKg: "ಪ್ರತಿ ಕೆ.ಜಿ ದರ (₹) *",
    labelAvailableQty: "ಲಭ್ಯವಿರುವ ಪ್ರಮಾಣ (ಕೆ.ಜಿ) *",
    labelIsOrganic: "ಇದು ಸಾವಯವ ಇದೆಯಾ?",
    optionYes: "ಹೌದು",
    optionNo: "ಇಲ್ಲ",
    labelExpiryDate: "ಕಾಲಾವಧಿ / ಉತ್ತಮ ದಿನಾಂಕ",
    labelDescription: "ಸಂಕ್ಷಿಪ್ತ ವಿವರಣೆ (ಐಚ್ಛಿಕ)",
    labelImage: "ಚಿತ್ರ (ಐಚ್ಛಿಕ)",
    btnSaveProduct: "ಉತ್ಪನ್ನವನ್ನು ಉಳಿಸಿ",
    previewTitle: "ಊಹಾ ನೋಟ",
    previewSubtitle:
      "ಗ್ರಾಹಕರು ನಿಮ್ಮ ಉತ್ಪನ್ನವನ್ನು ಹೇಗೆ ನೋಡುತ್ತಾರೆ ಎಂಬುದನ್ನು ಇಲ್ಲಿ ಕಾಣಬಹುದು.",
    previewEmpty: "ಇನ್ನೂ ಯಾವುದೇ ಉತ್ಪನ್ನ ಸೇರಿಸಲಾಗಿಲ್ಲ. ಫಾರ್ಮ್ ಅನ್ನು ಭರ್ತಿ ಮಾಡಿ.",
    todayProductsTitle: "ಇಂದು ಸೇರಿಸಿದ ಉತ್ಪನ್ನಗಳು",
    expiredLinkTitle: "ಕಾಲಾವಧಿ ಸಮೀಪಿಸುತ್ತಿರುವ ಉತ್ಪನ್ನಗಳು",
    expiredLinkSubtitle:
      "ಮಾರಾಟವಾಗದ ಉತ್ಪನ್ನಗಳನ್ನು ಗೊಬ್ಬರ ಕೇಂದ್ರಕ್ಕೆ ಕಳುಹಿಸಿ ವ್ಯರ್ಥ ತಪ್ಪಿಸಿ.",
    btnGoToExpired: "ಗೊಬ್ಬರ ಕೇಂದ್ರ ಪುಟಕ್ಕೆ ಹೋಗಿ",
    bestFarmersTitle: "GreenBasket ನಲ್ಲಿ ಅತ್ಯುತ್ತಮ ರೈತರು",
    bestFarmersSubtitle:
      "ಉತ್ತಮ ಗುಣಮಟ್ಟದ ಉತ್ಪನ್ನವನ್ನು ಕಡಿಮೆ ವ್ಯರ್ಥದೊಂದಿಗೆ ಪೂರೈಸುವ ರೈತರು.",
    farmer1Tag: "ಅತ್ಯುತ್ತಮ ಮಾರಾಟಗಾರ • ತರಕಾರಿಗಳು",
    farmer1Location: "ಕೊಯಮ್ಬತ್ತೂರು • ತಮಿಳುನಾಡು",
    farmer1Stats: "ವಾರಕ್ಕೆ 120+ ಆರ್ಡರ್‌ಗಳು • 98% ಸಮಯಕ್ಕೆ ಡೆಲಿವರಿ",
    farmer2Tag: "ಸಾವಯವ ಹಣ್ಣುಗಳಲ್ಲಿ ಮುಂಚೂಣಿ",
    farmer2Location: "ಮೈಸೂರು • ಕರ್ನಾಟಕ",
    farmer2Stats: "ವಾರಕ್ಕೆ 80+ ಆರ್ಡರ್‌ಗಳು • 100% ಸಾವಯವ",
    benefitsTitle: "ರೈತರಿಗೆ ಲಾಭಗಳು",
    benefit1: "ನೇರ ಸ್ಥಳೀಯ ಗ್ರಾಹಕರ ಸಂಪರ್ಕ.",
    benefit2: "AI ತಾಜಾ ಮತ್ತು ಸೀಸನ್ ಉತ್ಪನ್ನಗಳನ್ನು ಹೈಲೈಟ್ ಮಾಡುತ್ತದೆ.",
    benefit3: "ಕಾಲಾವಧಿ ಸಮೀಪಿಸಿರುವ ಉತ್ಪನ್ನಗಳು ಗೊಬ್ಬರ ತಯಾರಿ ಕೇಂದ್ರಕ್ಕೆ.",
    benefit4: "ಬಹುಭಾಷಾ ಇಂಟರ್ಫೇಸ್: English, தமிழ், ಕನ್ನಡ.",
    benefitsNote:
      "AI ಬೇಡಿಕೆ ಮತ್ತು ತಾಜಾತನವನ್ನು ಗಮನಿಸಿ ಯಾವ ಬೆಳೆ ಹೆಚ್ಚು ಕೊಯ್ಲು ಮಾಡಬೇಕು ಎಂದು ಸೂಚಿಸುತ್ತದೆ.",
  },
};

function applyFarmerLanguage(lang) {
  const dict = farmerTranslations[lang] || farmerTranslations.en;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const savedLang = localStorage.getItem("farmer-lang") || "en";
  applyFarmerLanguage(savedLang);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      localStorage.setItem("farmer-lang", lang);
      applyFarmerLanguage(lang);
    });
  });
});
