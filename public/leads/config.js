/*
 * Lead capture settings for najdrentacar.com.
 * endpoint: the Google Apps Script "Web app URL" (ends in /exec) of the shared Website Leads sheet
 * (Najd leads go to the "Najd Rent a Car" tab and sync into the ABRE CRM). See docs/leads-setup.md in tuwaiq-travel.
 */
window.SITE_LEADS = {
  endpoint: 'https://script.google.com/macros/s/AKfycbzDsPvfWdSRDKFRTof__oSqUFQlhv1INbblCZhMuyKGceKnq2C22r9qZGk2yhhzU6LcQQ/exec',
  site: 'najd',
  siteName: 'Najd Rent a Car',
  kind: 'business',
  whatsapp: '971585952763',
  greeting: 'Hello Najd Rent a Car, I am from your website.',
  phoneDisplay: '058 595 2763',
  phoneTel: '+971585952763',
  gateCalls: true,
  text: { eyebrow: 'RENT A CAR IN DUBAI', title: 'Your details, please.', subjectLabel: 'Your enquiry' },
  sites: { najd: 'Najd Rent a Car' }
};
