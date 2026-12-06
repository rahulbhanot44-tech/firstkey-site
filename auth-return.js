// Handles the page people land on after tapping a link in a MyFirstKey email (sign-up confirmation).
// Supabase has already confirmed the email by the time this page opens; this only explains what happened.
// It never keeps the sign-in tokens that arrive in the address: they are removed straight away.
(function () {
  var raw = (location.hash || '').replace(/^#/, '') + '&' + (location.search || '').replace(/^\?/, '');
  if (!/access_token|error|type=|token_hash|code=/.test(raw)) return;
  var p = {};
  raw.split('&').forEach(function (kv) { var i = kv.indexOf('='); if (i > 0) p[decodeURIComponent(kv.slice(0, i))] = decodeURIComponent(kv.slice(i + 1).replace(/\+/g, ' ')); });
  // Remove tokens from the address bar and history.
  try { history.replaceState(null, '', location.pathname); } catch (e) {}
  var onConfirmPage = /confirmed(\.html)?$/.test(location.pathname);
  if (!onConfirmPage) {
    // Landed on the home page (the default return address): send them to the explanation page.
    location.replace('confirmed.html' + (p.error ? '?error=' + encodeURIComponent(p.error_code || p.error) : ''));
    return;
  }
  if (p.error) {
    var t = document.getElementById('t'), b = document.getElementById('b');
    if (t) t.textContent = 'That link has expired or was already used';
    if (b) b.textContent = 'Try signing in to the MyFirstKey app first — your email may already be confirmed. If the app says it isn’t, sign up again with the same email to get a new link.';
  }
})();
