import{_ as e,g as t,m as n,wn as r,yr as i}from"./options-model-7_SKwtv2.js";import{n as a}from"./file-name-B95gRTjS.js";import{t as o}from"./icons-archive-Bfhoedzo.js";import{t as s}from"./dialog-wfmHf93L.js";import{O as c}from"./app-hGBC1d86.js";import{t as l}from"./toasts-DsaQWZkL.js";import{n as u,r as d}from"./local-db-TeeI9UQv.js";import{f,n as p,p as m,r as h,u as g}from"./index-COZyPlgz.js";import{a as _,i as v}from"./node-utils-DZOQ1SIg.js";import{t as y}from"./pictures-Dr3oJEKc.js";var b=`iconPositioner`,x=.25,[S,C]=[25,400],w=`
  #${b} > div { width: auto; }
  #${b} .stage { width: 16em; height: 16em; margin: 0 auto; background: repeating-conic-gradient(#e8e8e8 0 25%, #fff 0 50%) 0 0 / 1em 1em; cursor: grab; touch-action: none; }
  #${b} .stage:active { cursor: grabbing; }
  #${b} .stage svg { display: block; width: 100%; height: 100%; }
  #${b} .controls { display: flex; align-items: center; gap: .4em; margin-top: .5em; }
  #${b} .controls slider-input { flex: 1; min-width: 0; }
  #${b} .controls input[type=range] { flex: 1; min-width: 0; }
  #${b} .previews { display: flex; justify-content: center; align-items: center; gap: 1em; margin-top: .5em; }
  #${b} .previews svg { width: 2em; height: 2em; }
  #${b} .previews .circle svg { border-radius: 50%; background: #d4c7a1; }
  #${b} .previews .small svg { width: 1em; height: 1em; }
`;function T(e){let t=_(b);t&&(!e||t.dataset.icon===e)&&s.close(b)}function E(e){let r=n.get(e);if(!r||!_(e))return;let i=t=>_(e)?.setAttribute(`viewBox`,t),a=r.viewBox,o=D(a),c={...o};T(),v(`dialogs`).insertAdjacentHTML(`beforeend`,`<div id="${b}" class="dialog" data-icon="${m(e)}">
      <style>${w}</style>
      <div class="stage" data-tip="${h(`Drag to pan, scroll to zoom`)}">
        <svg><g class="art"${t.paintAttributes(e)}>${v(e).innerHTML}</g><path class="shade" fill="#000" fill-opacity=".45" fill-rule="evenodd"/><rect class="edge" fill="none" stroke="#d0240f" vector-effect="non-scaling-stroke" stroke-dasharray="4 3"/></svg>
      </div>
      <div class="controls">
        <span>${h(`Zoom`)}</span>
        <slider-input min="${S}" max="${C}" value="100"></slider-input>
        <button type="button" class="fit" data-tip="${h(`Fit the frame to the picture's visible content`)}">${h(`Fit`)}</button>
      </div>
      <div class="previews" data-tip="${h(`The icon at map sizes`)}">
        <span class="small">${t.html(e)}</span>
        <span>${t.html(e)}</span>
        <span class="circle">${t.html(e)}</span>
      </div>
    </div>`);let u=v(b),d=u.querySelector(`.stage svg`),f=u.querySelector(`slider-input`),p=(e,t=!1)=>{c=e;let{x:n,y:r,side:a}=c,s=a*x,[l,u,p]=[n-a/2-s,r-a/2-s,a+2*s];d.setAttribute(`viewBox`,`${l} ${u} ${p} ${p}`);let[m,h]=[n-a/2,r-a/2];d.querySelector(`.shade`).setAttribute(`d`,`M${l},${u}h${p}v${p}h${-p}z M${m},${h}v${a}h${a}v${-a}z`);let g=d.querySelector(`.edge`);for(let[e,t]of Object.entries({x:m,y:h,width:a,height:a}))g.setAttribute(e,String(t));t||(f.value=String(Math.round(o.side/a*100))),i(O(c))};p(c);let g=(e,t=!1)=>{let[n,r]=[o.side*100/C,o.side*100/S];p({...c,side:Math.min(r,Math.max(n,e))},t)};f.addEventListener(`input`,e=>{e.target===f&&g(o.side*100/f.valueAsNumber,!0)}),f.addEventListener(`change`,e=>{e.target===f&&p(c)}),d.addEventListener(`wheel`,e=>{e.preventDefault(),g(c.side*1.1**Math.sign(e.deltaY))}),d.addEventListener(`pointerdown`,e=>{d.setPointerCapture(e.pointerId);let t={x:e.clientX,y:e.clientY},n=e=>{let n=c.side*1.5/d.getBoundingClientRect().width;p({...c,x:c.x-(e.clientX-t.x)*n,y:c.y-(e.clientY-t.y)*n}),t={x:e.clientX,y:e.clientY}},r=()=>{d.removeEventListener(`pointermove`,n),d.removeEventListener(`pointerup`,r),d.removeEventListener(`pointercancel`,r)};d.addEventListener(`pointermove`,n),d.addEventListener(`pointerup`,r),d.addEventListener(`pointercancel`,r)}),u.querySelector(`.fit`).addEventListener(`click`,async()=>{let e=await y.fit(r);u.isConnected&&(p(D(e)),l(h(`The frame is fitted to the picture`),`success`))});let E=!1;s.open(b,{title:h(`Position icon`),width:`20em`,position:{my:`center`,at:`center`,of:`svg`},onClose:()=>{E||i(a),s.destroy(b)},buttons:[{label:h(`Apply`),onClick:()=>{E=!0,n.update(e,{viewBox:O(c)}),s.close(b)}},{label:h(`Cancel`),onClick:()=>{s.close(b)}}]})}function D(e){let[n,r,i,a]=t.parseFrame(e)??[0,0,100,100];return{x:n+i/2,y:r+a/2,side:Math.max(i,a)}}function O({x:e,y:n,side:r}){return t.formatFrame([e-r/2,n-r/2,r,r])}var k=`iconPicker`,ee=`
  #${k} { padding: .4em .6em; }
  #${k} > div { width: auto; }
  #${k} .head { display: flex; align-items: center; gap: .6em; padding-bottom: .5em; border-bottom: 1px solid #0000001a; }
  #${k} .current { display: flex; align-items: center; gap: .5em; flex: 1; min-width: 0; }
  #${k} .current .preview { flex: none; display: grid; place-items: center; width: 2.2em; height: 2.2em; border-radius: 4px; background: #0000000d; }
  #${k} .current .preview svg { width: 1.7em; height: 1.7em; overflow: visible; }
  #${k} .current .about { display: flex; align-items: baseline; gap: .5em; min-width: 0; white-space: nowrap; }
  #${k} .current .name { font-weight: bold; overflow: hidden; text-overflow: ellipsis; }
  #${k} .current .from { font-size: .85em; opacity: .65; overflow: hidden; text-overflow: ellipsis; }
  #${k} .currentActions { display: flex; gap: .2em; margin-left: auto; }
  #${k} .currentActions button { margin: 0; padding: .2em .4em; white-space: nowrap; }
  #${k} .search { width: 11em; }
  #${k} .body { display: grid; grid-template-columns: 11.5em 1fr; height: min(32em, 64vh); }
  #${k} nav { overflow-y: auto; padding: .4em .4em .4em 0; border-right: 1px solid #0000001a; }
  #${k} nav button { display: flex; justify-content: space-between; width: 100%; margin: 0; padding: .25em .4em; border: 0; border-radius: 4px; background: none; box-shadow: none; text-align: left; white-space: nowrap; }
  #${k} nav button:hover { background: #0000000d; }
  #${k} nav button.active { background: #0000001a; color: inherit; font-weight: bold; }
  #${k} nav button small { margin-left: .4em; opacity: .6; font-weight: normal; }
  #${k} nav .section { margin-top: .5em; font-weight: bold; }
  #${k} nav div.section { padding: .25em .4em; white-space: nowrap; }
  #${k} nav .entry { padding-left: 1.2em; }
  #${k} .panel { position: relative; overflow-y: auto; padding: .4em 0 .4em .6em; }
  #${k} .panel h4 { margin: .6em 0 .3em; font-size: .85em; opacity: .7; }
  #${k} .panel h4:first-child { margin-top: 0; }
  #${k} .choices { display: grid; grid-template-columns: repeat(auto-fill, minmax(5.4em, 1fr)); gap: .4em; }
  #${k} .choices button { display: grid; place-items: center; aspect-ratio: 1; margin: 0; padding: 0; border: 1px solid transparent; border-radius: 4px; background: #0000000a; box-shadow: none; font-size: 2.6em; }
  #${k} .choices button:hover { background: #00000017; }
  #${k} .choices button.pressed { border-color: var(--dark-solid); background: #0000001f; }
  #${k} .choices button svg { width: 80%; height: 80%; overflow: visible; pointer-events: none; }
  #${k} .glyphText { display: flex; align-items: center; gap: .4em; margin-bottom: .5em; }
  #${k} .glyphText input { width: 6em; }
  #${k} .customAdd { display: flex; gap: .3em; margin-bottom: .5em; }
  #${k} .customAdd input { flex: 1; min-width: 0; }
  #${k} .customAdd button { margin: 0; white-space: nowrap; }
  #${k} .customArchive { display: flex; gap: .3em; margin-top: .5em; }
  #${k} .customArchive button { margin: 0; }
  #${k} .replacing { margin: -.2em 0 .5em; padding: .3em .5em; border-radius: 4px; background: #ffd70033; }
  #${k} .replacing a { cursor: pointer; text-decoration: underline; }
  #${k} .note { margin: .6em 0 0; font-size: .85em; opacity: .7; }
  #${k} .empty { margin: 1em 0; font-style: italic; opacity: .7; }
  #${k}.busy { cursor: progress; }
  #${k}.busy :is(.customAdd, .customArchive) { pointer-events: none; opacity: .5; }
  @media (max-width: 600px) {
    #${k} .head { flex-wrap: wrap; }
    #${k} .search { width: 100%; }
    #${k} .body { grid-template-columns: 1fr; grid-template-rows: auto 1fr; }
    #${k} nav { display: flex; gap: .2em; overflow-x: auto; padding: .4em 0; border: 0; border-bottom: 1px solid #0000001a; }
    #${k} nav button { width: auto; white-space: nowrap; }
    #${k} nav .section, #${k} nav .entry { margin: 0; padding-left: .4em; }
    #${k} .choices { grid-template-columns: repeat(auto-fill, minmax(4.4em, 1fr)); }
    #${k} .panel { padding-left: 0; }
  }
`,A=null;function j({current:e,onPick:r,live:i=!1,preferCustom:m,profile:g=`icon`}){let _=e,b=!1,x=ne(),S=P(e,x,m),C=``,w=null;s.destroy(k),v(`dialogs`).insertAdjacentHTML(`beforeend`,`<div id="${k}" class="dialog">
      <style>${ee}</style>
      <div class="head">
        <div class="current"></div>
        <input type="search" class="search" placeholder="${h(`Search built-in icons`)}" data-tip="${h(`Find a built-in icon or emoji by name`)}" />
      </div>
      <div class="body">
        <nav></nav>
        <div class="panel"></div>
      </div>
    </div>`);let D=v(k),O=D.querySelector(`nav`),j=D.querySelector(`.panel`),M=D.querySelector(`.search`),N=options.map,F=()=>D.isConnected&&options.map===N,I=()=>{D.querySelector(`.current`).innerHTML=L(e,w,x)},U=()=>{O.innerHTML=R(x,C?null:S)},W=()=>{if(C)j.innerHTML=V(x,C,e);else if(S===`custom`)j.innerHTML=re(e,w,g);else{let t=x.filter(({key:e})=>e===S);j.innerHTML=(S.startsWith(`glyph`)?H(e):``)+z(t,e),B(t)}G()},G=()=>{let e=j.querySelector(`.pressed`);j.scrollTop=e?e.offsetTop-j.clientHeight/2:0},K=e=>{S=e,C=``,M.value=``,U(),W()},q=t=>{e=t;for(let e of j.querySelectorAll(`.choices [data-icon]`))e.classList.toggle(`pressed`,e.dataset.icon===t);I(),i&&r(t)},J=()=>{b=!0,i||r(e),s.close(k)},Y=e=>{w=e,I(),e?K(`custom`):S===`custom`&&!C&&W()},X=()=>{U(),I(),S===`custom`&&!C&&W()},Z=async e=>{if(!F()||D.classList.contains(`busy`))return;let t=w,r=t??n.newId();D.classList.add(`busy`);try{let i=await e(r);if(!F()||w!==t)return;t?(T(r),n.update(r,i),w=null,X()):(n.add({id:r,...i}),X(),q(r))}catch(e){F()&&l(f(e),`error`)}finally{D.classList.remove(`busy`)}},ie=()=>j.querySelector(`.customAdd input`)?.value??``,Q=(e,t)=>{A??=u(e),A.accept=e,A.onchange=()=>{let e=A.files?.[0];A.value=``,e&&t(e)},A.click()},ae=()=>Q(`image/*,.svg`,e=>void Z(t=>y.fromFile(e,t,g))),oe=async()=>{let e=await o.pack();d(e,`${a(`Custom icons`)}.zip`,`application/zip`)},se=t=>{F()&&!D.classList.contains(`busy`)&&(D.classList.add(`busy`),T(e),o.unpack(t).then(({added:e,unchanged:t,conflicts:n,invalid:r})=>{if(!F())return;X();let i=[`${h(`Added`)}: ${e}`,t&&h(`Already here: {{unchanged}}`,{unchanged:t}),r&&h(`Invalid, skipped: {{invalid}}`,{invalid:r})];l(p(h(`Custom icons imported`),i.filter(Boolean).join(`, `)),`success`),n.length&&ce(n)}).catch(e=>F()&&l(f(e),`error`)).finally(()=>D.classList.remove(`busy`)))},ce=e=>{s.confirm({title:h(`Import custom icons`),message:p(h(`Archived icons with the id of a different icon on this map: {{icons}}`,{icons:e.length}),h(`Replace the map's pictures with the archived ones?`),h(`Everything using them will change`)),confirm:h(`Replace`),cancel:h(`Keep the map's`),onConfirm:()=>{for(let{id:t}of e)T(t);o.replace(e),F()&&X(),l(h(`Custom icons replaced: {{icons}}`,{icons:e.length}),`success`)}})},$={link:()=>void Z(()=>y.fromLink(ie())),upload:ae,exportAll:()=>void oe().catch(e=>c(e)),importArchive:()=>Q(`.zip,application/zip`,se),stopReplacing:()=>Y(null),position:()=>E(e),replace:()=>Y(w===e?null:e),remove:()=>{let r=e,i=t.uses(r),a=Object.values(i).reduce((e,t)=>e+t,0);s.confirm({title:h(`Remove`),message:a?`${h(`The icon is used by {{uses}}. They will show no icon.`,{uses:t.describeUses(i)})}<br>${h(`Remove it anyway?`)}`:h(`The icon is not used on the map. Remove it?`),confirm:h(`Remove`),onConfirm:()=>{w===r&&(w=null),T(r),n.remove(r),X()}})}};D.addEventListener(`click`,e=>{let n=e.target,r=n.closest(`nav [data-source]`)?.dataset.source;if(r)return K(r);let i=n.closest(`[data-action]`)?.dataset.action;if(i)return $[i]?.();let a=n.closest(`.choices [data-icon]`)?.dataset.icon;if(a===void 0)return;let o=j.querySelector(`.glyphText input`);o&&(o.value=t.glyphText(a)??``),q(a)}),j.addEventListener(`dblclick`,e=>{e.target.closest(`.choices [data-icon]`)&&J()}),j.addEventListener(`input`,e=>{let n=e.target;n.closest(`.glyphText`)&&q(t.glyph(n.value))}),j.addEventListener(`keydown`,e=>{e.key===`Enter`&&e.target.closest(`.customAdd`)&&$.link()}),M.addEventListener(`input`,()=>{C=M.value.trim().toLowerCase(),U(),W()}),I(),U(),W(),s.open(k,{title:h(`Select icon`),width:te(),position:{my:`center`,at:`center`,of:`svg`},onClose:()=>{i&&!b&&e!==_&&r(_),s.destroy(k)},buttons:[{label:h(`Apply`),onClick:J},{label:h(`Cancel`),onClick:()=>s.close(k)}]}),G()}function te(){let e=Number.parseFloat(getComputedStyle(document.body).fontSize)||10;return Math.min(52*e,(window.visualViewport?.width??window.innerWidth)-16)}function ne(){return[...Object.entries(i).map(([e,n])=>({key:`glyph/${e}`,group:h(`Emoji`),label:r[e]??e,icons:Object.keys(n).map(e=>t.glyph(e))})),...e.sets().flatMap(M)]}function M({id:t,group:n}){let r=t,i=new Map;for(let t of e.files(r)){let n=t.slice(0,Math.max(0,t.lastIndexOf(`/`)));i.set(n,[...i.get(n)??[],e.symbolId(r,t)])}let a=t.slice(t.indexOf(`-`)+1);return[...i].map(([e,t])=>({key:e?`${r}/${e}`:r,group:n,label:g((e||a).replaceAll(/[-/]/g,` `).replace(/([a-z0-9])([A-Z])/g,`$1 $2`)),icons:t,set:r}))}function N(t,n){let r=e.setForId(n);return t.find(e=>e.icons.includes(n))??(r&&t.find(e=>e.set===r))}function P(e,n,r){let i=t.kind(e);return i===`custom`||!e&&r?`custom`:(N(n,e)??n.find(({set:e})=>i===`glyph`?!e:e))?.key??`custom`}function F(e){return e.label===e.group?I(e.group):`${I(e.group)} · ${e.label}`}var I=e=>r[e]??e;function L(e,r,i){let a=t.kind(e),o=a===`set`?N(i,e):void 0,s=e?a===`glyph`?h(`Emoji`):a===`custom`?h(`Carried by this map`):o?F(o):h(`Built-in`):h(`No icon selected`),c=a===`custom`&&n.get(e)?`<div class="currentActions">
          <button type="button" data-action="position" data-tip="${h(`Zoom and pan the picture in its frame`)}"><span class="icon-resize-full"></span> ${h(`Position`)}</button>
          <button type="button" data-action="replace" class="${r===e?`pressed`:``}" data-tip="${h(`Give the icon a new picture: every use follows`)}"><span class="icon-upload"></span> ${h(`Replace`)}</button>
          <button type="button" data-action="remove" data-tip="${h(`Remove`)}"><span class="icon-trash-empty"></span></button>
        </div>`:``;return`<span class="preview">${t.html(e)}</span>
    <div class="about"><span class="name">${m(e?g(t.name(e)):h(`None`))}</span><span class="from">${s}</span></div>
    ${c}`}function R(e,t){let r=(e,n,r,i=``)=>`<button type="button" data-source="${m(e)}" class="${i} ${e===t?`active`:``}">${n}${r?` <small>${r}</small>`:``}</button>`,i=``,a=e.map(e=>{if(e.label===e.group)return r(e.key,I(e.group),e.icons.length,`section`);let t=e.group===i?``:`<div class="section">${I(e.group)}</div>`;return i=e.group,t+r(e.key,e.label,e.icons.length,`entry`)});return r(`custom`,h(`Custom`),n.all.length)+a.join(``)}function z(e,t,n=!1){return e.map(e=>{let r=e.icons.map(e=>U(e,t)).join(``);return`${n?`<h4>${e.label}</h4>`:``}<div class="choices">${r}</div>`}).join(``)}function B(e){for(let n of new Set(e.map(e=>e.set)))n&&t.retry(n)}function V(e,n,r){let i=e.map(e=>({...e,label:F(e),icons:e.icons.filter(e=>t.name(e).toLowerCase().includes(n))})).filter(e=>e.icons.length);return B(i),i.length?z(i,r,!0):`<p class="empty">${h(`No built-in icon is called “{{query}}”.`,{query:n})}</p>`}function H(e){return`<label class="glyphText">${h(`Type any short text`)}
      <input value="${m(t.glyphText(e)??``)}" placeholder="XIV" />
    </label>`}function re(e,t,r){let i=n.all.map(({id:t})=>U(t,e));return`<div class="customAdd">
      <input type="url" placeholder="${h(`Paste a link to an image`)}" data-tip="${h(`A linked image keeps the map small; it shows while its site serves it`)}" />
      <button type="button" data-action="link">${h(`Add link`)}</button>
      <button type="button" data-action="upload" data-tip="${h(r===`emblem`?`Upload an SVG file (up to 1 MB) or a PNG, JPEG or WebP image (up to 10 MB, shrunk to 1024 px)`:`Upload an SVG file (up to 200 kB) or a PNG, JPEG or WebP image (up to 2 MB, shrunk to 256 px)`)}">${h(`Upload`)}</button>
    </div>
    <div class="replacing" ${t?``:`hidden`}>${h(`Link or upload the new picture of the selected icon.`)} <a data-action="stopReplacing">${h(`Cancel`)}</a></div>
    ${i.length?`<div class="choices">${i.join(``)}</div>`:`<p class="empty">${h(`This map carries no custom icons yet.`)}</p>`}
    <div class="customArchive">
      ${i.length?`<button type="button" data-action="exportAll" data-tip="${h(`Download all custom icons as a zip archive, to import them into another map`)}">${h(`Download all`)}</button>`:``}
      <button type="button" data-action="importArchive" data-tip="${h(`Import custom icons from a downloaded zip archive. An icon whose id the map uses for another picture is replaced only on confirmation`)}">${h(`Import zip`)}</button>
    </div>
    <p class="note">${h(`Free icons`)}: <a href="https://game-icons.net" target="_blank" rel="noopener">game-icons.net</a>, <a href="https://thenounproject.com" target="_blank" rel="noopener">The Noun Project</a>, <a href="https://openmoji.org" target="_blank" rel="noopener">OpenMoji</a>, <a href="https://commons.wikimedia.org" target="_blank" rel="noopener">Wikimedia Commons</a>.</p>`}function U(e,n){let r=e===n?`pressed`:``,i=t.glyphText(e),a=i===null?t.html(e):m(i);return`<button type="button" class="${r}" data-icon="${m(e)}" data-tip="${m(g(t.name(e)))}">${a}</button>`}var W={open:j};export{W as IconPicker};
