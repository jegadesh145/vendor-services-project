const navLinks = document.getElementById("nav-links");
const navRight = document.getElementById("nav-right");
const langBtn = document.querySelector(".lang-toggle");
const heroTitle = document.getElementById("hero-title");
const heroSub = document.getElementById("hero-sub");

let tamil = false;

function toggleMenu() {
  navRight.classList.toggle("show");
}

function toggleLanguage() {
  tamil = !tamil;

  // Switch text for navigation links
  const links = tamil
    ? ["முகப்பு", "உள்நுழை", "வலைத்தள அறிமுகம்", "சேவைகள்", "திட்டங்கள்", "வலைப்பதிவு", "தொடர்பு"]
    : ["Home", "Login", "About the Website", "Services", "Schemes", "Blog", "Contact"];

  navLinks.querySelectorAll("a").forEach((link, i) => {
    link.textContent = links[i];
  });

  // Switch hero title and subtitle
  const heroText = tamil
    ? {
        title: "நம்ம கோவை வியாபாரிகளை வரவேற்கிறோம்",
        sub: "கோயம்புத்தூரின் தெருவியாபாரிகளை டிஜிட்டலாக ஆதரிக்கிறோம்"
      }
    : {
        title: "Welcome to Namma Kovai Vendors",
        sub: "Empowering Coimbatore's Street Vendors Digitally"
      };

  heroTitle.textContent = heroText.title;
  heroSub.textContent = heroText.sub;

  // Switch the text of the language toggle button
  langBtn.textContent = tamil ? "English" : "தமிழ்";

  // Switch "How It Works" section text
  document.getElementById("how-title").textContent = tamil ? "எப்படி செயல்படுகிறது?" : "How It Works";
  document.getElementById("step1-title").textContent = tamil ? "படி 1" : "Step 1";
  document.getElementById("step1-text").textContent = tamil
    ? "உங்கள் அடிப்படை விவரங்களுடன் பதிவு செய்யவும்"
    : "Register with your basic details";

  document.getElementById("step2-title").textContent = tamil ? "படி 2" : "Step 2";
  document.getElementById("step2-text").textContent = tamil
    ? "உங்கள் தகவல் உறுதிப்படுத்தப்படும்"
    : "Our local team verifies your info";

  document.getElementById("step3-title").textContent = tamil ? "படி 3" : "Step 3";
  document.getElementById("step3-text").textContent = tamil
    ? "உங்கள் விவரங்கள் பட்டியலிடப்பட்டு மக்கள் உங்களை எளிதாகக் காணலாம்"
    : "You get listed and customers find you";

  // Switch "Our Key Features" text
  document.getElementById("features-title").textContent = tamil ? "எங்கள் முக்கிய அம்சங்கள்" : "Our Key Features";
  document.getElementById("feature1-title").textContent = tamil ? "வியாபாரி பதிவு" : "Vendor Registration";
  document.getElementById("feature1-desc").textContent = tamil
    ? "கோயம்புத்தூரின் தெருவியாபாரிகளுக்கு எளிதான ஆன்லைன் பதிவு, தமிழிலும் ஆங்கிலத்திலும் ஆதரவு."
    : "Easy online registration for street vendors in Coimbatore with support in Tamil & English.";

  document.getElementById("feature2-title").textContent = tamil ? "அரசு திட்டங்கள்" : "Government Schemes";
  document.getElementById("feature2-desc").textContent = tamil
    ? "அத்தியாவசிய சலுகைகள் மற்றும் அரசின் திட்டங்களில் சேர அனுப்புதல் உதவி."
    : "Access to latest updates and help with applying for official schemes and benefits.";

  document.getElementById("feature3-title").textContent = tamil ? "இடதுணை தேடல்" : "Location-based Search";
  document.getElementById("feature3-desc").textContent = tamil
    ? "வாடிக்கையாளர்கள் அருகிலுள்ள வியாபாரிகளை கண்டறிய உதவி."
    : "Help customers find nearby vendors and improve your visibility.";

  // Switch "Call to Action" section text
  document.getElementById("cta-title").textContent = tamil ? "நீங்கள் கோயம்புத்தூரில் ஒரு வியாபாரி ஆகிறீர்களா?" : "Are you a vendor in Coimbatore?";
  document.getElementById("cta-desc").textContent = tamil
    ? "நம்ம கோவை வியாபாரிகள் தளத்தில் இணைந்து உங்கள் தெருவியாபாரியை டிஜிட்டலாக வளர்க்கவும்!"
    : "Join NammaKovaiVendors today and grow your street business digitally!";
  document.getElementById("cta-btn").textContent = tamil ? "இப்போது பதிவு செய்யவும்" : "Register Now";
}

// Add event listener for the language toggle
langBtn.addEventListener("click", toggleLanguage);

// Chatbot Functionality
const chatbotContainer = document.getElementById("chatbot-container");
const chatbotToggle = document.getElementById("chatbot-toggle");
const chatbotMessages = document.getElementById("chatbot-messages");
const chatbotInput = document.getElementById("chatbot-input");

// Chatbot knowledge base
const chatbotResponses = {
  en: {
    greeting: "Hello! 👋 How can I help you today?",
    help: "Here are some things I can help you with:\n1. About registration\n2. Services offered\n3. Government schemes\n4. Location-based search\n5. Contact information\n\nJust type your question!",
    registration: "To register as a vendor:\n1. Click 'Register Now' button\n2. Fill in your details\n3. Choose your business type\n4. Verify your information\n5. Get listed!\n\nSupport available in Tamil & English.",
    services: "We offer:\n• Easy vendor registration\n• Government schemes assistance\n• Location-based search\n• Digital visibility\n• Business growth support\n\nFor more details, visit our Services page.",
    schemes: "We help vendors with government schemes including:\n• Street vendor licenses\n• Business loans\n• Subsidy programs\n• Training programs\n\nVisit our Schemes page for detailed information.",
    search: "Our location-based search helps:\n• Customers find nearby vendors\n• Improve your visibility\n• Increase customer reach\n• Grow your business\n\nRegister to be discoverable!",
    contact: "Contact us:\nEmail: support@nammakpvendors.com\nPhone: 1800-123-NAMMA\nVisit our Contact page for more details.",
    about: "NammaKovaiVendors empowers Coimbatore's street vendors digitally!\n\nOur mission:\n• Support local vendors\n• Provide digital solutions\n• Connect vendors with customers\n• Help vendors grow\n\nWe are committed to the success of street vendors.",
    default: "I'm here to help! Could you ask me about:\n• Registration process\n• Services\n• Government schemes\n• How location search works\n• Or contact information\n\nWhat would you like to know?"
  },
  ta: {
    greeting: "வணக்கம்! 👋 இன்று நான் உங்களுக்கு எப்படி உதவ முடியும்?",
    help: "நான் உங்களுக்கு உதவக்கூடிய விஷயங்கள்:\n1. பதிவு பற்றி\n2. வழங்கப்படும் சேவைகள்\n3. அரசு திட்டங்கள்\n4. இடம் அடிப்படையிலான தேடல்\n5. தொடர்பு தகவல்\n\nআপনার கேள்வியை தட்டச்சு செய்யவும்!",
    registration: "வியாபாரியாக பதிவு செய்ய:\n1. 'இப்போது பதிவு செய்யவும்' பொத்தானைக் கிளிக் செய்யவும்\n2. உங்கள் விவரங்களை நிரப்பவும்\n3. உங்கள் ব்যবসায়ের வகையை தேர்ந்தெடுக்கவும்\n4. உங்கள் தகவல் சரிபார்க்கவும்\n5. பட்டியலில் சேர்க்கப்படுங்கள்!\n\nதமிழ் & ஆங்கில மொழி ஆதரவு உள்ளது.",
    services: "நாங்கள் வழங்குவது:\n• எளிதான வியாபாரி பதிவு\n• அரசு திட்ட உதவி\n• இடம் அடிப்படையிலான தேடல்\n• டிஜிட்டல் தெரிவுநிலை\n• ব்যবசாய வளர்ச்சி ஆதரவு\n\nআরও விவரங்களுக்கு, சேவைகள் பக்கத்தை பார்வையிடவும்.",
    schemes: "நாம் வியாபாரிகளுக்கு உதவுகிறோம்:\n• தெருவியாபாரி உரிமம்\n• ব்যவசায় கடன்\n• மானியக் கार்யक்रம்\n• பயிற்சி திட்டங்கள்\n\nவிস্தரிত தகவலுக்கு, திட்டங்கள் பக்கத்தை பார்வையிடவும்.",
    search: "எங்கள் இடம் அடிப்படையிலான தேடல்:\n• வாடிக்கையாளர்கள் அருகிலுள்ள வியாபாரிகளை கண்டறிய உதவுகிறது\n• உங்கள் தெரிவுநிலை மேம்பட்டது\n• வாடிக்கையாளர் வரம் அதிகரிக்கிறது\n• ব்যবசாய வளர்ச்சி\n\nখুঁজ் javax்கப்பட உடன் பதிவு செய்யவும்!",
    contact: "எங்களைத் தொடர்புகொள்ளவும்:\nமின்னஞ்சல்: support@nammakpvendors.com\nதொலைபேசி: 1800-123-NAMMA\nவிரிவான தகவலுக்கு தொடர்பு பக்கத்தை பார்வையிடவும்.",
    about: "NammaKovaiVendors கோயம்புத்தூரின் தெருவியாபாரிகளை டிஜிட்டலாக ஆதரிக்கிறது!\n\nআমাদের লక্ష்য:\n• உள்ளூர் வியாபாரிகளை ஆதரவு\n• டிஜிட்டல் সমাধান வழங்குவது\n• வியாபாரிகளுடன் வாடிக்கையாளர்களை இணைப்பது\n• வியாபாரிகளுக்கு வளர்ச்சி உதவ\n\nআমরা தெருவியாபாரிகளின் வெற்றிக்கு প্রতিশ্রुत்தமாக உள்ளோம்.",
    default: "உங்களுக்கு உதவ நான் இங்கே இருக்கிறேன்! என்னிடம் கேட்டு விடுங்கள்:\n• பதிவு செயல்முறை\n• சேவைகள்\n• அரசு திட்டங்கள்\n• இடம் தேடல் எப்படி வேலை செய்கிறது\n• அல்லது தொடர்பு தகவல்\n\nআপনি என்ன தெரிய விரும்புகிறீர்கள்?"
  }
};

function toggleChatbot() {
  // Toggle chatbot container visibility
  chatbotContainer.classList.toggle("hidden");
  
  // Toggle the chat button visibility (opposite of container)
  if (chatbotContainer.classList.contains("hidden")) {
    chatbotToggle.style.display = "flex";  // Show the button when chatbot is hidden
  } else {
    chatbotToggle.style.display = "none";  // Hide the button when chatbot is open
    chatbotInput.focus();  // Focus on input when opened
  }
}

function sendChatMessage() {
  const message = chatbotInput.value.trim();
  if (message === "") return;

  // Add user message
  addChatMessage(message, "user");
  chatbotInput.value = "";

  // Get bot response
  setTimeout(() => {
    const response = getBotResponse(message);
    addChatMessage(response, "bot");
  }, 300);
}

function handleChatInput(event) {
  if (event.key === "Enter") {
    sendChatMessage();
  }
}

function addChatMessage(message, sender) {
  const messageDiv = document.createElement("div");
  messageDiv.className = `chatbot-message ${sender}-message`;

  const p = document.createElement("p");
  p.textContent = message;

  messageDiv.appendChild(p);
  chatbotMessages.appendChild(messageDiv);
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

// General knowledge responses for ChatGPT-like behavior
const generalResponses = {
  en: {
    "hello|hi|hey": "Hey there! 👋 How's it going? What can I help you with today?",
    "how are you": "I'm doing great, thanks for asking! 😊 How about you? What can I help with?",
    "what is your name|who are you": "I'm NammaKovai Assistant, your friendly AI helper! 🤖 I'm here to help you with any questions about our platform or anything else!",
    "thank you|thanks": "You're welcome! 😊 Happy to help! Feel free to ask me anything anytime.",
    "bye|goodbye": "Goodbye! 👋 Have a great day and feel free to reach out anytime!",
    "what can you do|what can i ask you": "I can help you with:\n✓ Questions about NammaKovaiVendors\n✓ Vendor registration guidance\n✓ Government schemes info\n✓ General knowledge questions\n✓ Business & entrepreneurship advice\n✓ Answers to almost any question!\n\nJust ask me anything!",
    "joke|funny": "Why did the vendor bring a ladder to the market? 😄 Because they wanted to take their business to the next level! 🚀",
    "coimbatore|kovai": "Coimbatore (also called Kovai) is a vibrant industrial city in Tamil Nadu, India! It's known for textiles, manufacturing, and entrepreneurship. That's exactly why we created NammaKovaiVendors - to support the amazing vendors here! 🏙️",
    "tamil nadu": "Tamil Nadu is a beautiful state in South India known for its rich culture, ancient temples, and thriving business ecosystem. We're proud to serve the vendors of Tamil Nadu, especially in Coimbatore! 🇮🇳",
    "weather": "I don't have access to real-time weather data, but you can check a weather app for your current location! ☀️",
    "time": "I don't have access to real-time clock, but you can check your device's time! ⏰",
    "business advice|how to succeed": "Here are key business tips:\n💡 Have a clear vision\n💡 Know your customers well\n💡 Offer quality products\n💡 Build strong relationships\n💡 Be consistent\n💡 Use technology wisely\n💡 Listen to feedback\n💡 Stay resilient\n\nWhat specific area would you like advice on?",
    "how to start a business|startup": "Starting a business involves:\n1️⃣ Identify what to sell/offer\n2️⃣ Research your market\n3️⃣ Create a business plan\n4️⃣ Register legally (we help!)\n5️⃣ Set up operations\n6️⃣ Market your business\n7️⃣ Build customer loyalty\n\nRegister with us to get started today!",
    "digital marketing|online business": "Digital marketing tips:\n📱 Use social media (Facebook, Instagram, WhatsApp)\n📧 Send email updates\n🌐 Have online presence\n💬 Engage with customers\n📸 Share quality content\n⭐ Get customer reviews\n\nOur platform helps boost your visibility!",
    "how to increase sales|grow business": "Ways to boost sales:\n1️⃣ Improve product quality\n2️⃣ Better customer service\n3️⃣ Competitive pricing\n4️⃣ Effective marketing\n5️⃣ Special offers/discounts\n6️⃣ Build customer loyalty\n7️⃣ Ask for reviews\n8️⃣ Use technology\n\nWe help with visibility & customer reach!",
    "vendor|street vendor": "A vendor is an entrepreneur who sells goods/services! Street vendors are often self-employed and operate from markets, streets, or small locations. We celebrate vendors because:\n✓ They boost local economy\n✓ They create jobs\n✓ They serve communities\n✓ They're resilient!\n\nWe're here to help vendors thrive!",
    "entrepreneurship": "Entrepreneurship is the journey of building your own business! It requires:\n🎯 Clear vision\n📊 Smart planning\n💪 Hard work & dedication\n🤝 Customer focus\n💡 Innovation\n🔄 Adaptability\n📈 Continuous learning\n\nWe support entrepreneurs like you!",
    "what is coimbatore known for": "Coimbatore is known for:\n🏭 Textile industry\n🔧 Manufacturing\n💼 Business hub\n🏆 Engineering colleges\n📍 Well-connected location\n🌱 Growing tech sector\n\nIt's a great place for vendors and entrepreneurs!",
    "motivational|inspire": "Remember: Every successful business started small. Your dreams matter! 🌟\n\n✨ You have what it takes!\n✨ Start where you are\n✨ Use what you have\n✨ Do what you can\n✨ Keep pushing forward!\n\nWe're here to support your journey! 💪",
    "contact us|support": "Need help? Contact us:\n📧 Email: support@nammakpvendors.com\n📞 Phone: 1800-123-NAMMA\n💬 Chat with us (me!)\n\nWe're always here to help!",
    "features|what do you offer": "NammaKovaiVendors offers:\n✅ Easy vendor registration\n✅ Government schemes assistance\n✅ Location-based search\n✅ Digital visibility\n✅ Business growth support\n✅ Bilingual support (Tamil & English)\n✅ Community support\n\nJoin us and grow your business!",
    "mobile|app": "Our platform is web-based and mobile-friendly! Access us from any device - phone, tablet, or desktop. No app download needed! 📱💻",
    "free|cost": "Registration is easy and we help vendors get connected. Visit our Register page for details! 🚀",
    "how long|time": "Registration is quick and easy - usually takes just a few minutes! ⚡",
    "documents|requirement": "For registration, you'll need basic information about your business and location. Visit our Register page for complete details! 📋",
    "payment|price": "Contact us for pricing details: support@nammakpvendors.com or call 1800-123-NAMMA! 💰",
    "area|location": "We serve vendors in Coimbatore and are expanding! Register to be visible in your area. 📍",
    "success story|example": "Many vendors have successfully registered and grown their business using our platform! Each vendor's journey is unique and inspiring. 🌟 You can be next!",
    "challenge|problem|help me": "We're here to help! Tell me what you're facing and I'll do my best to assist or guide you. 💪 You can also contact support@nammakpvendors.com",
  },
  ta: {
    "hello|hi|hey": "வணக்கம்! 👋 நீங்கள் எப்படி இருக்கீர்கள்? நான் உங்களுக்கு எப்படி உதவ முடியும்?",
    "how are you": "நான் நன்றாக இருக்கிறேன், நன்றி! 😊 நீங்கள் எப்படி? நான் உங்களுக்கு எப்படி உதவ முடியும்?",
    "thank you|thanks": "நன்றி! 😊 உதவ பெரு மகிழ்ச்சி!",
    "bye|goodbye": "பாக்கீட்டுக்குள்ள! 👋 நல்ல நாள் வாழ்க!",
    "coimbatore|kovai": "கோயம்புத்தூர் (கோவை) தமிழ்நாட்டின் முக்கிய தொழிற்சாலை நகரம்! இது நெசவுத்திரத்திற்கு பிரசिद்ध. அதனால் தான் நம்ம கோவை வியாபாரிகளை உருவாக்கினோம்! 🏙️",
    "business advice": "ব্যবসায়িক टिप्स:\n💡 தெளிவான விதிகளை முன்னிறுத்துங்கள்\n💡 உங்கள் வாடிக்கையாளர்களை அறிந்துகொள்ளுங்கள்\n💡 தரமான பொருட்களை வழங்குங்கள்\n💡 நல்ல உறவு உருவாக்குங்கள்\n💡 தொடர்ந்து செயல்படுங்கள்\n\nவேறு ஏதாவது தெரிய விரும்புகிறீர்களா?",
    "motivational": "நினைவில் வைக்கவும்: எல்லா வெற்றிகளும் சிறியதாக தொடங்குகின்றன! 🌟\n\n✨ நீங்கள் பொருந்துகிறீர்கள்!\n✨ இப்போது தொடங்குங்கள்!\n✨ முன்னேறுங்கள்!\n\nநாம் உங்கள் பக்கத்தில் இருக்கிறோம்! 💪",
    "contact": "எங்களைத் தொடர்புகொள்ளவும்:\n📧 மின்னஞ்சல்: support@nammakpvendors.com\n📞 தொலைபேசி: 1800-123-NAMMA\n💬 எங்களுடன் உரையாடுங்கள்!\n\nநாம் எப்போதும் உங்களுக்கு உதவ தயாரு!",
    "features": "நம்ம கோவை வியாபாரிகள் வழங்குவது:\n✅ எளிதான பதிவு\n✅ அரசு திட்ட உதவி\n✅ இடம் அடிப்படையிலான தேடல்\n✅ டிஜிட்டல் தெரிவுநிலை\n✅ ব்যவசாய வளர்ச்சி ஆதரவு\n✅ தமிழ் & ஆங்கில ஆதரவு\n\nআমাদ் സjoinთ যোগ দিন এবং বৃদ্ধি পান!",
  }
};

function getBotResponse(userMessage) {
  const lang = tamil ? "ta" : "en";
  const message = userMessage.toLowerCase().trim();

  // Check for website-specific keywords first
  if (
    message.includes("register") ||
    message.includes("registration") ||
    message.includes("பதிவு")
  ) {
    return chatbotResponses[lang].registration;
  } else if (
    message.includes("service") ||
    message.includes("சேவை")
  ) {
    return chatbotResponses[lang].services;
  } else if (
    message.includes("scheme") ||
    message.includes("திட்ட")
  ) {
    return chatbotResponses[lang].schemes;
  } else if (
    message.includes("search") ||
    message.includes("location") ||
    message.includes("தேடல்")
  ) {
    return chatbotResponses[lang].search;
  } else if (
    message.includes("contact") ||
    message.includes("தொடர்பு")
  ) {
    return chatbotResponses[lang].contact;
  } else if (
    message.includes("about") ||
    message.includes("aboutus") ||
    message.includes("பற்றி")
  ) {
    return chatbotResponses[lang].about;
  } else if (
    message.includes("help") ||
    message.includes("உதவி")
  ) {
    return chatbotResponses[lang].help;
  }

  // Check general knowledge responses
  const responses = generalResponses[lang] || generalResponses["en"];
  
  for (const [key, value] of Object.entries(responses)) {
    const keywords = key.split("|");
    for (const keyword of keywords) {
      if (message.includes(keyword.toLowerCase())) {
        return value;
      }
    }
  }

  // If no match found, provide a generic helpful response
  if (lang === "ta") {
    return "அது ஒரு நல்ல கேள்வி! 🤔 நான் அதற்கு சரியான பதில் தரமுடியவில்லை, ஆனால் NammaKovaiVendors பற்றி, வணிக ஆலோசனை பற்றி அல்லது வேறு எதையும் கேட்டு விடலாம்! 😊";
  } else {
    return "That's a great question! 🤔 I might not have the exact answer, but feel free to ask me about NammaKovaiVendors, business tips, or anything else! I'm here to help! 😊";
  }
}

// Update chatbot greeting and input placeholder when language changes
const originalToggleLanguage = toggleLanguage;
toggleLanguage = function() {
  originalToggleLanguage.call(this);
  
  // Update chatbot greeting message
  const greetingMsg = document.getElementById("greeting-msg");
  const lang = tamil ? "ta" : "en";
  greetingMsg.textContent = chatbotResponses[lang].greeting;
  
  // Update chatbot title
  document.getElementById("chatbot-title").textContent = tamil ? "நம்ம உதவியாளர்" : "NammaKovai Assistant";
  
  // Update chatbot input placeholder
  chatbotInput.placeholder = tamil ? "உங்கள் கேள்வியைத் தட்டச்சு செய்யவும்..." : "Type your question...";
};

