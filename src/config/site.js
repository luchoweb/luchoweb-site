// Contact details and profiles shared by several components.
export const PHONE_E164 = "573246802829";
export const PHONE_DISPLAY = "+57 324 680 2829";
export const EMAIL = "luchoweb.dev@gmail.com";

export const YEARS_OF_EXPERIENCE = 14;

export const LINKEDIN_URL = "https://www.linkedin.com/in/luchowebdev";
export const GITHUB_URL = "https://github.com/luchoweb";
export const TIKTOK_URL = "https://www.tiktok.com/@luchoweb.dev";
export const AMAZON_AUTHOR_URL = "https://www.amazon.com/stores/author/B0DFHNHDLQ/allbooks";

export const whatsappUrl = (message) =>
  `https://wa.me/${PHONE_E164}?text=${encodeURIComponent(message)}`;

export const mailtoUrl = (subject, body) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
