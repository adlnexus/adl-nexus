import type { SiteLocale } from './localization';

// Meta Pixel for ad measurement (PartnerScaleHub setup for the Sales Leaders Brunch, 1 December 2026).
// It loads only after the visitor accepts marketing cookies in the cookie banner.
export const metaPixelId = '1466233124950965';

// The visitor's choice is kept in the browser (localStorage) under this key and asked again after 12 months.
export const consentStorageKey = 'adl-cookie-consent';

export const cookieConsentCopy: Record<SiteLocale, { label: string; title: string; text: string; more: string; accept: string; reject: string; settings: string }> = {
  en: {
    label: 'Cookie consent',
    title: 'Cookies',
    text: 'We use only what is necessary to run this website. With your permission, we also use the Meta Pixel (marketing cookies) to measure and improve our ads on Facebook and Instagram.',
    more: 'Privacy Policy',
    accept: 'Accept',
    reject: 'Reject',
    settings: 'Cookie settings',
  },
  sr: {
    label: 'Saglasnost za kolačiće',
    title: 'Kolačići',
    text: 'Koristimo samo ono što je neophodno za rad sajta. Uz vašu dozvolu koristimo i Meta Pixel (marketinški kolačići) da merimo i poboljšamo naše oglase na Facebooku i Instagramu.',
    more: 'Politika privatnosti',
    accept: 'Prihvati',
    reject: 'Odbij',
    settings: 'Podešavanja kolačića',
  },
  es: {
    label: 'Consentimiento de cookies',
    title: 'Cookies',
    text: 'Solo usamos lo necesario para que este sitio funcione. Con su permiso, también usamos el píxel de Meta (cookies de marketing) para medir y mejorar nuestros anuncios en Facebook e Instagram.',
    more: 'Política de privacidad',
    accept: 'Aceptar',
    reject: 'Rechazar',
    settings: 'Configuración de cookies',
  },
};
