/* Chatterbox — profils enfants (Selman, Jandal) : grands débutants, tout est guidé en français.
   Chaque thème : 1) la mascotte dit le mot anglais, l'enfant répète au micro ;
                  2) jeu « Trouve le bon dessin » (on touche l'image, pas besoin du micro).
   Jour d'anniversaire : bandeau, confettis et thème spécial « Happy birthday ». */
'use strict';
(function () {
  const KIDS = {
    selman: { name: 'Selman', say: 'Sèlmène', birth: '2017-01-31', level: 2 },
    jandal: { name: 'Jandal', say: 'Gêne-d\'elle', birth: '2019-12-31', level: 1 },
  };
  const NUM = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
  const NUM_FR = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze'];
  const THEMES = [
    { id: 'hello', title: 'Bonjour !', fr: 'à dire bonjour et merci', pic: '👋', color: 'var(--orange)', items: [
      { en: 'Hello', fr: 'Bonjour', pic: '👋', alt: ['hallo', 'hullo'] }, { en: 'Goodbye', fr: 'Au revoir', pic: '🙋', alt: ['good bye', 'bye'] },
      { en: 'Please', fr: 'S\'il te plaît', pic: '🙏' }, { en: 'Thank you', fr: 'Merci', pic: '😊', alt: ['thanks', 'thank'] },
      { en: 'Yes', fr: 'Oui', pic: '👍', alt: ['yeah'] }, { en: 'No', fr: 'Non', pic: '👎', alt: ['know', 'now'] },
      { en: 'Sorry', fr: 'Pardon', pic: '😔' }, { en: 'Good morning', fr: 'Bonjour (le matin)', pic: '🌞', lvl: 2 },
      { en: 'My name is', fr: 'Je m\'appelle', pic: '🙂', lvl: 2, alt: ['name'] } ] },
    { id: 'colours', title: 'Les couleurs', fr: 'les couleurs', pic: '🎨', color: 'var(--violet)', items: [
      { en: 'Red', fr: 'Rouge', pic: '🔴', alt: ['read', 'rid'] }, { en: 'Blue', fr: 'Bleu', pic: '🔵', alt: ['blew'] }, { en: 'Green', fr: 'Vert', pic: '🟢' },
      { en: 'Yellow', fr: 'Jaune', pic: '🟡' }, { en: 'Orange', fr: 'Orange', pic: '🟠' }, { en: 'Purple', fr: 'Violet', pic: '🟣' },
      { en: 'Black', fr: 'Noir', pic: '⚫' }, { en: 'White', fr: 'Blanc', pic: '⚪', alt: ['wait', 'why'] }, { en: 'Pink', fr: 'Rose', pic: '🩷' }, { en: 'Brown', fr: 'Marron', pic: '🟤' } ] },
    { id: 'animals', title: 'Les animaux', fr: 'les animaux', pic: '🐶', color: 'var(--mint)', items: [
      { en: 'Dog', fr: 'Chien', pic: '🐶', alt: ['dug', 'dock'] }, { en: 'Cat', fr: 'Chat', pic: '🐱', alt: ['cut', 'cap'] }, { en: 'Bird', fr: 'Oiseau', pic: '🐦', alt: ['bud', 'bed'] },
      { en: 'Fish', fr: 'Poisson', pic: '🐟' }, { en: 'Horse', fr: 'Cheval', pic: '🐴', alt: ['house', 'hose'] }, { en: 'Cow', fr: 'Vache', pic: '🐮' },
      { en: 'Lion', fr: 'Lion', pic: '🦁' }, { en: 'Rabbit', fr: 'Lapin', pic: '🐰' }, { en: 'Elephant', fr: 'Éléphant', pic: '🐘' }, { en: 'Monkey', fr: 'Singe', pic: '🐵' } ] },
    { id: 'numbers', title: 'Les chiffres', fr: 'à compter jusqu\'à dix', pic: '🔢', color: 'var(--blue)',
      items: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => ({ en: NUM[n][0].toUpperCase() + NUM[n].slice(1), fr: NUM_FR[n], pic: String(n), alt: [String(n)], digit: true })) },
    { id: 'family', title: 'La famille', fr: 'la famille', pic: '👨‍👩‍👦', color: 'var(--coral)', items: [
      { en: 'Mum', fr: 'Maman', pic: '👩', alt: ['mom', 'mam', 'mummy'] }, { en: 'Dad', fr: 'Papa', pic: '👨', alt: ['daddy', 'dead', 'that'] },
      { en: 'Brother', fr: 'Frère', pic: '👦' }, { en: 'Sister', fr: 'Sœur', pic: '👧' }, { en: 'Baby', fr: 'Bébé', pic: '👶' },
      { en: 'Grandma', fr: 'Mamie', pic: '👵', alt: ['grandmother', 'granny'] }, { en: 'Grandpa', fr: 'Papy', pic: '👴', alt: ['grandfather'] }, { en: 'Friend', fr: 'Ami', pic: '🧑‍🤝‍🧑' } ] },
    { id: 'food', title: 'À table !', fr: 'la nourriture', pic: '🍎', color: '#e2557a', items: [
      { en: 'Apple', fr: 'Pomme', pic: '🍎' }, { en: 'Banana', fr: 'Banane', pic: '🍌' }, { en: 'Bread', fr: 'Pain', pic: '🍞', alt: ['bred', 'red'] },
      { en: 'Milk', fr: 'Lait', pic: '🥛' }, { en: 'Water', fr: 'Eau', pic: '💧', alt: ['what', 'waiter'] }, { en: 'Cake', fr: 'Gâteau', pic: '🍰', alt: ['kate', 'cape'] },
      { en: 'Pizza', fr: 'Pizza', pic: '🍕' }, { en: 'Cheese', fr: 'Fromage', pic: '🧀' }, { en: 'Egg', fr: 'Œuf', pic: '🥚' }, { en: 'Chocolate', fr: 'Chocolat', pic: '🍫' } ] },
    { id: 'body', title: 'Mon corps', fr: 'les parties du corps', pic: '✋', color: '#f2a03d', items: [
      { en: 'Eyes', fr: 'Les yeux', pic: '👀', alt: ['eye', 'ice', 'is'] }, { en: 'Ears', fr: 'Les oreilles', pic: '👂', alt: ['ear', 'years', 'here'] }, { en: 'Nose', fr: 'Le nez', pic: '👃', alt: ['knows', 'no'] },
      { en: 'Mouth', fr: 'La bouche', pic: '👄', alt: ['mouse', 'mount'] }, { en: 'Hand', fr: 'La main', pic: '✋', alt: ['and', 'hunt'] }, { en: 'Foot', fr: 'Le pied', pic: '🦶', alt: ['food', 'put'] },
      { en: 'Arm', fr: 'Le bras', pic: '💪', alt: ['um', 'arms'] }, { en: 'Leg', fr: 'La jambe', pic: '🦵', alt: ['lag', 'legs'] } ] },
    { id: 'sentences', title: 'Petites phrases', fr: 'à dire de petites phrases', pic: '💬', color: '#5b8def', minLevel: 2, items: [
      { en: 'I like football', fr: 'J\'aime le foot', pic: '⚽' }, { en: 'I have a dog', fr: 'J\'ai un chien', pic: '🐶' },
      { en: 'It is red', fr: 'C\'est rouge', pic: '🔴' }, { en: 'I am happy', fr: 'Je suis content', pic: '😄' },
      { en: 'I love my dad', fr: 'J\'aime mon papa', pic: '❤️' }, { en: 'Can I have water please', fr: 'Je peux avoir de l\'eau, s\'il te plaît ?', pic: '💧' } ] },
  ];
  function bdayTheme(kid, age) {
    return { id: 'bday', title: 'Happy birthday !', fr: 'les mots de ton anniversaire', pic: '🎂', color: 'linear-gradient(135deg,#ffd84d,#ff6b4a)', bday: true, items: [
      { en: 'Happy birthday', fr: 'Joyeux anniversaire', pic: '🎉', alt: ['birthday'] }, { en: 'Cake', fr: 'Gâteau', pic: '🎂', alt: ['kate', 'cape'] },
      { en: 'Candles', fr: 'Bougies', pic: '🕯️', alt: ['candle'] }, { en: 'Present', fr: 'Cadeau', pic: '🎁', alt: ['presents', 'pleasant'] },
      { en: 'Balloon', fr: 'Ballon', pic: '🎈', alt: ['balloons'] }, { en: 'Party', fr: 'Fête', pic: '🥳', alt: ['parti'] },
      { en: NUM[age][0].toUpperCase() + NUM[age].slice(1), fr: NUM_FR[age] + ' (ton âge !)', pic: String(age), alt: [String(age)], digit: true } ] };
  }

  /* ---------- profil, âge, anniversaire ---------- */
  const profile = () => LS('chatterbox.profile') || 'khalid';
  const kid = () => KIDS[profile()] || null;
  function ageOn(k, d = new Date()) { const b = new Date(k.birth + 'T12:00:00'); let a = d.getFullYear() - b.getFullYear(); if (d.getMonth() < b.getMonth() || (d.getMonth() === b.getMonth() && d.getDate() < b.getDate())) a--; return a; }
  function isBday(k, d = new Date()) { const b = new Date(k.birth + 'T12:00:00'); return d.getMonth() === b.getMonth() && d.getDate() === b.getDate(); }
  const keyOf = (id) => 'chatterbox.kid.' + id;
  function kstats(id) { try { return Object.assign({ stars: 0, days: [], words: {} }, JSON.parse(LS(keyOf(id)) || '{}')); } catch (e) { return { stars: 0, days: [], words: {} }; } }
  function ksave(id, s) { LS(keyOf(id), JSON.stringify(s)); }

  /* ---------- accueil ---------- */
  let bdayShown = '';
  function home() {
    const p = profile();
    document.querySelectorAll('.chip[data-p]').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.p === p)));
    // bandeau d'anniversaire (visible aussi sur le profil de Khalid)
    const today = Object.entries(KIDS).find(([, k]) => isBday(k));
    const band = $('#bday');
    if (today) {
      const [id, k] = today; const age = ageOn(k);
      band.hidden = false;
      $('#bdayText').textContent = p === id ? 'Joyeux anniversaire ' + k.name + ' ! ' + age + ' ans aujourd\'hui 🎉' : 'Aujourd\'hui, c\'est l\'anniversaire de ' + k.name + ' (' + age + ' ans) ! 🎂';
      band.onclick = () => { LS('chatterbox.profile', id); renderHome(); };
      if (bdayShown !== id + p) { bdayShown = id + p; if (p === id) setTimeout(confetti, 300); }
    } else band.hidden = true;
    const k = KIDS[p];
    if (!k) return false;
    const st = kstats(p);
    $('#stars').textContent = st.stars; $('#streak').textContent = streakOf(st.days);
    $('#keyband').hidden = true; $('#badgePanel').hidden = true; $('#faultPanel').hidden = true;
    $('#heroImg').src = 'img/wave.webp';
    $('#hello').textContent = 'Hello ' + k.name + '!';
    $('#helloSub').textContent = isBday(k) ? 'C\'est ton anniversaire ! Joue au jeu spécial 🎂' : 'Choisis un jeu pour apprendre l\'anglais !';
    const cards = $('#cards'); cards.textContent = '';
    const list = (isBday(k) ? [bdayTheme(k, ageOn(k))] : []).concat(THEMES.filter((t) => !t.minLevel || k.level >= t.minLevel));
    list.forEach((t) => {
      const b = document.createElement('button'); b.className = 'card' + (t.bday ? ' wide' : ''); b.style.background = t.color;
      const ti = document.createElement('b'); ti.textContent = t.title;
      const known = t.items.filter((it) => st.words[it.en]).length;
      const s = document.createElement('span'); s.textContent = known ? known + ' / ' + t.items.length + ' mots appris' : 'Nouveau !';
      const pic = document.createElement('span'); pic.className = 'pic'; pic.textContent = t.pic;
      b.append(ti, s, pic); b.onclick = () => startTheme(t); cards.appendChild(b);
    });
    const wl = $('#kidWordList'); wl.textContent = '';
    const words = Object.keys(st.words);
    $('#kidWords').hidden = false;
    if (!words.length) { const m = document.createElement('p'); m.className = 'muted'; m.textContent = 'Les mots que tu apprends apparaîtront ici.'; wl.appendChild(m); }
    words.slice(-40).forEach((w) => { const e = document.createElement('span'); e.className = 'badge'; e.textContent = w; wl.appendChild(e); });
    return true;
  }

  /* ---------- leçon ---------- */
  const PRAISE_FR = ['Bravo !', 'Super !', 'Génial !', 'Trop fort !', 'Excellent !'];
  const norm = (t) => t.toLowerCase().replace(/[^a-z0-9' ]/g, ' ').replace(/\s+/g, ' ').trim();
  function lev(a, b) { const m = a.length, n = b.length; const d = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]); for (let j = 1; j <= n; j++) d[0][j] = j; for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[m][n]; }
  function heard(said, item, lenient) {
    const s = norm(said); if (!s) return false;
    const targets = [item.en, ...(item.alt || [])].map(norm);
    if (targets.some((t) => (' ' + s + ' ').includes(' ' + t + ' '))) return true;
    const sw = s.split(' '), tw = norm(item.en).split(' ');
    if (tw.length > 1) return tw.filter((w) => sw.includes(w)).length / tw.length >= 0.6;
    const t = tw[0];
    return sw.some((w) => (t.length >= 4 ? lev(w, t) <= (lenient ? 2 : 1) : lenient && t.length === 3 && lev(w, t) <= 1));
  }
  const shuffle = (a) => a.map((x) => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);

  async function startTheme(theme) {
    const k = kid(); if (!k) return;
    const count = k.level === 1 ? 4 : 8;
    let pool = theme.items.filter((it) => !it.lvl || it.lvl <= k.level);
    if (k.level === 1 && !theme.bday) { const easy = pool.filter((it) => it.digit || (!/ /.test(it.en) && it.en.length <= 6)); if (easy.length >= 4) pool = easy; }
    const items = theme.bday || theme.id === 'numbers' ? pool.slice(0, theme.bday ? pool.length : (k.level === 1 ? 5 : 10)) : shuffle(pool).slice(0, count);
    S.kid = { theme, items, i: 0, phase: 'learn', tries: 0, earned: 0, good: 0, quiz: [], qi: 0, k };
    S.scen = { title: theme.title, icon: theme.pic }; S.running = true; S.paused = false; S.busy = false; S.expect = null; S.done = 0;
    const st = kstats(profile()); if (!st.days.includes(new Date().toISOString().slice(0, 10))) st.days.push(new Date().toISOString().slice(0, 10)); ksave(profile(), st);
    document.body.classList.add('in-stage'); $('#home').hidden = true; $('#stage').hidden = false;
    $('#fix').hidden = true; $('#rep').hidden = true; $('#warn').hidden = true; $('#typebar').hidden = true; $('#kbdBtn').style.visibility = 'hidden';
    $('#brain').textContent = '🧒 ' + k.name; $('#stars2').textContent = st.stars; $('#you').textContent = '';
    $('#scenPill').textContent = theme.pic + ' ' + theme.title;
    setupRec();
    Mascot.pose = null; Mascot.set(theme.bday ? 'cheer' : 'wave'); if (theme.bday) confetti(); await wait(500);
    if (theme.bday) await speakParts([{ text: 'Happy birthday,', lang: 'en', rate: 0.85 }, { text: k.say + ' !', lang: 'fr', show: k.name + '!' }, { text: 'Joyeux anniversaire ' + k.say + ' ! Tu as ' + ageOn(k) + ' ans aujourd\'hui. On apprend les mots de la fête ?', lang: 'fr' }]);
    else await speakParts([{ text: 'Coucou ' + k.say + ' ! Aujourd\'hui, on apprend ' + theme.fr + '. Écoute bien, puis répète après moi.', lang: 'fr' }]);
    await showItem();
  }

  function card(item) {
    $('#kidcard').hidden = false; $('#choices').hidden = true;
    $('#kPic').textContent = item.pic; $('#kPic').style.fontWeight = item.digit ? '700' : ''; $('#kPic').style.color = item.digit ? 'var(--blue)' : '';
    $('#kEn').textContent = item.en; $('#kFr').textContent = item.fr;
  }
  async function showItem(again) {
    const K = S.kid; if (!K || !S.running) return;
    const item = K.items[K.i]; K.tries = 0; card(item);
    $('#kNext').hidden = false; $('#you').textContent = '';
    const intro = again ? [] : [{ text: K.k.level === 1 || K.i < 2 ? 'Écoute :' : 'Et maintenant :', lang: 'fr' }];
    await speakParts(intro.concat([{ text: item.en + '.', lang: 'en', rate: K.k.level === 1 ? 0.65 : 0.8 }, { text: 'Ça veut dire : ' + item.fr.replace(/ \(.*\)$/, '') + '. À toi, répète !', lang: 'fr' }]), item.en + ' = ' + item.fr);
    listen();
  }
  async function nextItem() {
    const K = S.kid; if (!K) return;
    K.i++;
    if (K.i < K.items.length) { await showItem(); return; }
    await startQuiz();
  }
  function learned(item) { const st = kstats(profile()); st.words[item.en] = (st.words[item.en] || 0) + 1; ksave(profile(), st); }
  function kgain(n) {
    const st = kstats(profile()); st.stars += n; ksave(profile(), st); S.kid.earned += n; $('#stars2').textContent = st.stars;
    const g = document.createElement('div'); g.className = 'gain'; g.textContent = '+' + n + ' ⭐'; $('#area').appendChild(g); setTimeout(() => g.remove(), 1500);
  }

  async function onSpeech(text) {
    const K = S.kid; if (!K) return;
    if (K.phase !== 'learn') return;
    const item = K.items[K.i];
    if (heard(text, item, K.k.level === 1)) {
      K.good++; learned(item); Mascot.set('clap'); kgain(2); await wait(700);
      await speakParts([{ text: PRAISE_FR[Math.floor(Math.random() * PRAISE_FR.length)], lang: 'fr' }, { text: item.en + '!', lang: 'en', rate: 0.85 }]);
      await nextItem(); return;
    }
    K.tries++;
    if (K.tries >= (K.k.level === 1 ? 1 : 2)) { Mascot.set('thumbs'); await wait(500); await speakParts([{ text: 'Bien essayé ! On continue.', lang: 'fr' }]); await nextItem(); return; }
    Mascot.set('oops'); await wait(500);
    await speakParts([{ text: 'Presque ! Écoute encore :', lang: 'fr' }, { text: item.en + '.', lang: 'en', rate: 0.68 }, { text: 'À toi !', lang: 'fr' }], item.en + ' = ' + item.fr);
  }

  /* ---------- jeu : trouve le bon dessin ---------- */
  async function startQuiz() {
    const K = S.kid; K.phase = 'quiz'; S.paused = true; S.want = false; if (rec) { try { rec.stop(); } catch (e) {} }
    $('#kNext').hidden = true; $('#kidcard').hidden = true; $('#you').textContent = '';
    K.quiz = shuffle(K.items.slice()); K.qi = 0;
    Mascot.set('cheer'); await wait(500);
    await speakParts([{ text: 'Bravo ! Maintenant, on joue. Je dis un mot en anglais, et toi tu touches le bon dessin !', lang: 'fr' }]);
    await askQuiz();
  }
  function setChoices(item, opts) {
    const box = $('#choices'); box.textContent = ''; box.hidden = false;
    opts.forEach((o) => {
      const b = document.createElement('button'); b.textContent = o.pic; b.setAttribute('aria-label', o.fr);
      if (o.digit) { b.style.fontWeight = '700'; b.style.color = 'var(--blue)'; }
      b.onclick = () => answer(o, b); box.appendChild(b);
    });
  }
  async function askQuiz() {
    const K = S.kid; if (!K || !S.running) return;
    const item = K.quiz[K.qi];
    const others = shuffle(K.items.filter((x) => x !== item)).slice(0, K.k.level === 1 ? 1 : 2);
    K.locked = false; setChoices(item, shuffle([item, ...others]));
    const q = item.digit ? 'Where is ' + item.en.toLowerCase() + '?' : 'Where is the ' + item.en.toLowerCase() + '?';
    const help = K.k.level === 1 || K.qi < 2 ? [{ text: 'Où est ' + (item.digit ? 'le ' : '') + item.fr.replace(/ \(.*\)$/, '').toLowerCase() + ' ?', lang: 'fr' }] : [];
    await speakParts([{ text: item.digit || /^(happy|my|good|i |it |can )/i.test(item.en) ? 'Find: ' + item.en + '!' : q, lang: 'en', rate: 0.8 }].concat(help), '👉 ' + item.en);
    Mascot.set('sit'); setMode('paused'); $('#state').textContent = 'Touche le bon dessin !';
  }
  async function answer(o, btn) {
    const K = S.kid; if (!K || K.locked || S.speaking) return;
    const item = K.quiz[K.qi];
    if (o === item) {
      K.locked = true; btn.classList.add('good'); learned(item); kgain(3); Mascot.set('clap'); confetti(); await wait(700);
      await speakParts([{ text: 'Oui ! ', lang: 'fr' }, { text: item.en + '!', lang: 'en', rate: 0.85 }]);
      K.qi++;
      if (K.qi < K.quiz.length) await askQuiz(); else await finish();
    } else {
      btn.classList.add('bad'); Mascot.set('oops'); await wait(400);
      await speakParts([{ text: 'Non, ça, c\'est', lang: 'fr' }, { text: o.en + '.', lang: 'en', rate: 0.8 }, { text: 'Essaie encore !', lang: 'fr' }], o.pic + ' = ' + o.en);
      Mascot.set('sit'); setMode('paused'); $('#state').textContent = 'Touche le bon dessin !';
    }
  }

  async function finish() {
    const K = S.kid; if (!K) return;
    S.running = false; S.want = false; if (rec) { try { rec.stop(); } catch (e) {} } try { speechSynthesis.cancel(); } catch (e) {}
    $('#choices').hidden = true; $('#kNext').hidden = true;
    $('#sAns').textContent = K.good; $('#sFix').parentElement.querySelector('b').textContent = K.items.length; $('#sStars').textContent = K.earned;
    $('#sumTitle').textContent = (K.theme.bday ? 'Joyeux anniversaire ' : 'Bravo ') + K.k.name + ' !';
    const fixLabel = $('#sFix').parentElement; fixLabel.lastChild.textContent = 'mots vus';
    $('#sAns').parentElement.lastChild.textContent = 'bien répétés';
    $('#sNew').textContent = ''; $('#sFaults').textContent = '';
    const words = document.createElement('div'); words.className = 'badges'; words.style.justifyContent = 'center';
    K.items.forEach((it) => { const e = document.createElement('span'); e.className = 'badge'; e.textContent = it.pic + ' ' + it.en; words.appendChild(e); });
    $('#sFaults').appendChild(words);
    $('#summary').hidden = false; confetti();
    S.running = true; await speakParts([{ text: K.theme.bday ? 'Happy birthday,' : 'Well done,', lang: 'en', rate: 0.85 }, { text: K.k.say + ' !', lang: 'fr', show: K.k.name + '!' }]); S.running = false;
  }
  /* remet les libellés adultes du bilan */
  function resetSummaryLabels() { $('#sAns').parentElement.lastChild.textContent = 'réponses'; $('#sFix').parentElement.lastChild.textContent = 'fautes corrigées'; }

  $('#kNext').onclick = async () => { const K = S.kid; if (!K || K.phase !== 'learn') return; if (S.speaking && S.cancel) S.cancel(); S.busy = true; try { await nextItem(); } finally { S.busy = false; } };
  const oldHome = $('#toHome').onclick; $('#toHome').onclick = () => { resetSummaryLabels(); $('#kbdBtn').style.visibility = ''; oldHome(); };
  const oldAgain = $('#again').onclick; $('#again').onclick = () => { if (S.kid) { const t = S.kid.theme; $('#summary').hidden = true; startTheme(t); } else { resetSummaryLabels(); oldAgain(); } };

  window.Kids = { home, onSpeech, finish, KIDS, isBday, ageOn };
})();
