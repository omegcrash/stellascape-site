import{loadPartnerObservatoryConfig as P,resolveEffectivePortalPalette as M,filterSlotsForAudience as j,DEMO_PARTNER_OBSERVATORIES as B,renderBadgeHorizonRuneSvg as H,BOUNDED_RUNE_STYLES as D,BOUNDED_ACCENT_PALETTES as R,BOUNDED_SKY_MODES as I,BOUNDED_SERVICE_CATEGORIES as G,savePartnerObservatoryConfig as K,parseSafeExternalHost as q}from"./partnerObservatory-DkgXrp-y.js";import"./stardustTrail-tZQB30qI.js";import"./storageStore-CaTcHETR.js";function t(n){return String(n??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function F(){return typeof document<"u"&&document.body.classList.contains("child-moon-mode")}function X({portalScene:n,initialHandle:_="george",services:w=null}={}){const g=F();let o=P(_),r=null,b=-1,f=!1,$=null;document.body.classList.add("portal-mode");const S=document.createElement("style");S.textContent=`
    .po-topbar {
      position: fixed; top: 12px; left: 14px; right: 14px; z-index: 42;
      display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;
      pointer-events: none; font-family: 'Iowan Old Style', Palatino, Georgia, serif; color: #f6eed8;
    }
    .po-topbar > * { pointer-events: auto; }
    .po-host-pill {
      display: flex; align-items: center; gap: 10px; padding: 8px 14px; border-radius: 999px;
      background: rgba(7, 11, 24, 0.84); backdrop-filter: blur(12px);
      border: 1px solid var(--po-prim-soft, rgba(212,173,85,0.45));
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.52);
    }
    .po-badge-chip {
      display: inline-flex; align-items: center; gap: 5px; padding: 3px 9px; border-radius: 999px;
      font-family: system-ui, sans-serif; font-size: 10.5px; font-weight: 700;
      border: 1px solid var(--po-prim, #ffd27a); color: var(--po-prim, #ffd27a);
      background: rgba(255, 255, 255, 0.06);
    }
    .po-ctrl-row { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
    .po-btn, .po-sel {
      background: rgba(8, 13, 28, 0.86); color: #efe6ce;
      border: 1px solid var(--po-prim-soft, rgba(212,173,85,0.38)); border-radius: 999px;
      padding: 6px 12px; font-size: 11.5px; cursor: pointer; font-family: inherit;
      backdrop-filter: blur(10px);
    }
    .po-btn:hover, .po-btn.on {
      border-color: var(--po-prim, #ffd27a); background: rgba(212, 173, 85, 0.20); color: #fff8e2;
    }
    .po-welcome-banner {
      position: fixed; top: 72px; left: 50%; transform: translateX(-50%); z-index: 38;
      width: min(640px, calc(100vw - 28px)); text-align: center; pointer-events: none;
      font-family: 'Iowan Old Style', Palatino, Georgia, serif; color: #f6eed8;
    }
    .po-welcome-card {
      pointer-events: auto; display: inline-flex; flex-direction: column; align-items: center; gap: 6px;
      padding: 10px 18px; border-radius: 14px;
      background: rgba(6, 10, 22, 0.72); border: 1px solid var(--po-prim-soft, rgba(212,173,85,0.32));
      backdrop-filter: blur(10px);
    }
    .po-horizon-wrap {
      position: fixed; bottom: 16px; left: 50%; transform: translateX(-50%); z-index: 44;
      width: min(920px, calc(100vw - 24px)); display: flex; flex-direction: column; align-items: center; gap: 8px;
      font-family: 'Iowan Old Style', Palatino, Georgia, serif; color: #f6eed8;
    }
    .po-service-card {
      width: min(520px, 100%); padding: 13px 16px; border-radius: 14px; display: none;
      flex-direction: column; gap: 8px;
      background: linear-gradient(166deg, rgba(9, 14, 30, 0.96), rgba(5, 8, 19, 0.94));
      border: 1px solid var(--po-prim, #ffd27a); backdrop-filter: blur(14px);
      box-shadow: 0 20px 52px rgba(0, 0, 0, 0.76);
    }
    .po-service-card.open { display: flex; }
    .po-rune-bar {
      display: flex; align-items: center; justify-content: center; gap: 8px; flex-wrap: wrap;
      padding: 8px 14px; border-radius: 999px;
      background: linear-gradient(180deg, rgba(7, 12, 26, 0.88), rgba(4, 7, 16, 0.94));
      border: 1px solid var(--po-prim-soft, rgba(212,173,85,0.42));
      box-shadow: 0 14px 40px rgba(0, 0, 0, 0.68); backdrop-filter: blur(14px);
    }
    .po-rune-btn {
      display: inline-flex; align-items: center; gap: 7px; padding: 6px 12px; border-radius: 999px;
      background: rgba(255, 255, 255, 0.03); color: #efe6ce;
      border: 1px solid rgba(255, 255, 255, 0.10); cursor: pointer; font-family: inherit;
      font-size: 12px; transition: border-color 0.2s, background 0.2s, transform 0.16s;
    }
    .po-rune-btn:hover, .po-rune-btn.on {
      border-color: var(--po-prim, #ffd27a); background: rgba(212, 173, 85, 0.16);
      color: #fff8e2; transform: translateY(-2px);
    }
    .po-provenance-foot {
      font-family: system-ui, sans-serif; font-size: 10px; letter-spacing: 0.1em;
      color: rgba(220, 230, 248, 0.72); text-transform: uppercase;
    }
    .po-drawer {
      position: fixed; top: 68px; right: 14px; z-index: 56; width: min(410px, calc(100vw - 28px));
      max-height: calc(100vh - 150px); overflow-y: auto; display: none; flex-direction: column; gap: 10px;
      padding: 15px 16px; border-radius: 14px;
      background: linear-gradient(166deg, rgba(10, 15, 31, 0.97), rgba(5, 8, 19, 0.96));
      border: 1px solid var(--po-prim, #ffd27a); backdrop-filter: blur(14px);
      box-shadow: 0 24px 64px rgba(0, 0, 0, 0.82); color: #f6eed8;
      font-family: 'Iowan Old Style', Palatino, Georgia, serif;
    }
    .po-drawer.open { display: flex; }
    .po-field { display: flex; flex-direction: column; gap: 3px; }
    .po-field label {
      font-family: system-ui, sans-serif; font-size: 9.5px; letter-spacing: 0.14em;
      text-transform: uppercase; color: var(--po-prim, #ffd27a);
    }
    .po-input {
      background: rgba(6, 10, 22, 0.88); color: #f6eed8; border: 1px solid rgba(212, 173, 85, 0.30);
      border-radius: 8px; padding: 6px 9px; font-size: 12px; font-family: inherit; width: 100%; box-sizing: border-box;
    }
    .po-modal-bg {
      position: fixed; inset: 0; z-index: 75; display: none; align-items: center; justify-content: center;
      padding: 18px; background: rgba(3, 6, 15, 0.80); backdrop-filter: blur(10px);
      font-family: 'Iowan Old Style', Palatino, Georgia, serif; color: #f6eed8;
    }
    .po-modal-bg.open { display: flex; }
    .po-modal-box {
      width: min(460px, 100%); padding: 20px 22px; border-radius: 15px;
      background: linear-gradient(168deg, rgba(11, 16, 33, 0.98), rgba(5, 8, 20, 0.98));
      border: 1px solid var(--po-prim, #ffd27a); box-shadow: 0 26px 68px rgba(0,0,0,0.85);
      display: flex; flex-direction: column; gap: 11px;
    }
    @media (max-width: 680px) {
      .po-welcome-banner { top: 112px; }
      .po-rune-bar { border-radius: 16px; padding: 7px 10px; gap: 5px; }
      .po-rune-btn { padding: 5px 9px; font-size: 11px; }
    }
  `,document.head.appendChild(S);const s=document.createElement("div");s.id="partner-observatory-ui",document.body.appendChild(s);const i=document.createElement("div");i.className="po-drawer",document.body.appendChild(i);const p=document.createElement("div");p.className="po-modal-bg",document.body.appendChild(p);function A(){const e=M(o);s.style.setProperty("--po-prim",e.primaryHex),s.style.setProperty("--po-sec",e.secondaryHex),s.style.setProperty("--po-prim-soft",`${e.primaryHex}66`),i.style.setProperty("--po-prim",e.primaryHex),p.style.setProperty("--po-prim",e.primaryHex)}function k(e){const a=new URL(window.location.href);a.search=e.startsWith("?")?e:`?${e}`,w&&typeof w.navigate=="function"?w.navigate(a.toString()):window.location.href=a.toString()}function T(e){if(g)return;const a=q(e.targetUrl);a&&($=e,p.classList.add("open"),p.innerHTML=`
      <div class="po-modal-box" role="dialog" aria-modal="true">
        <div style="font-family:system-ui,sans-serif;font-size:10px;letter-spacing:0.18em;text-transform:uppercase;color:var(--po-prim,#ffd27a)">
          ✦ Safe Portal Check · Leaving Stellascape
        </div>
        <div style="font-size:18px;color:#fff7e0">${t(e.label)}</div>
        <div style="font-size:13px;line-height:1.55;color:#cad6ec">
          You are stepping through <strong>${t(o.displayName)}</strong>’s Observatory Portal to an external HTTPS destination:
        </div>
        <div style="padding:9px 12px;border-radius:9px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.16);font-family:ui-monospace,Consolas,monospace;font-size:12px;color:#7cf8df;word-break:break-all">
          🔒 https://${t(a)}
        </div>
        <div style="font-family:system-ui,sans-serif;font-size:11px;color:#9eb2d4">
          Verified Partner Badge: <strong>${t(o.badge?.glyph||"✦")} ${t(o.badge?.title||"Partner")}</strong> · External links are never shown to Child Moons.
        </div>
        <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:4px">
          <button class="po-btn" id="po-ext-cancel" type="button">Stay in Observatory</button>
          <a class="po-btn on" id="po-ext-go" href="${t(e.targetUrl)}" target="_blank" rel="noopener noreferrer" style="text-decoration:none">Continue to ${t(a)} ↗</a>
        </div>
      </div>
    `,p.querySelector("#po-ext-cancel").onclick=m,p.querySelector("#po-ext-go").onclick=()=>setTimeout(m,120))}function m(){$=null,p.classList.remove("open"),p.innerHTML=""}p.onclick=e=>{e.target===p&&m()};function N(e){e&&(e.actionKind==="internal_stellascape"?k(e.targetUrl):g||T(e))}function E(e,a){r=e,b=a,n&&n.highlightSlot(a),d()}function d(){A();const e=M(o),a=o.badge||{glyph:"✦",title:"Verified Partner",colorHex:e.primaryHex},c=j(o.services,{isChildMoon:g}),y=n?n.isUnfolded():!1;s.innerHTML=`
      <div class="po-topbar">
        <div class="po-host-pill">
          <span class="po-badge-chip">${t(a.glyph)} ${t(a.title)}</span>
          <div>
            <div style="font-size:14px;font-weight:600;color:#fff7e0">${t(o.displayName)}</div>
            <div style="font-family:system-ui,sans-serif;font-size:10.5px;color:#b2c4e2">${t(e.aestheticName)}</div>
          </div>
        </div>

        <div class="po-ctrl-row">
          <select class="po-sel" id="po-partner-switch" title="Preview all 11 Badge Observatory Aesthetics">
            ${B.map(l=>{const u=P(l.handle).badge;return`<option value="${t(l.handle)}" ${l.handle===o.handle?"selected":""}>${t(u?.glyph||"✦")} ${t(l.displayName)} (@${t(l.handle)})</option>`}).join("")}
          </select>
          ${g?"":`<button class="po-btn ${f?"on":""}" id="po-custom-btn" type="button">✦ Customize</button>`}
          
          <button class="po-btn" id="po-sky-btn" type="button">✦ Planetarium</button>
        </div>
      </div>

      <div class="po-welcome-banner">
        <div class="po-welcome-card">
          <div style="font-size:13.5px;line-height:1.5;color:#f4ecda">“${t(o.welcomeMessage)}”</div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:center">
            <button class="po-btn ${y?"on":""}" id="po-unfold-btn" type="button" style="padding:4px 11px;font-size:11px">
              ${y?"◈ Refold Center Familiar":"✦ Unfold Familiar into 5 Petals"}
            </button>
            <span style="font-family:system-ui,sans-serif;font-size:10.5px;color:${t(e.primaryHex)}">${t(e.provenanceLabel)}</span>
          </div>
        </div>
      </div>

      <div class="po-horizon-wrap">
        <div class="po-service-card ${r?"open":""}" id="po-service-card">
          ${r?`
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
              <div style="display:flex;align-items:center;gap:9px">
                ${H(e.runeFamily,r.category,{color:e.primaryHex,size:30,runeStyle:o.runeStyle})}
                <div>
                  <div style="font-size:16px;color:#fff7e0;font-weight:600">${t(r.label)}</div>
                  <div style="font-family:system-ui,sans-serif;font-size:11px;color:#b2c4e2">${t(r.subtitle||r.category)}</div>
                </div>
              </div>
              <button class="po-btn" id="po-svc-close" type="button" style="padding:3px 9px">✕</button>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-top:2px">
              <span style="font-family:ui-monospace,Consolas,monospace;font-size:10.5px;color:#92a8ce">
                ${r.actionKind==="internal_stellascape"?`✦ Native Stellascape Destination (${t(r.targetUrl)})`:`🔒 Verified External HTTPS (${t(q(r.targetUrl)||"https")})`}
              </span>
              <button class="po-btn on" id="po-svc-launch" type="button">
                ${r.actionKind==="internal_stellascape"?"✦ Enter Destination":"Open Safe Portal ↗"}
              </button>
            </div>
          `:""}
        </div>

        <div class="po-rune-bar" id="po-horizon-wrap" aria-label="Observatory Horizon Service Runes">
          ${c.length?c.map((l,u)=>`
            <button class="po-rune-btn ${u===b?"on":""}" data-slot-idx="${u}" type="button" title="${t(l.subtitle||l.label)}">
              ${o.runeStyle==="minimal_labels"?"":H(e.runeFamily,l.category,{color:e.primaryHex,size:24,runeStyle:o.runeStyle})}
              <span>${t(l.label)}</span>
              <span style="opacity:0.65;font-size:10px">${l.actionKind==="internal_stellascape"?"✦":"↗"}</span>
            </button>
          `).join(""):'<span style="font-size:12px;color:#b2c4e2;padding:4px 10px">Child Moon Safe Mode · Only parent/educator-approved Stellascape stops are shown.</span>'}
        </div>
        <div class="po-provenance-foot">
          ${t(a.glyph)} @${t(o.handle)} · ${t(e.provenanceLabel)} · Magic Carpet Arrival Deck
        </div>
      </div>
    `,s.querySelector("#po-partner-switch").onchange=l=>{C(l.target.value)};const v=s.querySelector("#po-custom-btn");v&&(v.onclick=()=>{f=!f,i.classList.toggle("open",f),f&&z(),d()});const x=s.querySelector("#po-sanctum-btn");x&&(x.onclick=()=>k("?system=sanctum")),s.querySelector("#po-sky-btn").onclick=()=>k("?system=sky"),s.querySelector("#po-unfold-btn").onclick=()=>{n&&(n.setUnfolded(!n.isUnfolded()),d())},s.querySelectorAll("[data-slot-idx]").forEach(l=>{l.onclick=()=>{const u=Number(l.dataset.slotIdx),L=c[u];L&&E(L,u)}});const h=s.querySelector("#po-svc-close");h&&(h.onclick=()=>{r=null,b=-1,n&&n.highlightSlot(-1),d()});const U=s.querySelector("#po-svc-launch");U&&(U.onclick=()=>N(r))}function z(){i.innerHTML=`
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div>
          <div style="font-family:system-ui,sans-serif;font-size:9.5px;letter-spacing:0.18em;text-transform:uppercase;color:var(--po-prim,#ffd27a)">
            ✦ Bounded Observatory Customizer
          </div>
          <div style="font-size:15px;color:#fff7e0">@${t(o.handle)} Storefront Settings</div>
        </div>
        <button class="po-btn" id="po-cust-close" type="button">Done</button>
      </div>

      <div class="po-field">
        <label>Horizon Rune Motif (Bounded Set)</label>
        <select class="po-input" id="po-c-rune">
          ${D.map(e=>`<option value="${e.id}" ${o.runeStyle===e.id?"selected":""}>${t(e.label)}</option>`).join("")}
        </select>
      </div>

      <div class="po-field">
        <label>Observatory Accent Palette</label>
        <select class="po-input" id="po-c-pal">
          ${R.map(e=>`<option value="${e.id}" ${o.accentPalette===e.id?"selected":""}>${t(e.label)}</option>`).join("")}
        </select>
      </div>

      <div class="po-field">
        <label>Sky Backdrop Mode</label>
        <select class="po-input" id="po-c-sky">
          ${I.map(e=>`<option value="${e.id}" ${o.skyMode===e.id?"selected":""}>${t(e.label)}</option>`).join("")}
        </select>
      </div>

      <div class="po-field">
        <label>Center Familiar Arrival State</label>
        <select class="po-input" id="po-c-arr">
          <option value="nested" ${o.familiarArrivalState==="nested"?"selected":""}>Nested — Guests Click to Unfold</option>
          <option value="parted" ${o.familiarArrivalState==="parted"?"selected":""}>Welcoming — Gently Parted on Arrival</option>
        </select>
      </div>

      <div class="po-field">
        <label>Welcome Message</label>
        <input class="po-input" id="po-c-welcome" value="${t(o.welcomeMessage)}" maxlength="180" />
      </div>

      <div style="font-family:system-ui,sans-serif;font-size:10px;letter-spacing:0.15em;text-transform:uppercase;color:var(--po-prim,#ffd27a);margin-top:4px">
        5 Curated Service Petals &amp; Horizon Runes
      </div>
      ${(o.services||[]).slice(0,5).map((e,a)=>`
        <div style="padding:8px;border-radius:9px;border:1px solid rgba(255,255,255,0.12);background:rgba(255,255,255,0.03);display:flex;flex-direction:column;gap:5px">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px">
            <input class="po-input" data-s-label="${a}" value="${t(e.label)}" placeholder="Label" />
            <select class="po-input" data-s-cat="${a}">
              ${G.map(c=>`<option value="${c.id}" ${e.category===c.id?"selected":""}>${t(c.label)}</option>`).join("")}
            </select>
          </div>
          <input class="po-input" data-s-url="${a}" value="${t(e.targetUrl)}" placeholder="?system=sky or https://..." />
        </div>
      `).join("")}

      <button class="po-btn on" id="po-cust-save" type="button" style="width:100%;margin-top:4px">✦ Save &amp; Apply to Observatory</button>
    `,i.querySelector("#po-cust-close").onclick=()=>{f=!1,i.classList.remove("open"),d()},i.querySelector("#po-cust-save").onclick=()=>{const e=(o.services||[]).slice(0,5).map((a,c)=>{const y=i.querySelector(`[data-s-label="${c}"]`)?.value||a.label,v=i.querySelector(`[data-s-cat="${c}"]`)?.value||a.category,x=(i.querySelector(`[data-s-url="${c}"]`)?.value||a.targetUrl).trim(),h=x.startsWith("?")?"internal_stellascape":"external_https";return{...a,label:y,category:v,targetUrl:x,actionKind:h}});o=K({...o,runeStyle:i.querySelector("#po-c-rune").value,accentPalette:i.querySelector("#po-c-pal").value,skyMode:i.querySelector("#po-c-sky").value,familiarArrivalState:i.querySelector("#po-c-arr").value,welcomeMessage:i.querySelector("#po-c-welcome").value.trim()||o.welcomeMessage,services:e}),r=null,b=-1,n&&n.setProfile(o),d(),z()}}function C(e){o=P(e),r=null,b=-1,n&&n.setProfile(o);try{const a=new URL(window.location.href);a.searchParams.set("visit",`@${o.handle}`),a.searchParams.delete("system"),window.history.replaceState({},"",a.toString())}catch{}d(),f&&z()}const O=e=>{e.key==="Escape"&&($?m():f?(f=!1,i.classList.remove("open"),d()):r&&(r=null,b=-1,n?.highlightSlot(-1),d()))};return window.addEventListener("keydown",O),d(),{switchPartner:C,selectServiceSlot:E,onSceneToggleUnfold:()=>d(),dispose(){document.body.classList.remove("portal-mode"),window.removeEventListener("keydown",O),s.remove(),i.remove(),p.remove(),S.remove()}}}export{X as mountPartnerObservatoryController};
