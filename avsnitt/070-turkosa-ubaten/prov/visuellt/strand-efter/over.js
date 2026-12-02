// Prov ur granskning-visuellt.md (förslag 3): klarare blå himmel, diset bara närmast horisonten, så att tornet och 3-2-1 står mot blått, inte mot grått.
const st = document.querySelectorAll('#himmel stop');
[['0', '#4FA6F2'], ['.6', '#93CCFF'], ['.86', '#CDE7FF'], ['1', '#FFE6CF']].forEach(([o, c], i) => { st[i] ? (st[i].setAttribute('offset', o), st[i].setAttribute('stop-color', c)) : document.getElementById('himmel').insertAdjacentHTML('beforeend', `<stop offset="${o}" stop-color="${c}"/>`); });
