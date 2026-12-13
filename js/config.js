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
  COUPON_RATE: 0.2,          // הנחת הקופון: 20% על כל המוצרים, חוץ מהערכה

  // ---- תשלום (Grow) ----
  // "grow" = מעבר לדף התשלום של Grow. "demo" = דילוג לעמוד התודה, לבדיקות בלבד.
  PAYMENT_MODE: 'grow',
  COUPON_CODE: 'LOVE20',     // חייב להיות מוגדר גם ב-Grow. שם ההנחה ניתנת בפועל
  // דף "כל המוצרים" עם שורת משלוח 30 ₪ (להזמנות מתחת ל-349 ₪)
  ALL_PRODUCTS_PAY: 'https://pay.grow.link/da5d16a83c29e0c28ef285696203ec79-MzIxMDk2OQ',
  // דף "כל המוצרים" בלי משלוח (להזמנות מ-349 ₪). Grow לא מאפשר משלוח מותנה בסכום, ולכן יש שני דפים
  ALL_PRODUCTS_PAY_FREE: 'https://pay.grow.link/ODI2Njg~2d7fe6ead875e2905bddda4c31082372-NDQ0NTgyOA',

  // ---- יצירת קשר ----
  INSTAGRAM_URL: 'https://www.instagram.com/betty_orb17/',
  WHATSAPP_NUMBER: '972546060063',
  PHONE_DISPLAY: '054-606-0063',
  WHATSAPP_TEXT: 'היי, אני פונה אליכן לגבי הזמנה באתר',

  // ---- מפתחות אחסון מקומי (בדפדפן בלבד) ----
  KEYS: { cart: 'orb_cart_v2', order: 'orb_order_v2', consent: 'orb_consent_v1', coupon: 'orb_coupon_v1' },
};

/** קישור ווצאפ מוכן */
export const whatsappUrl = () =>
  `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(CONFIG.WHATSAPP_TEXT)}`;
