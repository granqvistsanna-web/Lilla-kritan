// Prov ur granskning-visuellt.md (förslag 1): djupare vatten bakom ubåten, varmare och högre korallmitt, ubåten på vänstra tredjedelen.
// Laddas efter kit.js och ändrar bara i webbläsaren; scenerna är orörda.
UR.x = 760; UR.y = 500;                                            // var 900, 440: ubåten mitt i tomt vatten
REV_BAK.forEach(r => { r[3] *= 1.7; });                            // mittens koraller större, så att de når upp bakom ubåtens nederdel
REV_BAK.push(['korall-orange', 160, 992, 1.0, 6], ['hjarnkorall', 1080, 996, .85, 7], ['korall-rosa', 1800, 992, 1.05, 8]);
document.querySelector('#dis-rev feFlood').setAttribute('flood-opacity', '.2');   // var .38: korallerna i mitten blir varma, inte blågrå
document.getElementById('defs').insertAdjacentHTML('beforeend', `<linearGradient id="djupt" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="960">
  <stop offset="0" stop-color="#FFFFFF"/><stop offset=".22" stop-color="#D3E2F5"/><stop offset=".6" stop-color="#9DBBE2"/><stop offset="1" stop-color="#86A8DA"/></linearGradient>`);
const _revBak = revBak;
revBak = function (t, o = {}) {
  _revBak(t, o);
  const e = ra(P(), 'djupt', `<rect x="-300" y="-300" width="2520" height="1258" fill="url(#djupt)" style="mix-blend-mode:multiply"/>`);
  const ljus = HJ.get('revljus#1'); if (ljus) P().insertBefore(e.g, ljus.g);   // under strålarna och korallerna, över plattan
};
