/* Where website enquiries are sent: the Google Apps Script web app URL
   (it ends in /exec). Leave empty until the script is deployed; the form then says
   honestly that online sending is not connected yet and offers WhatsApp instead.
   This URL is not a secret: the script validates, rate-limits and de-duplicates every request. */
window.NSA_CONSULT = {
  endpoint: 'https://script.google.com/macros/s/AKfycbyKM1thIM8c3EJY7MfNWbFPLgy8ATW5y9FjQWAKRm6O10vXHMRyjInNpo8EnGQEnr3Y/exec',
  consentVersion: '2026-12-22',
  whatsapp: '61451869353',
  // Setmore booking page (opens in a window on the consultation page; loads only when a student asks for it)
  booking: 'https://shaglobalconsultancy.setmore.com/sha'
};
