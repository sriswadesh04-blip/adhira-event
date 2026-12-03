(() => {
  'use strict';

  const STORAGE_KEY = 'adhira_2k26_applications_v1';
  const UPI_ID = 'gowarthanthala5@oksbi';

  // Complete 14 Events extracted directly from ADHIRA 2K26 Participant Rule Book (Pages 6–13)
  const EVENTS = [
    {
      id: 1,
      num: '01',
      title: 'PAINTING & DESIGNING',
      category: 'art',
      categoryLabel: 'Fine Arts & Craft',
      type: 'solo',
      participation: 'Individual',
      duration: 'Allotted time',
      minTeam: 1,
      maxTeam: 1,
      summary: 'Original on-the-spot artwork using your own brushes and colours; drawing sheets provided at the venue.',
      rules: [
        'Participants must complete their artwork within the allotted time.',
        'The topic will be announced at the venue.',
        'Participants must bring their own painting materials, brushes, colours and stationery.',
        'The drawing sheet will be provided by the organisers.',
        'Pre-drawn outlines and ready-made designs are not allowed.',
        'Participants must create original artwork. Electronic devices for designing are not permitted.'
      ],
      criteria: [
        { name: 'Creativity', marks: 30 },
        { name: 'Colour combination', marks: 20 },
        { name: 'Originality', marks: 25 },
        { name: 'Presentation', marks: 25 }
      ]
    },
    {
      id: 2,
      num: '02',
      title: 'POSTER MAKING',
      category: 'art',
      categoryLabel: 'Fine Arts & Craft',
      type: 'solo',
      participation: 'Individual',
      duration: 'Allotted time',
      minTeam: 1,
      maxTeam: 1,
      summary: 'Design an original visual poster conveying a clear message on the venue-announced theme.',
      rules: [
        'The topic will be announced at the venue.',
        'Participants must bring their own drawing and colouring materials.',
        'The poster must be completed within the allotted time and convey a clear message on the given topic.',
        'Copying from the internet or using ready-made designs is prohibited.',
        'Originality, neatness and clarity of the message must be maintained.'
      ],
      criteria: [
        { name: 'Creativity', marks: 25 },
        { name: 'Message conveyed', marks: 25 },
        { name: 'Colour combination', marks: 20 },
        { name: 'Overall presentation', marks: 30 }
      ]
    },
    {
      id: 3,
      num: '03',
      title: 'SPOT PHOTOGRAPHY',
      category: 'art',
      categoryLabel: 'Visual Media',
      type: 'solo',
      participation: 'Individual',
      duration: 'Given time',
      minTeam: 1,
      maxTeam: 1,
      summary: 'Capture authentic moments on your camera or smartphone around the on-the-spot photography theme.',
      rules: [
        'Participants must bring their own camera or smartphone.',
        'The photography theme will be announced on the spot.',
        'Photographs must be captured during the competition and submitted within the given time.',
        'Downloaded or previously captured photographs are not permitted.',
        'Basic brightness and contrast adjustments may be allowed; heavy manipulation and AI-generated images are not allowed.',
        'Participants must respect the privacy of individuals while taking photographs.',
        'The photograph must be submitted in the format specified by the organisers.'
      ],
      criteria: [
        { name: 'Creativity', marks: 25 },
        { name: 'Composition', marks: 25 },
        { name: 'Relevance to theme', marks: 25 },
        { name: 'Technical quality', marks: 25 }
      ]
    },
    {
      id: 4,
      num: '04',
      title: 'MEHANDHI (MEHNDI)',
      category: 'art',
      categoryLabel: 'Fine Arts & Craft',
      type: 'solo',
      participation: 'Individual / Model',
      duration: 'Allotted time',
      minTeam: 1,
      maxTeam: 1,
      summary: 'Intricate, skin-safe traditional and contemporary mehndi art crafted without stencils or ready-made designs.',
      rules: [
        'Participants must bring their own mehndi cones and required materials.',
        'The design must be completed within the allotted time.',
        "Participants may apply mehndi on their own hand or on a model's hand.",
        'Stencils and ready-made designs are not permitted.',
        'The design must be original and creative.',
        'Only skin-safe materials may be used; harmful chemical-based colours are prohibited.',
        'Participants must maintain cleanliness at the venue.'
      ],
      criteria: [
        { name: 'Creativity', marks: 25 },
        { name: 'Design complexity', marks: 25 },
        { name: 'Neatness', marks: 25 },
        { name: 'Overall appearance', marks: 25 }
      ]
    },
    {
      id: 5,
      num: '05',
      title: 'FACE PAINTING',
      category: 'art',
      categoryLabel: 'Fine Arts & Craft',
      type: 'solo',
      participation: 'Individual / Model',
      duration: 'Allotted time',
      minTeam: 1,
      maxTeam: 1,
      summary: 'Transform faces with non-toxic, skin-safe paints aligned with the theme announced at the venue.',
      rules: [
        'Participants must bring their own skin-safe, non-toxic face paints and brushes.',
        'The theme will be announced at the venue.',
        'Participants may work on themselves or on a model.',
        'The painting must be completed within the allotted time.',
        'Harmful chemicals and permanent colours are strictly prohibited.',
        "The model's comfort and safety must be ensured throughout the event.",
        'Originality and creativity must be maintained.'
      ],
      criteria: [
        { name: 'Creativity', marks: 25 },
        { name: 'Theme relevance', marks: 25 },
        { name: 'Colour combination', marks: 20 },
        { name: 'Neatness and presentation', marks: 30 }
      ]
    },
    {
      id: 6,
      num: '06',
      title: 'TREASURE HUNT',
      category: 'team',
      categoryLabel: 'Team Challenge',
      type: 'team',
      participation: 'Team: 3–5 members',
      duration: 'Allotted time',
      minTeam: 3,
      maxTeam: 5,
      summary: 'Decode campus clues as a cohesive squad in a race against time within the designated arena.',
      rules: [
        'Each team may consist of 3–5 members.',
        'All team members must register before the event.',
        'Teams must follow the clues and instructions given by the organisers.',
        'All tasks must be completed within the allotted time.',
        'Damaging college property or disturbing other events is prohibited.',
        'Teams must not seek help from outsiders.',
        'Mobile phones and internet searches are not permitted unless authorised by the organisers.',
        'Teams must remain within the designated event area.'
      ],
      criteria: [
        { name: 'Correct answers / clues', marks: 40 },
        { name: 'Time taken', marks: 30 },
        { name: 'Team coordination', marks: 20 },
        { name: 'Discipline', marks: 10 }
      ]
    },
    {
      id: 7,
      num: '07',
      title: 'FIRELESS COOKING',
      category: 'team',
      categoryLabel: 'Culinary Craft',
      type: 'team',
      participation: 'Team: 2–3 members',
      duration: 'Allotted time',
      minTeam: 2,
      maxTeam: 3,
      summary: 'Prepare nutritious, flavourful, and attractively plated dishes without fire, gas, or electrical appliances.',
      rules: [
        'Each team may consist of 2–3 members.',
        'Fire, gas stoves and electrical cooking appliances are not allowed.',
        'Participants must bring their own ingredients, utensils and serving plates.',
        'Only fireless cooking methods are permitted.',
        "Use of pre-cooked ingredients must follow the organisers' instructions.",
        'The dish must be prepared within the allotted time.',
        'Hygiene and cleanliness must be maintained; participants must clean their workspace after the event.',
        'The dish must be presented attractively.'
      ],
      criteria: [
        { name: 'Taste', marks: 30 },
        { name: 'Creativity', marks: 25 },
        { name: 'Presentation', marks: 20 },
        { name: 'Hygiene', marks: 15 },
        { name: 'Nutritional value', marks: 10 }
      ]
    },
    {
      id: 8,
      num: '08',
      title: 'SOLO DANCE',
      category: 'stage',
      categoryLabel: 'Stage & Performing',
      type: 'solo',
      participation: 'Individual',
      duration: '3–5 minutes',
      minTeam: 1,
      maxTeam: 1,
      summary: 'Command the stage solo with expressive choreography, rhythm, costume, and stage presence.',
      rules: [
        'This is an individual event.',
        'The performance duration is 3–5 minutes.',
        'Participants must bring their own music in the format specified by the organisers.',
        'Songs with vulgar or offensive lyrics are prohibited.',
        'Appropriate costumes and props are allowed.',
        'Participants must report before their scheduled performance.',
        'Exceeding the time limit may result in mark deduction.',
        'Dangerous stunts and inappropriate movements are prohibited.'
      ],
      criteria: [
        { name: 'Dance skills', marks: 30 },
        { name: 'Expression', marks: 20 },
        { name: 'Choreography', marks: 20 },
        { name: 'Stage presence', marks: 15 },
        { name: 'Costume and presentation', marks: 15 }
      ]
    },
    {
      id: 9,
      num: '09',
      title: 'GROUP DANCE',
      category: 'stage',
      categoryLabel: 'Stage & Performing',
      type: 'team',
      participation: 'Team: 5–10 members',
      duration: '5–7 minutes',
      minTeam: 5,
      maxTeam: 10,
      summary: 'High-energy ensemble choreography spotlighting synchronisation, coordination, and visual spectacle.',
      rules: [
        'Each team may consist of 5–10 members.',
        'The performance duration is 5–7 minutes.',
        'Teams must bring their own music in the format specified by the organisers.',
        'Vulgar, offensive or inappropriate songs are not permitted.',
        'Appropriate costumes and props are allowed.',
        'All team members must participate actively.',
        'Synchronisation and coordination must be maintained.',
        'Dangerous stunts and activities that may cause injury are prohibited.',
        'Teams must report before their scheduled performance.'
      ],
      criteria: [
        { name: 'Synchronisation', marks: 25 },
        { name: 'Choreography', marks: 25 },
        { name: 'Team coordination', marks: 20 },
        { name: 'Stage presence', marks: 15 },
        { name: 'Costume and presentation', marks: 15 }
      ]
    },
    {
      id: 10,
      num: '10',
      title: 'SOLO SINGING',
      category: 'stage',
      categoryLabel: 'Stage & Performing',
      type: 'solo',
      participation: 'Individual',
      duration: '3–5 minutes',
      minTeam: 1,
      maxTeam: 1,
      summary: 'Live vocal performance in Tamil, English, or permitted language with optional karaoke or instrument.',
      rules: [
        'This is an individual event.',
        'Participants may choose Tamil, English or another language permitted by the organisers.',
        'The performance duration is 3–5 minutes.',
        'Participants must bring their own karaoke or instrumental track, if required.',
        'Participants may perform with or without instrumental accompaniment.',
        'Vulgar or offensive lyrics are not permitted.',
        'Pre-recorded vocals are prohibited.',
        'Participants must report before their scheduled performance.'
      ],
      criteria: [
        { name: 'Voice quality', marks: 30 },
        { name: 'Pitch and rhythm', marks: 25 },
        { name: 'Pronunciation', marks: 15 },
        { name: 'Expression', marks: 15 },
        { name: 'Overall performance', marks: 15 }
      ]
    },
    {
      id: 11,
      num: '11',
      title: 'MIME',
      category: 'stage',
      categoryLabel: 'Stage & Performing',
      type: 'team',
      participation: 'Team: 3–8 members',
      duration: '3–5 minutes',
      minTeam: 3,
      maxTeam: 8,
      summary: 'Silent theatrical storytelling driven by expressive gestures, movement, and background sound.',
      rules: [
        'Each team may consist of 3–8 members.',
        'The performance duration is 3–5 minutes.',
        'Spoken dialogue is not permitted.',
        'Participants must communicate through facial expressions, gestures and body movements.',
        'Background music and sound effects are permitted.',
        'The performance should convey a meaningful message or story.',
        'Offensive or inappropriate themes are not permitted.',
        'Appropriate costumes and simple props are allowed.'
      ],
      criteria: [
        { name: 'Expressions', marks: 25 },
        { name: 'Creativity', marks: 25 },
        { name: 'Story presentation', marks: 20 },
        { name: 'Team coordination', marks: 15 },
        { name: 'Overall impact', marks: 15 }
      ]
    },
    {
      id: 12,
      num: '12',
      title: 'FASHION PARADE',
      category: 'stage',
      categoryLabel: 'Stage & Performing',
      type: 'team',
      participation: 'Team: 3–8 members',
      duration: 'Allotted time',
      minTeam: 3,
      maxTeam: 8,
      summary: 'Themed runway showcase celebrating styling, poise, confidence, and tasteful cultural couture.',
      rules: [
        'Each team may consist of 3–8 members.',
        'Participants must arrange their own costumes and accessories.',
        'The announced theme or dress code must be followed.',
        'Costumes must be decent and appropriate for a college cultural event.',
        'Vulgar or offensive costumes are prohibited.',
        'Background music may be used.',
        'Props are allowed only with prior permission.',
        'Participants must maintain confidence and proper stage etiquette.',
        'The presentation must be completed within the allotted time.'
      ],
      criteria: [
        { name: 'Costume and styling', marks: 25 },
        { name: 'Confidence', marks: 20 },
        { name: 'Creativity', marks: 20 },
        { name: 'Ramp walk', marks: 20 },
        { name: 'Overall presentation', marks: 15 }
      ]
    },
    {
      id: 13,
      num: '13',
      title: 'DRAWING COMPETITION',
      category: 'art',
      categoryLabel: 'Fine Arts & Craft',
      type: 'solo',
      participation: 'Individual',
      duration: 'Allotted time',
      minTeam: 1,
      maxTeam: 1,
      summary: 'Pencil, sketch, and colour illustration on venue-supplied drawing sheets with zero tracing.',
      rules: [
        'The topic will be announced at the venue.',
        'Participants must bring their own pencils, erasers, colours and other drawing materials.',
        'The drawing sheet will be provided by the organisers.',
        'Drawings must be completed within the allotted time.',
        'Tracing and ready-made outlines are not permitted.',
        'Only original drawings will be accepted.',
        'Participants must maintain neatness and originality.'
      ],
      criteria: [
        { name: 'Creativity', marks: 25 },
        { name: 'Drawing skills', marks: 25 },
        { name: 'Theme relevance', marks: 25 },
        { name: 'Neatness and presentation', marks: 25 }
      ]
    },
    {
      id: 14,
      num: '14',
      title: 'AS YOU LIKE IT',
      category: 'stage',
      categoryLabel: 'Individual Spotlight',
      type: 'solo',
      participation: 'Individual',
      duration: '3–5 minutes',
      minTeam: 1,
      maxTeam: 1,
      summary: 'Open-stage spotlight for magic, mimicry, comedy, instruments, poetry, storytelling, or beatboxing.',
      rules: [
        'Participants may showcase an individual talent of their choice.',
        'The performance duration is 3–5 minutes.',
        'Talents may include magic, mimicry, comedy, instrumental performance, poetry, storytelling, beatboxing or another suitable skill.',
        'Participants must inform the organisers of their talent during registration.',
        'Participants must arrange their own required materials and props.',
        'Vulgar, offensive or dangerous performances are prohibited.',
        'Pre-recorded performances are not permitted.',
        'The performance must be completed within the allotted time and be suitable for a college cultural festival.'
      ],
      criteria: [
        { name: 'Talent and skill', marks: 30 },
        { name: 'Creativity', marks: 25 },
        { name: 'Confidence', marks: 20 },
        { name: 'Audience engagement', marks: 15 },
        { name: 'Overall performance', marks: 10 }
      ]
    }
  ];

  // DOM References
  const eventsGrid = document.getElementById('events-grid');
  const eventSearch = document.getElementById('event-search');
  const filterChips = document.querySelectorAll('.filter-chip');
  const eventPickerGrid = document.getElementById('event-picker-grid');
  const talentBox = document.getElementById('talent-box');
  const customTalentInput = document.getElementById('customTalent');
  const teamBox = document.getElementById('team-box');
  const teamBoxTitle = document.getElementById('team-box-title');
  const teamBoxLimit = document.getElementById('team-box-limit');
  const teamBoxNote = document.getElementById('team-box-note');
  const teamMembersList = document.getElementById('team-members-list');
  const addMemberBtn = document.getElementById('add-member-btn');
  const applicationForm = document.getElementById('application-form');
  const eventError = document.getElementById('event-error');
  const submissionsCountEl = document.getElementById('submissions-count');

  // Modals
  const eventModal = document.getElementById('event-modal');
  const eventModalBody = document.getElementById('event-modal-body');
  const qrModal = document.getElementById('qr-modal');
  const passModal = document.getElementById('pass-modal');
  const passModalBody = document.getElementById('pass-modal-body');
  const deskModal = document.getElementById('desk-modal');
  const deskList = document.getElementById('desk-list');
  const toastEl = document.getElementById('toast');

  // State
  let activeFilter = 'all';
  let searchQuery = '';
  let selectedEventIds = new Set();
  let screenshotDataUrl = '';
  let screenshotFileName = '';

  // Utilities
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3000);
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  function loadApplications() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveApplications(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // If screenshot data URL exceeds quota, retry without screenshot payload
      const slim = list.map((item) => ({ ...item, screenshotDataUrl: '' }));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(slim));
      showToast('Saved registration (screenshot skipped due to browser storage limit).');
    }
    updateSubmissionsBadge();
  }

  function updateSubmissionsBadge() {
    submissionsCountEl.textContent = String(loadApplications().length);
  }

  // Countdown to 19.12.2026 09:00 IST
  function updateCountdown() {
    const el = document.getElementById('countdown-display');
    const target = new Date('2026-12-19T09:00:00+05:30').getTime();
    const diff = target - Date.now();
    if (diff <= 0) {
      el.textContent = 'Festival Day!';
      return;
    }
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    el.textContent = `${days}d : ${String(hours).padStart(2, '0')}h : ${String(mins).padStart(2, '0')}m`;
  }

  // Render Events Showcase
  function renderEvents() {
    const filtered = EVENTS.filter((ev) => {
      const matchesCategory =
        activeFilter === 'all' ||
        (activeFilter === 'art' && ev.category === 'art') ||
        (activeFilter === 'stage' && ev.category === 'stage') ||
        (activeFilter === 'team' && ev.type === 'team') ||
        (activeFilter === 'solo' && ev.type === 'solo');

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        ev.title.toLowerCase().includes(q) ||
        ev.summary.toLowerCase().includes(q) ||
        ev.categoryLabel.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
      eventsGrid.innerHTML = `<div class="charter-card" style="grid-column: 1 / -1; text-align:center;"><h3>No matching events</h3><p>Try clearing your search or switching category filters.</p></div>`;
      return;
    }

    eventsGrid.innerHTML = filtered
      .map(
        (ev) => `
      <article class="event-card">
        <div>
          <div class="event-card-top">
            <span class="event-num">EVENT ${ev.num}</span>
            <span class="event-cat">${escapeHtml(ev.categoryLabel)}</span>
          </div>
          <h3 class="event-title">${escapeHtml(ev.title)}</h3>
          <div class="event-meta-pills">
            <span class="mini-pill">${escapeHtml(ev.participation)}</span>
            <span class="mini-pill">${escapeHtml(ev.duration)}</span>
            <span class="mini-pill">100 Marks</span>
          </div>
          <p class="event-summary">${escapeHtml(ev.summary)}</p>
        </div>
        <div class="event-card-actions">
          <button type="button" class="btn btn-outline btn-sm" data-open-event="${ev.id}">Rules &amp; Rubric</button>
          <button type="button" class="btn btn-gold btn-sm" data-apply-event="${ev.id}">Apply Now</button>
        </div>
      </article>
    `
      )
      .join('');
  }

  // Render Event Picker Checkboxes inside Form
  function renderEventPicker() {
    eventPickerGrid.innerHTML = EVENTS.map((ev) => {
      const checked = selectedEventIds.has(ev.id);
      return `
        <label class="event-pick-item ${checked ? 'selected' : ''}" data-pick-id="${ev.id}">
          <input type="checkbox" value="${ev.id}" ${checked ? 'checked' : ''} />
          <div class="event-pick-text">
            <strong>${ev.num}. ${escapeHtml(ev.title)}</strong>
            <span>${escapeHtml(ev.participation)} • ${escapeHtml(ev.duration)}</span>
          </div>
        </label>
      `;
    }).join('');

    updateDynamicRequirements();
  }

  function addTeamMemberRow(nameVal = '', phoneVal = '') {
    const row = document.createElement('div');
    row.className = 'team-member-row';
    row.innerHTML = `
      <input type="text" class="tm-name" placeholder="Co-participant full name" value="${escapeHtml(nameVal)}" required />
      <input type="tel" class="tm-phone" placeholder="Mobile / Roll No." value="${escapeHtml(phoneVal)}" required />
      <button type="button" class="remove-member-btn" title="Remove member">✕</button>
    `;
    row.querySelector('.remove-member-btn').addEventListener('click', () => {
      row.remove();
    });
    teamMembersList.appendChild(row);
  }

  function updateDynamicRequirements() {
    const selectedEvents = EVENTS.filter((ev) => selectedEventIds.has(ev.id));
    if (selectedEvents.length > 0) {
      eventError.hidden = true;
    }

    // 14. As You Like It talent prompt
    const hasAsYouLikeIt = selectedEventIds.has(14);
    talentBox.hidden = !hasAsYouLikeIt;
    customTalentInput.required = hasAsYouLikeIt;

    // Team events check
    const teamEvents = selectedEvents.filter((ev) => ev.type === 'team');
    if (teamEvents.length === 0) {
      teamBox.hidden = true;
      teamMembersList.innerHTML = '';
      return;
    }

    teamBox.hidden = false;
    const minNeeded = Math.max(...teamEvents.map((e) => e.minTeam));
    const maxAllowed = Math.max(...teamEvents.map((e) => e.maxTeam));
    const minExtra = Math.max(1, minNeeded - 1);
    const maxExtra = Math.max(1, maxAllowed - 1);

    teamBoxTitle.textContent = `Team Roster (${teamEvents.map((e) => e.title).join(' & ')})`;
    teamBoxLimit.textContent = `Total Team Size: ${minNeeded}–${maxAllowed} (incl. you)`;
    teamBoxNote.textContent = `Participant #1 is you (the Team Lead above). Add ${minExtra} to ${maxExtra} additional team member(s).`;

    while (teamMembersList.children.length < minExtra) {
      addTeamMemberRow();
    }
    addMemberBtn.dataset.maxExtra = String(maxExtra);
  }

  // Open Event Rules & Judging Criteria Modal
  function openEventModal(eventId) {
    const ev = EVENTS.find((item) => item.id === eventId);
    if (!ev) return;

    eventModalBody.innerHTML = `
      <span class="eyebrow">Event ${ev.num} • ${escapeHtml(ev.categoryLabel)}</span>
      <h2 id="modal-event-title" class="section-title" style="margin-bottom:0.35rem;">${escapeHtml(ev.title)}</h2>
      <div class="event-meta-pills" style="margin-bottom:1.1rem;">
        <span class="mini-pill">${escapeHtml(ev.participation)}</span>
        <span class="mini-pill">Duration: ${escapeHtml(ev.duration)}</span>
        <span class="mini-pill">Total: 100 Marks</span>
      </div>

      <h4 style="color:var(--gold-bright);margin:0 0 0.4rem;">Rules and Regulations</h4>
      <ol class="modal-rules-list">
        ${ev.rules.map((r) => `<li>${escapeHtml(r)}</li>`).join('')}
      </ol>

      <h4 style="color:var(--gold-bright);margin:0 0 0.7rem;">Judging Criteria (100 Marks)</h4>
      <div class="rubric-list">
        ${ev.criteria
          .map(
            (c) => `
          <div class="rubric-row">
            <div class="rubric-head">
              <span>${escapeHtml(c.name)}</span>
              <span class="mono" style="color:var(--gold-bright);">${c.marks} Marks</span>
            </div>
            <div class="rubric-bar">
              <div class="rubric-fill" style="width:${c.marks}%"></div>
            </div>
          </div>
        `
          )
          .join('')}
      </div>

      <div style="display:flex;justify-content:flex-end;gap:0.75rem;flex-wrap:wrap;">
        <button type="button" class="btn btn-gold" id="modal-apply-btn">Select Event &amp; Apply</button>
      </div>
    `;

    document.getElementById('modal-apply-btn').addEventListener('click', () => {
      selectedEventIds.add(ev.id);
      renderEventPicker();
      eventModal.hidden = true;
      document.getElementById('apply').scrollIntoView({ behavior: 'smooth' });
      showToast(`Added "${ev.title}" to your application.`);
    });

    eventModal.hidden = false;
  }

  // Render Application E-Pass Modal
  function openPassModal(record) {
    const teamHtml =
      record.teamMembers && record.teamMembers.length
        ? `<div class="epass-field" style="grid-column:1 / -1;">
             <span>Team Members (${record.teamMembers.length + 1} Total incl. Lead)</span>
             <strong>${record.teamMembers.map((m) => `${escapeHtml(m.name)} (${escapeHtml(m.phone)})`).join(', ')}</strong>
           </div>`
        : '';

    const talentHtml = record.customTalent
      ? `<div class="epass-field" style="grid-column:1 / -1;">
           <span>14. As You Like It — Declared Talent</span>
           <strong>${escapeHtml(record.customTalent)}</strong>
         </div>`
      : '';

    const shotHtml = record.screenshotDataUrl
      ? `<div style="margin-top:0.85rem;">
           <span style="display:block;font-size:0.72rem;text-transform:uppercase;letter-spacing:0.08em;color:var(--text-muted);margin-bottom:0.35rem;">Attached Payment Proof</span>
           <img src="${record.screenshotDataUrl}" alt="UPI Payment Proof" style="max-height:130px;border-radius:10px;border:1px solid var(--border-gold);" />
         </div>`
      : '';

    passModalBody.innerHTML = `
      <div class="epass-card">
        <div class="epass-header">
          <div>
            <span class="eyebrow" style="margin-bottom:0.15rem;">Official Participant Pass</span>
            <h3 id="pass-title" style="font-family:var(--font-display);margin:0;color:var(--gold-bright);">ADHIRA 2K26 — ROTA CULTURAL FEST</h3>
            <small style="color:var(--text-muted);">Parvathy's Arts &amp; Science College • 19.12.2026</small>
          </div>
          <span class="epass-id">${escapeHtml(record.passId)}</span>
        </div>

        <div class="epass-grid">
          <div class="epass-field"><span>Participant / Lead</span><strong>${escapeHtml(record.fullName)}</strong></div>
          <div class="epass-field"><span>College</span><strong>${escapeHtml(record.collegeName)}</strong></div>
          <div class="epass-field"><span>Department &amp; Year</span><strong>${escapeHtml(record.department)}</strong></div>
          <div class="epass-field"><span>College ID No.</span><strong>${escapeHtml(record.collegeId)}</strong></div>
          <div class="epass-field"><span>Mobile / WhatsApp</span><strong>${escapeHtml(record.phone)}</strong></div>
          <div class="epass-field"><span>Email</span><strong>${escapeHtml(record.email)}</strong></div>
          <div class="epass-field"><span>Registered Events</span><strong>${record.eventNames.map(escapeHtml).join(', ')}</strong></div>
          <div class="epass-field"><span>UPI UTR / Ref No.</span><strong class="mono">${escapeHtml(record.utrNumber)} (${escapeHtml(record.upiApp)})</strong></div>
          ${talentHtml}
          ${teamHtml}
        </div>

        ${shotHtml}

        <p style="margin:1rem 0 0;font-size:0.8rem;color:var(--text-muted);">
          Report to your respective event venue at least 15 minutes before schedule with your valid College Identity Card.
        </p>

        <div class="epass-actions">
          <button type="button" class="btn btn-gold btn-sm" id="print-pass-btn">Print / Save Pass PDF</button>
          <button type="button" class="btn btn-outline btn-sm" id="view-desk-from-pass">View All Applications</button>
        </div>
      </div>
    `;

    document.getElementById('print-pass-btn').addEventListener('click', () => window.print());
    document.getElementById('view-desk-from-pass').addEventListener('click', () => {
      passModal.hidden = true;
      openDeskModal();
    });

    passModal.hidden = false;
  }

  // Render Submitted Applications Desk
  function openDeskModal() {
    const apps = loadApplications();
    if (apps.length === 0) {
      deskList.innerHTML = `<p style="color:var(--text-muted);">No applications submitted in this browser yet. Fill out the registration form to generate your first pass.</p>`;
    } else {
      deskList.innerHTML = apps
        .slice()
        .reverse()
        .map(
          (app) => `
        <div class="desk-item">
          <div class="desk-item-meta">
            <strong style="color:var(--gold-bright);">${escapeHtml(app.passId)} — ${escapeHtml(app.fullName)}</strong>
            <span style="font-size:0.84rem;color:var(--text-ivory);">${escapeHtml(app.collegeName)} • ${escapeHtml(app.phone)}</span>
            <span style="font-size:0.8rem;color:var(--text-muted);">Events: ${app.eventNames.map(escapeHtml).join(', ')} | UTR: <code>${escapeHtml(app.utrNumber)}</code></span>
          </div>
          <div class="desk-item-actions">
            <button type="button" class="btn btn-outline btn-xs" data-view-pass="${escapeHtml(app.passId)}">View Pass</button>
          </div>
        </div>
      `
        )
        .join('');

      deskList.querySelectorAll('[data-view-pass]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-view-pass');
          const found = loadApplications().find((a) => a.passId === id);
          if (found) {
            deskModal.hidden = true;
            openPassModal(found);
          }
        });
      });
    }
    deskModal.hidden = false;
  }

  // Export CSV
  function exportCsv() {
    const apps = loadApplications();
    if (apps.length === 0) {
      showToast('No applications to export.');
      return;
    }
    const headers = [
      'PassID',
      'SubmittedAt',
      'FullName',
      'CollegeName',
      'Department',
      'CollegeID',
      'Phone',
      'Email',
      'Affiliation',
      'ClubName',
      'Events',
      'CustomTalent',
      'TeamMembers',
      'UTR',
      'UPIApp',
      'FeeINR'
    ];
    const rows = apps.map((a) => [
      a.passId,
      a.submittedAt,
      a.fullName,
      a.collegeName,
      a.department,
      a.collegeId,
      a.phone,
      a.email,
      a.rotaractStatus,
      a.clubName || '',
      a.eventNames.join('; '),
      a.customTalent || '',
      (a.teamMembers || []).map((m) => `${m.name} (${m.phone})`).join('; '),
      a.utrNumber,
      a.upiApp,
      '249'
    ]);

    const csv = [headers, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'ADHIRA-2K26-Applications.csv';
    link.click();
    URL.revokeObjectURL(url);
    showToast('Exported ADHIRA-2K26-Applications.csv');
  }

  // Event Listeners
  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      filterChips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      activeFilter = chip.dataset.filter;
      renderEvents();
    });
  });

  eventSearch.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderEvents();
  });

  eventsGrid.addEventListener('click', (e) => {
    const openBtn = e.target.closest('[data-open-event]');
    if (openBtn) {
      openEventModal(Number(openBtn.dataset.openEvent));
      return;
    }
    const applyBtn = e.target.closest('[data-apply-event]');
    if (applyBtn) {
      const id = Number(applyBtn.dataset.applyEvent);
      selectedEventIds.add(id);
      renderEventPicker();
      document.getElementById('apply').scrollIntoView({ behavior: 'smooth' });
      const ev = EVENTS.find((item) => item.id === id);
      if (ev) showToast(`Pre-selected "${ev.title}" in the application form.`);
    }
  });

  eventPickerGrid.addEventListener('change', (e) => {
    const checkbox = e.target.closest('input[type="checkbox"]');
    if (!checkbox) return;
    const id = Number(checkbox.value);
    if (checkbox.checked) {
      selectedEventIds.add(id);
    } else {
      selectedEventIds.delete(id);
    }
    renderEventPicker();
  });

  addMemberBtn.addEventListener('click', () => {
    const maxExtra = Number(addMemberBtn.dataset.maxExtra || 9);
    if (teamMembersList.children.length >= maxExtra) {
      showToast(`Maximum ${maxExtra + 1} members allowed for selected team event(s).`);
      return;
    }
    addTeamMemberRow();
  });

  // Rulebook Tabs
  document.querySelectorAll('.rb-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.rb-tab').forEach((t) => t.classList.remove('active'));
      document.querySelectorAll('.rb-panel').forEach((p) => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(`tab-${tab.dataset.tab}`).classList.add('active');
    });
  });

  // Payment Screenshot Upload
  const fileInput = document.getElementById('paymentScreenshot');
  const uploadPrompt = document.getElementById('upload-prompt');
  const uploadPreview = document.getElementById('upload-preview');
  const screenshotThumb = document.getElementById('screenshot-thumb');
  const screenshotName = document.getElementById('screenshot-name');
  const removeShotBtn = document.getElementById('remove-screenshot-btn');

  fileInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    screenshotFileName = file.name;
    const reader = new FileReader();
    reader.onload = () => {
      screenshotDataUrl = String(reader.result || '');
      screenshotThumb.src = screenshotDataUrl;
      screenshotName.textContent = screenshotFileName;
      uploadPrompt.hidden = true;
      uploadPreview.hidden = false;
    };
    reader.readAsDataURL(file);
  });

  removeShotBtn.addEventListener('click', () => {
    fileInput.value = '';
    screenshotDataUrl = '';
    screenshotFileName = '';
    uploadPreview.hidden = true;
    uploadPrompt.hidden = false;
  });

  // Form Submission
  applicationForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (selectedEventIds.size === 0) {
      eventError.hidden = false;
      eventPickerGrid.scrollIntoView({ behavior: 'smooth', block: 'center' });
      showToast('Please select at least one cultural event.');
      return;
    }

    if (!applicationForm.reportValidity()) {
      showToast('Please complete all required fields.');
      return;
    }

    const selectedEvents = EVENTS.filter((ev) => selectedEventIds.has(ev.id));
    const teamMembers = [];
    if (!teamBox.hidden) {
      const rows = teamMembersList.querySelectorAll('.team-member-row');
      for (const row of rows) {
        const name = row.querySelector('.tm-name').value.trim();
        const phone = row.querySelector('.tm-phone').value.trim();
        if (name || phone) {
          teamMembers.push({ name, phone });
        }
      }
      const minNeeded = Math.max(...selectedEvents.filter((ev) => ev.type === 'team').map((ev) => ev.minTeam));
      if (teamMembers.length + 1 < minNeeded) {
        showToast(`At least ${minNeeded} total team members (including lead) required.`);
        return;
      }
    }

    const passId = `ADH26-${Math.floor(1000 + Math.random() * 9000)}`;
    const record = {
      passId,
      submittedAt: new Date().toISOString(),
      fullName: document.getElementById('fullName').value.trim(),
      collegeName: document.getElementById('collegeName').value.trim(),
      department: document.getElementById('department').value.trim(),
      collegeId: document.getElementById('collegeId').value.trim(),
      phone: document.getElementById('phone').value.trim(),
      email: document.getElementById('email').value.trim(),
      rotaractStatus: document.getElementById('rotaractStatus').value,
      clubName: document.getElementById('clubName').value.trim(),
      eventIds: selectedEvents.map((ev) => ev.id),
      eventNames: selectedEvents.map((ev) => `${ev.num}. ${ev.title}`),
      customTalent: customTalentInput.value.trim(),
      teamMembers,
      utrNumber: document.getElementById('utrNumber').value.trim(),
      upiApp: document.getElementById('upiApp').value,
      screenshotDataUrl
    };

    const existing = loadApplications();
    existing.push(record);
    saveApplications(existing);

    applicationForm.reset();
    selectedEventIds.clear();
    renderEventPicker();
    removeShotBtn.click();
    openPassModal(record);
    showToast(`Application submitted! Pass ${passId} generated.`);
  });

  // Copy UPI ID
  document.getElementById('copy-upi-btn').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(UPI_ID);
      showToast(`Copied UPI ID: ${UPI_ID}`);
    } catch {
      showToast(`UPI ID: ${UPI_ID}`);
    }
  });

  // Modal Triggers & Close Handlers
  document.getElementById('qr-zoom-trigger').addEventListener('click', () => {
    qrModal.hidden = false;
  });
  document.getElementById('open-desk-btn').addEventListener('click', openDeskModal);
  document.getElementById('export-csv-btn').addEventListener('click', exportCsv);
  document.getElementById('clear-submissions-btn').addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    updateSubmissionsBadge();
    openDeskModal();
    showToast('Cleared local applications.');
  });

  [
    ['close-event-modal', eventModal],
    ['close-qr-modal', qrModal],
    ['close-pass-modal', passModal],
    ['close-desk-modal', deskModal]
  ].forEach(([btnId, modal]) => {
    document.getElementById(btnId).addEventListener('click', () => {
      modal.hidden = true;
    });
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.hidden = true;
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      [eventModal, qrModal, passModal, deskModal].forEach((m) => (m.hidden = true));
    }
  });

  // Mobile Menu
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  mobileMenuBtn.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
  });
  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Subtle Floating Gold Dust Canvas
  function initParticles() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = document.getElementById('gold-particles');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    window.addEventListener('resize', () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    const dots = Array.from({ length: 42 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.9 + Math.random() * 1.9,
      vy: 0.15 + Math.random() * 0.35,
      vx: (Math.random() - 0.5) * 0.2,
      a: 0.18 + Math.random() * 0.45
    }));

    function tick() {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        d.y -= d.vy;
        d.x += d.vx;
        if (d.y < -10) {
          d.y = h + 10;
          d.x = Math.random() * w;
        }
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 196, 81, ${d.a})`;
        ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    tick();
  }

  // Initialize
  renderEvents();
  renderEventPicker();
  updateSubmissionsBadge();
  updateCountdown();
  setInterval(updateCountdown, 30000);
  initParticles();
})();
