/* ==========================================================================
   WP DESIGNER LAB — central site configuration
   Edit values here; main.js reads them. No secrets belong in this file.
   ========================================================================== */
window.WPDL = {
  brand: "WP DESIGNER LAB",

  /* Contact details (also written in the HTML for search engines and no-JS visitors) */
  email: "tahaamin.dev@gmail.com",
  phoneDisplay: "0315 5845842",
  phoneTel: "+923155845842",
  whatsappNumber: "923155845842",
  whatsappMessage: "Hello WP DESIGNER LAB, I would like to discuss a website development project.",
  whatsappConsultMessage: "Hello WP DESIGNER LAB, I would like to book a consultation about my website project.",

  /* Contact form delivery (FormSubmit, static-site friendly).
     First submission triggers an activation email to the recipient; click its link once.
     After activation, FormSubmit can give you a private random alias — paste it here
     in place of the email address to keep your address out of page source (see README). */
  formEndpoint: "https://formsubmit.co/ajax/tahaamin.dev@gmail.com",

  /* Google Analytics 4: paste a real Measurement ID such as "G-XXXXXXXXXX".
     Leave empty to load NO analytics scripts. When set, a consent banner appears
     and GA loads only after the visitor accepts. */
  ga4Id: "",

  /* Optional booking page (Calendly / Cal.com). When set, every
     "Book a Consultation" link opens it instead of the contact form. */
  bookingUrl: "",

  /* Package prices in PKR. HTML contains the same numbers as a no-JS fallback,
     so update both (search the project for "45,000" etc.) when prices change. */
  prices: {
    starter: 45000,
    business: 85000,
    professional: 145000,
    essentialCare: 7500,
    professionalCare: 12500,
    advancedCare: 20000
  }
};
