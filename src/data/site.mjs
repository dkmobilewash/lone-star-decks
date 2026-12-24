// Core business details used across every page.
export const site = {
  name: 'Lonestar Decks & Outdoor Living',
  tagline: 'Transforming backyards into spaces built for Texas living',
  url: process.env.SITE_URL || 'https://lonestardeckstx.com',
  phone: '(830) 431-1093',
  phoneHref: 'tel:+18304311093',
  email: 'info@lonestardeckstx.com',
  region: 'Texas Hill Country & Greater San Antonio',
  // "Ste 101" keeps us distinct from the other business at this address.
  address: {
    street: '5 Upper Cibolo Creek Rd, Ste 101',
    city: 'Boerne',
    state: 'TX',
    zip: '78006',
  },
  hours: 'Mon–Sat, 8 AM – 5 PM',
  hoursSchema: [{ days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '08:00', closes: '17:00' }],
  social: [
    { name: 'Facebook', icon: 'facebook', url: 'https://www.facebook.com/lonestardecksandoutdoorliving/' },
    { name: 'Instagram', icon: 'instagram', url: 'https://www.instagram.com/lonestar.outdoorstx/' },
    { name: 'YouTube', icon: 'youtube', url: 'https://www.youtube.com/channel/UCzR2-vnP2upz6luyRA2Fd2w' },
  ],
  // Quoted word for word from Google; names shortened to first name + last initial.
  reviews: [
    { name: 'Samantha H.', text: 'Scott and the team recently replaced a large deck for us. The team was professional, courteous and did amazing work, in a very timely manner. The space is now safe and beautiful for many years of enjoyment to come! They were a pleasure to work with and we’d highly recommend for any outdoor living spaces!' },
    { name: 'Jesse S.', text: 'Could not be happier with the workmanship and quality of this decking company. They were great throughout the entire process from the estimate to the work itself. Our new deck looks amazing. Thanks again!' },
    { name: 'Miriam S.', text: 'Lonestar Decks and Outdoor Living team was a pleasure to work with. The management keeps their word and promises. i would highly recommend them.' },
  ],
  google: {
    rating: '5.0',
    profileUrl: 'https://maps.app.goo.gl/PYLPSrhEk9LX1kxb8',
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3627274.4720945666!2d-103.64717298749997!3d29.83138730000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x865c7543c95a40e1%3A0x3d5771deb39cdc29!2sLonestar%20Decks%20%26%20Outdoor%20Living!5e1!3m2!1sen!2sus!4v1798141302706!5m2!1sen!2sus',
  },
};

export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.zip}`;
