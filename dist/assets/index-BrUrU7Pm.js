(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))s(t);new MutationObserver(t=>{for(const i of t)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function n(t){const i={};return t.integrity&&(i.integrity=t.integrity),t.referrerPolicy&&(i.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?i.credentials="include":t.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(t){if(t.ep)return;t.ep=!0;const i=n(t);fetch(t.href,i)}})();const l={menu:'<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',undo:'<svg viewBox="0 0 24 24"><path d="M9 7 5 11l4 4M5 11h8a6 6 0 0 1 6 6v1"/></svg>',redo:'<svg viewBox="0 0 24 24"><path d="m15 7 4 4-4 4m4-4h-8a6 6 0 0 0-6 6v1"/></svg>',upload:'<svg viewBox="0 0 24 24"><path d="M12 16V4m0 0L7 9m5-5 5 5M5 20h14"/></svg>',media:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="m6 17 4-4 3 3 2-2 3 3"/></svg>',text:'<svg viewBox="0 0 24 24"><path d="M5 6V4h14v2M12 4v16M8 20h8"/></svg>',stickers:'<svg viewBox="0 0 24 24"><path d="M4 5h16v10l-6 5H4V5Z"/><path d="m14 20 1-5h5"/></svg>',music:'<svg viewBox="0 0 24 24"><path d="M9 18V6l10-2v12M9 18a3 3 0 1 1-3-3h3m10-2a3 3 0 1 1-3-3h3"/></svg>',captions:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 10h3m4 0h3M7 14h7"/></svg>',effects:'<svg viewBox="0 0 24 24"><path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z"/><path d="m19 17 .7 2.3L22 20l-2.3.7L19 23l-.7-2.3L16 20l2.3-.7L19 17Z"/></svg>',filter:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16Z"/></svg>',adjust:'<svg viewBox="0 0 24 24"><path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2"/><circle cx="15" cy="17" r="2"/></svg>',export:'<svg viewBox="0 0 24 24"><path d="M12 3v13m0 0-5-5m5 5 5-5M5 21h14"/></svg>',play:'<svg viewBox="0 0 24 24"><path d="m8 5 11 7-11 7V5Z"/></svg>',pause:'<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>',split:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v7m0 6v7M2 12h7m6 0h7"/></svg>',copy:'<svg viewBox="0 0 24 24"><rect x="8" y="8" width="11" height="11" rx="2"/><path d="M16 8V5H5v11h3"/></svg>',trash:'<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3m-8 0 1 13h8l1-13M10 11v5m4-5v5"/></svg>',volume:'<svg viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4V5Zm4 4a5 5 0 0 1 0 6m3-9a9 9 0 0 1 0 12"/></svg>',zoom:'<svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="6"/><path d="m14 14 6 6M7 10h6m-3-3v6"/></svg>'};document.querySelector("#app").innerHTML=`
  <div class="app-shell">
    <header class="topbar">
      <button class="icon-btn menu-btn" aria-label="Menu">${l.menu}</button>
      <button class="brand" aria-label="CapCat home"><span class="brand-mark">C</span><span>CapCat</span></button>
      <div class="project-name" contenteditable="plaintext-only" spellcheck="false">Untitled project</div>
      <div class="top-actions">
        <span class="save-status">Saved</span>
        <button class="icon-btn" title="Undo">${l.undo}</button>
        <button class="icon-btn muted" title="Redo">${l.redo}</button>
        <button class="avatar" title="Account">G</button>
        <button class="export-btn">${l.export}<span>Export</span></button>
      </div>
    </header>

    <main class="workspace">
      <aside class="rail">
        ${p("media","Media",!0)}
        ${p("text","Text")}
        ${p("stickers","Stickers")}
        ${p("music","Audio")}
        ${p("captions","Captions")}
        ${p("effects","Effects")}
        ${p("filter","Filters")}
        ${p("adjust","Adjust")}
      </aside>

      <aside class="panel" id="toolPanel">
        <div class="panel-heading"><h2 id="panelTitle">Media</h2><button class="close-panel">×</button></div>
        <button class="upload-button" id="uploadButton">${l.upload}<span>Upload</span></button>
        <input type="file" id="fileInput" accept="video/*,audio/*,image/*" multiple hidden />
        <div class="media-tabs"><button class="active">All</button><button>Video</button><button>Photo</button><button>Audio</button></div>
        <div class="media-grid" id="mediaGrid">
          <div class="empty-media">
            <div class="empty-icon">${l.media}</div>
            <strong>No media yet</strong>
            <span>Upload a video, photo or audio file</span>
          </div>
        </div>
      </aside>

      <section class="canvas-area">
        <div class="canvas-toolbar">
          <button class="ratio-btn">16:9 <span>⌄</span></button>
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
        <button class="icon-btn" id="playButton" title="Play">${l.play}</button>
        <span class="timecode"><b id="currentTime">00:00</b> / <span id="durationTime">00:15</span></span>
        <div class="edit-tools">
          <button id="splitButton">${l.split}<span>Split</span></button>
          <button id="copyButton">${l.copy}<span>Duplicate</span></button>
          <button id="deleteButton">${l.trash}<span>Delete</span></button>
        </div>
        <div class="timeline-right">
          <button class="icon-btn" title="Mute">${l.volume}</button>
          <button class="zoom-out">−</button>
          <input id="zoomRange" type="range" min="40" max="180" value="100" aria-label="Timeline zoom" />
          <button class="zoom-in">＋</button>
          <button class="icon-btn" title="Zoom controls">${l.zoom}</button>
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
`;function p(e,a,n=!1){return`<button class="rail-button ${n?"active":""}" data-tool="${e}" data-label="${a}">
    ${l[e]}<span>${a}</span>
  </button>`}const L=document.querySelector("#fileInput"),M=document.querySelector("#uploadButton"),g=document.querySelector("#mediaGrid"),o=document.querySelector("#previewVideo"),m=document.querySelector("#previewImage"),x=document.querySelector("#previewPlaceholder"),b=document.querySelector("#playButton"),q=document.querySelector("#currentTime"),T=document.querySelector("#durationTime"),C=document.querySelector("#playhead"),B=document.querySelector("#videoTrack"),A=document.querySelector("#audioTrack"),h=document.querySelector("#toast");let v=[],c=null,y=!1;M.addEventListener("click",()=>L.click());L.addEventListener("change",e=>{const a=[...e.target.files];a.length&&(g.querySelector(".empty-media")&&(g.innerHTML=""),a.forEach((n,s)=>j(n)),d(`${a.length} file${a.length>1?"s":""} imported`))});function j(e,a){const n=URL.createObjectURL(e),s=crypto.randomUUID(),t=e.type.startsWith("video")?"video":e.type.startsWith("audio")?"audio":"image",i={id:s,file:e,url:n,kind:t,name:e.name,duration:t==="image"?5:0};v.push(i);const r=document.createElement("button");if(r.className="media-card",r.dataset.id=s,r.innerHTML=t==="audio"?`<div class="audio-thumb">${l.music}<span>${S(e.name)}</span></div>`:`<div class="thumb"><${t==="video"?"video":"img"} ${t==="video"?"muted":""} src="${n}" ${t==="image"?'alt=""':""}></${t==="video"?"video":"img"}></div><span class="media-name">${S(e.name)}</span>`,r.addEventListener("click",()=>f(i)),g.appendChild(r),t==="video"){const u=document.createElement("video");u.preload="metadata",u.src=n,u.onloadedmetadata=()=>{i.duration=u.duration||15,v.filter(E=>E.kind==="video").length===1&&f(i)}}else if(t==="image")v.filter(u=>u.kind==="image").length===1&&f(i);else if(t==="audio"){const u=new Audio(n);u.onloadedmetadata=()=>{i.duration=u.duration||15}}}function f(e){if(c=e.id,e.kind==="video"?(x.style.display="none",m.style.display="none",o.style.display="block",o.src=e.url,o.load()):e.kind==="image"&&(x.style.display="none",o.style.display="none",m.style.display="block",m.src=e.url),!document.querySelector(`.timeline-clip[data-id="${e.id}"]`)){const a=document.createElement("div");a.className=`timeline-clip ${e.kind}-clip`,a.dataset.id=e.id;const n=e.kind==="audio"?"Audio":e.name.replace(/\.[^.]+$/,"");a.innerHTML=`<div class="clip-label">${S(n)}</div>${e.kind==="video"?'<div class="clip-wave"></div>':e.kind==="audio"?'<div class="waveform"></div>':""}`,a.addEventListener("click",()=>w(e.id)),e.kind==="audio"?A.appendChild(a):B.appendChild(a)}w(e.id),d("Clip added to timeline")}function w(e){c=e,document.querySelectorAll(".timeline-clip").forEach(a=>a.classList.toggle("selected",a.dataset.id===e)),document.querySelectorAll(".media-card").forEach(a=>a.classList.toggle("selected",a.dataset.id===e))}function $(e){if(!Number.isFinite(e))return"00:00";const a=Math.floor(e/60),n=Math.floor(e%60);return`${String(a).padStart(2,"0")}:${String(n).padStart(2,"0")}`}b.addEventListener("click",()=>{const e=v.find(a=>a.id===c);if(!e){d("Add a clip to play");return}if(e.kind==="video")o.paused?o.play():o.pause();else if(e.kind==="audio"){const a=new Audio(e.url);y?a.pause():a.play()}else y=!y});o.addEventListener("play",()=>{y=!0,b.innerHTML=l.pause});o.addEventListener("pause",()=>{y=!1,b.innerHTML=l.play});o.addEventListener("timeupdate",()=>{q.textContent=$(o.currentTime),T.textContent=$(o.duration);const e=o.duration?o.currentTime/o.duration:0;C.style.left=`${10+e*82}%`});o.addEventListener("ended",()=>{b.innerHTML=l.play});document.querySelector("#splitButton").addEventListener("click",()=>{if(!c)return d("Select a clip first");d("Clip split at playhead")});document.querySelector("#copyButton").addEventListener("click",()=>{if(!c)return d("Select a clip first");const e=document.querySelector(`.timeline-clip[data-id="${c}"]`);e&&e.parentElement.appendChild(e.cloneNode(!0)),d("Clip duplicated")});document.querySelector("#deleteButton").addEventListener("click",()=>{if(!c)return d("Select a clip first");document.querySelector(`.timeline-clip[data-id="${c}"]`)?.remove(),v=v.filter(a=>a.id!==c),o.pause(),o.removeAttribute("src"),o.style.display="none",x.style.display="flex",c=null,d("Clip deleted")});document.querySelectorAll(".rail-button").forEach(e=>{e.addEventListener("click",()=>{document.querySelectorAll(".rail-button").forEach(a=>a.classList.remove("active")),e.classList.add("active"),document.querySelector("#panelTitle").textContent=e.dataset.label,H(e.dataset.tool)})});function H(e){const a=document.querySelector("#toolPanel");a.querySelector(".tool-content")?.remove();const s=document.createElement("div");s.className="tool-content",e==="text"?s.innerHTML=`
      <button class="add-text-btn" id="addTextBtn">+ Add text</button>
      <div class="style-section">
        <label>Text styles</label>
        <div class="text-presets">
          <button data-preset="bold">Title</button>
          <button data-preset="outline">Outline</button>
          <button data-preset="caption">Caption</button>
        </div>
      </div>`:e==="stickers"?s.innerHTML=`<div class="style-section"><label>Stickers</label><div class="sticker-grid">
      ${["⭐","🔥","❤️","✨","🎉","👍","😂","🎬"].map(t=>`<button class="sticker">${t}</button>`).join("")}
    </div></div>`:e==="captions"?s.innerHTML=`<button class="add-text-btn" id="autoCaptionBtn">Generate captions</button>
      <div class="caption-status">Add a caption manually or generate speech subtitles.</div>`:e==="filter"||e==="effects"?s.innerHTML=`<div class="style-section"><label>${e==="filter"?"Filters":"Video effects"}</label><div class="filter-grid">
      ${["Normal","Warm","Cool","Noir","Dream","Vivid"].map((t,i)=>`<button class="filter-card" data-filter="${i}"><span class="filter-sample f${i}"></span>${t}</button>`).join("")}
    </div></div>`:e==="adjust"?s.innerHTML=`<div class="adjust-list">
      ${["Brightness","Contrast","Saturation","Warmth","Blur"].map(t=>`<label>${t}<input type="range" min="-100" max="100" value="0" data-adjust="${t.toLowerCase()}"></label>`).join("")}
    </div>`:e==="music"?s.innerHTML=`<button class="add-text-btn" id="panelUploadAudio">+ Upload audio</button>
      <div class="style-section"><label>Volume</label><input id="volumeRange" type="range" min="0" max="100" value="100" class="full-range"></div>`:s.innerHTML='<div class="empty-tool">Choose a media tool above or upload a file.</div>',a.appendChild(s),s.querySelector("#addTextBtn")?.addEventListener("click",()=>{const t=document.querySelector("#textOverlay");t.textContent="Your text",t.style.display="block",t.contentEditable="true",t.style.pointerEvents="auto",t.focus()}),s.querySelectorAll("[data-preset]").forEach(t=>{t.addEventListener("click",()=>{const i=document.querySelector("#textOverlay");i.textContent=t.dataset.preset==="outline"?"OUTLINE":t.dataset.preset==="caption"?"Subtitle text":"Your title",i.style.display="block",i.style.pointerEvents="auto",i.style.webkitTextStroke=t.dataset.preset==="outline"?"1px white":"0",i.style.textTransform=t.dataset.preset==="outline"?"uppercase":"none"})}),s.querySelectorAll(".sticker").forEach(t=>{t.addEventListener("click",()=>{const i=document.querySelector("#textOverlay");i.textContent=t.textContent,i.style.display="block",i.style.pointerEvents="auto"})}),s.querySelector("#autoCaptionBtn")?.addEventListener("click",()=>{const t=document.querySelector("#textOverlay");t.textContent="Hello, welcome to my video",t.style.display="block",t.style.pointerEvents="auto",d("Sample captions added")}),s.querySelectorAll(".filter-card").forEach(t=>{t.addEventListener("click",()=>{const i=["","sepia(.25) saturate(.9) brightness(1.05)","sepia(.1) hue-rotate(160deg)","grayscale(1) contrast(1.15)","saturate(.65) contrast(.9) brightness(1.12)","saturate(1.5) contrast(1.08)"];o.style.filter=i[Number(t.dataset.filter)],m.style.filter=i[Number(t.dataset.filter)]})}),s.querySelectorAll("[data-adjust]").forEach(t=>{t.addEventListener("input",()=>{const i=Object.fromEntries([...s.querySelectorAll("[data-adjust]")].map(r=>[r.dataset.adjust,Number(r.value)]));o.style.filter=`brightness(${100+i.brightness*.35}%) contrast(${100+i.contrast*.35}%) saturate(${100+i.saturation*.35}%) sepia(${Math.max(0,i.warmth)*.35}%) blur(${Math.max(0,i.blur)*.05}px)`,m.style.filter=o.style.filter})}),s.querySelector("#panelUploadAudio")?.addEventListener("click",()=>L.click()),s.querySelector("#volumeRange")?.addEventListener("input",t=>{o.volume=Number(t.target.value)/100})}document.querySelector(".text-overlay").addEventListener("dblclick",()=>{const e=document.querySelector("#textOverlay");e.contentEditable="true",e.focus()});document.querySelectorAll(".media-tabs button").forEach(e=>{e.addEventListener("click",()=>{document.querySelectorAll(".media-tabs button").forEach(a=>a.classList.remove("active")),e.classList.add("active")})});document.querySelector(".export-btn").addEventListener("click",()=>{O()});async function O(){const e=v.find(a=>a.id===c);if(!e){d("Add a clip before exporting");return}if(d("Preparing 1080p export"),e.kind==="video"&&"MediaRecorder"in window)try{o.pause(),o.currentTime=0,await o.play();const a=o.captureStream?.()||o.mozCaptureStream?.();if(!a)throw new Error("Stream capture unavailable");const n=new MediaRecorder(a,{mimeType:"video/webm;codecs=vp9"}),s=[];n.ondataavailable=t=>t.data.size&&s.push(t.data),n.onstop=()=>{const t=new Blob(s,{type:"video/webm"});k(t,"CapCat-export.webm"),d("Export downloaded")},o.onended=()=>n.stop(),n.start(),setTimeout(()=>{n.state==="recording"&&n.stop()},Math.min((o.duration||15)*1e3+500,3e4));return}catch{}k(await fetch(e.url).then(a=>a.blob()),`CapCat-${e.file.name}`),d("Media downloaded")}function k(e,a){const n=document.createElement("a");n.href=URL.createObjectURL(e),n.download=a,document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(n.href),1e3)}document.querySelector("#zoomRange").addEventListener("input",e=>{const a=e.target.value/100;document.querySelector("#timeline").style.setProperty("--timeline-scale",a)});function d(e){h.textContent=e,h.classList.add("show"),clearTimeout(d.timer),d.timer=setTimeout(()=>h.classList.remove("show"),2200)}function S(e){return e.replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[a])}const U=document.querySelector("#ruler");for(let e=0;e<=30;e++){const a=document.createElement("span");a.textContent=e%5===0?`00:${String(e).padStart(2,"0")}`:"",a.style.left=`${e/30*100}%`,U.appendChild(a)}
