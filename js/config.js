/**
 * config.js — כל ההגדרות העסקיות במקום אחד.
 * כאן משנים מחירי משלוח, קוד קופון, קישורי תשלום ופרטי קשר.
 * מחירי המוצרים עצמם נמצאים ב-data/products.json.
 * אין כאן סיסמאות או מפתחות: קישורי התשלום של Grow ציבוריים מטבעם.
 */
export const CONFIG = {
  // ---- שם ופרטי עסק ----
  OWNER_NAME: 'בטי בתיה אדרי',
  BUSINESS_NAME: 'המרכז הרוחני לשיטת אור בי בע״מ',
  BUSINESS_ID: '517078341',
  BUSINESS_ADDRESS: 'משה לוי, ראשון לציון',
  BUSINESS_EMAIL: 'effect.mi.betty@gmail.com',

  // ---- משלוח והנחה ----
  FREE_SHIPPING_FROM: 349,   // ₪, מעל סכום זה משלוח חינם (אחרי הנחות)
  SHIPPING_FEE: 30,          // ₪, משלוח עם שליח עד הבית
  SHIPPING_DAYS: 5,          // ימי עסקים
  UPSELL_DISCOUNT: 0.2,      // 20% על מוצרים נוספים (מוצג רק בעגלה)

  // ---- תשלום (Grow) ----
  // "grow" = מעבר לדף התשלום של Grow. "demo" = דילוג לעמוד התודה, לבדיקות בלבד.
  PAYMENT_MODE: 'grow',
  COUPON_CODE: 'בטי',        // הקופון מוגדר ב-Grow, כאן רק מוצג ללקוחה
  // דף "כל המוצרים" עם משלוח 30 ₪ (להזמנות מתחת ל-349 ₪)
  ALL_PRODUCTS_PAY: 'https://pay.grow.link/da5d16a83c29e0c28ef285696203ec79-MzIxMDk2OQ',
  // דף "כל המוצרים" ללא דמי משלוח (להזמנות מעל 349 ₪). Grow לא מאפשר משלוח מותנה בסכום,
  // לכן יש שני דפים והאתר בוחר ביניהם. [להשלים: קישור לדף ללא משלוח]
  ALL_PRODUCTS_PAY_FREE: '',
  // דף הערכה בלבד ללא דמי משלוח (מחירה 399 ₪). [להשלים]. אם ריק, משתמשים בדף הכללי.
  KIT_PAY_FREE: '',

  // קישורי תשלום לפי צירוף מוצרים (כל מוצר בכמות 1). הסכום כולל הנחה ומשלוח, וכך הלקוחה
  // משלמת ב-Grow ישר על מה שבחרה בעגלה, בלי קופון. המפתח הוא מזהי המוצרים בסדר אלפביתי.
  // `total` חייב להתאים לסכום שהאתר מחשב, אחרת האתר לא ישתמש בקישור.
  // [להשלים: ליצור דף תשלום ב-Grow לכל שורה ולהדביק כאן את הקישור]
  COMBO_PAY: {
    'book+cards':      { total: 354, url: '' },  // 180 + 144 + משלוח 30
    'cards+ring':      { total: 266, url: '' },  // 180 + 56 + משלוח 30
    'book+ring':       { total: 266, url: '' },  // 180 + 56 + משלוח 30
    'book+cards+ring': { total: 380, url: '' },  // 180 + 144 + 56, משלוח חינם
    'kit+ring':        { total: 455, url: '' },  // 399 + 56, משלוח חינם
    'kit':             { total: 399, url: '' },  // משלוח חינם
  },

  // ---- יצירת קשר ----
  INSTAGRAM_URL: 'https://www.instagram.com/betty_orb17/',
  WHATSAPP_NUMBER: '972546060063',
  WHATSAPP_TEXT: 'היי, אני פונה אליכן לגבי הזמנה באתר',

  // ---- מפתחות אחסון מקומי (בדפדפן בלבד) ----
  KEYS: { cart: 'orb_cart_v2', order: 'orb_order_v2', consent: 'orb_consent_v1' },
};

/** קישור ווצאפ מוכן */
export const whatsappUrl = () =>
  `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(CONFIG.WHATSAPP_TEXT)}`;
