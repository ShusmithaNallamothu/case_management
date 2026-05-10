/**
 * i18n.js — Multilingual support for NCMP
 * Supports English, Sinhala (සිංහල), and Tamil (தமிழ்)
 */

const translations = {
  en: {
    // Navigation
    nav_home: 'Home',
    nav_report: 'File a Report',
    nav_track: 'Track Case',
    nav_resources: 'Resources',
    nav_quick_exit: 'Quick Exit',
    lang_label: 'EN',

    // SOS Banner
    sos_title: 'Emergency? Call 1919 or 119',
    sos_subtitle: 'If you are in immediate danger, please call emergency services now.',

    // Hero Section
    hero_heading: 'Your Safety Matters. Report Confidentially.',
    hero_subheading: 'A secure, trauma-informed platform connecting six government agencies to support survivors of gender-based violence in Sri Lanka.',
    hero_cta: 'File a Report',
    hero_cta_secondary: 'Track Your Case',

    // Feature Cards
    feature_anonymous_title: 'Anonymous Reporting',
    feature_anonymous_desc: 'Submit your report without revealing your identity. No personal information is required to file a case.',
    feature_encrypted_title: 'End-to-End Encrypted',
    feature_encrypted_desc: 'All communications and case data are protected with military-grade encryption protocols.',
    feature_tracking_title: 'Multi-Agency Tracking',
    feature_tracking_desc: 'Track your case across Police CWB, CCID, NCPA, MoWCA, and SLCERT in one unified dashboard.',
    feature_support_title: '24/7 Support',
    feature_support_desc: 'Access counseling, legal aid, and emergency support services anytime, anywhere.',

    // Trust Bar
    trust_agencies: 'Trusted by 6 Government Agencies',
    trust_secure: 'ISO 27001 Certified',
    trust_cases: '10,000+ Cases Managed',

    // Report Form
    form_title: 'File a Confidential Report',
    form_subtitle: 'Your information is encrypted and will only be shared with authorized agencies.',
    form_step1: 'Incident Details',
    form_step2: 'Your Information',
    form_step3: 'Evidence & Review',
    form_step4: 'Confirmation',

    // Step 1
    form_incident_type: 'Type of Incident',
    form_incident_type_placeholder: 'Select incident type...',
    form_incident_physical: 'Physical Violence',
    form_incident_sexual: 'Sexual Violence',
    form_incident_cyber: 'Cyber Harassment / TFGBV',
    form_incident_domestic: 'Domestic Violence',
    form_incident_trafficking: 'Human Trafficking',
    form_incident_other: 'Other',
    form_incident_date: 'Date of Incident',
    form_incident_location: 'Location (District/Province)',
    form_incident_location_placeholder: 'e.g., Colombo, Western Province',
    form_incident_description: 'Describe what happened',
    form_incident_description_placeholder: 'Please share as much detail as you are comfortable with. This information helps agencies investigate your case effectively.',

    // Step 2
    form_contact_preference: 'Preferred Contact Method',
    form_contact_none: 'Anonymous (No contact)',
    form_contact_email: 'Email',
    form_contact_phone: 'Phone',
    form_contact_inperson: 'In-person',
    form_contact_detail: 'Contact Detail',
    form_contact_detail_placeholder: 'Email or phone number',
    form_age_group: 'Age Group',
    form_age_under18: 'Under 18',
    form_age_18_25: '18 – 25',
    form_age_26_40: '26 – 40',
    form_age_41_60: '41 – 60',
    form_age_over60: 'Over 60',
    form_age_prefer_not: 'Prefer not to say',
    form_gender: 'Gender',
    form_gender_female: 'Female',
    form_gender_male: 'Male',
    form_gender_nonbinary: 'Non-binary',
    form_gender_prefer_not: 'Prefer not to say',
    form_agency: 'Preferred Reporting Agency',
    form_agency_placeholder: 'Select agency...',
    form_agency_police: 'Sri Lanka Police — CWB',
    form_agency_ccid: 'CCID — Cyber Crimes',
    form_agency_ncpa: 'NCPA — Child Protection',
    form_agency_mowca: 'MoWCA — Women\'s Affairs',
    form_agency_slcert: 'SLCERT — Cyber Emergency',
    form_agency_any: 'No preference',

    // Step 3
    form_evidence_title: 'Upload Supporting Evidence (Optional)',
    form_evidence_desc: 'Screenshots, documents, or photos. Files are encrypted upon upload.',
    form_evidence_drag: 'Drag & drop files here, or click to browse',
    form_evidence_formats: 'JPG, PNG, PDF, DOC up to 10MB each',
    form_review_title: 'Review Your Report',
    form_consent: 'I consent to this information being shared with relevant agencies for investigation.',
    form_consent_understand: 'I understand that false reporting is a legal offense.',

    // Step 4
    form_success_title: 'Report Submitted Successfully',
    form_success_desc: 'Your case has been registered and assigned to the appropriate agency.',
    form_case_id: 'Your Case ID',
    form_case_id_note: 'Save this ID to track your case status.',
    form_success_next: 'What happens next?',
    form_success_step1: 'Your report is being reviewed by the assigned agency.',
    form_success_step2: 'You may be contacted through your preferred method.',
    form_success_step3: 'Track progress anytime using your Case ID.',

    // Buttons
    btn_next: 'Next Step',
    btn_previous: 'Previous',
    btn_submit: 'Submit Report',
    btn_new_report: 'File Another Report',
    btn_track_case: 'Track This Case',

    // Footer
    footer_text: '© 2026 National Case Management Platform. Government of Sri Lanka.',
    footer_privacy: 'Privacy Policy',
    footer_terms: 'Terms of Service',
    footer_accessibility: 'Accessibility',
  },

  si: {
    // Navigation
    nav_home: 'මුල් පිටුව',
    nav_report: 'වාර්තාවක් ඉදිරිපත් කරන්න',
    nav_track: 'නඩුව ලුහුබඳින්න',
    nav_resources: 'සම්පත්',
    nav_quick_exit: 'ඉක්මන් පිටවීම',
    lang_label: 'SI',

    // SOS Banner
    sos_title: 'හදිසි අවස්ථාවක්? 1919 හෝ 119 අමතන්න',
    sos_subtitle: 'ඔබ ක්ෂණික අනතුරක සිටී නම්, කරුණාකර දැන්ම හදිසි සේවාවන් අමතන්න.',

    // Hero
    hero_heading: 'ඔබේ ආරක්ෂාව වැදගත්. රහසිගතව වාර්තා කරන්න.',
    hero_subheading: 'ස්ත්‍රී පුරුෂ ලිංග භේද පාදක ප්‍රචණ්ඩත්වයට ගොදුරු වූවන්ට සහාය වීම සඳහා රජයේ ආයතන හයක් සම්බන්ධ කරන ආරක්ෂිත වේදිකාවක්.',
    hero_cta: 'වාර්තාවක් ඉදිරිපත් කරන්න',
    hero_cta_secondary: 'ඔබේ නඩුව ලුහුබඳින්න',

    // Feature Cards
    feature_anonymous_title: 'නිර්නාමික වාර්තාකරණය',
    feature_anonymous_desc: 'ඔබේ අනන්‍යතාවය හෙළි නොකර ඔබේ වාර්තාව ඉදිරිපත් කරන්න.',
    feature_encrypted_title: 'සම්පූර්ණ සංකේතනය',
    feature_encrypted_desc: 'සියලුම සන්නිවේදනයන් සහ නඩු දත්ත ආරක්ෂිත සංකේතන ප්‍රොටෝකෝල මගින් ආරක්ෂා කර ඇත.',
    feature_tracking_title: 'බහු-ආයතන ලුහුබැඳීම',
    feature_tracking_desc: 'එක් ඒකාබද්ධ උපකරණ පුවරුවක ඔබේ නඩුව ලුහුබඳින්න.',
    feature_support_title: '24/7 සහාය',
    feature_support_desc: 'ඕනෑම වේලාවක උපදේශන, නීති ආධාර, සහ හදිසි සහාය සේවා.',

    // Common
    btn_next: 'ඊළඟ පියවර',
    btn_previous: 'පෙර',
    btn_submit: 'වාර්තාව ඉදිරිපත් කරන්න',
    footer_text: '© 2026 ජාතික නඩු කළමනාකරණ වේදිකාව. ශ්‍රී ලංකා රජය.',
    footer_privacy: 'පෞද්ගලිකත්ව ප්‍රතිපත්තිය',
    footer_terms: 'සේවා කොන්දේසි',
    footer_accessibility: 'ප්‍රවේශ්‍යතාව',
  },

  ta: {
    // Navigation
    nav_home: 'முகப்பு',
    nav_report: 'புகாரளி',
    nav_track: 'வழக்கைக் கண்காணி',
    nav_resources: 'வளங்கள்',
    nav_quick_exit: 'விரைவு வெளியேற்றம்',
    lang_label: 'TA',

    // SOS Banner
    sos_title: 'அவசரமா? 1919 அல்லது 119 அழைக்கவும்',
    sos_subtitle: 'நீங்கள் உடனடி ஆபத்தில் இருந்தால், தயவுசெய்து இப்போதே அவசர சேவைகளை அழைக்கவும்.',

    // Hero
    hero_heading: 'உங்கள் பாதுகாப்பு முக்கியம். ரகசியமாக புகாரளிக்கவும்.',
    hero_subheading: 'பாலின வன்முறையால் பாதிக்கப்பட்டவர்களுக்கு ஆறு அரசு நிறுவனங்களை இணைக்கும் பாதுகாப்பான தளம்.',
    hero_cta: 'புகாரளி',
    hero_cta_secondary: 'உங்கள் வழக்கைக் கண்காணிக்கவும்',

    // Feature Cards
    feature_anonymous_title: 'அநாமதேய புகாரளிப்பு',
    feature_anonymous_desc: 'உங்கள் அடையாளத்தை வெளிப்படுத்தாமல் உங்கள் புகாரை சமர்ப்பிக்கவும்.',
    feature_encrypted_title: 'முழு குறியாக்கம்',
    feature_encrypted_desc: 'அனைத்து தகவல் தொடர்புகளும் வழக்குத் தரவுகளும் குறியாக்க நெறிமுறைகளால் பாதுகாக்கப்படுகின்றன.',
    feature_tracking_title: 'பல நிறுவன கண்காணிப்பு',
    feature_tracking_desc: 'ஒரு ஒருங்கிணைந்த டாஷ்போர்டில் உங்கள் வழக்கைக் கண்காணிக்கவும்.',
    feature_support_title: '24/7 ஆதரவு',
    feature_support_desc: 'எப்போது வேண்டுமானாலும் ஆலோசனை, சட்ட உதவி மற்றும் அவசர ஆதரவு சேவைகள்.',

    // Common
    btn_next: 'அடுத்த படி',
    btn_previous: 'முந்தைய',
    btn_submit: 'புகாரை சமர்ப்பி',
    footer_text: '© 2026 தேசிய வழக்கு மேலாண்மை தளம். இலங்கை அரசு.',
    footer_privacy: 'தனியுரிமைக் கொள்கை',
    footer_terms: 'சேவை விதிமுறைகள்',
    footer_accessibility: 'அணுகல்தன்மை',
  },
};

/**
 * Get a translated string by key.
 * Falls back to English if the key is missing in the selected language.
 * @param {string} lang - Language code ('en', 'si', 'ta')
 * @param {string} key - Translation key
 * @returns {string} Translated string
 */
export function t(lang, key) {
  return translations[lang]?.[key] || translations.en[key] || key;
}

export default translations;
