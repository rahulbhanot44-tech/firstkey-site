// The page people land on after tapping a link in a MyFirstKey email.
// Supabase has already done the work (confirmed the email, etc.) before this page opens; this only explains it.
// Sign-in tokens that arrive in the address are removed straight away and never stored.
(function () {
  var raw = (location.hash || '').replace(/^#/, '') + '&' + (location.search || '').replace(/^\?/, '');
  if (!/access_token|error|type=|token_hash|code=/.test(raw)) return;
  var p = {};
  raw.split('&').forEach(function (kv) { var i = kv.indexOf('='); if (i > 0) p[decodeURIComponent(kv.slice(0, i))] = decodeURIComponent(kv.slice(i + 1).replace(/\+/g, ' ')); });
  try { history.replaceState(null, '', location.pathname); } catch (e) {}
  var kind = p.error ? 'error' : (p.type || 'signup');
  if (!/confirmed(\.html)?$/.test(location.pathname)) {
    location.replace('confirmed.html?type=' + encodeURIComponent(kind));
    return;
  }
  var text = {
    signup: ['Your email is confirmed', 'Open the MyFirstKey app and sign in with your email and password.'],
    email: ['Your email is confirmed', 'Open the MyFirstKey app and sign in with your email and password.'],
    email_change: ['Your new email is confirmed', 'Use your new email address the next time you sign in to MyFirstKey.'],
    recovery: ['Reset your password in the app', 'Open MyFirstKey, tap "Forgot password?" and we’ll email you a 6-digit code to enter there.'],
    magiclink: ['Open the MyFirstKey app', 'Sign in with your email and password in the app.'],
    invite: ['Open the MyFirstKey app', 'Get the app, then sign up with this email address.'],
    error: ['That link has expired or was already used', 'Try signing in to the MyFirstKey app first — your email may already be confirmed. If it says it isn’t, tap "Send a new confirmation email".'],
  }[kind] || null;
  if (!text) return;
  var t = document.getElementById('t'), b = document.getElementById('b');
  if (t) t.textContent = text[0];
  if (b) b.textContent = text[1];
  document.title = text[0] + ' · MyFirstKey';
})();
