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
  FREE_SHIPPING_FROM: 299,   // ₪, מעל סכום זה משלוח חינם (אחרי הנחות)
  SHIPPING_FEE: 30,          // ₪, משלוח עם שליח עד הבית
  SHIPPING_DAYS: 5,          // ימי עסקים
  COUPON_RATE: 0.1,          // הנחת הקופון: 10%, לא כולל את הערכה
  COUPON_ABOVE: 180,         // ₪, ההנחה ניתנת רק כשהמוצרים (בלי הערכה) עולים יותר מהסכום הזה

  // ---- תשלום (Grow) ----
  // "grow" = מעבר לדף התשלום של Grow. "demo" = דילוג לעמוד התודה, לבדיקות בלבד.
  PAYMENT_MODE: 'grow',
  COUPON_CODE: 'LOVE10',     // חייב להיות מוגדר גם ב-Grow. שם ההנחה ניתנת בפועל
  // קישור תשלום לכל שילוב מוצרים (יחידה אחת מכל אחד). המפתח: מזהי המוצרים בסדר א-ב
  COMBO_PAY: {
    'book+cards': 'https://pay.grow.link/ODI2Njg~271e2d83e06f110ef939827eaf9535bb-NDQyNDQyNQ',
    'cards+emuna': 'https://pay.grow.link/ODI2Njg~b4633aec1e685c4ee3a27e9c9a82babf-NDQ0NTI4Mw',
    'book+emuna': 'https://pay.grow.link/ODI2Njg~7fedd1824f7fd63b774c81cb28157afc-NDQ0NTI2NQ',
    'cards+ring': 'https://pay.grow.link/ODI2Njg~12ef542531ae853dad4254a111fef153-NDQyNDQzNQ',
    'book+ring': 'https://pay.grow.link/ODI2Njg~316cef066e9d2cd0e3ceda178f02a014-NDQyNDQ0NA',
    'emuna+ring': 'https://pay.grow.link/ODI2Njg~59a81210ccd6a07a3afbfd3a4adbc0b2-NDQ0NTMwMA',
    'book+cards+emuna': 'https://pay.grow.link/ODI2Njg~52d4891300d49cdf282c5ea2e2df78e9-NDQ0NTMxNQ',
    'book+emuna+ring': 'https://pay.grow.link/ODI2Njg~3007236ebaaefaaff30494015c967360-NDQ0NTMzMA',
    'book+cards+ring': 'https://pay.grow.link/ODI2Njg~b25e63883fbee7eccfef3a61832ad726-NDQ1MTIwMw',
    'cards+emuna+ring': 'https://pay.grow.link/ODI2Njg~b6132608dbd42cd31d26ac76e1c63e72-NDQ0NTM0NA',
  },
  // דף "כל המוצרים": רק לשילוב שאין לו קישור (למשל כמות של 2 ומעלה). עם שורת משלוח 30 ₪
  ALL_PRODUCTS_PAY: 'https://pay.grow.link/da5d16a83c29e0c28ef285696203ec79-MzIxMDk2OQ',
  // דף "כל המוצרים" בלי משלוח (להזמנות מ-299 ₪). Grow לא מאפשר משלוח מותנה בסכום, ולכן יש שני דפים
  ALL_PRODUCTS_PAY_FREE: 'https://pay.grow.link/ODI2Njg~2d7fe6ead875e2905bddda4c31082372-NDQ0NTgyOA',

  // ---- יצירת קשר ----
  INSTAGRAM_URL: 'https://www.instagram.com/betty_orb17/',
  WHATSAPP_NUMBER: '972546060063',
  PHONE_DISPLAY: '054-606-0063',
  WHATSAPP_TEXT: 'היי, אני פונה אליכן לגבי הזמנה באתר',

  // ---- מפתחות אחסון מקומי (בדפדפן בלבד) ----
  KEYS: { cart: 'orb_cart_v2', order: 'orb_order_v2', consent: 'orb_consent_v1', coupon: 'orb_coupon_v2' },
};

/** קישור ווצאפ מוכן */
export const whatsappUrl = () =>
  `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(CONFIG.WHATSAPP_TEXT)}`;
