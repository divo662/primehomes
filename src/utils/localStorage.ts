export interface ContactForm {
  name: string;
  email: string;
  phone: string;
  message: string;
  timestamp: number;
}

export interface QuoteRequest {
  name: string;
  email: string;
  phone: string;
  propertyType: string;
  budget: string;
  timeline: string;
  message: string;
  timestamp: number;
}

export const storage = {
  // Favorites
  getFavorites: (): string[] => {
    const favorites = localStorage.getItem('primehomes_favorites');
    return favorites ? JSON.parse(favorites) : [];
  },

  addToFavorites: (propertyId: string): void => {
    const favorites = storage.getFavorites();
    if (!favorites.includes(propertyId)) {
      favorites.push(propertyId);
      localStorage.setItem('primehomes_favorites', JSON.stringify(favorites));
    }
  },

  removeFromFavorites: (propertyId: string): void => {
    const favorites = storage.getFavorites();
    const updated = favorites.filter(id => id !== propertyId);
    localStorage.setItem('primehomes_favorites', JSON.stringify(updated));
  },

  // Recently viewed
  getRecentlyViewed: (): string[] => {
    const recent = localStorage.getItem('primehomes_recent');
    return recent ? JSON.parse(recent) : [];
  },

  addToRecentlyViewed: (propertyId: string): void => {
    let recent = storage.getRecentlyViewed();
    recent = recent.filter(id => id !== propertyId);
    recent.unshift(propertyId);
    recent = recent.slice(0, 10); // Keep only last 10
    localStorage.setItem('primehomes_recent', JSON.stringify(recent));
  },

  // Contact forms
  saveContactForm: (form: ContactForm): void => {
    const forms = storage.getContactForms();
    forms.push(form);
    localStorage.setItem('primehomes_contacts', JSON.stringify(forms));
  },

  getContactForms: (): ContactForm[] => {
    const forms = localStorage.getItem('primehomes_contacts');
    return forms ? JSON.parse(forms) : [];
  },

  // Quote requests
  saveQuoteRequest: (quote: QuoteRequest): void => {
    const quotes = storage.getQuoteRequests();
    quotes.push(quote);
    localStorage.setItem('primehomes_quotes', JSON.stringify(quotes));
  },

  getQuoteRequests: (): QuoteRequest[] => {
    const quotes = localStorage.getItem('primehomes_quotes');
    return quotes ? JSON.parse(quotes) : [];
  }
};