/* Browser-local preview. This editor has no publishing or authentication API. */
(() => {
  'use strict';

  const byId = id => document.getElementById(id);
  const dashboard = byId('dashboard');
  const status = byId('saveStatus');
  const bindings = new Map();
  let data, snapshot, toastTimer;
  let nextId = Date.now();
  let fieldId = 0;
  let dirty = false;
  let readingPhoto = false;

  // Each row contains one or two controls. The data values are assigned via
  // DOM properties, never interpolated into markup.
  const title = ['title', 'Title'];
  const year = ['year', 'Year'];
  const authors = ['authors', 'Authors (one per line)', 'authors'];
  const doi = ['link', 'DOI Link', 'link'];
  const links = [['ssrn', 'SSRN Link', 'link'], ['fullText', 'Full Text Link', 'link']];
  const abstract = ['abstract', 'Abstract (optional)', 'textarea'];
  const description = ['description', 'Description', 'textarea'];
  const lists = {
    research: [
      [title], [description]
    ],
    publications: [
      [title], [authors, ['journal', 'Journal']], [year, doi], links, [abstract]
    ],
    workingPapers: [
      [title], [authors, year], links, [doi],
      [['notes', 'Notes (optional, one per line)', 'notes']], [abstract]
    ],
    workInProgress: [
      [title], [['coauthors', 'Coauthors (optional, one per line)', 'authors']],
      [description], [['status', 'Status', ['In Progress', 'Writing', 'Submitted']]]
    ],
    conferences: [
      [['title', 'Presentation Title']],
      [['conference', 'Conference', 'textarea'], ['location', 'Location']],
      [['date', 'Date'], ['type', 'Type', ['Presentation', 'Poster', 'Attendee']]]
    ],
    education: [
      [['degree', 'Degree']], [['school', 'School'], year]
    ]
  };

  function toast(message) {
    const el = byId('toast');
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 3500);
  }

  function markDirty() {
    dirty = true;
    status.textContent = 'Unsaved changes';
    status.classList.remove('success');
  }

  function showPanel(name) {
    dashboard.querySelectorAll('.panel').forEach(panel => {
      panel.classList.toggle('active', panel.id === 'panel-' + name);
    });
    dashboard.querySelectorAll('[data-panel]').forEach(tab => {
      tab.classList.toggle('active', tab.dataset.panel === name);
    });
    byId('contentArea').scrollTop = 0;
  }

  function authorName(author) {
    return typeof author === 'string' ? author : author?.name || '';
  }

  function parseAuthors(names, previous) {
    // When names are reordered, links and self flags must follow the person.
    const available = Array.isArray(previous) ? previous.slice() : [];
    return names.map(name => {
      const match = available.findIndex(author => authorName(author).trim() === name);
      return match < 0 ? { name } : available.splice(match, 1)[0];
    });
  }

  function bind(input, item, key, kind) {
    const value = item[key];
    if (kind === 'authors' && Array.isArray(value)) {
      input.value = value.map(authorName).join('\n');
    } else if (kind === 'notes' && Array.isArray(value)) {
      input.value = value.join('\n');
    } else if (input.tagName !== 'SELECT' || value != null) {
      input.value = value ?? '';
    }
    const original = input.value;
    bindings.set(input, () => {
      // Preserve unsupported fields, original types and legacy values verbatim.
      if (input.value === original) {
        if (value !== undefined) item[key] = value;
        else delete item[key];
        return;
      }
      const text = input.value.trim();
      if (kind === 'authors' || kind === 'notes') {
        const lines = text.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
        item[key] = kind === 'authors' ? parseAuthors(lines, value) : lines;
      } else {
        item[key] = text;
      }
    });
  }

  function appendField(row, item, [key, caption, kind]) {
    const group = document.createElement('div');
    group.className = 'form-group';
    const label = document.createElement('label');
    label.textContent = caption;
    let input;
    if (Array.isArray(kind)) {
      input = document.createElement('select');
      const options = new Set(kind);
      if (item[key] != null) options.add(item[key]);
      options.forEach(text => input.add(new Option(text, text)));
    } else if (kind === 'textarea' || kind === 'authors' || kind === 'notes') {
      input = document.createElement('textarea');
    } else {
      input = document.createElement('input');
      input.type = 'text';
      if (kind === 'link') {
        input.inputMode = 'url';
        input.dataset.link = 'document';
      }
    }
    input.id = 'field-' + ++fieldId;
    input.name = key;
    label.htmlFor = input.id;
    bind(input, item, key, kind);
    group.append(label, input);
    row.append(group);
  }

  function initList(section, rows) {
    const panel = byId('panel-' + section);
    const container = panel.querySelector('[id$="Items"]');
    const items = data[section];
    function appendCard(item) {
      const card = document.createElement('div');
      card.className = 'item-card';
      const remove = document.createElement('button');
      remove.className = 'btn-remove';
      remove.textContent = '×';
      remove.setAttribute('aria-label', 'Remove item');
      remove.addEventListener('click', () => {
        items.splice(items.indexOf(item), 1);
        card.querySelectorAll('input, textarea, select').forEach(el => bindings.delete(el));
        card.remove();
        markDirty();
      });
      card.append(remove);
      rows.forEach(fields => {
        const row = document.createElement('div');
        if (fields.length > 1) row.className = 'item-card-row';
        fields.forEach(field => appendField(row, item, field));
        card.append(row);
      });
      container.append(card);
      return card;
    }
    items.forEach(appendCard);
    panel.querySelector('.btn-add').addEventListener('click', () => {
      const item = { id: ++nextId };
      rows.flat().forEach(([key, , kind]) => {
        item[key] = Array.isArray(kind) ? kind[0] :
          kind === 'authors' || kind === 'notes' ? [] : '';
      });
      items.push(item);
      appendCard(item).querySelector('input').focus();
      markDirty();
    });
  }

  function refreshAvatar() {
    const src = window.siteURL(data.personal.avatar, 'avatar');
    const photo = byId('avatarPreview');
    photo.hidden = !src;
    if (src) photo.src = src;
    else photo.removeAttribute('src');
  }

  byId('btnUpload').addEventListener('click', () => byId('avatarInput').click());
  byId('avatarInput').addEventListener('change', event => {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file || readingPhoto) return;
    if (!['image/jpeg', 'image/png'].includes(file.type) || file.size > 500 * 1024) {
      toast('Choose a JPEG or PNG of up to 500 KB.');
      return;
    }
    readingPhoto = true;
    const reader = new FileReader();
    reader.onloadend = async () => {
      try {
        const image = new Image();
        const src = window.siteURL(reader.result, 'avatar');
        if (!src) throw new Error('Invalid image');
        image.src = src;
        await image.decode();
        data.personal.avatar = src;
        refreshAvatar();
        markDirty();
      } catch {
        toast('Unable to read this image.');
      } finally {
        readingPhoto = false;
      }
    };
    reader.readAsDataURL(file);
  });
  byId('btnRemoveAvatar').addEventListener('click', () => {
    if (readingPhoto) return;
    data.personal.avatar = '';
    refreshAvatar();
    markDirty();
  });

  function save() {
    if (readingPhoto) return toast('Wait for your photo to finish loading.');
    for (const [input] of bindings) {
      const kind = input.dataset.link;
      if (kind) {
        const valid = !input.value.trim() || window.siteURL(input.value, kind);
        input.setCustomValidity(valid ? '' : 'Please enter a valid link.');
      }
      if (!input.checkValidity()) {
        showPanel(input.closest('.panel').id.slice('panel-'.length));
        input.reportValidity();
        return;
      }
    }
    // A second tab may have saved a newer revision while this page was open.
    if (snapshot !== JSON.stringify(window.loadSiteData())) {
      toast('Local data changed elsewhere. Copy your edits before reloading.');
      return;
    }
    bindings.forEach(commit => commit());
    if (!window.saveSiteData(data)) {
      markDirty();
      toast('Save failed. Browser storage may be full or disabled.');
      return;
    }
    snapshot = JSON.stringify(window.loadSiteData());
    dirty = false;
    status.textContent = 'Saved locally';
    status.classList.add('success');
    toast('Saved in this browser.');
  }

  dashboard.addEventListener('input', event => {
    if (bindings.has(event.target)) markDirty();
  });
  dashboard.querySelectorAll('[data-panel]').forEach(tab => {
    tab.addEventListener('click', event => {
      event.preventDefault();
      showPanel(tab.dataset.panel);
    });
  });
  byId('btnSaveTop').addEventListener('click', save);
  byId('btnSaveBottom').addEventListener('click', save);
  document.addEventListener('keydown', event => {
    if (dashboard.classList.contains('active') && (event.metaKey || event.ctrlKey) && event.key === 's') {
      event.preventDefault();
      save();
    }
  });
  window.addEventListener('beforeunload', event => {
    if (dirty || readingPhoto) {
      event.preventDefault();
      event.returnValue = true;
    }
  });

  const open = byId('openEditor');
  open.disabled = false;
  open.addEventListener('click', () => {
    data = window.loadSiteData();
    snapshot = JSON.stringify(data);
    ['name', 'title', 'bio'].forEach(key => bind(byId('edit' + key[0].toUpperCase() + key.slice(1)), data.personal, key));
    ['email', 'github', 'scholar'].forEach(key => bind(byId('edit' + key[0].toUpperCase() + key.slice(1)), data.contact, key));
    refreshAvatar();
    Object.entries(lists).forEach(([section, rows]) => initList(section, rows));
    byId('editorIntro').remove();
    dashboard.classList.add('active');
    byId('editName').focus();
  });
})();
