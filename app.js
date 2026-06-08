/* ============================================================
   ClinPath Cards — Main Application
   MUHS Clinical Pathology Flashcard PWA
   ============================================================ */

// === DATABASE MODULE ===
const DB = {
  name: 'ClinPathDB',
  version: 2,
  db: null,
  _failed: false,

  async init() {
    return new Promise((resolve) => {
      try {
        const req = indexedDB.open(this.name, this.version);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains('instruments')) db.createObjectStore('instruments', { keyPath: 'id' });
          if (!db.objectStoreNames.contains('progress')) db.createObjectStore('progress', { keyPath: 'instrumentId' });
          if (!db.objectStoreNames.contains('images')) db.createObjectStore('images', { keyPath: 'key' });
          if (!db.objectStoreNames.contains('sessions')) db.createObjectStore('sessions', { keyPath: 'id' });
        };
        req.onsuccess = (e) => { this.db = e.target.result; resolve(); };
        req.onerror = (e) => { console.warn('IndexedDB blocked or unavailable:', e); this._failed = true; resolve(); };
      } catch (e) {
        console.warn('IndexedDB exception:', e);
        this._failed = true;
        resolve();
      }
    });
  },

  _tx(store, mode) {
    if (this._failed || !this.db) return null;
    return this.db.transaction(store, mode).objectStore(store);
  },

  async getAll(store) {
    return new Promise((resolve) => {
      const tx = this._tx(store, 'readonly');
      if (!tx) return resolve([]);
      const req = tx.getAll();
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve([]);
    });
  },

  async get(store, key) {
    return new Promise((resolve) => {
      const tx = this._tx(store, 'readonly');
      if (!tx) return resolve(null);
      const req = tx.get(key);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    });
  },

  async put(store, data) {
    return new Promise((resolve) => {
      const tx = this._tx(store, 'readwrite');
      if (!tx) return resolve();
      const req = tx.put(data);
      req.onsuccess = () => resolve();
      req.onerror = () => resolve();
    });
  },

  async getProgress(id) {
    const result = await this.get('progress', id);
    return result ? result.status : 'unseen';
  },

  async setProgress(id, status) {
    await this.put('progress', { instrumentId: id, status, updatedAt: Date.now() });
  },

  async getAllProgress() {
    return this.getAll('progress');
  },

  async saveImage(key, blob) {
    await this.put('images', { key, blob, savedAt: Date.now() });
  },

  async getImage(key) {
    const result = await this.get('images', key);
    return result ? result.blob : null;
  },

  async getSessionStats() {
    const result = await this.get('sessions', 'current');
    return result || { id: 'current', studied: 0, correct: 0, streak: 0 };
  },

  async updateSessionStats(data) {
    const current = await this.getSessionStats();
    await this.put('sessions', { ...current, ...data });
  }
};


// === STATE MODULE ===
const State = {
  currentDeck: 'instruments',
  factSectionFilter: 'All'
};

// === DATA MODULE ===
const Data = {
  instruments: [],
  facts: [],

  async load() {
    const rawInst = window.INSTRUMENTS || [];
    this.instruments = [];
    for (const inst of rawInst) {
      this.instruments.push({ _virtualId: inst.id + '_id', _type: 'identification', ...inst });
    }
    
    const rawFacts = window.FACT_CARDS || [];
    this.facts = [];
    for (const fact of rawFacts) {
      this.facts.push({ _virtualId: fact.id, _type: 'fact', ...fact });
    }
    return true;
  },

  get currentList() {
    if (State.currentDeck === 'instruments') {
      return this.instruments;
    } else {
      if (State.factSectionFilter === 'All') return this.facts;
      return this.facts.filter(f => f.section === State.factSectionFilter);
    }
  },

  getById(id) {
    return this.instruments.find(i => i.id === id) || this.facts.find(f => f.id === id);
  },

  getByIndex(i) {
    return this.currentList[i] || null;
  },

  getTotal() {
    return this.currentList.length;
  },

  getRandom(exclude, count) {
    // Only used for instruments quiz mode
    const unique = [...new Map(this.instruments.map(item => [item.id, item])).values()];
    const pool = unique.filter(i => i.id !== exclude);
    const shuffled = pool.sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
  }
};


// === IMAGE MODULE ===
const Images = {
  _uploadCallback: null,

  generatePlaceholder(name, categoryIcon, category) {
    const hue = this._hashToHue(name);
    const icon = categoryIcon || '🔬';
    const shortName = name.length > 24 ? name.substring(0, 22) + '…' : name;
    const escapedName = shortName.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
    const escapedCat = (category || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:hsl(${hue},20%,12%)"/>
          <stop offset="100%" style="stop-color:hsl(${hue},25%,8%)"/>
        </linearGradient>
        <linearGradient id="accent" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color:#e8b84b;stop-opacity:0.3"/>
          <stop offset="100%" style="stop-color:#e8b84b;stop-opacity:0.05"/>
        </linearGradient>
      </defs>
      <rect width="300" height="300" fill="url(#bg)"/>
      <rect x="20" y="20" width="260" height="260" rx="16" fill="none" stroke="#e8b84b" stroke-width="1" opacity="0.15"/>
      <circle cx="150" cy="120" r="60" fill="url(#accent)"/>
      <text x="150" y="130" text-anchor="middle" font-size="48">${icon}</text>
      <text x="150" y="210" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="bold" fill="#e8b84b">${escapedName}</text>
      <text x="150" y="235" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#8a9bb0" text-transform="uppercase" letter-spacing="2">${escapedCat}</text>
      <line x1="100" y1="250" x2="200" y2="250" stroke="#e8b84b" stroke-width="1" opacity="0.2"/>
    </svg>`)}`;
  },

  _hashToHue(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    return Math.abs(hash) % 360;
  },

  async getLabImage(instrumentId) {
    const blob = await DB.getImage('lab-' + instrumentId);
    if (blob) return URL.createObjectURL(blob);
    return null;
  },

  async uploadLabImage(instrumentId) {
    const input = document.getElementById('image-upload-input');
    return new Promise((resolve) => {
      this._uploadCallback = async (file) => {
        try {
          const resized = await this._resizeImage(file, 800);
          await DB.saveImage('lab-' + instrumentId, resized);
          resolve(URL.createObjectURL(resized));
        } catch (e) {
          console.error('Upload error:', e);
          resolve(null);
        }
      };
      input.click();
    });
  },

  async _resizeImage(file, maxWidth) {
    return new Promise((resolve) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        URL.revokeObjectURL(url);
        const canvas = document.createElement('canvas');
        let w = img.width, h = img.height;
        if (w > maxWidth) {
          h = (h * maxWidth) / w;
          w = maxWidth;
        }
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        canvas.toBlob((blob) => resolve(blob), 'image/jpeg', 0.85);
      };
      img.src = url;
    });
  },

  init() {
    const input = document.getElementById('image-upload-input');
    input.addEventListener('change', (e) => {
      if (e.target.files[0] && this._uploadCallback) {
        this._uploadCallback(e.target.files[0]);
        this._uploadCallback = null;
        e.target.value = '';
      }
    });
  }
};


// === CARD RENDERER ===
const CardRenderer = {
  renderFactFront(fact, index, total) {
    const front = document.getElementById('card-front');
    const num = `${index + 1}/${total}`;
    
    front.innerHTML = `
      <div class="fact-front">
        <div class="fact-section-badge">${fact.section_icon} ${fact.section}</div>
        <div class="card-number" style="position:absolute; top:16px; right:16px;">${num}</div>
        <h2 class="fact-question">${fact.question}</h2>
      </div>
    `;
  },

  renderFactBack(fact) {
    const back = document.getElementById('card-back');
    back.innerHTML = `
      <div class="fact-back">
        <div class="fact-block answer">
          <div class="fact-block-title">✅ Answer</div>
          <div class="fact-block-content">${fact.answer}</div>
        </div>
        <div class="fact-block tip">
          <div class="fact-block-title">💡 Tip to Remember</div>
          <div class="fact-block-content">${fact.tip}</div>
        </div>
        <div class="fact-block explanation">
          <div class="fact-block-title">📖 Why it Matters</div>
          <div class="fact-block-content">${fact.explanation}</div>
        </div>
      </div>
    `;
  },

  async renderFront(instrument, cardType, index, total) {
    const front = document.getElementById('card-front');
    const num = `${index + 1}/${total}`;
    const placeholder = Images.generatePlaceholder(instrument.name, instrument.categoryIcon, instrument.category);

    const rawRefUrl = instrument.image_ref || null;

    function safeImg(src, alt, cssClass) {
      const img = document.createElement('img');
      img.alt = alt;
      img.className = cssClass || '';
      if (src && (src.includes('bone_marrow') || src.includes('vim_silverman') || src.includes('lumbar_puncture'))) {
        img.style.cssText = 'width:100%;height:100%;object-fit:cover;object-position:top;border-radius:12px;';
      } else if (src && src.includes('needle_gauge_table')) {
        img.style.cssText = 'width:100%;height:100%;object-fit:cover;object-position:bottom;border-radius:12px;';
      } else {
        img.style.cssText = 'width:100%;height:100%;object-fit:contain;padding:8px;';
      }
      img.onerror = function() { this.onerror=null; this.src = placeholder; };
      img.src = src || placeholder;
      return img;
    }

    front.innerHTML = `
      <div class="card-number">${num}</div>
      <div class="image-split" style="grid-template-columns: 1fr;">
        <div class="image-panel reference" id="panel-ref" style="aspect-ratio: auto; height: 100%;">
        </div>
      </div>`;

    const refImg = safeImg(rawRefUrl, 'Instrument image');
    front.querySelector('#panel-ref').prepend(refImg);
  },

  renderIdentificationBack(instrument) {
    const back = document.getElementById('card-back');
    const ci = instrument.card_identification || {};
    const cn = instrument.clinical_notes || {};
    const cu = instrument.card_uses || {};
    const aliases = instrument.aliases && instrument.aliases.length > 0
      ? `<div class="aliases">Also known as: ${instrument.aliases.join(', ')}</div>` : '';

    let physicalRows = '';
    if (ci.material) physicalRows += `<div class="detail-row"><span class="detail-label">Material</span><span class="detail-value">${ci.material}</span></div>`;
    if (ci.dimensions) physicalRows += `<div class="detail-row"><span class="detail-label">Dimensions</span><span class="detail-value mono">${ci.dimensions}</span></div>`;
    if (ci.color_coding) physicalRows += `<div class="detail-row"><span class="detail-label">Color Coding</span><span class="detail-value">${ci.color_coding}</span></div>`;
    if (ci.distinguishing_features) physicalRows += `<div class="detail-row"><span class="detail-label">Features</span><span class="detail-value">${ci.distinguishing_features}</span></div>`;

    let primaryUseHtml = '';
    if (cu.primary_use || cu.department) {
      primaryUseHtml = `
        <div class="detail-section">
          <button class="section-header" onclick="CardRenderer.toggleSection(this)">Primary Use & Department <span class="chevron">▸</span></button>
          <div class="section-content">
            ${cu.primary_use ? `<p style="font-size:0.88rem;line-height:1.6;color:var(--text-primary)">${cu.primary_use}</p>` : ''}
            ${cu.department ? `<div class="detail-row" style="margin-top:8px"><span class="detail-label">Department</span><span class="detail-value">${cu.department}</span></div>` : ''}
          </div>
        </div>`;
    }

    let testsHtml = '';
    if (cu.tests && cu.tests.length > 0) {
      testsHtml = `
        <div class="detail-section">
          <button class="section-header" onclick="CardRenderer.toggleSection(this)">Tests & Applications <span class="chevron">▸</span></button>
          <div class="section-content">
            <div class="test-pills">${cu.tests.map(t => `<span class="test-pill">${t}</span>`).join('')}</div>
          </div>
        </div>`;
    }

    let contentsHtml = '';
    if (instrument.contents_additives) {
      const ca = instrument.contents_additives;
      contentsHtml = `
        <div class="detail-section">
          <button class="section-header" onclick="CardRenderer.toggleSection(this)">Contents / Additives <span class="chevron">▸</span></button>
          <div class="section-content">
            <div class="additive-card">
              ${ca.additive ? `<div class="detail-row"><span class="detail-label">Additive</span><span class="detail-value">${ca.additive}</span></div>` : ''}
              ${ca.mechanism ? `<div class="detail-row"><span class="detail-label">Mechanism</span><span class="detail-value">${ca.mechanism}</span></div>` : ''}
              ${ca.ratio ? `<div class="detail-row"><span class="detail-label">Ratio</span><span class="detail-value mono">${ca.ratio}</span></div>` : ''}
            </div>
          </div>
        </div>`;
    }

    let normalValuesHtml = '';
    if (cu.normal_values && Object.keys(cu.normal_values).length > 0) {
      const rows = Object.entries(cu.normal_values)
        .map(([key, val]) => `<tr><td>${key.replace(/_/g, ' ')}</td><td>${val}</td></tr>`)
        .join('');
      normalValuesHtml = `
        <div class="detail-section">
          <button class="section-header" onclick="CardRenderer.toggleSection(this)">Normal Values <span class="chevron">▸</span></button>
          <div class="section-content">
            <table class="normal-values-table">${rows}</table>
          </div>
        </div>`;
    }

    const identifyTips = ci.how_to_identify
      ? `<div class="detail-section">
           <button class="section-header" onclick="CardRenderer.toggleSection(this)">How to Identify <span class="chevron">▸</span></button>
           <div class="section-content">
             <div class="identify-tips">${ci.how_to_identify}</div>
           </div>
         </div>` : '';

    let precautionsHtml = '';
    if (cu.precautions && cu.precautions.length > 0) {
      precautionsHtml = `
        <div class="detail-section">
          <button class="section-header" onclick="CardRenderer.toggleSection(this)">Precautions <span class="chevron">▸</span></button>
          <div class="section-content">
            <ul class="exam-tips-list">${cu.precautions.map(p => `<li>${p}</li>`).join('')}</ul>
          </div>
        </div>`;
    }

    let clinicalNotesHtml = '';
    if (cu.clinical_notes) {
      clinicalNotesHtml = `
        <div class="detail-section">
          <button class="section-header" onclick="CardRenderer.toggleSection(this)">Clinical Notes <span class="chevron">▸</span></button>
          <div class="section-content">
            <p style="font-size:0.82rem;line-height:1.6;color:var(--text-secondary)">${cu.clinical_notes}</p>
          </div>
        </div>`;
    }

    let examTipsHtml = '';
    if (cn.exam_tips && cn.exam_tips.length > 0) {
      examTipsHtml = `
        <div class="detail-section">
          <button class="section-header" onclick="CardRenderer.toggleSection(this)">Exam Tips <span class="chevron">▸</span></button>
          <div class="section-content">
            <ul class="exam-tips-list">${cn.exam_tips.map(t => `<li>${t}</li>`).join('')}</ul>
          </div>
        </div>`;
    }

    let mnemonicsHtml = '';
    if (cn.mnemonics && cn.mnemonics.length > 0) {
      mnemonicsHtml = `
        <div class="detail-section">
          <button class="section-header" onclick="CardRenderer.toggleSection(this)">Mnemonics <span class="chevron">▸</span></button>
          <div class="section-content">
            ${cn.mnemonics.map(m => `<div class="mnemonic-box"><p>${m}</p></div>`).join('')}
          </div>
        </div>`;
    }

    const robbins = instrument.robbins_verified
      ? `<div class="robbins-badge verified">✓ Verified with Robbins Pathology</div>`
      : `<div class="robbins-badge notes-only">📋 Notes Only</div>`;

    back.innerHTML = `
      <div class="card-back-content">
        <h2 class="instrument-name">${instrument.name}</h2>
        ${aliases}
        <span class="category-badge">${instrument.categoryIcon || '🔬'} ${instrument.category}</span>

        <div class="detail-section">
          <button class="section-header" onclick="CardRenderer.toggleSection(this)">Physical Description <span class="chevron">▸</span></button>
          <div class="section-content">${physicalRows}</div>
        </div>

        ${primaryUseHtml}
        ${testsHtml}
        ${contentsHtml}
        ${identifyTips}
        ${normalValuesHtml}
        ${clinicalNotesHtml}
        ${precautionsHtml}
        ${examTipsHtml}
        ${mnemonicsHtml}
        ${robbins}

        <div class="card-actions">
          <button class="status-btn known" onclick="Progress.markCard('${instrument._virtualId}','known')">✅ Known</button>
          <button class="status-btn review" onclick="Progress.markCard('${instrument._virtualId}','review')">❓ Review</button>
        </div>
      </div>`;

    // Bug 7: Auto-collapse all sections except the first
    back.querySelectorAll('.detail-section').forEach((sec, i) => {
      if (i > 0) sec.classList.add('collapsed');
    });
  },

  renderUsesBack(instrument) {
    const back = document.getElementById('card-back');
    const cu = instrument.card_uses || {};
    const cn = instrument.clinical_notes || {};

    let testsHtml = '';
    if (cu.tests && cu.tests.length > 0) {
      testsHtml = `
        <div class="detail-section">
          <button class="section-header" onclick="CardRenderer.toggleSection(this)">Tests & Applications <span class="chevron">▸</span></button>
          <div class="section-content">
            <div class="test-pills">${cu.tests.map(t => `<span class="test-pill">${t}</span>`).join('')}</div>
          </div>
        </div>`;
    }

    let normalValuesHtml = '';
    if (cu.normal_values && Object.keys(cu.normal_values).length > 0) {
      const rows = Object.entries(cu.normal_values)
        .map(([key, val]) => `<tr><td>${key.replace(/_/g, ' ')}</td><td>${val}</td></tr>`)
        .join('');
      normalValuesHtml = `
        <div class="detail-section">
          <button class="section-header" onclick="CardRenderer.toggleSection(this)">Normal Values <span class="chevron">▸</span></button>
          <div class="section-content">
            <table class="normal-values-table">${rows}</table>
          </div>
        </div>`;
    }

    let precautionsHtml = '';
    if (cu.precautions && cu.precautions.length > 0) {
      precautionsHtml = `
        <div class="detail-section">
          <button class="section-header" onclick="CardRenderer.toggleSection(this)">Precautions <span class="chevron">▸</span></button>
          <div class="section-content">
            <ul class="exam-tips-list">${cu.precautions.map(p => `<li>${p}</li>`).join('')}</ul>
          </div>
        </div>`;
    }

    let examTipsHtml = '';
    if (cn.exam_tips && cn.exam_tips.length > 0) {
      examTipsHtml = `
        <div class="detail-section">
          <button class="section-header" onclick="CardRenderer.toggleSection(this)">Exam Tips <span class="chevron">▸</span></button>
          <div class="section-content">
            <ul class="exam-tips-list">${cn.exam_tips.map(t => `<li>${t}</li>`).join('')}</ul>
          </div>
        </div>`;
    }

    let mnemonicsHtml = '';
    if (cn.mnemonics && cn.mnemonics.length > 0) {
      mnemonicsHtml = `
        <div class="detail-section">
          <button class="section-header" onclick="CardRenderer.toggleSection(this)">Mnemonics <span class="chevron">▸</span></button>
          <div class="section-content">
            ${cn.mnemonics.map(m => `<div class="mnemonic-box"><p>${m}</p></div>`).join('')}
          </div>
        </div>`;
    }

    let contentsHtml = '';
    if (instrument.contents_additives) {
      const ca = instrument.contents_additives;
      contentsHtml = `
        <div class="detail-section">
          <button class="section-header" onclick="CardRenderer.toggleSection(this)">Contents / Additives <span class="chevron">▸</span></button>
          <div class="section-content">
            <div class="additive-card">
              ${ca.additive ? `<div class="detail-row"><span class="detail-label">Additive</span><span class="detail-value">${ca.additive}</span></div>` : ''}
              ${ca.mechanism ? `<div class="detail-row"><span class="detail-label">Mechanism</span><span class="detail-value">${ca.mechanism}</span></div>` : ''}
              ${ca.ratio ? `<div class="detail-row"><span class="detail-label">Ratio</span><span class="detail-value mono">${ca.ratio}</span></div>` : ''}
            </div>
          </div>
        </div>`;
    }

    const robbins = instrument.robbins_verified
      ? `<div class="robbins-badge verified">✓ Verified with Robbins Pathology</div>`
      : `<div class="robbins-badge notes-only">📋 Notes Only</div>`;

    back.innerHTML = `
      <div class="card-back-content">
        <h2 class="instrument-name">${instrument.name}</h2>
        <span class="category-badge">${instrument.categoryIcon || '🔬'} ${instrument.category}</span>

        <div class="detail-section">
          <button class="section-header" onclick="CardRenderer.toggleSection(this)">Primary Use <span class="chevron">▸</span></button>
          <div class="section-content">
            <p style="font-size:0.88rem;line-height:1.6;color:var(--text-primary)">${cu.primary_use || ''}</p>
            ${cu.department ? `<div class="detail-row" style="margin-top:8px"><span class="detail-label">Department</span><span class="detail-value">${cu.department}</span></div>` : ''}
          </div>
        </div>

        ${testsHtml}
        ${contentsHtml}
        ${normalValuesHtml}

        <div class="detail-section">
          <button class="section-header" onclick="CardRenderer.toggleSection(this)">Clinical Notes <span class="chevron">▸</span></button>
          <div class="section-content">
            <p style="font-size:0.82rem;line-height:1.6;color:var(--text-secondary)">${cu.clinical_notes || ''}</p>
          </div>
        </div>

        ${precautionsHtml}
        ${examTipsHtml}
        ${mnemonicsHtml}
        ${robbins}

        <div class="card-actions">
          <button class="status-btn known" onclick="Progress.markCard('${instrument._virtualId}','known')">✅ Known</button>
          <button class="status-btn review" onclick="Progress.markCard('${instrument._virtualId}','review')">❓ Review</button>
        </div>
      </div>`;

    // Bug 7: Auto-collapse all sections except the first
    back.querySelectorAll('.detail-section').forEach((sec, i) => {
      if (i > 0) sec.classList.add('collapsed');
    });
  },

  toggleSection(btn) {
    const section = btn.closest('.detail-section');
    section.classList.toggle('collapsed');
  }
};


// === STUDY MODES ===
const StudyModes = {
  current: 'hint',

  setMode(mode) {
    if (mode === 'progress') {
      Progress.showOverlay();
      return;
    }

    this.current = mode;

    // Update bottom nav
    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.mode === mode);
    });

    // Hide all overlays
    document.getElementById('identify-overlay').classList.add('hidden');
    document.getElementById('quiz-overlay').classList.add('hidden');
    document.getElementById('progress-overlay').classList.add('hidden');

    // Show relevant UI
    const actionBar = document.getElementById('action-bar');
    const hintPanel = document.getElementById('hint-panel');

    if (mode === 'hint') {
      actionBar.classList.remove('hidden');
      this.hint.reset();
    } else {
      actionBar.classList.add('hidden');
      hintPanel.classList.add('hidden');
    }

    if (mode === 'identify') {
      this.identify.show();
    } else if (mode === 'quiz') {
      this.quiz.show();
    }
  },

  // Hint Mode
  hint: {
    currentHintIndex: 0,

    reset() {
      this.currentHintIndex = 0;
      const panel = document.getElementById('hint-panel');
      panel.innerHTML = '';
      panel.classList.add('hidden');
      document.getElementById('btn-hint').classList.remove('hidden');
      document.getElementById('btn-reveal').classList.add('hidden');
    },

    showNext() {
      const instrument = Data.getByIndex(Nav.currentIndex);
      if (!instrument) return;
      const hints = instrument.hints_identification || [];

      const panel = document.getElementById('hint-panel');
      panel.classList.remove('hidden');

      if (this.currentHintIndex < hints.length) {
        const hint = hints[this.currentHintIndex];
        const num = this.currentHintIndex + 1;
        const total = hints.length;

        const hintEl = document.createElement('div');
        hintEl.className = 'hint-item';
        hintEl.innerHTML = `<span class="hint-num">Hint ${num}/${total}</span><span class="hint-text">${hint}</span>`;
        panel.appendChild(hintEl);
        this.currentHintIndex++;

        if (this.currentHintIndex >= hints.length) {
          document.getElementById('btn-hint').classList.add('hidden');
          document.getElementById('btn-reveal').classList.remove('hidden');
        }
      }
    }
  },

  // Identify Mode
  identify: {
    show() {
      const instrument = Data.getByIndex(Nav.currentIndex);
      if (!instrument) return;

      const overlay = document.getElementById('identify-overlay');
      overlay.classList.remove('hidden');

      // Generate 4 options
      this.generateOptions(instrument);

      // Clear input and feedback
      document.getElementById('identify-input').value = '';
      document.getElementById('identify-feedback').innerHTML = '';
      document.getElementById('identify-feedback').className = '';
    },

    generateOptions(correctInstrument) {
      const others = Data.getRandom(correctInstrument.id, 3);
      const options = [correctInstrument, ...others].sort(() => Math.random() - 0.5);

      const container = document.getElementById('identify-options');
      container.innerHTML = options.map(opt => `
        <button class="identify-option" data-id="${opt.id}">${opt.name}</button>
      `).join('');

      container.querySelectorAll('.identify-option').forEach(btn => {
        btn.addEventListener('click', () => {
          this.checkOptionAnswer(btn.dataset.id, correctInstrument.id, container);
        });
      });
    },

    checkOptionAnswer(selectedId, correctId, container) {
      const buttons = container.querySelectorAll('.identify-option');
      buttons.forEach(btn => {
        btn.disabled = true;
        if (btn.dataset.id === correctId) btn.classList.add('correct');
        if (btn.dataset.id === selectedId && selectedId !== correctId) btn.classList.add('wrong');
      });

      const feedback = document.getElementById('identify-feedback');
      const instrument = Data.getById(correctId);

      if (selectedId === correctId) {
        feedback.className = 'feedback-correct';
        feedback.innerHTML = `✅ Correct! It's the <strong>${instrument.name}</strong>.`;
        Progress.markCard(instrument._virtualId, 'known');
      } else {
        feedback.className = 'feedback-wrong';
        feedback.innerHTML = `❌ Wrong! The correct answer is <strong>${instrument.name}</strong>.`;
        twins.forEach(t => Progress.markCard(t._virtualId, 'review'));
      }
    },

    checkAnswer(input) {
    const instrument = Data.getByIndex(Nav.currentIndex);
    if (!instrument) return;
    const twins = Data.instruments.filter(i => i.id === instrument.id);
      if (!instrument) return;

      const normalizedInput = input.trim().toLowerCase();
      const matches = [instrument.name.toLowerCase(), ...(instrument.aliases || []).map(a => a.toLowerCase())];
      const isCorrect = matches.some(m =>
        m === normalizedInput ||
        m.includes(normalizedInput) ||
        normalizedInput.includes(m)
      );

      const feedback = document.getElementById('identify-feedback');
      if (isCorrect) {
        feedback.className = 'feedback-correct';
        feedback.innerHTML = `✅ Correct! It's the <strong>${instrument.name}</strong>.`;
        Progress.markCard(instrument._virtualId, 'known');
      } else {
        feedback.className = 'feedback-wrong';
        feedback.innerHTML = `❌ Not quite. The answer is <strong>${instrument.name}</strong>.`;
        twins.forEach(t => Progress.markCard(t._virtualId, 'review'));
      }
    }
  },

  // Quiz Mode
  quiz: {
    show() {
      const instrument = Data.getByIndex(Nav.currentIndex);
      if (!instrument) return;

      const overlay = document.getElementById('quiz-overlay');
      overlay.classList.remove('hidden');

      document.getElementById('quiz-instrument-name').textContent = instrument.name;
      document.getElementById('quiz-answer').value = '';
      document.getElementById('quiz-feedback').innerHTML = '';
      document.getElementById('quiz-feedback').className = '';
    },

    checkAnswer(input) {
    const instrument = Data.getByIndex(Nav.currentIndex);
    if (!instrument) return;
    const twins = Data.instruments.filter(i => i.id === instrument.id);
      if (!instrument) return;

      const cu = instrument.card_uses || {};
    const cn = instrument.clinical_notes || {};
      const feedback = document.getElementById('quiz-feedback');
      const normalizedInput = input.trim().toLowerCase();

      if (normalizedInput.length < 3) {
        feedback.className = 'feedback-wrong';
        feedback.innerHTML = 'Please type a more detailed answer.';
        return;
      }

      // Check if answer contains relevant keywords
      const keywords = [
        ...(cu.tests || []),
        cu.primary_use || '',
        cu.department || ''
      ].join(' ').toLowerCase().split(/\W+/).filter(w => w.length > 3);

      const inputWords = normalizedInput.split(/\W+/).filter(w => w.length > 3);
      const matchCount = inputWords.filter(w => keywords.some(k => k.includes(w) || w.includes(k))).length;
      const matchRatio = inputWords.length > 0 ? matchCount / inputWords.length : 0;

      if (matchRatio >= 0.3 || matchCount >= 2) {
        feedback.className = 'feedback-correct';
        feedback.innerHTML = `✅ Good answer! <br><strong>Full answer:</strong> ${cu.primary_use}. Tests: ${(cu.tests || []).slice(0, 4).join(', ')}.`;
        Progress.markCard(instrument._virtualId, 'known');
      } else {
        feedback.className = 'feedback-wrong';
        feedback.innerHTML = `❌ Needs work. <br><strong>Correct answer:</strong> ${cu.primary_use}. <br><strong>Tests:</strong> ${(cu.tests || []).slice(0, 4).join(', ')}.`;
        twins.forEach(t => Progress.markCard(t._virtualId, 'review'));
      }
    }
  }
};


const Nav = {
  currentIndex: 0,
  isFlipped: false,
  _touchStartX: 0,
  _touchStartY: 0,
  _touchStartTime: 0,
  _animating: false,

  async goTo(index) {
    if (this._animating) return;
    const total = Data.getTotal();
    if (total === 0) return;

    // Clamp
    const newIndex = Math.max(0, Math.min(index, total - 1));
    if (newIndex === this.currentIndex && this.isFlipped === false) {
      // Just re-render
      await this.renderCurrentCard();
      return;
    }

    const direction = newIndex > this.currentIndex ? 'left' : 'right';
    this.currentIndex = newIndex;
    this.isFlipped = false;

    const flashcard = document.getElementById('flashcard');
    flashcard.classList.remove('flipped');

    // Animate
    this._animating = true;
    const container = document.getElementById('card-container');
    container.classList.add(direction === 'left' ? 'card-slide-left' : 'card-slide-right');

    await this._wait(250);
    container.classList.remove('card-slide-left', 'card-slide-right');

    await this.renderCurrentCard();

    if (StudyModes.current === 'identify') StudyModes.identify.show();
    else if (StudyModes.current === 'quiz') StudyModes.quiz.show();

    container.classList.add('card-slide-in');
    await this._wait(300);
    container.classList.remove('card-slide-in');
    this._animating = false;

    // Reset hints
    StudyModes.hint.reset();

    // Update progress counter
    this.updateProgressCounter();
  },

  async renderCurrentCard() {
    const total = Data.getTotal();
    const current = Data.getByIndex(this.currentIndex);
    
    if (!current) return;

    if (State.currentDeck === 'instruments') {
      await CardRenderer.renderFront(current, current.category, this.currentIndex, total);
      if (current._type === 'identification') {
        CardRenderer.renderIdentificationBack(current);
      } else {
        CardRenderer.renderUsesBack(current);
      }
      document.getElementById('btn-hint').style.display = '';
      if (Nav.isFlipped) {
         document.getElementById('btn-hint').classList.add('hidden');
      } else {
         document.getElementById('btn-hint').classList.remove('hidden');
      }
    } else {
      CardRenderer.renderFactFront(current, this.currentIndex, total);
      CardRenderer.renderFactBack(current);
      // Fact cards don't use hints, just reveal directly
      document.getElementById('btn-hint').style.display = 'none';
      document.getElementById('btn-reveal').classList.remove('hidden');
    }
  },

  next() { this.goTo(this.currentIndex + 1); },
  prev() { this.goTo(this.currentIndex - 1); },

  flipCard() {
    const flashcard = document.getElementById('flashcard');
    this.isFlipped = !this.isFlipped;
    flashcard.classList.toggle('flipped', this.isFlipped);
  },

  updateProgressCounter() {
    const total = Data.getTotal();
    document.getElementById('progress-counter').textContent = `${this.currentIndex + 1}/${total}`;
  },

  initSwipe() {
    const viewport = document.getElementById('card-viewport');

    viewport.addEventListener('touchstart', (e) => {
      this._touchStartX = e.touches[0].clientX;
      this._touchStartY = e.touches[0].clientY;
      this._touchStartTime = Date.now();
    }, { passive: true });

    viewport.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - this._touchStartX;
      const dy = e.changedTouches[0].clientY - this._touchStartY;
      const dt = Date.now() - this._touchStartTime;

      // Must be horizontal, fast enough, and long enough
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5 && dt < 500) {
        if (dx < 0) this.next();
        else this.prev();
      }
    }, { passive: true });

    // Also handle tap on card for flip
    const container = document.getElementById('card-container');
    container.addEventListener('click', (e) => {
      // Don't flip if clicking a button, link, or upload placeholder
      if (e.target.closest('button, a, .upload-placeholder, .status-btn, .section-header')) return;
      this.flipCard();
    });
  },

  _wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
};


// === PROGRESS ===
const Progress = {
  async markCard(instrumentId, status) {
    await DB.setProgress(instrumentId, status);

    // Update session stats
    const stats = await DB.getSessionStats();
    stats.studied = (stats.studied || 0) + 1;
    if (status === 'known') {
      stats.correct = (stats.correct || 0) + 1;
      stats.streak = (stats.streak || 0) + 1;
    } else {
      stats.streak = 0;
    }
    await DB.updateSessionStats(stats);

    Nav.updateProgressCounter();
  },

  async showOverlay() {
    const overlay = document.getElementById('progress-overlay');
    overlay.classList.remove('hidden');
    await this.renderGrid();
    await this.renderStats();
  },

  async renderGrid() {
    const grid = document.getElementById('progress-grid');
    const allProgress = await DB.getAllProgress();
    const progressMap = {};
    allProgress.forEach(p => { progressMap[p.instrumentId] = p.status; });

    grid.innerHTML = Data.instruments.map((inst, i) => {
      const status = progressMap[inst._virtualId] || 'unseen';
      return `<button class="progress-dot ${status}" data-index="${i}" title="${inst.name} (${inst._type})">${i + 1}</button>`;
    }).join('');

    grid.querySelectorAll('.progress-dot').forEach(dot => {
      dot.addEventListener('click', () => {
        const idx = parseInt(dot.dataset.index);
        document.getElementById('progress-overlay').classList.add('hidden');
        Nav.goTo(idx);
      });
    });
  },

  async renderStats() {
    const statsContainer = document.getElementById('progress-stats');
    const allProgress = await DB.getAllProgress();
    const total = Data.getTotal();

    let known = 0, review = 0;
    allProgress.forEach(p => {
      if (p.status === 'known') known++;
      else if (p.status === 'review') review++;
    });

    const sessionStats = await DB.getSessionStats();

    statsContainer.innerHTML = `
      <div class="stat-card">
        <div class="stat-value">${known}</div>
        <div class="stat-label">Known</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${review}</div>
        <div class="stat-label">Review</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${Math.max(0, total - known - review)}</div>
        <div class="stat-label">Not Started</div>
      </div>`;
  }
};


// === CONNECTIVITY ===
const Connectivity = {
  init() {
    window.addEventListener('online', () => this.update(true));
    window.addEventListener('offline', () => this.update(false));
    this.update(navigator.onLine);
  },

  update(isOnline) {
    const dot = document.getElementById('connectivity-dot');
    dot.className = `dot ${isOnline ? 'online' : 'offline'}`;
  }
};


// === APP INIT ===
async function initApp() {
  try {
    await DB.init();
    await Data.load();
    Images.init();
    Connectivity.init();
    Nav.initSwipe();

    if (Data.getTotal() > 0) {
      await Nav.goTo(0);
      Nav.updateProgressCounter();
    }

    
      // Sidebar Menu Logic
      const menuBtn = document.getElementById('menu-btn');
      const closeSidebarBtn = document.getElementById('close-sidebar');
      const sidebar = document.getElementById('sidebar');
      const sidebarBackdrop = document.getElementById('sidebar-backdrop');

      const closeSidebar = () => {
        sidebar.classList.add('hidden');
        sidebarBackdrop.classList.add('hidden');
      };

      menuBtn.addEventListener('click', () => {
        sidebar.classList.remove('hidden');
        sidebarBackdrop.classList.remove('hidden');
      });
      closeSidebarBtn.addEventListener('click', closeSidebar);
      sidebarBackdrop.addEventListener('click', closeSidebar);

      // Deck Switcher (Sidebar)
      document.querySelectorAll('.sidebar-item[data-deck]').forEach(btn => {
        btn.addEventListener('click', async (e) => {
          document.querySelectorAll('.sidebar-item[data-deck]').forEach(b => b.classList.remove('active'));
          e.target.classList.add('active');
          State.currentDeck = e.target.dataset.deck;
          
          if (State.currentDeck === 'facts') {
            document.getElementById('section-nav').classList.remove('hidden');
            document.getElementById('sidebar-modes-section').classList.add('hidden');
            // Hide bottom nav in facts deck since there's no progress/hint logic mapped properly for facts yet
            document.getElementById('bottom-nav').classList.add('hidden');
          } else {
            document.getElementById('section-nav').classList.add('hidden');
            document.getElementById('sidebar-modes-section').classList.remove('hidden');
            document.getElementById('bottom-nav').classList.remove('hidden');
          }
          
          if (Nav.isFlipped) Nav.flipCard();
          await Nav.goTo(0);
          Nav.updateProgressCounter();
          closeSidebar();
        });
      });

      // Study Modes (Sidebar)
      document.querySelectorAll('.mode-item').forEach(btn => {
        btn.addEventListener('click', (e) => {
          StudyModes.setMode(e.target.dataset.mode);
          closeSidebar();
        });
      });

      // Section Nav (Facts Deck)
      document.querySelectorAll('.section-chip').forEach(chip => {
        chip.addEventListener('click', async (e) => {
          document.querySelectorAll('.section-chip').forEach(c => c.classList.remove('active'));
          e.target.classList.add('active');
          State.factSectionFilter = e.target.dataset.section;
          
          if (Nav.isFlipped) Nav.flipCard();
          await Nav.goTo(0);
          Nav.updateProgressCounter();
        });
      });

      // Navigation arrows
    document.getElementById('nav-prev').addEventListener('click', () => Nav.prev());
    document.getElementById('nav-next').addEventListener('click', () => Nav.next());

    // Hint & Reveal buttons
    document.getElementById('btn-hint').addEventListener('click', () => StudyModes.hint.showNext());
    document.getElementById('btn-reveal').addEventListener('click', () => Nav.flipCard());

    // Bottom nav mode switching
    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.addEventListener('click', () => StudyModes.setMode(btn.dataset.mode));
    });

    // Close buttons for overlays
    document.getElementById('close-progress').addEventListener('click', () => {
      document.getElementById('progress-overlay').classList.add('hidden');
    });
    document.getElementById('close-identify').addEventListener('click', () => {
      document.getElementById('identify-overlay').classList.add('hidden');
    });
    document.getElementById('close-quiz').addEventListener('click', () => {
      document.getElementById('quiz-overlay').classList.add('hidden');
    });

    // Overlay backdrop clicks
    ['progress-overlay', 'identify-overlay', 'quiz-overlay'].forEach(id => {
      document.getElementById(id).addEventListener('click', (e) => {
        if (e.target === e.currentTarget) {
          e.currentTarget.classList.add('hidden');
        }
      });
    });

    // Identify submit
    document.getElementById('identify-submit').addEventListener('click', () => {
      const input = document.getElementById('identify-input').value;
      if (input.trim()) StudyModes.identify.checkAnswer(input);
    });
    document.getElementById('identify-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const input = e.target.value;
        if (input.trim()) StudyModes.identify.checkAnswer(input);
      }
    });

    // Quiz submit
    document.getElementById('quiz-submit').addEventListener('click', () => {
      const input = document.getElementById('quiz-answer').value;
      if (input.trim()) StudyModes.quiz.checkAnswer(input);
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      // Don't handle if typing in an input
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      switch (e.key) {
        case 'ArrowLeft': Nav.prev(); break;
        case 'ArrowRight': Nav.next(); break;
        case ' ':
          if (!document.activeElement.closest('#hint-panel')) {
            e.preventDefault();
            Nav.flipCard();
          }
          break;
        case 'h':
        case 'H':
          StudyModes.hint.showNext();
          break;
      }
    });

    // Register Service Worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js')
        .then(reg => console.log('SW registered:', reg.scope))
        .catch(err => console.warn('SW registration failed:', err));
    }

  } catch (err) {
    console.error('App initialization failed:', err);
  }
}

document.addEventListener('DOMContentLoaded', initApp);
