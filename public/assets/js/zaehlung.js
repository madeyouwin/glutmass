// Zählt den Seitenaufruf als anonyme Summe: Seite, Herkunft (nur die Domain) und Geräteart.
// Keine Cookies, nichts wird auf dem Gerät gespeichert. Gezählt wird auf sommer-schreibt.de
// (ebenfalls Marcs Projekt), damit alle Seiten eine gemeinsame Übersicht haben.
(function () {
  try {
    if (!navigator.sendBeacon || navigator.webdriver) return;
    var herkunft = "";
    try {
      var r = new URL(document.referrer);
      if (r.hostname !== location.hostname) herkunft = r.hostname;
    } catch (e) {}
    var breite = Math.min(screen.width || 9999, window.innerWidth || 9999);
    navigator.sendBeacon("https://www.sommer-schreibt.de/api/zaehlen", JSON.stringify({
      p: location.pathname,
      r: herkunft,
      g: breite < 760 ? "handy" : breite < 1100 ? "tablet" : "computer"
    }));
  } catch (e) {}
})();