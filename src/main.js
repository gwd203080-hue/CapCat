import './styles.css';

const icons = {
  menu: '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  undo: '<svg viewBox="0 0 24 24"><path d="M9 7 5 11l4 4M5 11h8a6 6 0 0 1 6 6v1"/></svg>',
  redo: '<svg viewBox="0 0 24 24"><path d="m15 7 4 4-4 4m4-4h-8a6 6 0 0 0-6 6v1"/></svg>',
  upload: '<svg viewBox="0 0 24 24"><path d="M12 16V4m0 0L7 9m5-5 5 5M5 20h14"/></svg>',
  media: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="m6 17 4-4 3 3 2-2 3 3"/></svg>',
  text: '<svg viewBox="0 0 24 24"><path d="M5 6V4h14v2M12 4v16M8 20h8"/></svg>',
  stickers: '<svg viewBox="0 0 24 24"><path d="M4 5h16v10l-6 5H4V5Z"/><path d="m14 20 1-5h5"/></svg>',
  music: '<svg viewBox="0 0 24 24"><path d="M9 18V6l10-2v12M9 18a3 3 0 1 1-3-3h3m10-2a3 3 0 1 1-3-3h3"/></svg>',
  captions: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 10h3m4 0h3M7 14h7"/></svg>',
  effects: '<svg viewBox="0 0 24 24"><path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z"/><path d="m19 17 .7 2.3L22 20l-2.3.7L19 23l-.7-2.3L16 20l2.3-.7L19 17Z"/></svg>',
  filter: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16Z"/></svg>',
  adjust: '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2"/><circle cx="15" cy="17" r="2"/></svg>',
  background: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m3 17 5-5 4 4 3-3 6 6"/><circle cx="17" cy="8" r="2"/></svg>',
  templates: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/></svg>',
  transitions: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="7" height="14" rx="1"/><rect x="14" y="5" width="7" height="14" rx="1"/><path d="m10 12 4-4v8Z"/></svg>',
  keyframes: '<svg viewBox="0 0 24 24"><path d="M4 18 9 9l5 5 6-10"/><circle cx="9" cy="9" r="2"/><circle cx="14" cy="14" r="2"/></svg>',
  export: '<svg viewBox="0 0 24 24"><path d="M12 3v13m0 0-5-5m5 5 5-5M5 21h14"/></svg>',
  play: '<svg viewBox="0 0 24 24"><path d="m8 5 11 7-11 7V5Z"/></svg>',
  pause: '<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>',
  split: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v7m0 6v7M2 12h7m6 0h7"/></svg>',
  copy: '<svg viewBox="0 0 24 24"><rect x="8" y="8" width="11" height="11" rx="2"/><path d="M16 8V5H5v11h3"/></svg>',
  trash: '<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3m-8 0 1 13h8l1-13M10 11v5m4-5v5"/></svg>',
  volume: '<svg viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4V5Zm4 4a5 5 0 0 1 0 6m3-9a9 9 0 0 1 0 12"/></svg>',
  zoom: '<svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="6"/><path d="m14 14 6 6M7 10h6m-3-3v6"/></svg>',
};

document.querySelector('#app').innerHTML = `
  <div class="app-shell">
    <header class="topbar">
      <button class="icon-btn menu-btn" aria-label="Menu">${icons.menu}</button>
      <button class="brand" aria-label="CapCat home"><span class="brand-mark">C</span><span>CapCat</span></button>
      <div class="project-name" contenteditable="plaintext-only" spellcheck="false">Untitled project</div>
      <div class="top-actions">
        <span class="save-status">Saved</span>
        <button class="icon-btn" id="undoButton" title="Undo">${icons.undo}</button>
        <button class="icon-btn" id="redoButton" title="Redo">${icons.redo}</button>
        <button class="avatar" title="Account">G</button>
        <button class="export-btn">${icons.export}<span>Export</span></button>
      </div>
    </header>

    <main class="workspace">
      <aside class="rail">
        ${toolButton('media','Media', true)}
        ${toolButton('text','Text')}
        ${toolButton('stickers','Stickers')}
        ${toolButton('music','Audio')}
        ${toolButton('captions','Captions')}
        ${toolButton('effects','Effects')}
        ${toolButton('filter','Filters')}
        ${toolButton('adjust','Adjust')}
        ${toolButton('background','Background')}
        ${toolButton('templates','Templates')}
        ${toolButton('transitions','Transitions')}
        ${toolButton('keyframes','Keyframes')}
      </aside>

      <aside class="panel" id="toolPanel">
        <div class="panel-heading"><h2 id="panelTitle">Media</h2><button class="close-panel">×</button></div>
        <button class="upload-button" id="uploadButton">${icons.upload}<span>Upload</span></button>
        <input type="file" id="fileInput" accept="video/*,audio/*,image/*" multiple hidden />
        <div class="media-tabs"><button class="active">All</button><button>Video</button><button>Photo</button><button>Audio</button><button>Stock</button></div>
        <div class="media-grid" id="mediaGrid">
          <div class="empty-media">
            <div class="empty-icon">${icons.media}</div>
            <strong>No media yet</strong>
            <span>Upload a video, photo or audio file</span>
          </div>
        </div>
      </aside>

      <section class="canvas-area">
        <div class="canvas-toolbar">
          <button class="ratio-btn" id="ratioButton">16:9 <span>⌄</span></button>
        </div>
        <div class="preview-wrap" id="previewWrap">
          <div class="preview-placeholder" id="previewPlaceholder">
            <div class="placeholder-mark">C</div>
            <div>Upload media to start editing</div>
          </div>
          <video id="previewVideo" playsinline></video>
          <img id="previewImage" alt="" />
          <div class="text-overlay" id="textOverlay"></div>
        </div>
      </section>
    </main>

    <section class="timeline-section">
      <div class="timeline-toolbar">
        <button class="icon-btn" id="playButton" title="Play">${icons.play}</button>
        <span class="timecode"><b id="currentTime">00:00</b> / <span id="durationTime">00:15</span></span>
        <div class="edit-tools">
          <button id="splitButton">${icons.split}<span>Split</span></button>
          <button id="copyButton">${icons.copy}<span>Duplicate</span></button>
          <button id="deleteButton">${icons.trash}<span>Delete</span></button>
        </div>
        <div class="timeline-right">
          <button class="icon-btn" title="Mute">${icons.volume}</button>
          <button class="zoom-out">−</button>
          <input id="zoomRange" type="range" min="40" max="180" value="100" aria-label="Timeline zoom" />
          <button class="zoom-in">＋</button>
          <button class="icon-btn" title="Zoom controls">${icons.zoom}</button>
        </div>
      </div>
      <div class="timeline" id="timeline">
        <div class="ruler" id="ruler"></div>
        <div class="playhead" id="playhead"><span></span></div>
        <div class="track video-track" id="videoTrack"></div>
        <div class="track audio-track" id="audioTrack"></div>
      </div>
    </section>
  </div>

  <div class="toast" id="toast"></div>
  <dialog class="export-dialog" id="exportDialog">
    <div class="dialog-heading"><h3>Export video</h3><button id="closeExport">×</button></div>
    <label>Resolution
      <select id="exportQuality">
        <option value="720">720p HD</option>
        <option value="1080" selected>1080p Full HD</option>
        <option value="1440">2K QHD</option>
        <option value="2160">4K UHD</option>
        <option value="4320">8K UHD</option>
      </select>
    </label>
    <label>Format
      <select id="exportFormat">
        <option value="mp4">MP4</option>
        <option value="webm">WebM</option>
      </select>
    </label>
    <label>Frame rate
      <select id="exportFps">
        <option value="30">30 FPS</option>
        <option value="60" selected>60 FPS</option>
      </select>
    </label>
    <button class="dialog-export" id="startExport">Export video</button>
  </dialog>
`;

function toolButton(icon, label, active=false) {
  return `<button class="rail-button ${active ? 'active' : ''}" data-tool="${icon}" data-label="${label}">
    ${icons[icon]}<span>${label}</span>
  </button>`;
}

const fileInput = document.querySelector('#fileInput');
const uploadButton = document.querySelector('#uploadButton');
const mediaGrid = document.querySelector('#mediaGrid');
const previewVideo = document.querySelector('#previewVideo');
const previewImage = document.querySelector('#previewImage');
const previewPlaceholder = document.querySelector('#previewPlaceholder');
const previewWrap = document.querySelector('#previewWrap');
const playButton = document.querySelector('#playButton');
const currentTime = document.querySelector('#currentTime');
const durationTime = document.querySelector('#durationTime');
const playhead = document.querySelector('#playhead');
const videoTrack = document.querySelector('#videoTrack');
const audioTrack = document.querySelector('#audioTrack');
const toast = document.querySelector('#toast');

let clips = [];
let activeClipId = null;
let isPlaying = false;
let undoStack = [];
let redoStack = [];
const projectKey = 'capcat-project-v1';

function saveProject() {
  const state = {
    name: document.querySelector('.project-name').textContent,
    activeClipId,
    clips: clips.map(({ id, name, kind, duration }) => ({ id, name, kind, duration })),
  };
  localStorage.setItem(projectKey, JSON.stringify(state));
  document.querySelector('.save-status').textContent = 'Saved';
}

function pushHistory() {
  undoStack.push(document.querySelector('#timeline').innerHTML);
  if (undoStack.length > 30) undoStack.shift();
  redoStack = [];
  saveProject();
}

document.querySelector('#undoButton').addEventListener('click', () => {
  if (!undoStack.length) return showToast('Nothing to undo');
  redoStack.push(document.querySelector('#timeline').innerHTML);
  document.querySelector('#timeline').innerHTML = undoStack.pop();
  rebindTimelineClips();
  showToast('Undone');
});

document.querySelector('#redoButton').addEventListener('click', () => {
  if (!redoStack.length) return showToast('Nothing to redo');
  undoStack.push(document.querySelector('#timeline').innerHTML);
  document.querySelector('#timeline').innerHTML = redoStack.pop();
  rebindTimelineClips();
  showToast('Redone');
});

uploadButton.addEventListener('click', () => fileInput.click());

fileInput.addEventListener('change', (event) => {
  const files = [...event.target.files];
  if (!files.length) return;
  if (mediaGrid.querySelector('.empty-media')) mediaGrid.innerHTML = '';
  files.forEach((file, index) => addMedia(file, index));
  showToast(`${files.length} file${files.length > 1 ? 's' : ''} imported`);
});

function addMedia(file, index) {
  const url = URL.createObjectURL(file);
  const id = crypto.randomUUID();
  const kind = file.type.startsWith('video') ? 'video' : file.type.startsWith('audio') ? 'audio' : 'image';
  const item = { id, file, url, kind, name: file.name, duration: kind === 'image' ? 5 : 0 };
  clips.push(item);

  const card = document.createElement('button');
  card.className = 'media-card';
  card.dataset.id = id;
  card.innerHTML = kind === 'audio'
    ? `<div class="audio-thumb">${icons.music}<span>${escapeHtml(file.name)}</span></div>`
    : `<div class="thumb"><${kind === 'video' ? 'video' : 'img'} ${kind === 'video' ? 'muted' : ''} src="${url}" ${kind === 'image' ? 'alt=""' : ''}></${kind === 'video' ? 'video' : 'img'}></div><span class="media-name">${escapeHtml(file.name)}</span>`;
  card.addEventListener('click', () => addClipToTimeline(item));
  mediaGrid.appendChild(card);

  if (kind === 'video') {
    const probe = document.createElement('video');
    probe.preload = 'metadata';
    probe.src = url;
    probe.onloadedmetadata = () => {
      item.duration = probe.duration || 15;
      if (clips.filter(c => c.kind === 'video').length === 1) addClipToTimeline(item);
    };
  } else if (kind === 'image') {
    if (clips.filter(c => c.kind === 'image').length === 1) addClipToTimeline(item);
  } else if (kind === 'audio') {
    const probe = new Audio(url);
    probe.onloadedmetadata = () => { item.duration = probe.duration || 15; };
  }
}

function addClipToTimeline(item) {
  activeClipId = item.id;
  if (item.kind === 'video') {
    previewPlaceholder.style.display = 'none';
    previewImage.style.display = 'none';
    previewVideo.style.display = 'block';
    previewVideo.src = item.url;
    previewVideo.load();
  } else if (item.kind === 'image') {
    previewPlaceholder.style.display = 'none';
    previewVideo.style.display = 'none';
    previewImage.style.display = 'block';
    previewImage.src = item.url;
  }

  if (!document.querySelector(`.timeline-clip[data-id="${item.id}"]`)) {
    const clip = document.createElement('div');
    clip.className = `timeline-clip ${item.kind}-clip`;
    clip.dataset.id = item.id;
    const label = item.kind === 'audio' ? 'Audio' : item.name.replace(/\.[^.]+$/, '');
    clip.innerHTML = `<div class="clip-label">${escapeHtml(label)}</div>${item.kind === 'video' ? '<div class="clip-wave"></div>' : item.kind === 'audio' ? '<div class="waveform"></div>' : ''}`;
    clip.addEventListener('click', () => selectClip(item.id));
    if (item.kind === 'audio') audioTrack.appendChild(clip);
    else videoTrack.appendChild(clip);
  }
  selectClip(item.id);
  showToast('Clip added to timeline');
}

function selectClip(id) {
  activeClipId = id;
  document.querySelectorAll('.timeline-clip').forEach(c => c.classList.toggle('selected', c.dataset.id === id));
  document.querySelectorAll('.media-card').forEach(c => c.classList.toggle('selected', c.dataset.id === id));
}

function rebindTimelineClips() {
  document.querySelectorAll('.timeline-clip').forEach(element => {
    element.addEventListener('click', () => selectClip(element.dataset.id));
  });
  document.querySelectorAll('.timeline').forEach(timeline => {
    timeline.style.setProperty('--timeline-scale', document.querySelector('#zoomRange').value / 100);
  });
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return '00:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}

playButton.addEventListener('click', () => {
  const clip = clips.find(c => c.id === activeClipId);
  if (!clip) {
    showToast('Add a clip to play');
    return;
  }
  if (clip.kind === 'video') {
    if (previewVideo.paused) previewVideo.play(); else previewVideo.pause();
  } else if (clip.kind === 'audio') {
    const audio = new Audio(clip.url);
    isPlaying ? audio.pause() : audio.play();
  } else {
    isPlaying = !isPlaying;
  }
});

previewVideo.addEventListener('play', () => {
  isPlaying = true;
  playButton.innerHTML = icons.pause;
});
previewVideo.addEventListener('pause', () => {
  isPlaying = false;
  playButton.innerHTML = icons.play;
});
previewVideo.addEventListener('timeupdate', () => {
  currentTime.textContent = formatTime(previewVideo.currentTime);
  durationTime.textContent = formatTime(previewVideo.duration);
  const percent = previewVideo.duration ? previewVideo.currentTime / previewVideo.duration : 0;
  playhead.style.left = `${10 + percent * 82}%`;
});
previewVideo.addEventListener('ended', () => { playButton.innerHTML = icons.play; });

document.querySelector('#splitButton').addEventListener('click', () => {
  if (!activeClipId) return showToast('Select a clip first');
  const source = document.querySelector(`.timeline-clip[data-id="${activeClipId}"]`);
  if (!source) return;
  pushHistory();
  const right = source.cloneNode(true);
  right.dataset.id = `${activeClipId}-split-${Date.now()}`;
  right.classList.remove('selected');
  source.parentElement.insertBefore(right, source.nextSibling);
  right.addEventListener('click', () => selectClip(right.dataset.id));
  showToast('Clip split at playhead');
});
document.querySelector('#copyButton').addEventListener('click', () => {
  if (!activeClipId) return showToast('Select a clip first');
  const source = document.querySelector(`.timeline-clip[data-id="${activeClipId}"]`);
  if (source) {
    pushHistory();
    const clone = source.cloneNode(true);
    clone.dataset.id = `${activeClipId}-copy-${Date.now()}`;
    clone.classList.remove('selected');
    clone.addEventListener('click', () => selectClip(clone.dataset.id));
    source.parentElement.insertBefore(clone, source.nextSibling);
  }
  showToast('Clip duplicated');
});
document.querySelector('#deleteButton').addEventListener('click', () => {
  if (!activeClipId) return showToast('Select a clip first');
  const clipEl = document.querySelector(`.timeline-clip[data-id="${activeClipId}"]`);
  pushHistory();
  clipEl?.remove();
  clips = clips.filter(c => c.id !== activeClipId);
  previewVideo.pause();
  previewVideo.removeAttribute('src');
  previewVideo.style.display = 'none';
  previewPlaceholder.style.display = 'flex';
  activeClipId = null;
  showToast('Clip deleted');
});

document.querySelectorAll('.rail-button').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.rail-button').forEach(b => b.classList.remove('active'));
    button.classList.add('active');
    document.querySelector('#panelTitle').textContent = button.dataset.label;
    renderToolPanel(button.dataset.tool);
  });
});

function renderToolPanel(tool) {
  const panel = document.querySelector('#toolPanel');
  const oldContent = panel.querySelector('.tool-content');
  oldContent?.remove();
  const content = document.createElement('div');
  content.className = 'tool-content';

  if (tool === 'text') {
    content.innerHTML = `
      <button class="add-text-btn" id="addTextBtn">+ Add text</button>
      <div class="style-section">
        <label>Text styles</label>
        <div class="text-presets">
          <button data-preset="bold">Title</button>
          <button data-preset="outline">Outline</button>
          <button data-preset="caption">Caption</button>
        </div>
      </div>
      <div class="text-controls">
        <label>Font size <input id="fontSizeRange" type="range" min="12" max="72" value="38"></label>
        <label>Font color <input id="textColor" type="color" value="#ffffff"></label>
        <label>Alignment
          <select id="textAlign">
            <option value="center">Center</option>
            <option value="left">Left</option>
            <option value="right">Right</option>
          </select>
        </label>
      </div>`;
  } else if (tool === 'stickers') {
    content.innerHTML = `<div class="style-section"><label>Stickers</label><div class="sticker-grid">
      ${['⭐','🔥','❤️','✨','🎉','👍','😂','🎬'].map(s => `<button class="sticker">${s}</button>`).join('')}
    </div></div>`;
  } else if (tool === 'captions') {
    content.innerHTML = `<button class="add-text-btn" id="autoCaptionBtn">Generate captions</button>
      <div class="caption-status">Add a caption manually or generate speech subtitles.</div>`;
  } else if (tool === 'filter' || tool === 'effects') {
    content.innerHTML = `<div class="style-section"><label>${tool === 'filter' ? 'Filters' : 'Video effects'}</label><div class="filter-grid">
      ${['Normal','Warm','Cool','Noir','Dream','Vivid'].map((name, i) => `<button class="filter-card" data-filter="${i}"><span class="filter-sample f${i}"></span>${name}</button>`).join('')}
    </div></div>`;
  } else if (tool === 'adjust') {
    content.innerHTML = `<div class="adjust-list">
      ${['Brightness','Contrast','Saturation','Warmth','Blur'].map(name => `<label>${name}<input type="range" min="-100" max="100" value="0" data-adjust="${name.toLowerCase()}"></label>`).join('')}
    </div>`;
  } else if (tool === 'background') {
    content.innerHTML = `<div class="style-section"><label>Background</label>
      <div class="background-grid">
        <button class="background-card" data-bg="none"><span class="bg-sample bg-none"></span>Original</button>
        <button class="background-card" data-bg="blur"><span class="bg-sample bg-blur"></span>Blur</button>
        <button class="background-card" data-bg="gradient1"><span class="bg-sample bg-gradient1"></span>Aurora</button>
        <button class="background-card" data-bg="gradient2"><span class="bg-sample bg-gradient2"></span>Sunset</button>
        <button class="background-card" data-bg="gradient3"><span class="bg-sample bg-gradient3"></span>Ocean</button>
        <button class="background-card" data-bg="chroma"><span class="bg-sample bg-chroma"></span>Chroma</button>
      </div>
      <label class="bg-color-label">Custom color <input type="color" id="backgroundColor" value="#19314d"></label>
      <div class="chroma-controls">
        <label>Chroma color <input type="color" id="chromaColor" value="#00ff00"></label>
        <label>Sensitivity <input id="chromaSensitivity" type="range" min="10" max="140" value="55"></label>
      </div>
    </div>`;
  } else if (tool === 'templates') {
    content.innerHTML = `<div class="style-section"><label>Video templates</label>
      <div class="template-grid">
        ${['Reels','Shorts','Cinematic','Tech','Travel','Minimal','Podcast','Birthday'].map((name,i) =>
          `<button class="template-card" data-template="${i}"><span class="template-preview t${i}"><b>${name}</b></span><span>${name}</span></button>`
        ).join('')}
      </div>
    </div>`;
  } else if (tool === 'transitions') {
    content.innerHTML = `<div class="style-section"><label>Transitions</label>
      <div class="transition-grid">
        ${['None','Fade','Zoom','Blur','Slide','Flip','Pan','Glitch'].map((name,i) =>
          `<button class="transition-card" data-transition="${i}"><span class="transition-preview tr${i}">${name[0]}</span><span>${name}</span></button>`
        ).join('')}
      </div>
    </div>`;
  } else if (tool === 'keyframes') {
    content.innerHTML = `<div class="keyframe-panel">
      <button class="add-text-btn" id="addKeyframe">◆ Add keyframe</button>
      <div class="keyframe-list" id="keyframeList"><p>No keyframes yet</p></div>
      <div class="style-section"><label>Animation</label>
        <button class="animation-btn" data-animation="zoom">Zoom in</button>
        <button class="animation-btn" data-animation="pan">Pan left</button>
        <button class="animation-btn" data-animation="rotate">Rotate</button>
      </div>
    </div>`;
  } else if (tool === 'music') {
    content.innerHTML = `<button class="add-text-btn" id="panelUploadAudio">+ Upload audio</button>
      <div class="style-section"><label>Volume</label><input id="volumeRange" type="range" min="0" max="100" value="100" class="full-range"></div>`;
  } else {
    content.innerHTML = `<div class="empty-tool">Choose a media tool above or upload a file.</div>`;
  }
  panel.appendChild(content);

  content.querySelector('#addTextBtn')?.addEventListener('click', () => {
    const overlay = document.querySelector('#textOverlay');
    overlay.textContent = 'Your text';
    overlay.style.display = 'block';
    overlay.contentEditable = 'true';
    overlay.style.pointerEvents = 'auto';
    overlay.focus();
  });
  content.querySelectorAll('[data-preset]').forEach(button => {
    button.addEventListener('click', () => {
      const overlay = document.querySelector('#textOverlay');
      overlay.textContent = button.dataset.preset === 'outline' ? 'OUTLINE' : button.dataset.preset === 'caption' ? 'Subtitle text' : 'Your title';
      overlay.style.display = 'block';
      overlay.style.pointerEvents = 'auto';
      overlay.style.webkitTextStroke = button.dataset.preset === 'outline' ? '1px white' : '0';
      overlay.style.textTransform = button.dataset.preset === 'outline' ? 'uppercase' : 'none';
    });
  });
  content.querySelectorAll('.sticker').forEach(button => {
    button.addEventListener('click', () => {
      const overlay = document.querySelector('#textOverlay');
      overlay.textContent = button.textContent;
      overlay.style.display = 'block';
      overlay.style.pointerEvents = 'auto';
    });
  });
  content.querySelector('#autoCaptionBtn')?.addEventListener('click', () => {
    const overlay = document.querySelector('#textOverlay');
    overlay.textContent = 'Hello, welcome to my video';
    overlay.style.display = 'block';
    overlay.style.pointerEvents = 'auto';
    showToast('Sample captions added');
  });
  content.querySelectorAll('.filter-card').forEach(button => {
    button.addEventListener('click', () => {
      const filters = ['', 'sepia(.25) saturate(.9) brightness(1.05)', 'sepia(.1) hue-rotate(160deg)', 'grayscale(1) contrast(1.15)', 'saturate(.65) contrast(.9) brightness(1.12)', 'saturate(1.5) contrast(1.08)'];
      previewVideo.style.filter = filters[Number(button.dataset.filter)];
      previewImage.style.filter = filters[Number(button.dataset.filter)];
    });
  });
  content.querySelectorAll('[data-adjust]').forEach(range => {
    range.addEventListener('input', () => {
      const values = Object.fromEntries([...content.querySelectorAll('[data-adjust]')].map(r => [r.dataset.adjust, Number(r.value)]));
      previewVideo.style.filter = `brightness(${100 + values.brightness * .35}%) contrast(${100 + values.contrast * .35}%) saturate(${100 + values.saturation * .35}%) sepia(${Math.max(0, values.warmth) * .35}%) blur(${Math.max(0, values.blur) * .05}px)`;
      previewImage.style.filter = previewVideo.style.filter;
    });
  });
  content.querySelector('#panelUploadAudio')?.addEventListener('click', () => fileInput.click());
  content.querySelector('#volumeRange')?.addEventListener('input', event => {
    previewVideo.volume = Number(event.target.value) / 100;
  });
  content.querySelectorAll('.background-card').forEach(button => {
    button.addEventListener('click', () => {
      const type = button.dataset.bg;
      previewWrap.dataset.background = type;
      previewWrap.className = 'preview-wrap';
      previewWrap.classList.toggle(`background-${type}`, type !== 'none');
      previewVideo.style.objectFit = type === 'blur' ? 'cover' : 'contain';
      previewImage.style.objectFit = type === 'blur' ? 'cover' : 'contain';
      showToast(button.textContent.trim() + ' background applied');
    });
  });
  content.querySelector('#backgroundColor')?.addEventListener('input', event => {
    previewWrap.style.setProperty('--custom-background', event.target.value);
    previewWrap.classList.add('background-custom');
  });
  content.querySelector('#chromaSensitivity')?.addEventListener('input', event => {
    previewWrap.dataset.chromaSensitivity = event.target.value;
  });
  content.querySelector('#chromaColor')?.addEventListener('input', event => {
    previewWrap.dataset.chromaColor = event.target.value;
  });
  content.querySelectorAll('.template-card').forEach(button => {
    button.addEventListener('click', () => {
      const index = Number(button.dataset.template);
      const ratios = ['9:16','9:16','16:9','16:9','9:16','1:1','16:9','9:16'];
      document.querySelector('#ratioButton').innerHTML = `${ratios[index]} <span>⌄</span>`;
      const preview = document.querySelector('#previewWrap');
      preview.style.aspectRatio = ratios[index].replace(':',' / ');
      preview.style.width = ratios[index] === '16:9' ? '72%' : ratios[index] === '1:1' ? '48%' : '46%';
      showToast(`${button.textContent.trim()} template applied`);
    });
  });
  content.querySelectorAll('.transition-card').forEach(button => {
    button.addEventListener('click', () => {
      previewWrap.dataset.transition = button.dataset.transition;
      previewWrap.classList.add('transition-preview-active');
      setTimeout(() => previewWrap.classList.remove('transition-preview-active'), 700);
      showToast(`${button.textContent.trim()} transition applied`);
    });
  });
  content.querySelector('#addKeyframe')?.addEventListener('click', () => {
    const list = content.querySelector('#keyframeList');
    if (list.querySelector('p')) list.innerHTML = '';
    const keyframe = document.createElement('button');
    keyframe.className = 'keyframe-item';
    keyframe.textContent = `◆ ${currentTime.textContent}`;
    list.appendChild(keyframe);
    showToast('Keyframe added');
  });
  content.querySelectorAll('.animation-btn').forEach(button => {
    button.addEventListener('click', () => {
      previewWrap.dataset.animation = button.dataset.animation;
      previewWrap.classList.remove('animation-zoom','animation-pan','animation-rotate');
      previewWrap.classList.add(`animation-${button.dataset.animation}`);
      showToast(`${button.textContent.trim()} animation applied`);
    });
  });
}

document.querySelector('.text-overlay').addEventListener('dblclick', () => {
  const overlay = document.querySelector('#textOverlay');
  overlay.contentEditable = 'true';
  overlay.focus();
});

document.querySelectorAll('.media-tabs button').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.media-tabs button').forEach(b => b.classList.remove('active'));
    tab.classList.add('active');
    if (tab.textContent === 'Stock') {
      const grid = document.querySelector('#mediaGrid');
      grid.innerHTML = ['Ocean','City','Forest','Space','Sports','Food'].map((name, i) =>
        `<button class="stock-card" data-stock="${i}"><span class="stock-preview s${i}"></span><span>${name}</span></button>`
      ).join('');
      grid.querySelectorAll('.stock-card').forEach(stock => stock.addEventListener('click', () => showToast(`${stock.textContent.trim()} stock background selected`)));
    }
  });
});

document.querySelector('.export-btn').addEventListener('click', () => {
  const dialog = document.querySelector('#exportDialog');
  if (dialog?.showModal) dialog.showModal();
  else exportProject();
});
document.querySelector('#closeExport')?.addEventListener('click', () => document.querySelector('#exportDialog').close());
document.querySelector('#startExport')?.addEventListener('click', () => {
  document.querySelector('#exportDialog').close();
  exportProject();
});

async function exportProject() {
  const clip = clips.find(c => c.id === activeClipId);
  if (!clip) {
    showToast('Add a clip before exporting');
    return;
  }

  const quality = Number(document.querySelector('#exportQuality')?.value || 1080);
  const fps = Number(document.querySelector('#exportFps')?.value || 60);
  const format = document.querySelector('#exportFormat')?.value || 'mp4';
  showToast(`Preparing ${quality === 4320 ? '8K' : quality >= 2160 ? '4K' : quality + 'p'} export`);
  if (clip.kind === 'video' && 'MediaRecorder' in window) {
    try {
      previewVideo.pause();
      previewVideo.currentTime = 0;
      const height = quality;
      const width = Math.round(height * 16 / 9);
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      const stream = canvas.captureStream(fps);
      const mimeCandidates = format === 'mp4'
        ? ['video/mp4;codecs=avc1', 'video/mp4', 'video/webm;codecs=vp9']
        : ['video/webm;codecs=vp9', 'video/webm'];
      const mimeType = mimeCandidates.find(type => MediaRecorder.isTypeSupported(type));
      if (!mimeType) throw new Error('No supported recorder format');
      const recorder = new MediaRecorder(stream, { mimeType });
      const chunks = [];
      recorder.ondataavailable = event => event.data.size && chunks.push(event.data);
      recorder.onstop = () => {
        const extension = mimeType.includes('mp4') ? 'mp4' : 'webm';
        const blob = new Blob(chunks, { type: mimeType });
        downloadBlob(blob, `CapCat-${quality === 4320 ? '8K' : quality + 'p'}-${fps}fps.${extension}`);
        showToast('Export downloaded');
      };
      recorder.start();

      await previewVideo.play();
      const drawFrame = () => {
        drawExportFrame(ctx, canvas, previewVideo);
        if (!previewVideo.paused && !previewVideo.ended) requestAnimationFrame(drawFrame);
        else if (recorder.state === 'recording') recorder.stop();
      };
      drawFrame();
      setTimeout(() => {
        if (recorder.state === 'recording') recorder.stop();
      }, Math.min((previewVideo.duration || 15) * 1000 + 500, 60000));
      return;
    } catch (error) {
      showToast('Canvas export unavailable; downloading original');
    }
  }

  downloadBlob(await fetch(clip.url).then(r => r.blob()), `CapCat-${clip.file.name}`);
  showToast('Media downloaded');
}

function drawExportFrame(ctx, canvas, video) {
  const { width, height } = canvas;
  const background = previewWrap.dataset.background;
  ctx.fillStyle = '#101216';
  ctx.fillRect(0, 0, width, height);

  if (background === 'gradient1') {
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#091f40');
    gradient.addColorStop(.5, '#6d37a7');
    gradient.addColorStop(1, '#f59c74');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
  } else if (background === 'gradient2') {
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#ff9a44');
    gradient.addColorStop(.55, '#fc6076');
    gradient.addColorStop(1, '#3b2a74');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
  } else if (background === 'gradient3') {
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#00c9ff');
    gradient.addColorStop(1, '#004d7a');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
  } else if (background === 'custom') {
    ctx.fillStyle = previewWrap.style.getPropertyValue('--custom-background') || '#19314d';
    ctx.fillRect(0, 0, width, height);
  }

  const scale = Math.min(width / video.videoWidth, height / video.videoHeight);
  let drawWidth = video.videoWidth * scale;
  let drawHeight = video.videoHeight * scale;
  let dx = (width - drawWidth) / 2;
  let dy = (height - drawHeight) / 2;
  if (background === 'blur') {
    ctx.save();
    ctx.filter = 'blur(18px) brightness(.72)';
    ctx.drawImage(video, 0, 0, width, height);
    ctx.restore();
  }
  ctx.drawImage(video, dx, dy, drawWidth, drawHeight);

  const overlay = document.querySelector('#textOverlay');
  if (overlay.textContent.trim()) {
    ctx.save();
    ctx.textAlign = overlay.style.textAlign || 'center';
    ctx.font = `800 ${Math.round(height * 0.055)}px Arial`;
    ctx.fillStyle = overlay.style.color || '#ffffff';
    ctx.strokeStyle = 'rgba(0,0,0,.55)';
    ctx.lineWidth = Math.max(2, height * 0.006);
    const x = ctx.textAlign === 'left' ? width * .08 : ctx.textAlign === 'right' ? width * .92 : width / 2;
    const y = height * .82;
    ctx.strokeText(overlay.textContent, x, y);
    ctx.fillText(overlay.textContent, x, y);
    ctx.restore();
  }
}

function downloadBlob(blob, filename) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

document.querySelector('#zoomRange').addEventListener('input', (event) => {
  const scale = event.target.value / 100;
  document.querySelector('#timeline').style.setProperty('--timeline-scale', scale);
});

document.querySelector('#timeline').addEventListener('pointerdown', event => {
  const rect = document.querySelector('#timeline').getBoundingRect?.() || event.currentTarget.getBoundingClientRect();
  const usable = rect.width - 94;
  const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left - 52) / usable));
  document.querySelector('#playhead').style.left = `${10 + ratio * 82}%`;
  if (previewVideo.duration) previewVideo.currentTime = previewVideo.duration * ratio;
});

document.querySelector('#ratioButton').addEventListener('click', () => {
  const ratios = [
    ['16:9', '16 / 9'],
    ['9:16', '9 / 16'],
    ['1:1', '1 / 1'],
    ['4:5', '4 / 5'],
  ];
  const current = document.querySelector('#ratioButton').textContent.trim().replace('⌄', '').trim();
  const next = ratios[(ratios.findIndex(r => r[0] === current) + 1) % ratios.length];
  document.querySelector('#ratioButton').innerHTML = `${next[0]} <span>⌄</span>`;
  document.querySelector('#previewWrap').style.aspectRatio = next[1];
  document.querySelector('#previewWrap').style.width = next[0] === '16:9' ? 'min(72%, 760px)' : 'min(46%, 420px)';
  showToast(`${next[0]} canvas`);
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 2200);
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'})[char]);
}

const ruler = document.querySelector('#ruler');
for (let i = 0; i <= 30; i++) {
  const mark = document.createElement('span');
  mark.textContent = i % 5 === 0 ? `00:${String(i).padStart(2,'0')}` : '';
  mark.style.left = `${i / 30 * 100}%`;
  ruler.appendChild(mark);
}
