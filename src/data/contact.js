// Single source of truth for Modus Care contact details.

export const MC = {
  phone:   '0450 955 102',
  email:   'info@moduscare.com.au',
  referralEmail: 'referrals@moduscare.com.au',
  address: '16 Mombassa Drive, Wollert VIC 3750',
  abn:     '15 696 570 733',
  hours:   'Monday to Friday, 9am to 5pm',
}

export const TEL_HREF = `tel:${MC.phone.replace(/\s/g, '')}`
export const MAIL_HREF = `mailto:${MC.email}`
export const REFERRAL_MAIL_HREF = `mailto:${MC.referralEmail}`
export const INSTAGRAM_HREF = 'https://www.instagram.com/modus.care/'
