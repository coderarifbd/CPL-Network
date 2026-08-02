/**
 * HexaLead Performance - Validation & Business Logic Engine
 * Specialized for French B2B Lead Verification (CNIL & SIRET Compliant)
 */

/**
 * Validates French Phone numbers (+33 or 01-09) and normalizes to E.164 format.
 * Allowed prefixes: 01, 02, 03, 04, 05, 06, 07, 09 or +33 equivalent.
 */
export function validateFrenchPhone(phone) {
  if (!phone) return { isValid: false, normalized: '', reason: 'Téléphone requis' };
  
  // Clean whitespace, dots, dashes
  const clean = phone.replace(/[\s\.\-\(\)]/g, '');
  
  // E.164 French Regex
  const frRegex = /^(?:(?:\+33|0033|0)[1-9])(?:\d{2}){4}$/;
  
  if (!frRegex.test(clean)) {
    return { 
      isValid: false, 
      normalized: clean, 
      reason: 'Numéro invalide (format français attendu : 06 12 34 56 78 ou +33612345678)' 
    };
  }
  
  // Normalize to E.164 (+33...)
  let normalized = clean;
  if (clean.startsWith('0')) {
    normalized = '+33' + clean.slice(1);
  } else if (clean.startsWith('0033')) {
    normalized = '+' + clean.slice(2);
  }
  
  const isMobile = /^(\+33)[67]/.test(normalized);
  const isLandline = /^(\+33)[1-59]/.test(normalized);

  return {
    isValid: true,
    normalized,
    formatted: normalized.replace(/(\+33)(\d)(\d{2})(\d{2})(\d{2})(\d{2})/, '$1 $2 $3 $4 $5 $6'),
    isMobile,
    isLandline,
    type: isMobile ? 'Mobile' : isLandline ? 'Fixe Pro' : 'Autre'
  };
}

/**
 * Validates SIREN (9 digits) or SIRET (14 digits) using Luhn algorithm for French companies.
 */
export function validateSIRET(siretInput) {
  if (!siretInput) return { isValid: false, reason: 'SIRET/SIREN requis' };
  
  const clean = siretInput.replace(/\s/g, '');
  
  if (!/^\d{9}$/.test(clean) && !/^\d{14}$/.test(clean)) {
    return { 
      isValid: false, 
      reason: 'Le SIRET doit contenir exactement 14 chiffres (ou SIREN 9 chiffres)' 
    };
  }

  // Luhn algorithm check for SIREN/SIRET
  let sum = 0;
  for (let i = 0; i < clean.length; i++) {
    let digit = parseInt(clean.charAt(clean.length - 1 - i), 10);
    if (i % 2 === 1) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
  }

  const isLuhnValid = sum % 10 === 0;
  
  if (!isLuhnValid) {
    return { isValid: false, reason: 'Numéro SIRET non valide (Échec du contrôle de clé Luhn INSEE)' };
  }

  const siren = clean.slice(0, 9);
  const nic = clean.length === 14 ? clean.slice(9) : '';

  return {
    isValid: true,
    siren,
    siret: clean.length === 14 ? clean : null,
    nic,
    formatted: clean.length === 14 
      ? `${siren} ${nic}` 
      : siren
  };
}

/**
 * Extract Department code from French Postal Code (5 digits).
 */
export function getDepartmentFromPostalCode(postalCode) {
  if (!postalCode) return { isValid: false, department: null };
  const clean = postalCode.trim();
  
  if (!/^\d{5}$/.test(clean)) {
    return { isValid: false, department: null, reason: 'Code postal invalide (5 chiffres attendus)' };
  }

  let dept = clean.slice(0, 2);
  // Overseas departments (DOM-TOM) e.g. 971, 974
  if (dept === '97' || dept === '98') {
    dept = clean.slice(0, 3);
  }

  const departmentNames = {
    '75': 'Paris (75)',
    '92': 'Hauts-de-Seine (92)',
    '93': 'Seine-Saint-Denis (93)',
    '94': 'Val-de-Marne (94)',
    '69': 'Rhône / Lyon (69)',
    '13': 'Bouches-du-Rhône / Marseille (13)',
    '31': 'Haute-Garonne / Toulouse (31)',
    '59': 'Nord / Lille (59)',
    '33': 'Gironde / Bordeaux (33)',
    '44': 'Loire-Atlantique / Nantes (44)',
    '06': 'Alpes-Maritimes / Nice (06)',
    '67': 'Bas-Rhin / Strasbourg (67)'
  };

  return {
    isValid: true,
    department: dept,
    departmentName: departmentNames[dept] || `Département ${dept}`
  };
}

/**
 * Validates Email Address syntax and check B2B domain vs consumer domain.
 */
export function validateEmail(email) {
  if (!email) return { isValid: false, reason: 'Email requis' };
  const clean = email.trim().toLowerCase();
  
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailRegex.test(clean)) {
    return { isValid: false, reason: 'Format d\'adresse email invalide' };
  }

  const domain = clean.split('@')[1];
  const consumerDomains = ['gmail.com', 'yahoo.fr', 'hotmaill.fr', 'orange.fr', 'free.fr', 'sfr.fr', 'laposte.net', 'outlook.fr', 'wanadoo.fr'];
  const isCorporate = !consumerDomains.includes(domain);

  return {
    isValid: true,
    email: clean,
    domain,
    isCorporate,
    qualityScore: isCorporate ? 100 : 75
  };
}

/**
 * Calculates 20% TVA tax and invoice total in Euros for French B2B invoicing.
 */
export function calculateVatAndTotal(subtotalEuros) {
  const vatRate = 0.20; // 20% TVA
  const vatAmount = subtotalEuros * vatRate;
  const totalAmount = subtotalEuros + vatAmount;
  
  return {
    subtotal: subtotalEuros.toFixed(2),
    vatRate: '20.0%',
    vatAmount: vatAmount.toFixed(2),
    total: totalAmount.toFixed(2)
  };
}
