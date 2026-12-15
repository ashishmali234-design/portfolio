// Used only for local shortcuts and offline/error replies. The AI detects
// the language of substantive questions independently, from the latest turn.
export type AshliReplyLanguage =
  | "english" | "hindi" | "hinglish" | "marathi" | "roman_marathi"
  | "spanish" | "french" | "german" | "other";

type LocalLanguage = Exclude<AshliReplyLanguage, "other">;

export function ashliReplyLanguage(message: string): AshliReplyLanguage {
  const text = message.trim().toLowerCase();
  if (/[\u0900-\u097f]/.test(text)) {
    // JS word boundaries do not work reliably with Devanagari.
    return /काय|आहे|आहात|कुठे|कसं|कसे|कशी|सांगा|सांग|माहिती|बद्दल|मध्ये|त्याच्या|त्यांचे|त्याचा|करतो|करतात|मिळेल|मला|तुम्ही|मराठी|वय|वर्षांचा|नमस्कार/.test(text)
      ? "marathi" : "hindi";
  }
  if (/[\u0370-\u052f\u0590-\u08ff\u0980-\u1fff\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/.test(text)) return "other";
  if (/\b(kya|kyun|kyon|kaise|kaisa|kaisi|hai|hain|hoon|batao|bataiye|chahiye|sakta|sakti|sakte|karta|karte|karo|mujhe|aap|unka|unke|uska|shukriya|umar|umr|kitne|kitni|saal|namaste|thik hai|theek hai|achha|accha|alvida|dhanyawad)\b/.test(text)) return "hinglish";
  if (/\b(kay|ahe|aahe|ahes|ahet|kuthe|kasa|kashi|kase|karto|kartat|karato|mahiti|sang|sanga|saang|milel|mala|tumhi|tyacha|tyachya|baddal|badal|madhe|madhye|shakto|kiti|varsh|vay|vaya|varshancha|varshacha|namaskar)\b/.test(text)) return "roman_marathi";
  if (/[¿¡]/.test(text) || /\b(hola|gracias|adios|adiós|edad|proyectos|quién|quien|cuál|cual|cómo|experiencia|que hace)\b/.test(text)) return "spanish";
  if (/\b(bonjour|salut|merci|quel|quelle|comment contacter|comment puis|comment est|comment faire|projets|français|francais|au revoir)\b/.test(text)) return "french";
  if (/\b(hallo|danke|wie|welche|welcher|projekte|erfahrung|auf wiedersehen|tschüss)\b/.test(text)) return "german";
  if (/\b(ciao|grazie|obrigado|obrigada|olá|português|italiano)\b/.test(text)) return "other";
  return "english";
}

const designThinking: Record<LocalLanguage, string> = {
  english: "Ashish's design thinking approach starts with understanding users and defining the right problem. He explores ideas, creates prototypes, and validates and iterates on solutions, balancing user needs, business goals and technical feasibility.",
  hindi: "आशीष की डिज़ाइन थिंकिंग प्रक्रिया उपयोगकर्ताओं की ज़रूरतें समझने और सही समस्या पहचानने से शुरू होती है। वे विचार तलाशते हैं, प्रोटोटाइप बनाते हैं और समाधान का परीक्षण करके उसे बेहतर बनाते हैं। इस प्रक्रिया में उपयोगकर्ताओं की ज़रूरतों, व्यावसायिक लक्ष्यों और तकनीकी व्यवहार्यता का संतुलन रखते हैं।",
  hinglish: "Ashish ka design thinking approach users ki needs samajhne aur sahi problem define karne se shuru hota hai. Woh ideas explore karte hain, prototypes banate hain, aur solutions ko test aur iterate karte hain, taaki user needs, business goals aur technical feasibility ka balance bana rahe.",
  marathi: "आशिषची डिझाइन थिंकिंग प्रक्रिया वापरकर्त्यांच्या गरजा समजून घेण्यापासून आणि योग्य समस्या निश्चित करण्यापासून सुरू होते. ते कल्पना शोधतात, प्रोटोटाइप तयार करतात आणि उपायांची चाचणी घेऊन सुधारणा करतात. वापरकर्त्यांच्या गरजा, व्यावसायिक उद्दिष्टे आणि तांत्रिक व्यवहार्यता यांचा समतोल राखतात.",
  roman_marathi: "Ashish chi design thinking process users chya garja samjun ghenyapasun ani yogya problem tharavnyapasun suru hote. Te ideas explore kartat, prototypes banavtat ani solutions test karun sudharatat. User needs, business goals ani technical feasibility yancha samatol rakhtat.",
  spanish: "El enfoque de Ashish parte de comprender a los usuarios y definir el problema adecuado. Explora ideas, crea prototipos y valida e itera soluciones, equilibrando las necesidades de los usuarios, los objetivos del negocio y la viabilidad técnica.",
  french: "L'approche d'Ashish commence par la compréhension des utilisateurs et la définition du bon problème. Il explore des idées, crée des prototypes, teste et améliore les solutions en conciliant les besoins des utilisateurs, les objectifs commerciaux et la faisabilité technique.",
  german: "Ashishs Ansatz beginnt damit, die Nutzer zu verstehen und das richtige Problem zu definieren. Er entwickelt Ideen, erstellt Prototypen, testet und verbessert Lösungen unter Berücksichtigung der Nutzerbedürfnisse, Geschäftsziele und technischen Machbarkeit."
};

const connection: Record<LocalLanguage, string> = {
  english: "I'm having trouble connecting right now. Please try again shortly.",
  hindi: "अभी कनेक्शन में समस्या आ रही है। कृपया थोड़ी देर बाद दोबारा कोशिश करें।",
  hinglish: "Abhi connection mein thodi problem aa rahi hai. Please thodi der baad dobara try karein.",
  marathi: "सध्या कनेक्शनमध्ये अडचण येत आहे. कृपया थोड्या वेळाने पुन्हा प्रयत्न करा.",
  roman_marathi: "Sadhya connection madhye adchan yet ahe. Krupaya thodya velane punha prayatna kara.",
  spanish: "Tengo problemas de conexión. Por favor, inténtalo de nuevo en unos momentos.",
  french: "J'ai un problème de connexion. Réessayez dans quelques instants, s'il vous plaît.",
  german: "Es gibt gerade ein Verbindungsproblem. Bitte versuchen Sie es gleich noch einmal."
};

export function ashliConnectionReply(message: string, englishFallback?: string): string {
  const language = ashliReplyLanguage(message);
  if (language === "english" && englishFallback) return englishFallback;
  return connection[language === "other" ? "english" : language];
}

export function ashliDesignThinkingReply(message: string): string | null {
  if (!/\b(design\s+thinking|ux\s+strategy|user.centred design|user.centered design|empathize|empathise)\b|डिज़ाइन थिंकिंग|डिजाइन थिंकिंग|डिझाइन थिंकिंग|यूएक्स रणनीति|यूएक्स धोरण|pensamiento de diseño|pensée design/i.test(message)) return null;
  const language = ashliReplyLanguage(message);
  return language === "other" ? null : designThinking[language];
}

export function ashliLocalizedAgeReply(message: string, age: number): string | null {
  const language = ashliReplyLanguage(message);
  if (language === "english" || language === "other") return null;
  if (!/\b(age|umar|umr|vay|vaya|varshancha|varshacha|kitne saal|kiti varsh|edad|wie alt|alter|quel âge)\b|उम्र|उमर|आयु|कितने\s*साल|वय|किती\s*वर्ष|वर्षांचा/i.test(message)) return null;
  switch (language) {
    case "hindi": return `आशीष ${age} साल के हैं।`;
    case "hinglish": return `Ashish ${age} saal ke hain.`;
    case "marathi": return `आशिष ${age} वर्षांचे आहेत.`;
    case "roman_marathi": return `Ashish ${age} varshanche ahet.`;
    case "spanish": return `Ashish tiene ${age} años.`;
    case "french": return `Ashish a ${age} ans.`;
    case "german": return `Ashish ist ${age} Jahre alt.`;
  }
}

// Localized answers for common known offline queries. Do not invent a
// translation of detailed knowledge when the AI provider is unavailable.
const roles: Record<LocalLanguage, string> = {
  english: "Ashish is a Product Designer at Bajaj Finance, working on merchant, payments, onboarding, sales and enterprise digital experiences.",
  hindi: "आशीष बजाज फाइनेंस में प्रोडक्ट डिज़ाइनर हैं। वे मर्चेंट, भुगतान, ऑनबोर्डिंग, सेल्स और एंटरप्राइज़ के डिजिटल अनुभव डिज़ाइन करते हैं।",
  hinglish: "Ashish Bajaj Finance mein Product Designer hain. Woh merchant, payments, onboarding, sales aur enterprise ke digital experiences design karte hain.",
  marathi: "आशिष बजाज फायनान्समध्ये प्रॉडक्ट डिझायनर आहेत. ते मर्चंट, पेमेंट्स, ऑनबोर्डिंग, सेल्स आणि एंटरप्राइझसाठी डिजिटल अनुभव डिझाइन करतात.",
  roman_marathi: "Ashish Bajaj Finance madhye Product Designer ahet. Te merchant, payments, onboarding, sales ani enterprise sathi digital experiences design kartat.",
  spanish: "Ashish es diseñador de producto en Bajaj Finance. Diseña experiencias digitales para comercios, pagos, incorporación, ventas y plataformas empresariales.",
  french: "Ashish est designer produit chez Bajaj Finance. Il conçoit des expériences numériques pour les commerçants, les paiements, l'intégration, les ventes et les entreprises.",
  german: "Ashish ist Produktdesigner bei Bajaj Finance. Er gestaltet digitale Erlebnisse für Händler, Zahlungen, Onboarding, Vertrieb und Unternehmen."
};

export function ashliLocalizedRoleReply(message: string): string | null {
  const language = ashliReplyLanguage(message);
  if (language === "english" || language === "other") return null;
  if (!/काय काम|काय करतो|काय करतात|कोण आहे|कुठे काम|क्या काम|क्या करते|कौन हैं|कहाँ काम|\b(kya k[a-z]*m|kya karta|kya karte|kaun hai|kay k[a-z]*m|kay karto|kay kartat|kon ahe|kuthe kaam|que hace|qué hace|quién es|qui est|wer ist|wie arbeitet)\b/i.test(message)) return null;
  return roles[language];
}
