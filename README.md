# Pinnacle Electric website

Static site (plain HTML/CSS/JS) hosted on GitHub Pages.

## Updating contact details

Edit **`config.js`** — it controls every Call / Text button and the phone / service area text across the site:

```js
window.SITE_CONFIG = {
  PHONE_DISPLAY: "",   // how the number is shown, e.g. "(area code) 123-4567"
  PHONE_E164: "",      // digits for tap-to-call/text, e.g. "+1" + area code + number
  SERVICE_AREA: "",    // e.g. "Serving <city> and surrounding areas"
  HOURS: ""            // optional; hidden while empty
};
```

While `PHONE_E164` is empty, the Call and Text buttons stay visible but show a "Phone number coming soon" message instead of dialing.
