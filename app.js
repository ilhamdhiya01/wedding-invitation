// App logic — populates DOM from data, handles countdown, RSVP, music, etc.
(function() {
  const D = window.WEDDING_DATA;

  // ----- LOADER -----
  window.addEventListener('load', () => {
    setTimeout(() => {
      document.getElementById('loader').classList.add('hidden');
    }, 800);
  });

  // ----- HERO -----
  document.getElementById('hero-groom').textContent = D.groom.name.split(' ')[0];
  document.getElementById('hero-bride').textContent = D.bride.name.split(' ')[0];
  document.getElementById('hero-date').textContent = D.wedding.dateDisplay.toUpperCase();

  // ----- COUPLE -----
  document.getElementById('groom-photo').src = D.groom.photo;
  document.getElementById('groom-name').textContent = D.groom.fullName;
  document.getElementById('groom-parents').textContent = `Putra dari ${D.groom.father} & ${D.groom.mother}`;
  document.getElementById('groom-desc').textContent = D.groom.description;
  const groomIg = document.getElementById('groom-ig');
  groomIg.href = `https://instagram.com/${D.groom.instagram.replace('@','')}`;
  groomIg.querySelector('span').textContent = D.groom.instagram;

  document.getElementById('bride-photo').src = D.bride.photo;
  document.getElementById('bride-name').textContent = D.bride.fullName;
  document.getElementById('bride-parents').textContent = `Putri dari ${D.bride.father} & ${D.bride.mother}`;
  document.getElementById('bride-desc').textContent = D.bride.description;
  const brideIg = document.getElementById('bride-ig');
  brideIg.href = `https://instagram.com/${D.bride.instagram.replace('@','')}`;
  brideIg.querySelector('span').textContent = D.bride.instagram;

  // ----- STORY -----
  const timeline = document.getElementById('story-timeline');
  D.story.forEach((s, i) => {
    const isEven = i % 2 === 0;
    const html = `
      <div class="relative mb-12 md:flex ${isEven ? '' : 'md:flex-row-reverse'} items-center gap-8">
        <div class="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gold border-4 border-white shadow z-10"></div>
        <div class="md:w-1/2 ml-12 md:ml-0 ${isEven ? 'md:text-right md:pr-12' : 'md:pl-12'}" data-aos="${isEven ? 'fade-right' : 'fade-left'}">
          <div class="font-script text-3xl text-gold mb-1">${s.year}</div>
          <h4 class="font-serif-display text-xl font-semibold text-gray-800 mb-2">${s.title}</h4>
          <p class="text-sm text-gray-600 leading-relaxed">${s.text}</p>
        </div>
        <div class="md:w-1/2"></div>
      </div>
    `;
    timeline.insertAdjacentHTML('beforeend', html);
  });

  // ----- COUNTDOWN -----
  const targetDate = new Date(D.wedding.date).getTime();
  function updateCountdown() {
    const now = Date.now();
    const diff = targetDate - now;
    if (diff <= 0) {
      document.getElementById('cd-days').textContent = '0';
      document.getElementById('cd-hours').textContent = '0';
      document.getElementById('cd-mins').textContent = '0';
      document.getElementById('cd-secs').textContent = '0';
      return;
    }
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);
    document.getElementById('cd-days').textContent = days;
    document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('cd-mins').textContent = String(mins).padStart(2, '0');
    document.getElementById('cd-secs').textContent = String(secs).padStart(2, '0');
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // ----- EVENT -----
  document.getElementById('akad-date').textContent = D.wedding.akad.date;
  document.getElementById('akad-time').textContent = D.wedding.akad.time;
  document.getElementById('akad-location').textContent = D.wedding.akad.location;
  document.getElementById('akad-address').textContent = D.wedding.akad.address;
  document.getElementById('akad-maps').src = D.wedding.akad.mapsEmbed;

  document.getElementById('resepsi-date').textContent = D.wedding.resepsi.date;
  document.getElementById('resepsi-time').textContent = D.wedding.resepsi.time;
  document.getElementById('resepsi-location').textContent = D.wedding.resepsi.location;
  document.getElementById('resepsi-address').textContent = D.wedding.resepsi.address;
  document.getElementById('resepsi-maps').src = D.wedding.resepsi.mapsEmbed;

  document.getElementById('dresscode').textContent = D.wedding.dresscode;

  // ----- GALLERY -----
  const gallery = document.getElementById('gallery');
  D.gallery.forEach((img, i) => {
    const el = document.createElement('img');
    el.src = img;
    el.alt = `Gallery ${i+1}`;
    el.loading = 'lazy';
    el.setAttribute('data-aos', 'zoom-in');
    el.setAttribute('data-aos-delay', String(i * 50));
    gallery.appendChild(el);
  });

  // ----- GIFT -----
  document.getElementById('gift-bank').textContent = D.gift.bank;
  document.getElementById('gift-number').textContent = D.gift.accountNumber;
  document.getElementById('gift-name').textContent = `a.n. ${D.gift.accountName}`;
  document.getElementById('qris-img').src = D.gift.qrisImage;

  // ----- LIVE STREAM -----
  document.getElementById('livestream').src = D.wedding.liveStream;

  // ----- QUOTES -----
  document.getElementById('quote-text').textContent = `"${D.quotes.text}"`;
  document.getElementById('quote-source').textContent = D.quotes.source;

  // ----- FLOATING PETALS -----
  function spawnPetal() {
    const c = document.getElementById('petals-container');
    const p = document.createElement('div');
    p.className = 'petal';
    p.style.left = Math.random() * 100 + 'vw';
    p.style.animationDuration = (8 + Math.random() * 6) + 's';
    p.style.opacity = 0.4 + Math.random() * 0.4;
    p.style.transform = `scale(${0.5 + Math.random() * 0.7})`;
    c.appendChild(p);
    setTimeout(() => p.remove(), 14000);
  }
  setInterval(spawnPetal, 600);

  // ----- MUSIC -----
  const audio = document.getElementById('bg-music');
  const musicBtn = document.getElementById('music-toggle');
  let isPlaying = false;

  window.toggleMusic = function() {
    if (isPlaying) {
      audio.pause();
      musicBtn.classList.remove('spin');
    } else {
      audio.play().catch(() => {
        // Autoplay blocked - need user gesture
        console.log('Autoplay blocked');
      });
      musicBtn.classList.add('spin');
    }
    isPlaying = !isPlaying;
  };

  // Auto-play attempt after first interaction
  document.addEventListener('click', function autoPlay() {
    if (!isPlaying) {
      audio.play().then(() => {
        isPlaying = true;
        musicBtn.classList.add('spin');
      }).catch(() => {});
    }
    document.removeEventListener('click', autoPlay);
  }, { once: true });

  // ----- RSVP -----
  window.submitRSVP = function(e) {
    e.preventDefault();
    const name = document.getElementById('rsvp-name').value.trim();
    const attend = document.getElementById('rsvp-attend').value;
    const count = document.getElementById('rsvp-count').value;
    const msg = document.getElementById('rsvp-message').value.trim();

    if (!name || !attend) return;

    const text = `Halo Ilhan & Annisa! 👰🤵%0A%0A*RSVP Konfirmasi*%0ANama: ${name}%0AKehadiran: ${attend}%0AJumlah: ${count} orang%0A%0AUcapan: ${msg || '-'}`;
    const url = `https://wa.me/${D.contact.whatsapp}?text=${text}`;

    const status = document.getElementById('rsvp-status');
    status.textContent = '✓ Membuka WhatsApp...';
    status.classList.remove('hidden');

    setTimeout(() => {
      window.open(url, '_blank');
    }, 600);
  };

  // ----- COPY -----
  window.copyRekening = function() {
    const text = document.getElementById('gift-number').textContent;
    navigator.clipboard.writeText(text.replace(/\s/g, '')).then(() => {
      const btn = event.target.closest('button');
      const orig = btn.innerHTML;
      btn.innerHTML = '✓ Tersalin!';
      setTimeout(() => btn.innerHTML = orig, 1500);
    });
  };
})();