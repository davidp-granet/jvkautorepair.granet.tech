// Nav menu code

const toggle = document.querySelector('[data-nav-toggle]');
const links = document.querySelector('[data-nav-links]');
if (toggle && links) {
  toggle.addEventListener('click', event => {
    event.stopPropagation();
    const open = links.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });
}

// Clicking anywhere closes the nav menu.
document.addEventListener('click', event => {
  const navMenu = document.querySelector('.nav-links.is-open');
  if (!navMenu) {
    return;
  }

  for (
    let /** @type {HTMLElement} */ element = event.target;
    element !== document.body;
    element = element.parentElement
  ) {
    if (event.target === navMenu) {
      return;
    }
  }

  links.classList.remove('is-open');
  toggle.setAttribute('aria-expanded', false);
});

// End Nav menu code

// Deal modal

const dealModal = document.querySelector('[data-deal-modal]');
const dealModalOpeners = document.querySelectorAll('[deal-modal-open]');
const dealModalClosers = document.querySelectorAll('[deal-modal-close]');
let dealModalLastFocus = null;

function openDealModal() {
  if (!dealModal) return;
  dealModalLastFocus = document.activeElement;
  dealModal.classList.add('is-open');
  dealModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  const dialog = dealModal.querySelector('.deal-modal-dialog');
  if (dialog) dialog.focus();
}

function closeDealModal() {
  const dealImg = document.getElementById('deal-modal-img');
  dealImg.setAttribute('src', '');

  if (!dealModal) return;
  dealModal.classList.remove('is-open');
  dealModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');

  if (dealModalLastFocus && typeof dealModalLastFocus.focus === 'function') {
    dealModalLastFocus.focus();
  }
}

dealModalOpeners.forEach(openerEl => {
  openerEl.addEventListener('click', event => {
    event.preventDefault();

    if (links && links.classList.contains('is-open')) {
      links.classList.remove('is-open');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
    }

    const currentDeal = deals[openerEl.getAttribute('deal-modal-open')];

    if (currentDeal) {
      document.getElementById('deal-modal-title').textContent = currentDeal['deal-modal-title'];
      document.getElementById('deal-modal-body').innerHTML = currentDeal['deal-modal-body'];
      const dealImg = document.getElementById('deal-modal-img');
      dealImg.setAttribute('src', currentDeal['deal-modal-image-src']);
      dealImg.setAttribute('alt', currentDeal['deal-modal-image-alt']);

      const bookBtn = document.getElementById('deal-modal-book-btn');
      if (currentDeal['bookFunc']) {
        bookBtn.onclick = currentDeal['bookFunc'];
      } else {
        bookBtn.onclick = null;
      }
    }

    openDealModal();
    document.querySelector('.deal-modal .custom-scrollbar').scrollTo(0, 0);
  });
});

dealModalClosers.forEach((closer) => closer.addEventListener('click', closeDealModal));
dealModalClosers.forEach((closer) => closer.addEventListener('keydown', event => {
  if ((event.key === 'Enter' || event.key === ' ') && dealModal && dealModal.classList.contains('is-open')) {
    event.preventDefault();
    closeDealModal();
  }
}));

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && dealModal && dealModal.classList.contains('is-open')) {
    closeDealModal();
  }
});

document.addEventListener('click', event => {
  const navMenu = document.querySelector('.nav-links.is-open');
  if (navMenu) {
    /** @type {HTMLElement} */
    let element;
    for (element = event.target; element !== document.body; element = element.parentElement) {
      if (event.target === navMenu) {
        return;
      }
    }

    links.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', false);
  }
});

// End Deal modal

const topLinks = document.querySelectorAll('a[href="/"]');
topLinks.forEach(elem => {
  elem.addEventListener('click', event => {
    event.preventDefault();
    scroll(0, 0);
    history.replaceState(null, null, new URL(location.pathname, location.origin).toString());
  });
});

// Expiration Logic

/**
 * Searches for elements that have the `expires` attribute, checks the date of expiration, and removes the element if it's expired.
 * The attribute should look like this `<div expires="2027/01/31"></div>` and can be put on any element.
 * The date should be in the format year/month/day
 * '23:59:59' is appended to the date because we don't want the deal to be hidden on the last day that it's valid.
 * This function is run once when the page first loads.
 */
function removeExpiredElements() {
  const now = new Date();
  document.querySelectorAll('[expires]').forEach(el => {
    const expires = new Date(el.getAttribute('expires') + ' 23:59:59').getTime();
    if (!isNaN(expires) && expires < now) {
      el.remove();
    }
  });
}

removeExpiredElements();

// Drop off date and time

const daysOfTheWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/**
 * @param {Date} date A date object
 * @returns {string} The day of the week or an empty string if invalid
 */
function getDayOfWeek(date) {
  const day = date.getDay();
  return isNaN(day) ? '' : daysOfTheWeek[day];
}

/** @type {HTMLInputElement} */
const dropOffDate = document.getElementById('dropOffDate');

/** @type {HTMLSelectElement} */
const dropOffTime = document.getElementById('dropOffTime');

/** @type {HTMLElement} */
const putDayOfWeekInClassEl = document.getElementById('putDayOfWeekInClass');


/**
 * When the drop off date is changed, this function handles updated the dropOffTime combobox.
 *
 * For days of the week that aren't Sunday or invalid, CSS handles which times should be shown.
 *
 * @param {Event} event
 */
function dropOffDateChange(event) {

  const dayOfWeek = getDayOfWeek(new Date(dropOffDate.value + ' 00:00:00'));

  if (dayOfWeek === '') { // Disable if invalid
    dropOffTime.disabled = true;
    dropOffTime.value = '';
  } else if (dayOfWeek === 'Sunday') { // Disable if Sunday
    dropOffTime.disabled = true;
    dropOffTime.value = 'closed';
  } else { // Enable and clear value
    dropOffTime.disabled = false;
    dropOffTime.value = '';
  }

  // Setting the class of this element to the day of the week,
  // lets certain css selectors know which options to show.
  // @see style selectors that have #dropOffTime
  putDayOfWeekInClassEl.setAttribute('class', dayOfWeek);
}

// Running this on initialization disables the dropOffTime field because the date is empty
dropOffDateChange();

// End of Drop off date and time code

// Contact form

const ENDPOINT =
  "https://mercury.granet.tech/api/intake/public/845cd9c0f5c5b6d904ff09a8c9a4289e/";

const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');
const submitButton = form.querySelector('button[type="submit"]');

function showStatus(message, state = "") {
  status.textContent = message;
  status.dataset.state = state;
}

function setSubmitting(isSubmitting) {
  submitButton.disabled = isSubmitting;
  submitButton.textContent = isSubmitting
    ? "Sending..."
    : "Send request";
}

/**
 * Trims a passed in string, converts into a string if it isn't one already.
 *
 * @param {*} value
 * @returns {string} Returns a trimmed string
 */
function clean(value) {
  return String(value || "").trim();
}

/**
 * Cleans the value and if it's not empty, appends a space to the end.
 *
 * @param {*} value
 * @returns {string} Returns a string with a space appended if it's not empty
 */
function append(value) {
  const cleanedValue = clean(value);
  if (cleanedValue === '') {
    return '';
  } else {
    return cleanedValue + ' ';
  }
}

function getFormFields() {
  return Object.fromEntries(new FormData(form))
}

function buildPayload() {
  const fields = getFormFields();

  return {
    // A unique ID lets the server distinguish one submission from another.
    submission_request_id: crypto.randomUUID(),

    name: clean(fields.name),
    email: clean(fields.email),
    phone: clean(fields.phone),
    message: buildMessage(fields),

    // These are also present in the original form.
    website: clean(fields.website),
    challenge_response: clean(fields.challenge_response)
  };
}

/**
 * @typedef {{
 *    [k: string]: FormDataEntryValue;
 * }} Field
 *
 * @param {Field} fields
 * @returns {string}
 */
function buildMessage(fields) {
  const customerInfo = '\n' +
    'Contact form submission from ' + clean(fields.name) + '\n' +
    'Name: ' + clean(fields.name) + '\n' +
    'Email: ' + clean(fields.email) + '\n' +
    'Phone: ' + clean(fields.phone) + '\n';

  let checkedItems = '';
  for (const element in fields) {
    if (fields[element] === 'on') {
      checkedItems += '[x] ' + element.replaceAll('_', ' ') + '\n';
    }
  }

  if (checkedItems) {
    checkedItems = 'Services:\n' + checkedItems;
  }

  let dropOffTime = '';
  if (fields.dropOffTime) {
    dropOffTime =  ', ' + fields.dropOffTime;
  }

  let dropOffDate = '';
  if (clean(fields.dropOffDate)) { // Clean this field just in case, never know how other browsers implement this.
    const dropOffDateObj = new Date(fields.dropOffDate + ' 00:00:00');

    let dropOffDayOfWeek = getDayOfWeek(dropOffDateObj);
    if (dropOffDayOfWeek) {
      dropOffDayOfWeek = dropOffDayOfWeek + ', ';
    }

    dropOffDate = 'Preferred drop off time:\n' +
      dropOffDayOfWeek +
      dropOffDateObj.toLocaleDateString() +
      dropOffTime + '\n';
  } else {
    dropOffDate = 'Preferred drop off time not specified.\n'
  }

  let dropOffCar = '';
  if (fields.dropOffCar) {
    dropOffCar = '[x] ' + fields.dropOffCar + '\n';
  }

  let vehicleInfo = clean(
    append(fields.car_color) +
    append(fields.car_year) +
    append(fields.car_make_and_model)
  );

  if (vehicleInfo) {
    vehicleInfo = 'Vehicle: ' + vehicleInfo + '\n';
  }

  const message = 'Message:\n' + clean(fields.message) + '\n';

  let promoCode = '';
  if (clean(fields.subject)) {
    promoCode = 'Promo Code: ' + clean(fields.subject) + '\n';
  }

  return '```' +
    customerInfo +
    checkedItems +
    dropOffDate +
    dropOffCar +
    vehicleInfo +
    message +
    promoCode +
    '```';
}

function validate(payload) {
  if (payload.name < 2) {
    return "Please enter your name.";
  }

  if (!payload.email && !payload.phone) {
    return "Please provide an email address or phone number.";
  }

  if (
    payload.email &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)
  ) {
    return "Please enter a valid email address.";
  }

  if (payload.message.length < 10) {
    return "Please tell us a little more about what you need.";
  }

  return "";
}

function testBuildMessage() {
  console.log(buildMessage(Object.fromEntries(new FormData(form))));
}

form.addEventListener("submit", async (event) => {
  // Stop the browser from doing a normal form POST / page navigation.
  event.preventDefault();

  const payload = buildPayload();
  const validationError = validate(payload);

  if (validationError) {
    showStatus(validationError, "error");
    return;
  }

  setSubmitting(true);
  showStatus("Sending your request...");

  try {
    // Send the form data to Mercury as JSON.
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload),
      credentials: "omit"
    });

    let result = null;

    try {
      result = await response.json();
    } catch {
      // Leave result as null if the response body is not JSON.
    }

    if (!response.ok) {
      const message =
        result?.error ||
        "The request could not be submitted. Please review it and try again.";

      showStatus(message, "error");
      return;
    }

    // The original code expects Mercury to accept the request with HTTP 202
    // and return { ok: true, receipt_id: "..." }.
    if (
      response.status !== 202 ||
      result?.ok !== true ||
      typeof result?.receipt_id !== "string" ||
      !result.receipt_id
    ) {
      showStatus(
        "The server responded, but the response could not be verified.",
        "error"
      );
      return;
    }

    // Success: clear the form and remain on this page.
    form.reset();
    showStatus("Request received. We will follow up shortly.", "success");
    window.location.replace('./thanks');
  } catch (error) {
    // fetch() reaches this block for network/CORS/connectivity failures.
    showStatus(
      "The connection was interrupted. Please try again.",
      "error"
    );
  } finally {
    setSubmitting(false);
  }
});
