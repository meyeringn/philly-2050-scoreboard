/* Anonymous visit counting with GoatCounter: no cookies, page path only.
   Never sends query strings, the language choice, or anything typed. */
window.goatcounter = { path: function () { return location.pathname; } };
