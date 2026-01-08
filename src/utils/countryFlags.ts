// Mapping of country names to flag emojis
// Supports both English and Portuguese country names
const COUNTRY_FLAG_MAP: Record<string, string> = {
  // Common countries - English
  'United States': '🇺🇸',
  'USA': '🇺🇸',
  'US': '🇺🇸',
  'United Kingdom': '🇬🇧',
  'UK': '🇬🇧',
  'Brazil': '🇧🇷',
  'France': '🇫🇷',
  'Germany': '🇩🇪',
  'Spain': '🇪🇸',
  'Italy': '🇮🇹',
  'Portugal': '🇵🇹',
  'Argentina': '🇦🇷',
  'Mexico': '🇲🇽',
  'Colombia': '🇨🇴',
  'Chile': '🇨🇱',
  'Peru': '🇵🇪',
  'Uruguay': '🇺🇾',
  'Japan': '🇯🇵',
  'China': '🇨🇳',
  'India': '🇮🇳',
  'Russia': '🇷🇺',
  'South Korea': '🇰🇷',
  'Canada': '🇨🇦',
  'Australia': '🇦🇺',
  'Netherlands': '🇳🇱',
  'Belgium': '🇧🇪',
  'Sweden': '🇸🇪',
  'Norway': '🇳🇴',
  'Denmark': '🇩🇰',
  'Finland': '🇫🇮',
  'Poland': '🇵🇱',
  'Czech Republic': '🇨🇿',
  'Austria': '🇦🇹',
  'Switzerland': '🇨🇭',
  'Ireland': '🇮🇪',
  'Greece': '🇬🇷',
  'Turkey': '🇹🇷',
  'Israel': '🇮🇱',
  'South Africa': '🇿🇦',
  'Egypt': '🇪🇬',
  'Nigeria': '🇳🇬',
  'Kenya': '🇰🇪',
  'Morocco': '🇲🇦',
  'Algeria': '🇩🇿',
  'Tunisia': '🇹🇳',
  'Senegal': '🇸🇳',
  'Ghana': '🇬🇭',
  'Ethiopia': '🇪🇹',
  'Tanzania': '🇹🇿',
  'Zimbabwe': '🇿🇼',
  'Mozambique': '🇲🇿',
  'Angola': '🇦🇴',
  'Cape Verde': '🇨🇻',
  'Guinea-Bissau': '🇬🇼',
  'São Tomé and Príncipe': '🇸🇹',
  'East Timor': '🇹🇱',
  'Macau': '🇲🇴',
  
  // Common countries - Portuguese
  'Estados Unidos': '🇺🇸',
  'Reino Unido': '🇬🇧',
  'Brasil': '🇧🇷',
  'França': '🇫🇷',
  'Alemanha': '🇩🇪',
  'Espanha': '🇪🇸',
  'Itália': '🇮🇹',
  'México': '🇲🇽',
  'Colômbia': '🇨🇴',
  'Uruguai': '🇺🇾',
  'Japão': '🇯🇵',
  'Índia': '🇮🇳',
  'Rússia': '🇷🇺',
  'Coreia do Sul': '🇰🇷',
  'Canadá': '🇨🇦',
  'Austrália': '🇦🇺',
  'Holanda': '🇳🇱',
  'Países Baixos': '🇳🇱',
  'Bélgica': '🇧🇪',
  'Suécia': '🇸🇪',
  'Noruega': '🇳🇴',
  'Dinamarca': '🇩🇰',
  'Finlândia': '🇫🇮',
  'Polônia': '🇵🇱',
  'República Tcheca': '🇨🇿',
  'Áustria': '🇦🇹',
  'Suíça': '🇨🇭',
  'Irlanda': '🇮🇪',
  'Grécia': '🇬🇷',
  'Turquia': '🇹🇷',
  'África do Sul': '🇿🇦',
  'Egito': '🇪🇬',
  'Nigéria': '🇳🇬',
  'Quênia': '🇰🇪',
  'Marrocos': '🇲🇦',
  'Argélia': '🇩🇿',
  'Tunísia': '🇹🇳',
  'Gana': '🇬🇭',
  'Etiópia': '🇪🇹',
  'Tanzânia': '🇹🇿',
  'Zimbábue': '🇿🇼',
  'Moçambique': '🇲🇿',
  'Cabo Verde': '🇨🇻',
  'Guiné-Bissau': '🇬🇼',
  'São Tomé e Príncipe': '🇸🇹',
  'Timor-Leste': '🇹🇱',
};

/**
 * Get flag emoji for a country name
 * Returns the flag emoji if found, or a default globe emoji if not found
 */
export function getCountryFlag(countryName: string): string {
  if (!countryName) return '🌍';
  
  // Normalize: trim and handle case-insensitive matching
  const normalized = countryName.trim();
  
  // Try exact match first
  if (COUNTRY_FLAG_MAP[normalized]) {
    return COUNTRY_FLAG_MAP[normalized];
  }
  
  // Try case-insensitive match
  const lower = normalized.toLowerCase();
  if (COUNTRY_FLAG_MAP[lower]) {
    return COUNTRY_FLAG_MAP[lower];
  }
  
  // Try finding a match by checking all keys (case-insensitive)
  const matchingKey = Object.keys(COUNTRY_FLAG_MAP).find(
    key => key.toLowerCase() === lower
  );
  
  if (matchingKey) {
    return COUNTRY_FLAG_MAP[matchingKey];
  }
  
  // Fallback: return globe emoji
  return '🌍';
}

