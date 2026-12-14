/*
Reusable elements
<p><a href="#contact" onclick="closeDealModal()">Contact</a> JVK Auto Service and Sales to book.</p>
<p>📞 Call <a href="tel:+16034212678">(603) 421-2678</a> to book with JVK Auto Service & Sales.</p>
<p>📍 We're at <a href="https://maps.app.goo.gl/dwxkVYmWBmCTRs2DA" target="_blank" rel="noopener">6 Folsom Rd in Derry, NH.</a></p>
*/

const dealElements = {
  phone: '<a href="tel:+16034212678">(603) 421-2678</a>',
  address: '<a href="https://maps.app.goo.gl/dwxkVYmWBmCTRs2DA" target="_blank" rel="noopener">6 Folsom Rd in Derry, NH.</a>',
  contact: '<a href="#contact" onclick="closeDealModal()">Contact</a>'
}

deals = {
  'christmas-brake-special': {
    'deal-modal-title': 'Save $25 on brake service per axle. Plus a FREE safety check.',
    'deal-modal-body': `
      <p>🎄 Holiday plans ahead? Remember your brakes.</p>
      <p>If brake service is due, make it part of your December preparations.</p>
      <p>
        Save $25 on brake service per axle.<br>
        Plus a FREE safety check.
      </p>
      <p>Offer valid: DEC 15-21, 2026.</p>
      <p>📞 Call ${dealElements.phone} to book with JVK Auto Service & Sales.</p>
      <p>
        MUST MENTION THIS AD TO RECEIVE DISCOUNT.<br>
        One discount per vehicle. Cannot be combined.<br>
        Visual checks only; diagnostic testing extra.
      </p>
    `,
    'deal-modal-image-src': 'assets/specials/2026/winter/christmas-special-brakes-q75.webp',
    'deal-modal-image-alt': 'Save $25 on brake service per axle. Plus a FREE safety check.',
    'bookFunc': () => {
      document.getElementById('Brake_service').checked = true;
    }
  },
  'christmas-battery-special': {
    'deal-modal-title': 'Save $25 on service of $200 or more. Plus a FREE battery test.',
    'deal-modal-body': `
      <p>🎄 Put vehicle service on your holiday checklist.</p>
      <p>Take care of the work your vehicle needs and ask about this week’s battery test.</p>
      <p>
        Save $25 on service of $200 or more.<br>
        Plus a FREE battery test.
      </p>
      <p>Offer valid: DEC 8-14, 2026.</p>
      <p>📞 Call ${dealElements.phone} to book with JVK Auto Service & Sales.</p>
      <p>
        MUST MENTION THIS AD TO RECEIVE DISCOUNT.<br>
        One discount per vehicle. Cannot be combined.<br>
        Visual checks only; diagnostic testing extra.
      </p>
    `,
    'deal-modal-image-src': 'assets/specials/2026/winter/christmas-special-q75.webp',
    'deal-modal-image-alt': 'Save $25 on service of $200 or more. Plus a FREE battery test.',
    'bookFunc': () => {
      document.getElementById('Battery_service').checked = true;
    }
  },
  'free-safety-check': {
    'deal-modal-title': 'Free Safety Check',
    'deal-modal-body': `
      <p>
        Holiday visits and winter errands can mean more time behind the wheel.
        Make vehicle care part of your December plans.
        Schedule a free safety check at JVK Auto Service & Sales.
        Mention this ad to receive the offer.
        Valid December 1-31, 2026.
        Schedule your appointment with our team.
      </p>
    `,
    'deal-modal-image-src': 'assets/specials/2026/winter/free-safety-check-christmas-q75.webp',
    'deal-modal-image-alt': 'Schedule a free safety check at JVK Auto Service & Sales.'
  },
  '20-off-syn-oil-change': {
    'deal-modal-title': '$20 off a full synthetic oil change',
    'deal-modal-body': `
      <p>
        From everyday commutes to holiday visits, we appreciate being part of your journey.
        Thank you for choosing JVK.
        Save $20 on a full synthetic oil change at JVK Auto Service & Sales.
        Mention this ad to receive the offer.
        Valid November 1-30, 2026. Schedule your appointment with our team.
      </p>
    `,
    'deal-modal-image-src': 'assets/specials/2026/fall/syn-oil-change-q75.webp',
    'deal-modal-image-alt': '$20 off a full synthetic oil change',
    'bookFunc': () => {
      document.getElementById('Oil_change').checked = true;
    }
  },
  '10-off-oil-change': {
    'deal-modal-title': '$10 off conventional oil change',
    'deal-modal-body': `
      <p>🎄 Start your Christmas checklist with car care.</p>
      <p>Between shopping, visits and everyday driving, remember your next oil change.</p>

      <p>Save $10 on a conventional oil change.<br>
      Plus a FREE safety check.</p>

      <p>Offer valid: DEC 1-7, 2026.</p>

      <p>📞 Call ${dealElements.phone} to book with JVK Auto Service & Sales.</p>

      <p>MUST MENTION THIS AD TO RECEIVE DISCOUNT.<br>
      One discount per vehicle. Cannot be combined. Visual checks only; diagnostic testing extra.</p>
    `,
    'deal-modal-image-src': 'assets/specials/2026/winter/929075631_122194543022625711_2741174601700098153_n-q75.webp',
    'deal-modal-image-alt': '$10 off conventional oil change',
    'bookFunc': () => {
      document.getElementById('Oil_change').checked = true;
    }
  },
  '10-percent-off-service': {
    'deal-modal-title': '10% off service',
    'deal-modal-body': `
      <p>
        Season's greetings from everyone at JVK Auto Service & Sales.
        Thank you for including us in your vehicle-care routine.
        Receive 10% off service at JVK Auto Service & Sales.
        Mention this ad to receive the offer.
        Valid December 1-31, 2026.
        Schedule your appointment with our team.
      </p>
    `,
    'deal-modal-image-src': 'assets/specials/2026/winter/10-percent-off-service-q75.webp',
    'deal-modal-image-alt': '10% off service'
  },
  'holiday-giveback': {
    'deal-modal-title': 'Get 15% off qualifying repairs and maintenance of $100 or more, up to $200 off.',
    'deal-modal-body': `
      <p>🚗 Heading out to see family for the holidays? Let’s check the car before you pack it.</p>
      <p>Our free Holiday Road Trip Check covers your battery, tires, lights, and wipers, plus a washer fluid top-off. It’s by appointment, and there’s no purchase required.</p>
      <p>If you’re also due for service, get 15% off qualifying repairs and maintenance of $100 or more, up to $200 off, through December 31.</p>
      <p>${dealElements.contact} JVK Auto Service and Sales to book. 📍 ${dealElements.address}</p>
      <p>Minimum spend before taxes and fees. One discount per customer. Cannot be combined with other offers.</p>
    `,
    'deal-modal-image-src': 'assets/specials/2026/winter/holiday-giveback-q75.webp',
    'deal-modal-image-alt': 'Get 15% off qualifying repairs and maintenance of $100 or more, up to $200 off.'
  },
  'diehard-battery': {
    'deal-modal-title': 'Get up to $25 back with the purchase and installation of a qualifying DieHard battery!',
    'deal-modal-body': `
      <p>
        It's that time of year when the temperature drops and older car batteries start failing, but JVK Auto Service and Sales can help!
        Get up to $25 back with the purchase and installation of a qualifying DieHard battery, now through January 31, 2027.
      </p>
    `,
    'deal-modal-image-src': 'assets/specials/2026/fall/2026-11-01-q75.webp',
    'deal-modal-image-alt': 'Get up to $25 back with the purchase and installation of a qualifying DieHard battery!',
    'bookFunc': () => {
      document.getElementById('Battery_service').checked = true;
    }
  }
};
