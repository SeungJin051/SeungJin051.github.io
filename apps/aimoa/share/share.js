(function () {
  var SAFE_ID_RE = /^[A-Za-z0-9_-]{1,80}$/;
  var openBtn = document.getElementById('openAppBtn');
  var storeBtn = document.getElementById('storeBtn');
  var hintEl = document.getElementById('installHint');

  if (!openBtn) return;

  var baseScheme = openBtn.getAttribute('data-deep-link-base') || 'aimoa://';
  var needsId = openBtn.getAttribute('data-needs-id') === 'true';
  var deepLink = baseScheme;

  if (needsId) {
    var params = new URLSearchParams(window.location.search);
    var rawId = (params.get('id') || '').trim();
    if (SAFE_ID_RE.test(rawId)) {
      deepLink = baseScheme + encodeURIComponent(rawId);
    } else {
      deepLink = 'aimoa://';
    }
  }

  openBtn.setAttribute('href', deepLink);

  openBtn.addEventListener('click', function () {
    var timer = setTimeout(function () {
      if (document.visibilityState === 'visible') {
        if (storeBtn) {
          storeBtn.classList.add('is-highlighted');
        }
        if (hintEl) {
          hintEl.textContent = '앱이 설치되어 있지 않다면 아래 App Store 버튼으로 무료 설치해 보세요.';
        }
      }
    }, 1500);

    var clearOnHide = function () {
      if (document.visibilityState === 'hidden') {
        clearTimeout(timer);
        document.removeEventListener('visibilitychange', clearOnHide);
      }
    };
    document.addEventListener('visibilitychange', clearOnHide);
  });
})();
