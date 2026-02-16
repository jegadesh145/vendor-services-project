// services.js

function toggleMenu() {
  const nav = document.getElementById('nav-right');
  nav.classList.toggle('active');
}

// Tamil / English toggle
const langBtn = document.querySelector('.lang-toggle');
langBtn.addEventListener('click', () => {
  const isTamil = langBtn.textContent === 'தமிழ்';
  langBtn.textContent = isTamil ? 'English' : 'தமிழ்';

  // Update text
  document.querySelector('.hero-content h1').textContent = isTamil
    ? 'கோயம்புத்தூரின் தெரு வியாபாரிகளை நம்முடன் மேம்படுத்துங்கள்'
    : 'Empowering Coimbatore’s Street Vendors';
  
  document.querySelector('.hero-content p').textContent = isTamil
    ? 'அரசு மற்றும் டிஜிட்டல் ஆதரவு மூலம் உரிமம் பெற்ற மற்றும் இல்லாத வியாபாரிகளை வலுப்படுத்துவோம்'
    : 'Together, let’s digitize and support the heart of our local economy—licensed and non-licensed street vendors.';

  document.querySelector('.services-overview h2').textContent = isTamil
    ? 'உங்கள் வகையைத் தேர்ந்தெடுக்கவும்'
    : 'Choose Your Category';

  document.querySelectorAll('.licensed h3')[0].textContent = isTamil
    ? 'உரிமம் பெற்ற வியாபாரிகள்'
    : 'Licensed Vendors';

  document.querySelectorAll('.nonlicensed h3')[0].textContent = isTamil
    ? 'உரிமம் இல்லாத வியாபாரிகள்'
    : 'Non-Licensed Vendors';

  document.querySelectorAll('.licensed .card-back p')[0].textContent = isTamil
    ? 'அரசு திட்டங்களுக்கு ஆதரவு, காண்பதிலான உதவிகள் மற்றும் வளர்ச்சி'
    : 'Access support, boost your visibility, and get help with government schemes.';

  document.querySelectorAll('.nonlicensed .card-back p')[0].textContent = isTamil
    ? 'உங்கள் டிஜிட்டல் பயணத்தைத் தொடங்குங்கள் மற்றும் உரிமம் பெறுங்கள்'
    : 'Start your digital journey, get licensing help, and avoid legal issues.';

  document.querySelector('.call-to-action h2').textContent = isTamil
    ? 'நீங்கள் கோயம்புத்தூரில் ஒரு வியாபாரியா?'
    : 'Are You a Vendor in Coimbatore?';

  document.querySelector('.call-to-action p').textContent = isTamil
    ? 'ஒவ்வொரு தெரு வியாபாரிக்கும் ஆதரவு! நாங்கள் உங்கள் பக்கத்தில் இருக்கிறோம்.'
    : 'We are here to support every street vendor—licensed or not—because every vendor matters.';
});
