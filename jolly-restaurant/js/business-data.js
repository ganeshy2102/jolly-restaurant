/**
 * Official Business Information — Jolly Bar & Restaurant
 * ---------------------------------------------------------------------------
 * Update phone number, opening hours, or verified Google reviews below.
 */

const BUSINESS_DATA = {
  name: "Jolly Bar & Restaurant",
  wordmark: "JOLLY",
  establishmentType: "Dine-in Establishment",

  address: {
    street: "Kotha Kaluva \u2013 Pallipadu Road",
    area: "Kottha Kaluva, Radhakrishnan Colony, Sarvepalli",
    locality: "Pallipadu",
    district: "Nellore",
    state: "Andhra Pradesh",
    country: "India",
    postalCode: "524002",
    short: "Kotha Kaluva \u2013 Pallipadu Road, Pallipadu, Andhra Pradesh, 524002",
    full: "Kotha Kaluva \u2013 Pallipadu Road, Kottha Kaluva, Radhakrishnan Colony, Sarvepalli, Pallipadu, Andhra Pradesh, India \u2013 524002"
  },

  coordinates: {
    lat: 14.4680104,
    lng: 80.0373396
  },

  maps: {
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=14.4680104%2C80.0373396",
    placeSearchUrl: "https://www.google.com/maps/search/?api=1&query=Jolly+Bar+%26+Restaurant+Pallipadu/@14.4680104,80.0373396,17z",
    embedUrl: "https://maps.google.com/maps?q=14.4680104,80.0373396&z=16&output=embed"
  },

  phone: "+91 98662 13736",
  telHref: "tel:+919866213736",

  about: {
    heading: "A welcoming table for Indian & Andhra dining in Pallipadu.",
    paragraphs: [
      "Situated along Kotha Kaluva \u2013 Pallipadu Road in Pallipadu, Jolly Bar & Restaurant is a dine-in establishment serving freshly prepared Indian and Andhra-style curries, starters, egg specialities, fried rice, and rotis.",
      "Designed for relaxed meals with family and friends, our kitchen focuses on bold regional spices, hearty portions, and warm hospitality."
    ]
  },

  /**
   * Set hoursConfirmed to true and fill openingHours once daily timings are confirmed.
   * When false, the website displays "Call us to confirm today's opening hours."
   */
  hoursConfirmed: false,
  fallbackHoursMessage: "Call us to confirm today\u2019s opening hours.",
  openingHours: [
    // Example format once confirmed:
    // { day: "Monday", hours: "11:00 AM \u2013 11:00 PM" }
  ],

  /**
   * Authorized Google Reviews.
   * Leave empty ([]) when using the direct Google Reviews listing button.
   */
  reviews: []
};
