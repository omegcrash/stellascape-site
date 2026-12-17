import{S as A}from"./catalog-BL922dYU.js";import{l as $,c as C,D as I,N as D,d as N,b as O,s as T,e as _,f as H,a as F,h as G,P as B,i as U,j as V,k as Y}from"./stardustTrail-k2Cmh7S8.js";import"./storageStore-tj9ad9F-.js";const W="stellascape_active_trail_preview_v1";function i(x){return String(x??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function E(x){const d=A[x];return d?.title?d.title.split(",")[0].trim():x}function J({studio:x,services:d}={}){if(typeof document>"u")return null;const b=Y();let g=$(),e=g[0]?{...g[0],stops:g[0].stops.map(a=>({...a}))}:C("tpl_solar_field_trip"),r=e.stops.length>0?0:-1,L="all",f=!1,v="",m=!1,h=I[0].id,k="",y=null;const o=document.createElement("div");o.id="stardust-trail-ui",o.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:34;font-family:system-ui,-apple-system,sans-serif;",document.body.appendChild(o);function S(a){k=a,l(),y&&clearTimeout(y),y=setTimeout(()=>{k="",l()},5e3)}function u(){x?.syncStops?.(e.stops,r)}function q(){if(!e.stops.length){S("Add at least one location stop along the Stardust Trail first!");return}const a=T(e);e=a,g=$();try{sessionStorage.setItem(W,JSON.stringify({trail:a,stopIndex:0}))}catch{}b.stop();const s=a.stops[0],t=new URL(window.location.href);t.searchParams.set("system",s.systemId||"solar"),s.systemId==="sky"&&(s.skyCityName&&t.searchParams.set("city",s.skyCityName),s.skyDateIso&&t.searchParams.set("date",s.skyDateIso)),d&&typeof d.navigate=="function"?d.navigate(t.toString()):window.location.href=t.toString()}function M(){if(!f)return"";const a=v.trim().toLowerCase(),t=Object.entries(A).filter(([p,c])=>!c.hiddenFromAtlas&&p!=="sanctum"&&p!=="cave"&&p!=="trail").filter(([p,c])=>!a||p.includes(a)||String(c.title||"").toLowerCase().includes(a)||String(c.cat||"").toLowerCase().includes(a)).slice(0,36).map(([p,c])=>`
      <button type="button" data-pick-sys="${i(p)}" class="chip-btn" style="text-align:left;padding:7px 9px;display:flex;flex-direction:column;gap:2px;">
        <span style="font:600 11.5px Georgia,serif;color:#fff7e2;">${i(E(p))}</span>
        <span style="font:500 9.5px system-ui,sans-serif;color:#9eb6de;text-transform:uppercase;">${i(c.cat||"Cosmos")}</span>
      </button>
    `).join("");return`
      <div id="st-loc-modal" style="pointer-events:auto;position:fixed;inset:0;z-index:55;background:rgba(3,6,14,0.74);backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center;padding:16px;">
        <div style="width:620px;max-width:100%;max-height:80vh;display:flex;flex-direction:column;gap:10px;padding:16px 18px;border-radius:16px;background:rgba(8,12,24,0.97);border:1px solid rgba(var(--brass-rgb),0.56);box-shadow:0 24px 60px rgba(0,0,0,0.85);color:#f5eedc;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <div>
              <div style="font:600 10px system-ui,sans-serif;letter-spacing:0.14em;text-transform:uppercase;color:#9efce8;">Celestial Atlas Travel Key</div>
              <div style="font:600 16px Georgia,serif;color:#fff7e2;">Pick a World to Bloom Onto the Stardust Trail</div>
            </div>
            <button id="st-loc-close" type="button" class="ic" aria-label="Close Location Picker">✕</button>
          </div>
          <input id="st-loc-search" type="search" value="${i(v)}" placeholder="Search Backyard Sky, Solar System, Orion, Saturn, M87, TRAPPIST-1…" style="padding:8px 11px;border-radius:9px;background:rgba(14,20,34,0.95);color:#fff6de;border:1px solid rgba(var(--brass-rgb),0.40);font:500 12.5px system-ui,sans-serif;">
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(168px,1fr));gap:6px;overflow-y:auto;padding-right:2px;">
            ${t||'<div style="color:#9eb6de;font-size:12px;">No matching worlds.</div>'}
          </div>
        </div>
      </div>
    `}function z(){if(!m)return"";const a=V(e,h);return`
      <div id="st-voice-modal" style="pointer-events:auto;position:fixed;inset:0;z-index:56;background:rgba(3,6,14,0.74);backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center;padding:16px;">
        <div style="width:480px;max-width:100%;padding:16px 18px;border-radius:16px;background:rgba(8,12,24,0.97);border:1px solid rgba(var(--brass-rgb),0.56);box-shadow:0 24px 60px rgba(0,0,0,0.85);color:#f5eedc;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font:600 15px Georgia,serif;color:#fff7e2;">✦ Narrate This Tour (House Docent Voice Studio)</span>
            <button id="st-voice-close" type="button" class="ic">✕</button>
          </div>
          <div style="font:400 12px/1.45 system-ui,sans-serif;color:#c2d2ec;">
            Your tour script is saved cleanly per stop. Choose an in-house Docent voice model to see your transparent rendering estimate:
          </div>
          <div style="display:flex;flex-direction:column;gap:6px;">${I.map(t=>`
      <label style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:7px 9px;border-radius:8px;background:rgba(12,18,32,0.90);border:1px solid ${t.id===h?"rgba(124,248,223,0.58)":"rgba(255,255,255,0.10)"};cursor:pointer;">
        <span style="display:flex;align-items:center;gap:7px;">
          <input type="radio" name="st-vmodel" value="${i(t.id)}" ${t.id===h?"checked":""} style="accent-color:var(--verd);">
          <span>
            <strong style="display:block;font-size:11.5px;color:#fff7e2;">${i(t.name)}</strong>
            <span style="font-size:10px;color:#9eb6de;">${i(t.desc)}</span>
          </span>
        </span>
        <span style="font:600 11px ui-monospace,monospace;color:#ffe29c;white-space:nowrap;">$${t.ratePer1kCharsUsd.toFixed(2)}/1k</span>
      </label>
    `).join("")}</div>
          <div style="padding:9px 11px;border-radius:9px;background:rgba(16,28,44,0.86);border:1px solid rgba(124,248,223,0.34);display:flex;justify-content:space-between;align-items:center;">
            <span style="font:500 11.5px system-ui,sans-serif;color:#c8e8ff;">${a.stopCount} stops · ${a.totalChars.toLocaleString()} chars · ~${a.totalSeconds}s audio</span>
            <strong style="font:700 15px ui-monospace,monospace;color:#ffe49e;">Est. $${a.estimatedUsd.toFixed(2)}</strong>
          </div>
          <div style="font:italic 11.5px Georgia,serif;color:#a8bddc;">
            Automated paid Docent voice rendering activates in Milestone D — your scripts are already formatted &amp; ready!
          </div>
        </div>
      </div>
    `}function j(){const a=r>=0?e.stops[r]:null;if(!a)return`
        <aside style="pointer-events:auto;position:fixed;top:76px;right:16px;width:368px;max-width:calc(100vw - 32px);padding:14px 16px;border-radius:14px;background:rgba(7,10,20,0.92);border:1px solid rgba(var(--brass-rgb),0.46);backdrop-filter:blur(14px);color:#f5eedc;display:flex;flex-direction:column;gap:10px;">
          <div style="font:600 10px system-ui,sans-serif;letter-spacing:0.14em;text-transform:uppercase;color:#9efce8;">The Stardust Trail</div>
          <div style="font:600 17px Georgia,serif;color:#fff7e2;">Choose Your First World</div>
          <div style="font:400 12.5px/1.5 system-ui,sans-serif;color:#c0cee8;">
            Click the glowing <strong>+ Pick a Location</strong> Starlantern along the trail (or load a starter template above) to pop worlds onto your stardust path, choose prebaked calm flight shots, and write your narration.
          </div>
          <button id="st-card-add" type="button" class="chip-btn on" style="padding:8px 12px;font-size:12px;color:#b8fff0;">✦ + Pick a Location from Atlas</button>
        </aside>
      `;const s=_(a.systemId),t=H(a.scriptText),p=[{id:"all",label:"All"},...F].map(n=>`
      <button type="button" data-mmood="${i(n.id)}" class="chip-btn ${L===n.id?"on":""}" style="padding:3px 7px;font-size:9.5px;${n.colorHex?`color:${n.colorHex};`:""}">${i(n.label)}</button>
    `).join(""),c=b.getActiveId(),R=G(L).map(n=>{const w=a.musicTrackId===n.id,P=c===n.id;return`
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;padding:5px 7px;border-radius:7px;background:${w?"rgba(46,160,180,0.20)":"rgba(12,18,32,0.86)"};border:1px solid ${w?"rgba(124,248,223,0.52)":"rgba(255,255,255,0.08)"};">
          <button type="button" data-pick-track="${i(n.id)}" style="flex:1;min-width:0;background:none;border:none;text-align:left;cursor:pointer;padding:0;color:#eef4ff;">
            <div style="font:600 11px system-ui,sans-serif;color:${w?"#b8fff0":"#fff6de"};overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${w?"✓ ":""}${i(n.title)}</div>
            <div style="font:400 9.5px system-ui,sans-serif;color:#98b0d4;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${i(n.tempo)} · ✓ DMCA-Free</div>
          </button>
          ${n.url?`<button type="button" data-prev-track="${i(n.id)}" class="chip-btn ${P?"on":""}" style="padding:3px 7px;font-size:9.5px;color:#ffe29c;white-space:nowrap;">${P?"⏹ Stop":"▶ 15s"}</button>`:""}
        </div>
      `}).join("");return`
      <aside style="pointer-events:auto;position:fixed;top:76px;right:16px;width:382px;max-width:calc(100vw - 32px);max-height:calc(100vh - 96px);overflow-y:auto;padding:13px 15px;border-radius:14px;background:rgba(7,10,20,0.95);border:1px solid rgba(var(--brass-rgb),0.52);box-shadow:0 20px 50px rgba(0,0,0,0.82);backdrop-filter:blur(14px);color:#f5eedc;display:flex;flex-direction:column;gap:9px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <div>
            <div style="font:600 9.5px system-ui,sans-serif;letter-spacing:0.14em;text-transform:uppercase;color:#9efce8;">Stop ${r+1} of ${e.stops.length}</div>
            <div style="font:600 17px Georgia,serif;color:#fff7e2;">${i(E(a.systemId))}</div>
          </div>
          <div style="display:flex;gap:4px;">
            <button id="st-move-up" type="button" class="chip-btn" style="padding:3px 7px;font-size:10px;" title="Move stop earlier" ${r===0?"disabled":""}>◀</button>
            <button id="st-move-dn" type="button" class="chip-btn" style="padding:3px 7px;font-size:10px;" title="Move stop later" ${r>=e.stops.length-1?"disabled":""}>▶</button>
            <button id="st-del-stop" type="button" class="chip-btn" style="padding:3px 7px;font-size:10px;color:#ff9e9e;" title="Remove stop">✕</button>
          </div>
        </div>

        <!-- 1. Prebaked Rule-7 Flight Shot -->
        <div style="padding:8px 9px;border-radius:9px;background:rgba(12,18,32,0.86);border:1px solid rgba(var(--brass-rgb),0.24);display:flex;flex-direction:column;gap:5px;">
          <div style="font:600 9.5px system-ui,sans-serif;letter-spacing:0.10em;text-transform:uppercase;color:#ffd27a;">1 · Prebaked Camera Flight Path (Anti-Vertigo)</div>
          <select id="st-shot-sel" style="padding:5px 8px;border-radius:7px;background:rgba(8,12,24,0.96);color:#fff6de;border:1px solid rgba(var(--brass-rgb),0.36);font:500 11.5px system-ui,sans-serif;">
            ${s.map(n=>`<option value="${i(n.id)}" ${n.id===a.shotId?"selected":""}>${i(n.label)} (${n.maxDegPerSec<=0?"Still":`≤${n.maxDegPerSec}°/s`})</option>`).join("")}
          </select>
          ${a.systemId==="sky"?`
            <div style="display:flex;gap:5px;margin-top:3px;">
              <input id="st-sky-city" type="text" value="${i(a.skyCityName||"")}" placeholder="City (e.g. Mauna Kea)" style="flex:1;min-width:0;padding:4px 7px;border-radius:6px;background:rgba(8,12,24,0.95);color:#fff6de;border:1px solid rgba(124,248,223,0.32);font:500 11px system-ui,sans-serif;">
              <input id="st-sky-date" type="date" value="${i(a.skyDateIso||"")}" style="padding:4px 6px;border-radius:6px;background:rgba(8,12,24,0.95);color:#fff6de;border:1px solid rgba(var(--brass-rgb),0.34);font:500 11px ui-monospace,monospace;color-scheme:dark;">
            </div>
          `:""}
        </div>

        <!-- 2. Pause & Pacing Rule -->
        <div style="padding:8px 9px;border-radius:9px;background:rgba(12,18,32,0.86);border:1px solid rgba(var(--brass-rgb),0.24);display:flex;flex-direction:column;gap:5px;">
          <div style="font:600 9.5px system-ui,sans-serif;letter-spacing:0.10em;text-transform:uppercase;color:#ffd27a;">2 · Pause &amp; Pacing</div>
          <select id="st-pause-sel" style="padding:5px 8px;border-radius:7px;background:rgba(8,12,24,0.96);color:#fff6de;border:1px solid rgba(124,248,223,0.32);font:500 11.5px system-ui,sans-serif;">
            ${B.map(n=>`<option value="${i(n.id)}" ${n.id===a.pauseRule?"selected":""}>${i(n.label)}</option>`).join("")}
          </select>
        </div>

        <!-- 3. Narration Script -->
        <div style="padding:8px 9px;border-radius:9px;background:rgba(12,18,32,0.86);border:1px solid rgba(124,248,223,0.24);display:flex;flex-direction:column;gap:5px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font:600 9.5px system-ui,sans-serif;letter-spacing:0.10em;text-transform:uppercase;color:#9efce8;">3 · Your Narration Script</span>
            <span style="font:500 10px ui-monospace,monospace;color:#ffe29c;">~${t}s read</span>
          </div>
          <textarea id="st-script-box" rows="3" placeholder="Write what you or your Familiar will share at this stop…" style="width:100%;box-sizing:border-box;resize:vertical;padding:7px 9px;border-radius:7px;background:rgba(8,12,24,0.95);color:#fff6de;border:1px solid rgba(var(--brass-rgb),0.32);font:400 12.5px/1.45 Georgia,serif;">${i(a.scriptText||"")}</textarea>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <span style="font:400 10px system-ui,sans-serif;color:#98b0d4;">Live speaker notes &amp; illuminated reveal</span>
            <button id="st-voice-quote-btn" type="button" class="chip-btn" style="padding:3px 8px;font-size:10px;color:#d6c4ff;">✦ Narrate Tour (Cost)</button>
          </div>
        </div>

        <!-- 4. Ambient Music Portfolio (6 Moods + 15s Preview) -->
        <div style="padding:8px 9px;border-radius:9px;background:rgba(12,18,32,0.86);border:1px solid rgba(var(--brass-rgb),0.24);display:flex;flex-direction:column;gap:6px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font:600 9.5px system-ui,sans-serif;letter-spacing:0.10em;text-transform:uppercase;color:#ffd27a;">4 · Ambient Music (Stream-Safe)</span>
            <span style="font:500 9.5px system-ui,sans-serif;color:#9efce8;">${i(U(a.musicTrackId).title)}</span>
          </div>
          <div style="display:flex;gap:4px;flex-wrap:wrap;">${p}</div>
          <div style="display:flex;flex-direction:column;gap:4px;max-height:142px;overflow-y:auto;">${R}</div>
        </div>
      </aside>
    `}function l(){const a=e.stops.map((s,t)=>`
      <button type="button" data-sel-stop="${t}" class="chip-btn ${t===r?"on":""}" style="padding:4px 9px;font-size:11px;white-space:nowrap;">
        ${t+1}. ${i(E(s.systemId))}
      </button>
    `).join("");if(o.innerHTML=`
      <!-- Top Creator Bar -->
      <div style="pointer-events:auto;position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:38;display:flex;align-items:center;gap:7px;flex-wrap:wrap;max-width:calc(100vw - 24px);padding:7px 12px;border-radius:999px;background:rgba(7,10,20,0.92);border:1px solid rgba(var(--brass-rgb),0.50);box-shadow:0 12px 36px rgba(0,0,0,0.72);backdrop-filter:blur(14px);">
        <button id="st-back-sanctum" type="button" class="chip-btn" style="padding:4px 9px;font-size:11px;color:#ffe29c;">◈ Sanctum</button>
        <input id="st-title-in" type="text" maxlength="80" value="${i(e.title)}" aria-label="Stardust Trail Title" style="width:190px;background:rgba(14,20,34,0.94);color:#fff7e2;border:1px solid rgba(var(--brass-rgb),0.36);border-radius:999px;padding:4px 11px;font:600 12px Georgia,serif;">
        <select id="st-tpl-sel" aria-label="Load Starter Template" style="background:rgba(14,20,34,0.94);color:#d8e6ff;border:1px solid rgba(124,248,223,0.32);border-radius:999px;padding:4px 9px;font:500 11px system-ui,sans-serif;">
          <option value="">✦ Starter Templates…</option>
          ${O.map(s=>`<option value="${i(s.id)}">${i(s.title)}</option>`).join("")}
          <option value="blank">Blank Stardust Trail</option>
        </select>
        <select id="st-scope-sel" aria-label="Audience Scope" style="background:rgba(14,20,34,0.94);color:#ffe49e;border:1px solid rgba(var(--brass-rgb),0.32);border-radius:999px;padding:4px 9px;font:500 11px system-ui,sans-serif;">
          <option value="private_family" ${e.audienceScope==="private_family"?"selected":""}>☾ Family Unit</option>
          <option value="classroom" ${e.audienceScope==="classroom"?"selected":""}>✎ Classroom / Museum</option>
          <option value="invite_lan" ${e.audienceScope==="invite_lan"?"selected":""}>◎ Invite-Only LAN</option>
          <option value="public_broadcast" ${e.audienceScope==="public_broadcast"?"selected":""}>◈▶ Twitch / YouTube</option>
        </select>
        <button id="st-save-btn" type="button" class="chip-btn" style="padding:4px 10px;font-size:11px;color:#9efce8;">✦ Save</button>
        <button id="st-preview-btn" type="button" class="chip-btn" style="padding:4px 10px;font-size:11px;color:#ffe6a8;">▶ Preview</button>
        <button id="st-host-btn" type="button" class="chip-btn on" style="padding:4px 11px;font-size:11px;color:#b8fff0;">📡 Host Live</button>
      </div>

      <!-- Bottom Trail Stepping-Stones Dock -->
      <div style="pointer-events:auto;position:fixed;bottom:16px;left:50%;transform:translateX(-50%);z-index:38;display:flex;align-items:center;gap:5px;max-width:calc(100vw - 24px);overflow-x:auto;padding:7px 11px;border-radius:999px;background:rgba(7,10,20,0.92);border:1px solid rgba(var(--brass-rgb),0.44);box-shadow:0 12px 36px rgba(0,0,0,0.72);backdrop-filter:blur(14px);">
        <span style="font:600 10px system-ui,sans-serif;letter-spacing:0.12em;text-transform:uppercase;color:#ffd27a;white-space:nowrap;padding-right:4px;">✦ Trail</span>
        ${a}
        <button id="st-add-stop-btn" type="button" class="chip-btn on" style="padding:4px 10px;font-size:11px;color:#b8fff0;white-space:nowrap;">+ Pick Location</button>
      </div>

      ${k?`<div style="position:fixed;top:64px;left:50%;transform:translateX(-50%);z-index:50;padding:6px 14px;border-radius:999px;background:rgba(12,28,36,0.94);border:1px solid rgba(124,248,223,0.48);color:#c8fff2;font:600 11.5px system-ui,sans-serif;">${i(k)}</div>`:""}

      ${j()}
      ${M()}
      ${z()}
    `,o.querySelector("#st-back-sanctum")?.addEventListener("click",()=>{b.stop();const s=new URL(window.location.href);s.searchParams.set("system","sanctum"),d?.navigate?d.navigate(s.toString()):window.location.href=s.toString()}),o.querySelector("#st-title-in")?.addEventListener("input",s=>{e.title=s.target.value}),o.querySelector("#st-scope-sel")?.addEventListener("change",s=>{e.audienceScope=s.target.value}),o.querySelector("#st-tpl-sel")?.addEventListener("change",s=>{s.target.value&&(e=C(s.target.value),r=e.stops.length>0?0:-1,u(),S(`Loaded "${e.title}"`))}),o.querySelector("#st-save-btn")?.addEventListener("click",async()=>{e=T(e),g=$();let s="";if(d&&d.has("saveStardustTrailCloud")){const t=await d.call("saveStardustTrailCloud",e);t?.trail?.id&&(e.cloudId=t.trail.id,e=T(e),s=" · Cloud Synced")}S(`Saved "${e.title}" (${e.stops.length} stops${s})!`)}),o.querySelector("#st-preview-btn")?.addEventListener("click",q),o.querySelector("#st-host-btn")?.addEventListener("click",()=>{if(!e.stops.length){S("Add at least one location stop before hosting live!");return}if(e=T(e),b.stop(),d&&d.has("startLiveTrailHost")){const s={private_family:"family",classroom:"classroom",invite_lan:"private_lan",public_broadcast:"public_broadcast"};d.call("startLiveTrailHost",e,{broadcastMode:s[e.audienceScope]||"private_lan"})}}),o.querySelector("#st-add-stop-btn")?.addEventListener("click",()=>{f=!0,l()}),o.querySelector("#st-card-add")?.addEventListener("click",()=>{f=!0,l()}),o.querySelectorAll("[data-sel-stop]").forEach(s=>{s.addEventListener("click",()=>{r=Number(s.dataset.selStop),u(),l()})}),r>=0&&e.stops[r]){const s=e.stops[r];o.querySelector("#st-shot-sel")?.addEventListener("change",t=>{s.shotId=t.target.value}),o.querySelector("#st-pause-sel")?.addEventListener("change",t=>{s.pauseRule=t.target.value}),o.querySelector("#st-script-box")?.addEventListener("input",t=>{s.scriptText=t.target.value}),o.querySelector("#st-sky-city")?.addEventListener("input",t=>{s.skyCityName=t.target.value}),o.querySelector("#st-sky-date")?.addEventListener("change",t=>{s.skyDateIso=t.target.value}),o.querySelector("#st-voice-quote-btn")?.addEventListener("click",()=>{m=!0,l()}),o.querySelector("#st-move-up")?.addEventListener("click",()=>{r<=0||([e.stops[r-1],e.stops[r]]=[e.stops[r],e.stops[r-1]],r-=1,u(),l())}),o.querySelector("#st-move-dn")?.addEventListener("click",()=>{r>=e.stops.length-1||([e.stops[r+1],e.stops[r]]=[e.stops[r],e.stops[r+1]],r+=1,u(),l())}),o.querySelector("#st-del-stop")?.addEventListener("click",()=>{e.stops.splice(r,1),r=Math.min(r,e.stops.length-1),u(),l()}),o.querySelectorAll("[data-mmood]").forEach(t=>{t.addEventListener("click",()=>{L=t.dataset.mmood,l()})}),o.querySelectorAll("[data-pick-track]").forEach(t=>{t.addEventListener("click",()=>{s.musicTrackId=t.dataset.pickTrack,l()})}),o.querySelectorAll("[data-prev-track]").forEach(t=>{t.addEventListener("click",()=>{b.preview(t.dataset.prevTrack,{onEnd:()=>l()}),l()})})}if(f){o.querySelector("#st-loc-close")?.addEventListener("click",()=>{f=!1,l()});const s=o.querySelector("#st-loc-search");s&&(s.focus(),s.addEventListener("input",t=>{v=t.target.value,l()})),o.querySelectorAll("[data-pick-sys]").forEach(t=>{t.addEventListener("click",()=>{const p=t.dataset.pickSys,c=_(p);e.stops.push({systemId:p,shotId:c[0]?.id||"approach_hero",pauseRule:"presenter_hold",scriptText:"",musicTrackId:e.defaultMusicTrackId||"region_default"}),r=e.stops.length-1,f=!1,v="",u(),l()})})}m&&(o.querySelector("#st-voice-close")?.addEventListener("click",()=>{m=!1,l()}),o.querySelectorAll('input[name="st-vmodel"]').forEach(s=>{s.addEventListener("change",t=>{h=t.target.value,l()})}))}return u(),l(),{selectStop:a=>{r=a,u(),l()},openLocationPicker:()=>{f=!0,l()},getBadges:()=>D,deleteCurrentTrail:()=>{N(e.id),g=$()},dispose:()=>{b.stop(),y&&clearTimeout(y),o.remove()}}}export{W as ACTIVE_PREVIEW_TRAIL_KEY,J as mountStardustTrailController};
