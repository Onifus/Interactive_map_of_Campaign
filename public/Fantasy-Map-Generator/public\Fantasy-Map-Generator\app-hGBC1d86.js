import{i as e}from"./rolldown-runtime-COiEfhsA.js";import{$ as t,At as n,C as r,F as i,Ft as a,Gt as o,Jr as s,Jt as c,K as l,Kr as u,Mn as d,Mt as f,Nt as p,O as m,Ot as h,Pt as g,Q as _,Qt as v,R as y,Tt as b,Vn as ee,W as te,Wr as ne,Wt as re,Xr as ie,Xt as ae,Yr as x,Yt as oe,Z as se,Zr as ce,Zt as le,_ as ue,a as de,ai as fe,an as pe,b as S,cn as me,en as he,et as C,fr as ge,g as _e,i as ve,in as w,jt as T,k as ye,ln as be,m as xe,mr as Se,n as E,nn as D,o as Ce,oi as we,ot as O,pr as Te,ri as Ee,rn as k,rt as De,s as A,si as Oe,sn as ke,t as Ae,tn as je,un as Me,v as Ne,w as Pe,wt as Fe,xn as Ie,y as Le}from"./options-model-7_SKwtv2.js";import{t as j}from"./controllers-giRj72ER.js";import{D as M,E as Re,O as ze,T as Be,a as Ve,f as He,g as Ue,n as N,p as P,r as F,s as We,t as Ge,u as Ke,w as qe,y as Je}from"./index-COZyPlgz.js";import{J as Ye,M as Xe,P as Ze,Q as Qe,X as $e,Y as et,bt as tt,c as nt,dt as rt,h as it,i as at,it as ot,n as st,nt as ct,q as lt,r as ut,t as I}from"./layers-BieeO5oI.js";import{c as dt,d as ft,l as L,n as pt,r as mt}from"./common-utils-WLCLjkSy.js";import{B as R,O as z,a as B,c as ht,i as V,n as gt,o as _t,t as vt}from"./node-utils-DZOQ1SIg.js";import{S as yt,a as bt,c as xt,d as St,g as Ct,s as wt,t as H,v as Tt,x as Et,y as Dt}from"./pack-generator-_h43_zbv.js";import{n as Ot,t as kt}from"./map-history-K5qw7kQV.js";import{c as At,t as U}from"./dialog-wfmHf93L.js";import{t as W}from"./toasts-DsaQWZkL.js";import{i as jt,n as Mt,r as Nt,s as Pt,t as G}from"./services-DkUlPbJf.js";import{t as Ft}from"./drag-DBsoJCzI.js";import{a as It,n as Lt,r as Rt,t as zt}from"./canvas-CTFBAvNV.js";import{t as Bt}from"./status-line-BXymBlDz.js";import{n as Vt,t as Ht}from"./environment-BDBII_BV.js";import{t as Ut}from"./added-labels-DFQoQcKo.js";import{t as Wt}from"./measurers-generator-DazKvylb.js";import{i as Gt,t as Kt}from"./production-generator-ByoegoiA.js";import{a as qt,c as Jt,i as Yt,l as Xt,n as Zt,o as Qt,s as $t}from"./prosperity-CxcqafeQ.js";import{t as en}from"./graph-override-CQ1W0SH5.js";import{O as tn,c as nn,k as rn,m as an,n as on,p as sn}from"./units-ZBYdi_vD.js";import{t as cn}from"./biomes-generator-BVVCRnRE.js";import{t as ln}from"./heightmap-generator-Brj6C9kr.js";import{t as un}from"./ice-generator-ChVkAZEL.js";import{t as dn}from"./temperature-generator-BY6MPmmm.js";import{n as K,t as fn}from"./logger-mqc6L8RD.js";import{i as pn}from"./notices-D9Mlby4i.js";import{n as mn,t as hn}from"./military-generator-L7GL5ScH.js";import{n as gn}from"./stability-CZwJuXmQ.js";import{c as _n,l as vn,n as yn,r as bn,s as xn,t as Sn}from"./color-utils-BSTuseue.js";import{t as Cn}from"./journeys-generator-PY7zKXRx.js";import{t as wn}from"./notes-fCRnOtG9.js";import{i as Tn,n as En}from"./array-utils-CTckpNfk.js";import{i as Dn,n as On}from"./viewport-CfsP9UXS.js";import{i as kn,o as An}from"./fonts-BW36LASU.js";import{i as jn,s as Mn}from"./style-presets-B4o71fPH.js";import{t as Nn}from"./platform-ls4eQdil.js";import{c as Pn,d as Fn,f as In,i as Ln,m as Rn,n as zn,o as Bn,r as Vn,t as Hn,u as q}from"./zoom-DssEiR_K.js";import{r as Un}from"./development-overlay-D6BpAUHw.js";import{t as Wn}from"./development-view-ie9IT3uG.js";import{n as Gn}from"./hover-tooltip-DuCBsLxE.js";import{r as Kn}from"./highlight-BwdUrd2f.js";import{i as qn,n as Jn}from"./local-db-TeeI9UQv.js";import{t as Yn}from"./state-B2hBYDzv.js";import{f as Xn,o as Zn}from"./draw-heightmap-BbVK6Zle.js";import{t as Qn}from"./map-restoration-Bm0j564Q.js";import{t as $n}from"./styles-3xeVitlP.js";import{t as er}from"./style-writer-BdR0bwVD.js";import{n as tr}from"./file-name-B95gRTjS.js";globalThis.grid={},globalThis.pack={};function nr(e,t){this._basis=new xt(e),this._beta=t}nr.prototype={lineStart:function(){this._x=[],this._y=[],this._basis.lineStart()},lineEnd:function(){var e=this._x,t=this._y,n=e.length-1;if(n>0)for(var r=e[0],i=t[0],a=e[n]-r,o=t[n]-i,s=-1,c;++s<=n;)c=s/n,this._basis.point(this._beta*e[s]+(1-this._beta)*(r+c*a),this._beta*t[s]+(1-this._beta)*(i+c*o));this._x=this._y=null,this._basis.lineEnd()},point:function(e,t){this._x.push(+e),this._y.push(+t)}};var rr=(function e(t){function n(e){return t===1?new xt(e):new nr(e,t)}return n.beta=function(t){return e(+t)},n})(.85);globalThis.options=E.getDefaultOptions();var ir=new Map([[`texture`,{label:F(`Texture`),shortcut:`KeyX`}],[`heightmap`,{label:F(`Heightmap`),shortcut:`KeyH`}],[`lakes`,{label:F(`Lakes`),shortcut:`KeyQ`}],[`biomes`,{label:F(`Biomes`),shortcut:`KeyB`}],[`cells`,{label:F(`Cells`),shortcut:`KeyE`}],[`grid`,{label:F(`Grid`),shortcut:`Semicolon`,hint:`; (${F(`semicolon`)})`}],[`coordinates`,{label:F(`Coordinates`),shortcut:`KeyO`}],[`compass`,{label:F(`Wind Rose`),shortcut:`KeyW`}],[`rivers`,{label:F(`Rivers`),shortcut:`KeyV`}],[`relief`,{label:F(`Relief`),shortcut:`KeyF`}],[`religions`,{label:F(`Religions`),shortcut:`KeyR`}],[`cultures`,{label:F(`Cultures`),shortcut:`KeyC`}],[`states`,{label:F(`States`),shortcut:`KeyS`}],[`provinces`,{label:F(`Provinces`),shortcut:`KeyP`}],[`zones`,{label:F(`Zones`),shortcut:`KeyZ`}],[`borders`,{label:F(`Borders`),shortcut:`KeyD`}],[`routes`,{label:F(`Routes`),shortcut:`KeyU`}],[`temperature`,{label:F(`Temperature`),shortcut:`KeyT`}],[`ice`,{label:F(`Ice`),shortcut:`KeyJ`}],[`goods`,{label:F(`Goods`),shortcut:`KeyG`}],[`markets`,{label:F(`Markets`)}],[`trade`,{label:F(`Trade`),shortcut:`Backquote`,hint:`\` (${F(`backtick`)})`}],[`precipitation`,{label:F(`Precipitation`),shortcut:`KeyA`}],[`population`,{label:F(`Population`),shortcut:`KeyN`}],[`emblems`,{label:F(`Emblems`),shortcut:`KeyY`}],[`burgIcons`,{label:F(`Icons`),shortcut:`KeyI`}],[`labels`,{label:F(`Labels`),shortcut:`KeyL`}],[`military`,{label:F(`Military`),shortcut:`KeyM`}],[`markers`,{label:F(`Markers`),shortcut:`KeyK`}],[`journeys`,{label:F(`Journeys`)}],[`rulers`,{label:F(`Rulers`),shortcut:`Equal`,hint:`= (${F(`equal sign`)})`}],[`scaleBar`,{label:F(`Scale Bar`),shortcut:`Slash`,hint:`/ (${F(`slash sign`)})`}],[`vignette`,{label:F(`Vignette`),shortcut:`BracketLeft`,hint:`[ (${F(`left square bracket`)})`}]]),ar={coastline:F(`Coastline`),fogging:F(`Fogging`),landmass:F(`Landmass`),legend:F(`Legend`),ocean:F(`Ocean`)};function or(e){return e===`map`?F(`Map`):ir.get(e)?.label??ar[e]??e.charAt(0).toUpperCase()+e.slice(1)}function sr({label:e,shortcut:t}){let n=t?.startsWith(`Key`)?t.slice(3).toLowerCase():``,r=n?e.toLowerCase().indexOf(n):-1;return r<0?e:`${e.slice(0,r)}<u>${e[r]}</u>${e.slice(r+1)}`}var cr={political:F(`Political map`),cultural:F(`Cultural map`),religions:F(`Religions map`),provinces:F(`Provinces map`),biomes:F(`Biomes map`),heightmap:F(`Heightmap`),physical:F(`Physical map`),poi:F(`Places of interest`),goods:F(`Goods and production`),trade:F(`Trade map`),military:F(`Military map`),emblems:F(`Emblems`),landmass:F(`Pure landmass`)},lr=e=>[...ir].find(([,t])=>t.shortcut===e)?.[0],ur=`
  <div class="head">
    <p data-tip="${F(`Select a map layers preset`)}">${F(`Layers preset`)}:</p>
    <select data-tip="${F(`Select a map layers preset`)}" id="layersPreset">
      ${Object.entries(cr).map(([e,t])=>`<option value="${e}">${t}</option>`).join(``)}
      <option hidden value="custom">${F(`Custom (not saved)`)}</option>
    </select>
    <button
      id="savePresetButton"
      data-tip="${F(`Click to save displayed layers as a new preset`)}"
      class="icon-plus sideButton"
      style="display: none"
    ></button>
    <button
      id="removePresetButton"
      data-tip="${F(`Remove`)}"
      class="icon-minus sideButton"
      style="display: none"
    ></button>
    <button id="layersOrderButton" data-tip="${F(`Change the layer order`)}" class="icon-sort-alt-down sideButton"></button>
  </div>
  <div data-tip="${N(F(`Click to toggle the layer`),F(`Ctrl + click to edit layer style`))}" id="mapLayers"></div>
  <div class="tip">${F(`Click to toggle the layer`)}. ${F(`Ctrl + click to edit layer style`)}</div>
  <div id="viewMode" data-tip="${F(`Set view mode`)}">
    <p>${F(`View mode`)}:</p>
    <button data-tip="${F(`Standard view mode for editing the map`)}" id="viewStandard" class="pressed">
      ${F(`Standard`)}
    </button>
    <button
      data-tip="${N(F(`Map presentation in 3D scene`),F(`Works best for heightmap`),F(`Cannot be used for editing`))}"
      id="viewMesh"
    >
      ${F(`3D scene`)}
    </button>
    <button data-tip="${N(F(`Project map on globe`),F(`Cannot be used for editing`))}" id="viewGlobe">${F(`Globe`)}</button>
  </div>
`;V(`layersContent`).innerHTML=ur;function dr(){V(`mapLayers`).replaceChildren(...I.all.flatMap(e=>{let t=ir.get(e.id);if(!t)return[];let n=document.createElement(`button`);return n.dataset.layerId=e.id,n.dataset.tip=N(F(`Toggle {{- layer}}`,{layer:t.label}),F(`Ctrl + click to edit layer style`)),t.shortcut&&(n.dataset.shortcut=t.hint??t.shortcut.replace(`Key`,``)),n.innerHTML=sr(t),n.classList.toggle(`buttonoff`,!I.isOn(e.id)),[n]}))}V(`mapLayers`).addEventListener(`click`,e=>{let t=e.target.closest(`button`)?.dataset.layerId;if(t&&I.has(t)){if(dt(e)&&!options.map.viewOnly)return void j.StyleEditor.open(t);I.toggle(t)}}),V(`layersOrderButton`).addEventListener(`click`,()=>void j.LayersOrder.open()),I.subscribe(dr),I.subscribe(()=>tt.renderNow());var fr;I.subscribe(()=>{B(`canvas3d`)&&(clearTimeout(fr),fr=window.setTimeout(()=>void j.View3d.update(),400))}),dr();var pr=`
  <div class="head">
    <p data-tip="${F(`Select a style preset. State labels may required regeneration if font is changed`)}">${F(`Preset`)}:</p>
    <button type="button" id="stylePreset" data-tip="${F(`Click to select a style preset`)}"></button>
    <button id="addStyleButton" data-tip="${F(`Click to save current style as a new preset`)}" class="icon-plus sideButton"></button>
  </div>
  <div class="head">
    <p data-tip="${F(`Select an element to edit its style`)}">${F(`Element`)}:</p>
    <select data-tip="${F(`Select an element to edit its style`)}" id="styleElementSelect"></select>
    <button id="styleElementTreeButton" data-tip="${F(`Browse all elements and their groups`)}" class="icon-sitemap sideButton"></button>
  </div>
  <div class="head group-row" style="display: none">
    <p data-tip="${F(`Select element group`)}">${F(`Group`)}:</p>
    <select data-tip="${F(`Select element group`)}" id="styleGroupSelect"></select>
  </div>
  <div id="styleForm"></div>
`,mr=`
  :root {
    --style-card-fill: rgba(255, 255, 255, .1);
    --style-card-head: rgba(255, 255, 255, .2);
    --style-group-line: rgba(0, 0, 0, .15);
  }
  #stylePreset { flex: 1 1 auto; min-width: 0; height: 1.6em; margin: 0; padding: 0 .3em; font-size: smaller; display: flex; align-items: center; gap: .4em; background: #fff; color: #000; border: .5px solid #dbdfe6; border-top-color: #abadb3; border-radius: .5px; text-transform: capitalize; cursor: pointer; }
  #stylePreset > span { flex: 1 1 auto; min-width: 0; text-align: left; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  #stylePreset::after { content: "▾"; opacity: .6; }
  #styleForm { margin-top: .4em; }
  #styleForm .banner { color: darkred; font-weight: 700; margin: .3em 0; }
  #styleForm .banner a { cursor: pointer; text-decoration: underline; }
  #styleForm .pick { margin: 0; flex: 1 1 0; display: flex; align-items: center; gap: .4em; padding: 0.1em .4em; background: #ffffff; font-size: smaller; }
  #styleForm .pick::after { content: "▾"; margin-left: auto; opacity: .6; }
  #styleForm .pick > svg { flex: none; width: 1.4em; height: 1.4em; overflow: visible; }
  #styleForm .reset { flex: none; visibility: hidden; border: 0; background: none; box-shadow: none; color: var(--dark-solid); padding: 0 .2em; margin: 0; cursor: pointer; }
  #styleForm .changed .reset { visibility: visible; }
  #styleForm .reset.blank { visibility: hidden; }
  #styleForm details[data-section] > summary:has(> .gate.changed) { box-shadow: inset 3px 0 0 var(--dark-solid); }
  #styleForm summary > .preview { display: flex; height: 1.6em; } /* reserved, so every header is the same height */
  #styleForm summary > .preview > .sample { font-size: 1.25em; line-height: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  #styleForm summary > .preview > .chip { flex: none; width: 3em; height: 1.6em; overflow: visible; }
  #styleForm summary > .preview > .ramp { flex: none; width: 2.6em; height: .9em; border: 1px solid #333; border-radius: 3px; }
  #styleForm summary > .preview > .tex { flex: none; width: 1.8em; height: 1.5em; border: 1px solid #333; border-radius: 3px; background-size: cover; background-position: center; }
  #styleForm summary > .preview > .icon { flex: none; display: flex; }
  #styleForm summary > .preview > .icon > svg { width: 1.5em; height: 1.5em; overflow: visible; }
  #styleForm summary > .preview > .off { opacity: .45; }
`;V(`styleContent`).innerHTML=pr;var hr=document.createElement(`style`);hr.textContent=mr,document.head.append(hr),vt(`checkbox`,`
  input[type="checkbox"].native {
    accent-color: var(--header);
    cursor: pointer;
  }

  input[type="checkbox"]:not(.native) {
    display: none;
  }

  .checkbox,
  .checkbox-label {
    cursor: pointer;
  }

  .checkbox + .checkbox-label:before {
    content: "";
    display: inline-block;
    vertical-align: bottom;
    width: 0.6em;
    height: 0.6em;
    padding: 0.2em;
    margin-right: 0.2em;
    border: 1px solid darkgrey;
    border-radius: 15%;
    background: white;
    font-family: var(--monospace);
  }

  .checkbox:checked + .checkbox-label:before,
  .checkbox:indeterminate + .checkbox-label:before {
    line-height: 0.8em;
    font-weight: bold;
    content: "✓";
    color: #333333;
  }

  .checkbox:indeterminate + .checkbox-label:before {
    content: "–";
  }
`);function gr(e,t,n=``,r=``){return`<input id="${e}" class="checkbox" type="checkbox" ${n} /> <label for="${e}" class="checkbox-label" ${r}>${t}</label>`}var _r=`
  <p>${F(`Heightmap customization tools`)}:</p>
  <div id="customizeTools">
    <button data-tip="${F(`Display brushes panel`)}" id="paintBrushes">${F(`Paint Brushes`)}</button>
    <button data-tip="${F(`Template Editor`)}" id="applyTemplate" style="display: none">${F(`Template Editor`)}</button>
    <button data-tip="${F(`Image Converter`)}" id="convertImage" style="display: none">${F(`Image Converter`)}</button>
    <button data-tip="${F(`Render heightmap data as a small monochrome image`)}" id="heightmapPreview">${F(`Preview`)}</button>
    <button data-tip="${F(`Preview the heightmap in a 3D scene`)}" id="heightmap3DView">${F(`3D scene`)}</button>
  </div>
  <p>${F(`Options`)}:</p>
  <div id="customizeOptions">
    <div data-tip="${F(`Heightmap edit mode`)}">${F(`Edit mode`)}: <span id="heightmapEditMode"></span></div>
    <div data-tip="${F(`Render cells below sea level (with a height less than 20)`)}">
      ${gr(`renderOcean`,F(`Render ocean cells`))}
    </div>
    <div data-tip="${F(`Show where water flows: arrows point downhill, hatching marks depressions that get filled, blue hatching marks the ones deep enough to become lakes`)}">
      ${gr(`showDrainage`,F(`Show drainage`))}
    </div>
    <div
      id="allowErosionBox"
      data-tip="${F(`Regenerate rivers and allow water flow to change heights and form new lakes. Recommended`)}"
    >
      ${gr(`allowErosion`,F(`Allow water erosion`))}
    </div>
    <div
      data-tip="${F(`Maximum number of iterations to fill depressions. Increase if rivers end without reaching a lake or the sea`)}"
    >
      <div>${F(`Maximum depression filling iterations`)}:</div>
      <input
        id="resolveDepressionsStepsInput"
        data-option="resolveDepressionsSteps"
        type="range"
        min="0"
        max="500"
        value="250"
      />
      <input
        id="resolveDepressionsStepsOutput"
        data-option="resolveDepressionsSteps"
        type="number"
        min="0"
        max="1000"
        value="250"
      />
    </div>
    <div data-tip="${F(`Depression depth needed to form a new lake. Increase to reduce the number of generated lakes`)}">
      <div>${F(`Depression depth threshold`)}:</div>
      <input
        id="lakeElevationLimitInput"
        data-option="lakeElevationLimit"
        type="range"
        min="0"
        max="80"
        value="20"
      />
      <input
        id="lakeElevationLimitOutput"
        data-option="lakeElevationLimit"
        type="number"
        min="0"
        max="80"
        value="20"
      />
    </div>
  </div>
  <p>${F(`Statistics`)}:</p>
  <div>
    <span>${F(`Land cells`)}: </span><span id="landmassCounter">0</span>
    <span style="margin-left: 0.9em">${F(`Mean height`)}: </span><span id="landmassAverage">0</span>
  </div>
  <p>${F(`Cell info`)}:</p>
  <div>
    <span>${F(`Coord`)}: </span><span id="heightmapInfoX"></span>/<span id="heightmapInfoY"></span><br />
    <span>${F(`Cell`)}: </span><span id="heightmapInfoCell"></span><br />
    <span>${F(`Height`)}: </span><span id="heightmapInfoHeight"></span>
  </div>
`;V(`heightmapMenu`).innerHTML=_r;var vr=(e,t,n)=>R(`#${e}`).transition().duration(n).style(`opacity`,String(t));function yr(){vr(`loading`,1,200),vr(`optionsContainer`,0,100),vr(`statusLine`,0,200)}function br(){vr(`loading`,0,3e3),vr(`optionsContainer`,1,2e3),vr(`statusLine`,1,3e3)}var xr=e(Tt());function Sr(e){if(e)options.map.seed=e;else{let e=!kt.length,t=new URL(window.location.href).searchParams.get(`seed`);if(e&&t){let e=new URL(window.location.href).searchParams.get(`from`)===`MFCG`&&t.length===13;options.map.seed=e?t.slice(0,-4):t}else options.map.seed=v()}Math.random=(0,xr.default)(options.map.seed)}function Cr(){let e=V(`seedInput`).value;e===options.map.seed?W(F(`The current map already has this seed`),`error`):_o({seed:e})}function wr(){let e=kt.map((e,t)=>{let n=new Date(e.created).toLocaleTimeString(),r=`<i data-tip="${F(`Click to generate a map with this seed`)}" data-index="${t}" class="icon-history optionsSeedRestore"></i>`;return`<li>${F(`Seed: {{seed}} {{- restore}}. Size: {{width}}x{{height}}. Template: {{template}}. Created: {{created}}`,{seed:e.seed,restore:r,width:e.width,height:e.height,template:e.template,created:n})}</li>`}),t=U.message({title:F(`Seed history`),id:`seedHistory`,message:`<style>
        #seedHistory .optionsSeedRestore { font-size: 12px; cursor: pointer; margin-right: 2px; }
        #seedHistory .optionsSeedRestore:hover { color: blue; }
      </style>
      <ol style="margin: 0; padding-left: 1.5em">${e.join(``)}</ol>`});for(let e of t.querySelectorAll(`.optionsSeedRestore`))e.addEventListener(`click`,()=>Tr(Number(e.dataset.index)))}function Tr(e){let{seed:t,width:n,height:r,template:i,templatePinned:a}=kt[e];E.set(e=>e.generation.template=i),a?A.set(`template`,i):A.has(`template`)&&A.clear(`template`),_o({seed:t,width:n,height:r})}function Er(){I.init(),Or(),window.addEventListener(`resize`,kr),window.addEventListener(`vite:preloadError`,jr),Mr(),Ar(),!Vt()&&!Ht()&&(window.onbeforeunload=()=>F(`Are you sure you want to navigate away?`)),Ht()&&Pr()}var Dr=[[`#optionsTrigger`,null,F(`Click to show the Menu`)],[`#regenerate`,F(`New Map!`),F(`Click to generate a new map`)],[`#options .drag-trigger`,null,F(`Drag to move the Menu`)],[`#optionsHide`,null,F(`Click to hide the Menu`)],[`#layersTab`,F(`Layers`),F(`Click to change map layers`)],[`#styleTab`,F(`Style`),F(`Click to open style editor`)],[`#optionsTab`,F(`Options`),F(`Click to change generation and UI options`)],[`#toolsTab`,F(`Tools`),F(`Click to open tools menu`)],[`#aboutTab`,F(`About`),F(`Click to see Generator info`)],[`#newMapButton`,F(`New Map`),F(`Generate a new map based on options`)],[`#exportButton`,F(`Export`),F(`Select format to download image or export map data`)],[`#saveButton`,F(`Save`),F(`Save fully-functional map file`)],[`#loadButton`,F(`Load`),F(`Load fully-functional map (.map or .gz formats)`)],[`#zoomReset`,F(`Zoom Out`,{context:`button`}),F(`Reset map zoom`)],[`#searchButton`,F(`Search`,{context:`button`}),F(`Search map and commands`)],[`#heightmapFinalize > div`,null,F(`Drag to move the pane`)],[`#finalizeHeightmap`,F(`Exit Customization`),F(`Finalize the heightmap and exit the edit mode`)],[`#assistantBubble`,null,F(`Azgaar Assistant`)]];function Or(){for(let[e,t,n]of Dr){let r=document.querySelector(e);r&&(t!==null&&(r.textContent=t),n!==null&&(r.dataset.tip=n))}B(`assistantBubble`)?.setAttribute(`aria-label`,F(`Azgaar Assistant`)),localStorage.getItem(`fmg-disable-click-arrow-tooltip`)||Bt.pin(`firstVisit`,F(`Click the arrow button for options. Zoom in to see the map in details`));let e=B(`loading-text`)?.firstChild;e&&(e.textContent=F(`Loading`).toUpperCase())}function kr(){E.set(e=>{A.rolls(`mapWidth`)&&window.innerWidth>0&&(e.generation.graph.width=window.innerWidth),A.rolls(`mapHeight`)&&window.innerHeight>0&&(e.generation.graph.height=window.innerHeight)}),Rt()}function Ar(){let e=B(`assistantBubble`);e&&e.addEventListener(`click`,()=>j.Assistant.toggle())}function jr(){navigator.onLine?U.confirm({title:F(`New version released`),message:`${F(`This part of the app failed to load because a new version was released while the page was open.`)}<br>${N(F(`Reload the page to get the new version`),F(`If you have unsaved changes, save the map first`))}`,confirm:F(`Reload`),cancel:F(`Not now`),onConfirm:()=>{window.onbeforeunload=null,location.reload()}}):U.message({title:F(`You are offline`),message:F(`This part of the app was not downloaded before the connection was lost. Reconnect and try again`)})}function Mr(){V(`statusLine`).insertAdjacentHTML(`afterend`,`<div
      id="mapOverlay"
      style="display: none; position: absolute; inset: 0; align-items: center; justify-content: center; z-index: 10; pointer-events: none; text-align: center; background: rgba(0, 0, 0, 0.5); font-size: 2.4em; color: #fff5da; text-shadow: 0px 1px 4px #4c3a35"
    >${F(`Drop a map file to open`)}</div>`);let e=()=>V(`mapOverlay`);document.addEventListener(`dragover`,t=>{t.stopPropagation(),t.preventDefault(),e().style.display=`flex`}),document.addEventListener(`dragleave`,()=>{e().style.display=`none`}),document.addEventListener(`drop`,t=>{t.stopPropagation(),t.preventDefault();let n=e();n.style.display=`none`;let r=t.dataTransfer?.items;if(r?.length!==1)return;let i=r[0].getAsFile();if(i){if(!i.name.endsWith(`.map`)&&!i.name.endsWith(`.gz`))return U.message({title:F(`Invalid file format`),message:F(`Please upload a map file (.map or .gz formats) you have previously downloaded`)});n.style.display=`flex`,n.innerHTML=`${F(`Uploading`)}<span>.</span><span>.</span><span>.</span>`,U.closeAll(),G.Load.uploadMap(i,()=>{n.style.display=`none`,n.innerHTML=F(`Drop a map file to open`)})}})}function Nr(){return!location.hostname&&(U.message({title:F(`Loading error`),width:`28em`,message:F(`Fantasy Map Generator cannot run serverless. Follow the {{- instructions}} on how you can easily run a local web-server`,{instructions:`<a href="https://github.com/Azgaar/Fantasy-Map-Generator/wiki/Run-FMG-locally" target="_blank">${F(`instructions`)}</a>`})}),!0)}function Pr(){B(`getAppButton`)?.remove(),B(`saveToDropboxButton`)?.remove(),B(`loadFromDropbox`)?.remove()}var Fr=class{name;steps;constructor(e,t){this.name=e,this.steps=t}async run(e){K.group(this.name),K.time(this.name);let t=performance.now();pn();try{for(let t of this.steps){K.time(t.id);let n=performance.now();try{let n=t.run(e);n instanceof Promise&&await oe(n)}catch(e){let n=He(e);throw Error(`${this.name} failed at step "${t.id}": ${n}`,{cause:e})}finally{K.timeEnd(t.id),performance.measure(t.id,{start:n,detail:this.name})}}}finally{K.timeEnd(this.name),performance.measure(this.name,{start:t}),K.groupEnd()}}},Ir=new class{config;constructor(){this.config={invasion:{quantity:2,generate:e=>this.addInvasion(e)},rebels:{quantity:1.5,generate:e=>this.addRebels(e)},proselytism:{quantity:1.6,generate:e=>this.addProselytism(e)},crusade:{quantity:1.6,generate:e=>this.addCrusade(e)},disease:{quantity:1.4,generate:e=>this.addDisease(e)},disaster:{quantity:1,generate:e=>this.addDisaster(e)},eruption:{quantity:1,generate:e=>this.addEruption(e)},avalanche:{quantity:.8,generate:e=>this.addAvalanche(e)},fault:{quantity:1,generate:e=>this.addFault(e)},flood:{quantity:1,generate:e=>this.addFlood(e)},tsunami:{quantity:1,generate:e=>this.addTsunami(e)},famine:{quantity:1,generate:e=>this.addFamine(e)}}}rename(e,t){this.living(e).name=x(t)}recolor(e,t){this.living(e).color=vn(t)}setType(e,t){this.living(e).type=x(t)}setHidden(e,t){let n=this.living(e);t?n.hidden=!0:delete n.hidden}setImpassable(e,t){let n=this.living(e);t?n.impassable=!0:delete n.impassable}add(e,t,n){let r=pack.zones.length?Math.max(...pack.zones.map(e=>e.i))+1:0,i={i:r,name:x(e),type:x(t),color:`url(#hatch${r%42})`,cells:[],tags:[]};return pack.zones.push(i),this.setCells(r,n),r}setCells(e,t){let n=pack.cells.i.length;if(!Array.isArray(t)||!t.length||t.some(e=>!Number.isInteger(e)||e<0||e>=n))throw Error(`The cells must be a non-empty list of cell ids from 0 to ${n-1}`);this.living(e).cells=[...new Set(t)]}setPopulation(e,t,n){let r=new Set(this.living(e).cells);_.setArea(_.landCells(e=>r.has(e)),_.burgIds(e=>r.has(e.cell)),t,n)}remove(e){this.living(e),pack.zones=pack.zones.filter(t=>t.i!==e)}living(e){let t=pack.zones.find(({i:t})=>t===e);if(!t)throw Error(`Zone ${e} does not exist`);return t}regenerate(e=1){this.generate(e),O.remapEntityMultipliers(`zone`,new Map)}generate(e=1){let t=new Uint8Array(pack.cells.i.length);pack.zones=[],Object.values(this.config).forEach(n=>{let r=n.quantity*e,i=le(r,r/2,0,100);for(;i--;)n.generate(t)});for(let e of pack.zones)e&&(e.tags??=[],e.cells=[...new Set(e.cells)])}addInvasion(e){let{cells:t,states:n}=pack,r=h.list({type:`war`,ongoing:!0}).filter(e=>e.defenders.length);if(!r.length)return;let{attackers:i,defenders:a,name:o}=D(r),[s,l]=[i[0],a[0]],u=t.i.filter(n=>e[n]||t.state[n]!==l?!1:t.c[n].some(e=>t.state[e]===s)),d=he(u,u.map(e=>(t.prosperity?.[e]||0)**2));if(d===void 0)return;let f=[],p=[d],m=k(5,30);for(;p.length;){let n=c(.4)?p.shift():p.pop();if(f.push(n),f.length>=m)break;t.c[n].forEach(n=>{e[n]||t.state[n]===l&&(e[n]=1,p.push(n))})}let g=w({Invasion:5,Occupation:4,Conquest:3,Incursion:2,Intervention:2,Assault:1,Foray:1,Intrusion:1,Irruption:1,Offensive:1,Pillaging:1,Plunder:1,Raid:1,Skirmishes:1}),_=`${T(n[s].name)} ${g}`,v=`Troops of ${n[s].name} have crossed into ${n[l].name} in the ${o}. They raid, besiege and hold the land here, the richest along the border, and its people flee before them.`;pack.zones.push({i:pack.zones.length,name:_,note:v,type:`Invasion`,cells:f,color:`url(#hatch1)`})}addRebels(e){let{cells:t,states:n}=pack,r=(e=.5)=>(1-e)**2,i=n.filter(e=>e.i&&!e.removed&&e.neighbors?.some(Boolean)),a=he(i,i.map(e=>r(gn.get(e.i)?.stability)));if(!a)return;let o=D(a.neighbors.filter(e=>e&&!n[e].removed));if(!o)return;let s=gn.getProvinces(a.i).filter(e=>e.province.people),c=s.length?he(s,s.map(e=>r(e.stability))):void 0,l=c?.province,u=e=>t.state[e]===a.i&&(!l||Jt.ofCell(e)===l),d=e=>t.c[e].some(e=>t.state[e]===o),f=[],p=[],m=t.i.filter(e=>u(e)&&d(e)),h=m.length?D(m):void 0,g=l?.burg?.cell,_=h??(l&&(g!==void 0&&u(g)?g:t.i.find(u)));_!==void 0&&p.push(_);let v=k(10,30);for(;p.length;){let n=p.shift();if(f.push(n),f.length>=v)break;t.c[n].forEach(t=>{e[t]||u(t)&&(e[t]=1,(h===void 0||t%4==0||d(t))&&p.push(t))})}let y=c?.parts,b=!!y&&y.burden<=-.1&&Object.values(y).every(e=>e>=y.burden),ee=w(b?{"Tax Revolt":3,"Tax Rebels":2,"Tithe Riots":1,"Peasant Revolt":1}:{Rebels:5,Insurrection:2,Mutineers:1,Insurgents:1,Rebellion:1,Renegades:1,Revolters:1,Revolutionaries:1,Rioters:1,Separatists:1,Secessionists:1,Conspiracy:1}),te=l?.id?pack.provinces[l.id]:void 0,ne=b?te??a:h!==void 0||!te?n[o]:te,re=`${T(ne.name)} ${ee}`,ie=te?.name??a.name,ae=y&&this.getUnrestCause(y),x=b?`Crushed by the taxes of ${a.name}, the people of ${ie} refuse to pay and have taken up arms against the tax collectors.`:h===void 0?`${ie} has risen against the rule of ${a.name}${ae?`. ${ae}`:``}.`:`People of ${a.name} along the border with ${n[o].name} have taken up arms against their rulers, backed by their neighbor${ae?`. ${ae}`:``}.`;pack.zones.push({i:pack.zones.length,name:re,note:x,type:`Rebels`,cells:f,color:`url(#hatch3)`})}addProselytism(e){let{cells:t,religions:n}=pack,r=n.filter(e=>e.i&&!e.removed&&e.type===`Organized`),i=D(r);if(!i)return;let a=t.i.filter(e=>t.h[e]>=20&&t.pop[e]&&t.religion[e]!==i.i&&t.c[e].some(e=>t.religion[e]===i.i)),o=D(a);if(o===void 0)return;let s=t.religion[o],c=[],l=[o],u=k(10,30);for(;l.length;){let n=l.shift();if(c.push(n),c.length>=u)break;t.c[n].forEach(n=>{e[n]||t.religion[n]===s&&(t.h[n]<20||!t.pop[n]||(e[n]=1,l.push(n)))})}let d=`${T(i.name.split(` `)[0])} Proselytism`,f=`Missionaries of ${i.name} preach among the followers of ${n[s]?.name||`other faiths`} here, winning converts village by village.`;pack.zones.push({i:pack.zones.length,name:d,note:f,type:`Proselytism`,cells:c,color:`url(#hatch6)`})}addCrusade(e){let{cells:t,religions:n}=pack,r=n.filter(e=>!e.removed&&e.type===`Heresy`);if(!r.length)return;let i=D(r),a=t.i.filter(n=>!e[n]&&t.religion[n]===i.i);if(!a.length)return;for(let t of a)e[t]=1;let o=`${T(i.name.split(` `)[0])} Crusade`,s=`${i.name} is condemned as heresy. Crusaders march against its followers wherever they live, burning their shrines.`;pack.zones.push({i:pack.zones.length,name:o,note:s,type:`Crusade`,cells:Array.from(a),color:`url(#hatch6)`})}addDisease(e){let{cells:t,burgs:n}=pack,r=n.filter(t=>!e[t.cell]&&t.i&&!t.removed),i=he(r,this.getBurgTrade(r).map((e,t)=>Math.sqrt(e)*(r[t].port?2:1)));if(!i)return;let a=[],o=[],s=k(20,40),c=new Me;for(c.push({e:i.cell,p:0},0);c.length;){let n=c.pop();(t.burg[n.e]||t.pop[n.e])&&a.push(n.e),e[n.e]=1,t.c[n.e].forEach(e=>{let t=S.getRoute(n.e,e)?5:100,r=n.p+t;r>s||(!o[e]||r<o[e])&&(o[e]=r,c.push({e,p:r},r))})}let l=this.getDiseaseName(`color`),u=this.getDiseaseName(`animal`),d=this.getDiseaseName(`adjective`),f=w({color:2,animal:1,adjective:1}),p=`${f===`color`?l:f===`animal`?u:d} ${w({Fever:5,Plague:3,Cough:3,Flu:2,Pox:2,Cholera:2,Typhoid:2,Leprosy:1,Smallpox:1,Pestilence:1,Malaria:1,Dropsy:1})}`,m=i.port?`the port of ${i.name}, brought by ships`:`the market of ${i.name}`,h=`An outbreak of ${p.toLowerCase()} that began in ${m}. Merchants and travelers carry it along the roads.`;pack.zones.push({i:pack.zones.length,name:p,note:h,type:`Disease`,cells:a,color:`url(#hatch12)`})}getUnrestCause(e){let t={remoteness:`The capital is far away, and its rule is weak here`,diversity:`Its people are strangers to the ruling culture`,corruption:`Corrupt officials have turned the people against their rulers`,army:`The army goes unpaid and does not keep order`},[n,r]=Object.entries(e).filter(([e])=>e in t).reduce((e,t)=>t[1]<e[1]?t:e,[``,0]);return r<=-.05?t[n]:void 0}getBurgTrade(e){let t=[];for(let[e,,,n,r,i]of pack.deals)n!==ke.kept&&(t[e]=(t[e]||0)+r*i);return e.map(e=>t[e.i]||0)}addFamine(e){let{cells:t,states:n}=pack;if(!t.prosperity)return;let r=(n,r)=>!e[n]&&t.pop[n]>0&&t.prosperity[n]>0&&t.prosperity[n]<=r,i=t.i.filter(e=>r(e,20)),a=he(i,i.map(e=>(21-t.prosperity[e])**2));if(a===void 0)return;let o=[],s=[a];e[a]=1;let c=k(10,40);for(;s.length&&o.length<c;){let n=s.shift();o.push(n);for(let i of t.c[n])r(i,30)&&(e[i]=1,s.push(i))}if(o.length<3)return;let l=n[t.state[a]],u=l?.i?l.name:C.getCulture(t.culture[a]),d=w({Famine:5,Hunger:2,Dearth:1,Starvation:1});pack.zones.push({i:pack.zones.length,name:`${T(u)} ${d}`,note:`The poorest countryside of ${u}. The harvest has failed, and its people have no money to buy grain from the markets, so they go hungry.`,type:`Famine`,cells:o,color:`url(#hatch10)`})}getDiseaseName(e){return D(e===`color`?[`Amber`,`Azure`,`Black`,`Blue`,`Brown`,`Crimson`,`Emerald`,`Golden`,`Green`,`Grey`,`Orange`,`Pink`,`Purple`,`Red`,`Ruby`,`Scarlet`,`Silver`,`Violet`,`White`,`Yellow`]:e===`animal`?[`Ape`,`Bear`,`Bird`,`Boar`,`Cat`,`Cow`,`Deer`,`Dog`,`Fox`,`Goat`,`Horse`,`Lion`,`Pig`,`Rat`,`Raven`,`Sheep`,`Spider`,`Tiger`,`Viper`,`Wolf`,`Worm`,`Wyrm`]:[`Blind`,`Bloody`,`Brutal`,`Burning`,`Deadly`,`Fatal`,`Furious`,`Great`,`Grim`,`Horrible`,`Invisible`,`Lethal`,`Loud`,`Mortal`,`Savage`,`Severe`,`Silent`,`Unknown`,`Venomous`,`Vicious`])}addDisaster(e){let{cells:t,burgs:n}=pack,r=D(n.filter(t=>!e[t.cell]&&t.i&&!t.removed));if(!r)return;e[r.cell]=1;let i=[],a=[],o=k(5,25),s=new Me;for(s.push({e:r.cell,p:0},0);s.length;){let n=s.pop();(t.burg[n.e]||t.pop[n.e])&&i.push(n.e),e[n.e]=1,t.c[n.e].forEach(e=>{let t=k(1,10),r=n.p+t;r>o||(!a[e]||r<a[e])&&(a[e]=r,s.push({e,p:r},r))})}let c=w({Drought:3,Earthquake:3,Tornadoes:1,Wildfires:1,Storms:1,Blight:1}),l=`${T(r.name)} ${c}`,u={Drought:`No rain has fallen around ${r.name} for months. Wells run dry and the crops wither in the fields.`,Earthquake:`An earthquake has struck ${r.name} and the land around, toppling houses and blocking roads.`,Tornadoes:`Tornadoes have torn through the land around ${r.name}, leaving a trail of wrecked farms.`,Wildfires:`Wildfires burn around ${r.name}, and smoke hangs over the burnt fields and woods.`,Storms:`Storms batter ${r.name} and the land around, flattening crops and tearing off roofs.`,Blight:`A blight rots the crops around ${r.name}, and the harvest is lost.`}[c];pack.zones.push({i:pack.zones.length,name:l,note:u,type:`Disaster`,cells:i,color:`url(#hatch5)`})}addEruption(e){let{cells:t,markers:n}=pack,r=D(n.filter(t=>t.type===`volcanoes`&&!e[t.cell]));if(!r)return;e[r.cell]=1,r.note&&=r.note.replace(/^(Dormant|Active) volcano/,`Erupting volcano`);let i=r.name?`${r.name.replace(` Volcano`,``)} Eruption`:`Volcano Eruption`,a=[],o=[r.cell],s=k(10,30);for(;o.length;){let n=c(.5)?o.shift():o.pop();if(a.push(n),a.length>=s)break;t.c[n].forEach(n=>{e[n]||t.h[n]<20||(e[n]=1,o.push(n))})}pack.zones.push({i:pack.zones.length,name:i,note:`${r.name||`The volcano`} is erupting. Ash and lava cover the land around it, and people flee its slopes.`,type:`Eruption`,cells:a,color:`url(#hatch7)`})}addAvalanche(e){let{cells:t}=pack,n=t.i.filter(n=>!e[n]&&S.isConnected(n)&&t.h[n]>=70);if(!n.length)return;let r=D(n);e[r]=1;let i=[],a=[r],o=k(3,15);for(;a.length;){let n=c(.3)?a.shift():a.pop();if(i.push(n),i.length>=o)break;t.c[n].forEach(n=>{e[n]||t.h[n]<65||(e[n]=1,a.push(n))})}let s=`${T(C.getCultureShort(t.culture[r]))} Avalanche`;pack.zones.push({i:pack.zones.length,name:s,note:`Avalanches have buried the mountain road here. The pass is closed until the snow is cleared.`,type:`Avalanche`,cells:i,color:`url(#hatch5)`})}addFault(e){let t=pack.cells,n=t.i.filter(n=>!e[n]&&t.h[n]>50&&t.h[n]<70);if(!n.length)return;let r=D(n);e[r]=1;let i=[],a=[r],o=k(3,15);for(;a.length;){let n=a.pop();if(t.h[n]>=20&&i.push(n),i.length>=o)break;t.c[n].forEach(n=>{e[n]||t.r[n]||(e[n]=1,a.push(n))})}let s=`${T(C.getCultureShort(t.culture[r]))} Fault`;pack.zones.push({i:pack.zones.length,name:s,note:`A fault line where the ground cracks and shakes with frequent tremors. Few dare to build here.`,type:`Fault`,cells:i,color:`url(#hatch2)`})}addFlood(e){let t=pack.cells,n=ge(t.fl.filter(Boolean))??0,r=e=>t.r[e]&&t.fl[e]>=n,i=t.i.filter(n=>!e[n]&&t.h[n]<50&&t.burg[n]&&r(n)),a=he(i,i.map(e=>t.fl[e]));if(a===void 0)return;e[a]=1;let o=t.r[a],s=[],c=[a],l=k(5,30);for(;c.length&&s.length<l;){let n=c.shift();if(s.push(n),r(n))for(let i of t.c[n])e[i]||t.h[i]<20||t.h[i]>=50||!r(i)&&t.h[i]>t.h[n]+3||(e[i]=1,c.push(i))}let u=pack.burgs[t.burg[a]].name,d=`${T(u)} Flood`,f=pack.rivers.find(e=>e.i===o);pack.zones.push({i:pack.zones.length,name:d,note:`The ${f?`${f.name} ${f.type.toLowerCase()}`:`river`} has burst its banks at ${u}, flooding the streets and the fields along it.`,type:`Flood`,cells:s,color:`url(#hatch13)`})}addTsunami(e){let{cells:t,features:n}=pack,r=t.i.filter(r=>!e[r]&&t.t[r]===-1&&n[t.f[r]].type!==`lake`);if(!r.length)return;let i=D(r);e[i]=1;let a=[],o=[i],s=k(10,30);for(;o.length;){let n=o.shift();if(t.t[n]===1&&a.push(n),a.length>=s)break;t.c[n].forEach(n=>{e[n]||t.t[n]>2||pack.features[t.f[n]].type!==`lake`&&(e[n]=1,o.push(n))})}let c=`${T(C.getCultureShort(t.culture[i]))} Tsunami`;pack.zones.push({i:pack.zones.length,name:c,note:`A great wave from the sea has struck this coast, wrecking harbors and drowning the villages along the shore.`,type:`Tsunami`,cells:a,color:`url(#hatch13)`})}},Lr=[`Folk`,`Organized`,`Cult`,`Heresy`],Rr=[`global`,`state`,`culture`],zr={Number:1,Being:3,Adjective:5,"Color + Animal":5,"Adjective + Animal":5,"Adjective + Being":5,"Adjective + Genitive":1,"Color + Being":3,"Color + Genitive":3,"Being + of + Genitive":2,"Being + of the + Genitive":1,"Animal + of + Genitive":1,"Adjective + Being + of + Genitive":2,"Adjective + Animal + of + Genitive":2},Br=[];for(let e in zr)for(let t=0;t<zr[e];t++)Br.push(e);var J={number:[`One`,`Two`,`Three`,`Four`,`Five`,`Six`,`Seven`,`Eight`,`Nine`,`Ten`,`Eleven`,`Twelve`],being:`Ancestor.Ancient.Avatar.Brother.Champion.Chief.Council.Creator.Deity.Divine One.Elder.Enlightened Being.Father.Forebear.Forefather.Giver.God.Goddess.Guardian.Guide.Hierarch.Lady.Lord.Maker.Master.Mother.Numen.Oracle.Overlord.Protector.Reaper.Ruler.Sage.Seer.Sister.Spirit.Supreme Being.Transcendent.Virgin`.split(`.`),animal:`Antelope.Ape.Badger.Basilisk.Bear.Beaver.Bison.Boar.Buffalo.Camel.Cat.Centaur.Cerberus.Chimera.Cobra.Cockatrice.Crane.Crocodile.Crow.Cyclope.Deer.Dog.Direwolf.Drake.Dragon.Eagle.Elephant.Elk.Falcon.Fox.Goat.Goose.Gorgon.Gryphon.Hare.Hawk.Heron.Hippogriff.Horse.Hound.Hyena.Ibis.Jackal.Jaguar.Kitsune.Kraken.Lark.Leopard.Lion.Manticore.Mantis.Marten.Minotaur.Moose.Mule.Narwhal.Owl.Ox.Panther.Pegasus.Phoenix.Python.Rat.Raven.Roc.Rook.Scorpion.Serpent.Shark.Sheep.Snake.Sphinx.Spider.Swan.Tiger.Turtle.Unicorn.Viper.Vulture.Walrus.Wolf.Wolverine.Worm.Wyvern.Yeti`.split(`.`),adjective:`Aggressive.Almighty.Ancient.Beautiful.Benevolent.Big.Blind.Blond.Bloody.Brave.Broken.Brutal.Burning.Calm.Celestial.Cheerful.Crazy.Cruel.Dead.Deadly.Devastating.Distant.Disturbing.Divine.Dying.Eternal.Ethernal.Empyreal.Enigmatic.Enlightened.Evil.Explicit.Fair.Far.Fat.Fatal.Favorable.Flying.Friendly.Frozen.Giant.Good.Grateful.Great.Happy.High.Holy.Honest.Huge.Hungry.Illustrious.Immutable.Ineffable.Infallible.Inherent.Last.Latter.Lost.Loud.Lucky.Mad.Magical.Main.Major.Marine.Mythical.Mystical.Naval.New.Noble.Old.Otherworldly.Patient.Peaceful.Pregnant.Prime.Proud.Pure.Radiant.Resplendent.Sacred.Sacrosanct.Sad.Scary.Secret.Selected.Serene.Severe.Silent.Sleeping.Slumbering.Sovereign.Strong.Sunny.Superior.Supernatural.Sustainable.Transcendent.Transcendental.Troubled.Unearthly.Unfathomable.Unhappy.Unknown.Unseen.Waking.Wild.Wise.Worried.Young`.split(`.`),genitive:`Cold.Day.Death.Doom.Fate.Fire.Fog.Frost.Gates.Heaven.Home.Ice.Justice.Life.Light.Lightning.Love.Nature.Night.Pain.Snow.Springs.Summer.Thunder.Time.Victory.War.Winter`.split(`.`),theGenitive:[`Abyss`,`Blood`,`Dawn`,`Earth`,`East`,`Eclipse`,`Fall`,`Harvest`,`Moon`,`North`,`Peak`,`Rainbow`,`Sea`,`Sky`,`South`,`Stars`,`Storm`,`Sun`,`Tree`,`Underworld`,`West`,`Wild`,`Word`,`World`],color:`Amber.Black.Blue.Bright.Bronze.Brown.Coral.Crimson.Dark.Emerald.Golden.Green.Grey.Indigo.Lavender.Light.Magenta.Maroon.Orange.Pink.Plum.Purple.Red.Ruby.Sapphire.Teal.Turquoise.White.Yellow`.split(`.`)},Vr={Folk:{Shamanism:4,Animism:4,Polytheism:4,"Ancestor Worship":2,"Nature Worship":1,Totemism:1},Organized:{Polytheism:7,Monotheism:7,Dualism:3,Syncretism:2,Pantheism:2,"Non-theism":2,Philosophical:1,Ethical:1,Deism:1,Henotheism:1},Cult:{Cult:5,"Dark Cult":5,Sect:1},Heresy:{Heresy:1}},Hr={Shamanism:{"Culture + type":1},Animism:{"Culture + type":1},Polytheism:{"Random + type":4,"Random + ism":1,"Place + ism":1,"Culture + ism":2,"Place + ian + type":6,"Culture + type":4,"Type + of the + meaning":2},"Ancestor Worship":{"Culture + type":1},"Nature Worship":{"Culture + type":1},Totemism:{"Culture + type":1},Monotheism:{"Random + type":2,"Random + ism":1,"Supreme + ism":6,"Faith of + Supreme":6,"Place + ism":1,"Culture + ism":1,"Place + ian + type":4,"Culture + type":3},Dualism:{"Random + type":3,"Random + ism":1,"Place + ism":1,"Culture + ism":2,"Place + ian + type":5,"Culture + type":4,"Type + of the + meaning":3},Syncretism:{"Random + type":3,"Random + ism":2,"Place + ism":1,"Culture + ism":2,"Place + ian + type":5,"Culture + type":4,"Type + of the + meaning":2},Pantheism:{"Random + type":3,"Random + ism":1,"Place + ism":1,"Culture + ism":2,"Place + ian + type":5,"Culture + type":4,"Type + of the + meaning":2},"Non-theism":{"Random + type":3,"Random + ism":2,"Place + ism":1,"Culture + ism":3,"Place + ian + type":4,"Culture + type":5},Philosophical:{"Random + type":3,"Random + ism":2,"Place + ism":1,"Culture + ism":3,"Place + ian + type":4,"Culture + type":5},Ethical:{"Random + type":3,"Random + ism":2,"Place + ism":1,"Culture + ism":3,"Place + ian + type":4,"Culture + type":5},Deism:{"Random + type":2,"Random + ism":1,"Supreme + ism":3,"Faith of + Supreme":3,"Place + ism":1,"Culture + ism":2,"Place + ian + type":5,"Culture + type":4},Henotheism:{"Random + type":2,"Random + ism":1,"Supreme + ism":2,"Faith of + Supreme":2,"Place + ism":1,"Culture + ism":2,"Place + ian + type":6,"Culture + type":4,"Type + of the + meaning":2},Cult:{"Burg + ian + type":2,"Random + ian + type":1,"Type + of the + meaning":2},"Dark Cult":{"Burg + ian + type":2,"Random + ian + type":1,"Type + of the + meaning":3},Sect:{"Burg + ian + type":2,"Random + ian + type":1,"Type + of the + meaning":2},Heresy:{"Burg + ian + type":3,"Random + ism":3,"Random + ian + type":2,"Type + of the + meaning":1}},Ur={Shamanism:{Beliefs:3,Shamanism:1,Druidism:1,Spirits:1},Animism:{Spirits:3,Beliefs:1},Polytheism:{Pantheon:3,Deities:2,Gods:1},"Ancestor Worship":{Beliefs:1,Forefathers:2,Ancestors:2},"Nature Worship":{Beliefs:3,Druids:1,Spirits:1},Totemism:{Beliefs:2,Totems:2,Idols:1},Monotheism:{Religion:2,Church:3,Faith:1,Creed:1,Commandments:1},Dualism:{Religion:3,Faith:1},Syncretism:{Faith:2,Religion:2,Beliefs:1},Pantheism:{Religion:1,Faith:1},"Non-theism":{Beliefs:3,Spirits:1},Philosophical:{Philosophy:3,Doctrine:2,School:1,Way:1},Ethical:{Ethics:2,Doctrine:2,Path:2,Way:2,Precepts:1},Deism:{Faith:2,Religion:1,Church:1,Creed:1},Henotheism:{Faith:2,Religion:1,Gods:1,Pantheon:1},Cult:{Cult:4,Sect:2,Arcanum:1,Order:1,Worship:1,Mysticism:1},"Dark Cult":{Cult:2,Blasphemy:1,Circle:1,Coven:1,Idols:1,Occultism:1},Sect:{Sect:4,Society:1,Brotherhood:1,Circle:1,Way:1},Heresy:{Heresy:3,Sect:2,Apostates:1,Brotherhood:1,Circle:1,Dissent:1,Dissenters:1,Iconoclasm:1,Schism:1,Society:1}},Wr={Folk:()=>0,Organized:()=>le(5,3,.1,10,1),Cult:()=>le(.5,.5,.1,5,1),Heresy:()=>le(1,.5,.1,5,1)};function Gr(e){let t=pack.cultures[e]?.ancestry?.trim();return t?new Set(pack.cultures.filter(e=>e.i&&!e.removed&&e.ancestry?.trim()===t).map(e=>e.i)):new Set([e])}var Kr=new class{regenerate(){let e=pack.religions?.filter(e=>e.i&&e.lock&&!e.removed)??[];this.generate(),O.remapEntityMultipliers(`religion`,new Map([[0,0],...e.map(e=>[e.i,e.i])]))}generate(){let e=pack.religions?.filter(e=>e.i&&e.lock&&!e.removed)||[],t=this.generateFolkReligions(),n=this.generateOrganizedReligions(options.generation.religions.limit,e),r=this.specifyReligions([...t,...n]),i=this.combineReligions(r,e),a=this.expandReligions(i),o=this.defineOrigins(a,i),s=this.generateHeresies(o,a),c=[...o,...s];for(let e of c)e&&(e.tags=e.tags??[]);this.expandHeresies(c,a,s),pack.religions=c,pack.cells.religion=a,this.checkCenters()}generateFolkReligions(){let e=pack.cultures.filter(e=>e.i&&!e.removed),t=[],n=new Map;for(let r of e){let e=r.ancestry?.trim();if(e){let t=n.get(e);t?t.push(r):n.set(e,[r])}else t.push({type:`Folk`,form:w(Vr.Folk),culture:r.i,center:r.center})}for(let e of n.values()){let n=e[0];t.push({type:`Folk`,form:w(Vr.Folk),culture:n.i,center:n.center})}return t}generateOrganizedReligions(e,t){let n=pack.cells,r=e-t.filter(({type:e})=>e===`Organized`||e===`Cult`).length;if(r<1)return[];let i=u(),a=l(),o=Math.floor(k(1,4)/10*a.length),s=a.length-o,c=e=>e<s?`Organized`:`Cult`;return a.map((e,t)=>{let r=c(t);return{type:r,form:w(Vr[r]),culture:n.culture[e],center:e}});function l(){let a=[],o=Ct();for(let{center:e}of t)o.add(n.p[e]);let s=(options.map.graph.width+options.map.graph.height)/2/e;for(let e of i){let[t,i]=n.p[e];if(o.find(t,i,s)===void 0&&(a.push(e),o.add([t,i]),a.length===r))return a}return K.warn(`Placed only ${a.length} of ${r} religions`),a}function u(){let e=pack.burgs.filter(e=>e.i&&!e.removed);return e.length>=r?e.sort((e,t)=>t.population-e.population).map(e=>e.cell):n.i.filter(e=>n.s[e]>2).sort((e,t)=>n.s[t]-n.s[e])}}specifyReligions(e){let{cells:t,cultures:n}=pack;return e.map(({type:e,form:i,culture:a,center:o})=>{let s=this.getDeityName(a),c=i===`Non-theism`||i===`Animism`?null:s??null,l=t.state[o],[u,d]=this.generateReligionName(e,i,s,o);d===`state`&&!l&&(d=`global`);let f=Wr[e](),p=r(n[a],e);return{name:u,type:e,form:i,culture:a,center:o,deity:c,expansion:d,expansionism:f,color:p}});function r(e,t){return e.i?t===`Folk`?e.color:t===`Heresy`?xn(e.color,.35,.2):t===`Cult`?xn(e.color,.5,0):xn(e.color,.25,.4):_n()}}combineReligions(e,t){let r=[{name:`No religion`,i:0}],{lockedReligionQueue:i,reservedOriginIds:a,highestReservedIndex:o,codes:s,numberLockedFolk:c}=u(),l=Math.max(o+1,e.length+t.length+a.size+1-c);for(let o=1,c=0;o<l;o=r.length)if(o===i[0]?.i){let e=i.shift();r.push(e)}else if(a.has(o))r.push({i:o,type:`Folk`,culture:0,name:`Removed religion`,removed:!0});else if(c<e.length){let i=e[c];if(c++,i.type===`Folk`&&t.some(({type:e,culture:t})=>{if(e!==`Folk`)return!1;if(t===i.culture)return!0;let n=pack.cultures[i.culture]?.ancestry?.trim(),r=pack.cultures[t]?.ancestry?.trim();return!!(n&&r&&n===r)}))continue;let a=d(i),l=n(a,s);s.push(l),r.push({...i,i:o,name:a,code:l})}else r.push({i:o,type:`Folk`,culture:0,name:`Removed religion`,removed:!0});return r;function u(){let e=t.map(e=>({...e})).sort((e,t)=>e.i-t.i),n=new Set(t.map(e=>e.i)),r=new Set(t.flatMap(e=>e.origins??[]).filter(e=>e>0&&!n.has(e)));return{lockedReligionQueue:e,reservedOriginIds:r,highestReservedIndex:Math.max(...n,...r,0),codes:t.length>0?t.map(e=>e.code):[],numberLockedFolk:t.filter(({type:e})=>e===`Folk`).length}}function d({name:n,type:r,culture:i}){if(r!==`Folk`)return n;let a=Gr(i);return(e.some(({type:e,culture:t,expansion:n})=>a.has(t)&&e===`Organized`&&n===`culture`)||t.some(({type:e,culture:t,expansion:n})=>a.has(t)&&e===`Organized`&&n===`culture`))&&n.slice(0,3)!==`Old`?`Old ${n}`:n}}defineOrigins(e,t){let n={Organized:{clusterSize:100,maxReligions:2},Cult:{clusterSize:50,maxReligions:3}},r=[...t];for(let i of t){let{i:t,type:a,culture:o,expansion:s,center:c}=i;if(t===0){r[t]={...i,origins:null};continue}if(i.lock||a===`Heresy`)continue;if(a===`Folk`){r[t]={...i,origins:[0]};continue}let l=Gr(o),u=r.find(({culture:e,type:t})=>t===`Folk`&&l.has(e));if(u&&o&&s===`culture`&&ae(2)(c)){r[t]={...i,origins:[u.i]};continue}let{clusterSize:d,maxReligions:f}=n[a],p=u?.i||0,m=this.getReligionsInRadius(pack.cells.c,c,e,t,d,f,p,r);r[t]={...i,origins:m}}return r}generateHeresies(e,t){let n=e.filter(e=>e.type===`Organized`&&!e.lock&&!e.removed&&(e.expansionism??0)>=3);if(!n.length)return[];let r=new Set(n.map(e=>e.i)),i=new Map;for(let e of pack.cells.i){let n=t[e];if(!r.has(n)||!pack.cells.c[e].some(e=>t[e]!==n))continue;let a=i.get(n)??[];a.push(e),i.set(n,a)}let a=new Set(e.filter(e=>!e.removed).map(e=>e.center)),o=e.map(e=>e.code),s=[];for(let t of n){let n=(i.get(t.i)??[]).filter(e=>!a.has(e)),r=le(0,1,0,3);for(let i=0;i<r&&n.length;i++){let r=k(0,n.length-1),i=n.splice(r,1)[0],c=this.createHeresy(t,i,e.length+s.length,o);a.add(i),o.push(c.code),s.push(c)}}return s}createHeresy(e,t,r,i){let[a,o]=this.generateReligionName(`Heresy`,`Heresy`,e.deity??``,t);return{i:r,name:a,color:xn(e.color,.4,.2),culture:pack.cells.culture[t],type:`Heresy`,form:e.form,deity:e.deity,expansion:o,expansionism:Wr.Heresy(),center:t,cells:0,area:0,rural:0,urban:0,origins:[e.i],code:n(a,i),tags:[]}}getReligionsInRadius(e,t,n,r,i,a,o,s){let c=new Set,l=[t],u={};for(let t=0;l.length&&t<i;t++){let t=l.shift();u[t]=!0;for(let i of e[t]){if(u[i])continue;u[i]=!0;let e=n[i];if(e&&e<r&&!this.wouldCreateOriginCycle(r,e,s)&&c.add(e),c.size>=a)return[...c];l.push(i)}}return c.size?[...c]:this.wouldCreateOriginCycle(r,o,s)?[0]:[o]}wouldCreateOriginCycle(e,t,n){let r=[t],i=new Set;for(;r.length;){let t=r.shift();if(t===e)return!0;t&&!i.has(t)&&(i.add(t),r.push(...(n[t]?.origins??[]).filter(e=>e!==null)))}return!1}getMaxExpansionCost(){let e=Math.sqrt(1e4/options.map.graph.points);return pack.cells.i.length/20*e*options.generation.cultures.growthRate}expandReligions(e){let{cells:t}=pack,n=this.spreadFolkReligions(e),r=new Me,i=[],a=this.getMaxExpansionCost();e.filter(e=>e.i&&!e.lock&&e.type!==`Folk`&&e.type!==`Heresy`&&!e.removed).forEach(e=>{n[e.center]=e.i,r.push({e:e.center,p:0,r:e.i,s:t.state[e.center]},0),i[e.center]=1});let o=new Map(e.map(e=>[e.i,e]));for(;r.length;){let{e,p:s,r:c,s:l}=r.pop(),{culture:u,expansion:d,expansionism:f}=o.get(c);t.c[e].forEach(p=>{if(d===`culture`&&u!==t.culture[p]||d===`state`&&l!==t.state[p]||o.get(n[p])?.lock)return;let m=u===t.culture[p]?0:10,h=l===t.state[p]?0:10,g=this.getPassageCost(e,p),_=m+h+g,v=s+10+_/Math.max(f,.1);v>a||(!i[p]||v<i[p])&&(t.culture[p]&&(n[p]=c),i[p]=v,r.push({e:p,p:v,r:c,s:l},v))})}return n}expandHeresies(e,t,n){if(!n.length)return;let{cells:r}=pack,i=new Me,a=[],o=this.getMaxExpansionCost(),s=new Map(e.map(e=>[e.i,e]));for(let e of n){let n=e.origins?.[0];n&&s.get(n)?.type===`Organized`&&(s.get(t[e.center])?.lock||(t[e.center]=e.i,i.push({e:e.center,p:0,r:e.i,b:n},0),a[e.center]=1))}for(;i.length;){let{e,p:n,r:c,b:l}=i.pop(),u=s.get(c);for(let d of r.c[e]){if(s.get(t[d])?.lock)continue;let f=t[d]===l?0:2e3,p=this.getPassageCost(e,d),m=n+10+(f+p)/Math.max(u.expansionism,.1);m>o||(!a[d]||m<a[d])&&(r.culture[d]&&(t[d]=c),a[d]=m,i.push({e:d,p:m,r:c,b:l},m))}}}normalizeHeresiesForExpansion(e,t){let n=new Map(e.map(e=>[e.i,e])),r=e.filter(e=>e.type===`Organized`&&!e.lock&&!e.removed);return e.filter(e=>e.type===`Heresy`&&!e.lock&&!e.removed).flatMap(i=>{let a=n.get(t[i.center]),o=[...(i.origins??[]).map(e=>n.get(e)),a,...r],s=new Set,c=o.find(t=>!t||s.has(t.i)?!1:(s.add(t.i),t.type===`Organized`&&!t.lock&&!t.removed&&!this.wouldCreateOriginCycle(i.i,t.i,e)));if(!c){i.removed=!0,i.origins=[0],i.cells=0,i.area=0,i.rural=0,i.urban=0;for(let t of e){if(t.lock||!t.origins?.includes(i.i))continue;let e=t.origins.filter(e=>e!==i.i);t.origins=e.length?e:[0]}return[]}return i.origins=[c.i],i.form=c.form,i.deity=c.deity,[i]})}getPassageCost(e,t){let n=S.getRoute(e,t);if(wt(e,pack))return n?50:500;let r=pack.biomes[pack.cells.biome[t]].cost;return n?n.group===`roads`?1:r/3:r}spreadFolkReligions(e){let t=pack.cells,n=t.religion&&!0,r=new Uint16Array(t.i.length),i=e.filter(e=>e.type===`Folk`&&!e.removed),a=new Map;for(let e of i)a.set(e.culture,e.i);for(let e of i){let t=pack.cultures[e.culture]?.ancestry?.trim();if(t)for(let n of pack.cultures)n.i&&!n.removed&&n.ancestry?.trim()===t&&(a.has(n.i)||a.set(n.i,e.i))}for(let i of t.i){let o=n&&t.religion[i]||0;if(o&&e[o]?.lock&&!e[o]?.removed){r[i]=o;continue}let s=t.culture[i];r[i]=a.get(s)||0}return r}checkCenters(){let e=pack.cells;pack.religions.forEach(t=>{if(!t.i||e.religion[t.center]===t.i)return;let n=e.i.find(n=>e.religion[n]===t.i),r=pack.cultures[t.culture]?.center;n===void 0?t.type===`Folk`&&r&&(t.center=r):t.center=n})}recalculate(){let e=this.expandReligions(pack.religions),t=this.normalizeHeresiesForExpansion(pack.religions,e);this.expandHeresies(pack.religions,e,t),pack.cells.religion=e,this.checkCenters()}rename(e,t){let r=pack.religions[e];if(!r||r.removed)throw Error(`Religion ${e} does not exist`);r.name=x(t),r.code=n(r.name,pack.religions.flatMap(e=>e!==r&&e.code?[e.code]:[]))}recolor(e,t){this.living(e).color=vn(t)}setDeity(e,t){this.living(e).deity=String(t??``).trim()||null}setType(e,t){this.living(e).type=ie(t,Lr,`The type`)}setForm(e,t){this.living(e).form=x(t)}setExpansion(e,t){this.living(e).expansion=ie(t,Rr,`The expansion`)}setExpansionism(e,t){if(typeof t!=`number`||!(t>=0&&t<=99))throw Error(`The expansionism must be a number from 0 to 99`);this.living(e).expansionism=t}remove(e){let t=this.living(e);if(!e)throw Error(`No religion cannot be removed`);pack.cells.religion.forEach((t,n)=>{t===e&&(pack.cells.religion[n]=0)}),t.removed=!0;for(let t of pack.religions)t.i&&!t.removed&&t.origins&&(t.origins=t.origins.filter(t=>t!==e),t.origins.length||(t.origins=[0]))}setPopulation(e,t,n){this.living(e);let{cells:r}=pack;_.setArea(_.landCells(t=>r.religion[t]===e),_.burgIds(t=>r.religion[t.cell]===e),t,n)}setLocked(e,t){let n=this.living(e);t?n.lock=!0:delete n.lock}setOrigins(e,t){this.living(e).origins=ce(pack.religions,e,t)}setCode(e,t){this.living(e).code=s(t)}moveCenter(e,t,n){let r=this.living(e);if(!e)throw Error(`Lands without religion have no center`);let i=H.requireCell(t,n);if(pack.cells.h[i]<20)throw Error(`A religion center cannot be placed in the water`);let a=pack.religions.find(e=>e.i&&!e.removed&&e!==r&&e.center===i);if(a)throw Error(`Cell ${i} is already the center of religion ${a.i}`);r.center=i}setCells(e,t){this.living(e);let{cells:n}=pack;if(!Array.isArray(t)||!t.length)throw Error(`Name at least one cell`);for(let e of t){if(!Number.isInteger(e)||e<0||e>=n.i.length)throw Error(`Cell ${e} does not exist`);if(n.h[e]<20)throw Error(`Cell ${e} is water; religions hold land only`)}for(let r of t)n.religion[r]=e}living(e){let t=pack.religions[e];if(!t||t.removed)throw Error(`Religion ${e} does not exist`);return t}add(e,t){let{cells:r,cultures:i,religions:a}=pack,o=H.requireCell(e,t);if(r.h[o]<20)throw Error(`A religion center cannot be placed in the water`);if(a.some(e=>e.i&&!e.removed&&e.center===o))throw Error(`Cell ${o} is already a religion center`);let s=r.religion[o],c=a.length,l=r.culture[o],u=Gr(l),d=l!==0&&!a.some(({type:e,culture:t,removed:n})=>e===`Folk`&&u.has(t)&&!n),f=a[s],p=d?`Folk`:a[s].type===`Organized`?w({Organized:4,Cult:1,Heresy:2}):w({Organized:5,Cult:2}),m=a.map(e=>e.code);if(p===`Heresy`)return a.push(this.createHeresy(f,o,c,m)),r.religion[o]=c,c;let h=d?i[l].color:xn(f.color,.3,0),g=w(Vr[p]),_=g===`Non-theism`||g===`Animism`?null:this.getDeityName(l)??null,[v,y]=this.generateReligionName(p,g,_??``,o),b=n(v,m),ee=this.getReligionsInRadius(r.c,o,r.religion,c,25,3,0,a),te=p===`Folk`?[0]:ee;return a.push({i:c,name:v,color:h,culture:l,type:p,form:g,deity:_,expansion:y,expansionism:Wr[p](),center:o,cells:0,area:0,rural:0,urban:0,origins:te,code:b,tags:[]}),r.religion[o]=c,c}getDeityName(e){if(e===void 0){K.error(`Please define a culture`);return}let t=this.generateMeaning();return`${C.getCultureDeity(e)}, The ${t}`}generateReligionName(e,t,n,r){let{cells:i,cultures:a,burgs:o,states:s}=pack,c=()=>C.getCulturePerson(i.culture[r]),l=w(Ur[t]),u=n.split(/[ ,]+/)[0],d=a[i.culture[r]],f=d?.ancestry?.trim(),p=e===`Folk`&&f||d?.name,m=e=>{let t=i.burg[r],n=i.state[r],a=t?ye.nameOf(o[t]):n?s[n].name:c(),l=g(a.split(/[ ,]+/)[0]).replace(/-$/,``);return e?T(l):l},h=w(Hr[t]||Hr[e]);return e===`Folk`&&f?h===`Culture + ism`?[`${g(f)}ism`,`culture`]:[`${f} ${l}`,`culture`]:h===`Random + type`?[`${c()} ${l}`,`global`]:h===`Random + ism`?[`${g(c())}ism`,`global`]:h===`Supreme + ism`&&n?[`${g(u)}ism`,`global`]:h===`Faith of + Supreme`&&n?[`${D([`Faith`,`Way`,`Path`,`Word`,`Witnesses`])} of ${u}`,`global`]:h===`Place + ism`?[`${m()}ism`,`state`]:h===`Culture + ism`?[`${g(p)}ism`,`culture`]:h===`Place + ian + type`?[`${m(!0)} ${l}`,`state`]:h===`Culture + type`?[`${p} ${l}`,`culture`]:h===`Burg + ian + type`?[`${m(!0)} ${l}`,`global`]:h===`Random + ian + type`?[`${T(c())} ${l}`,`global`]:h===`Type + of the + meaning`?[`${l} of the ${this.generateMeaning()}`,`global`]:[`${g(c())}ism`,`global`]}generateMeaning(){let e=D(Br);return e===`Number`?D(J.number):e===`Being`?D(J.being):e===`Adjective`?D(J.adjective):e===`Color + Animal`?`${D(J.color)} ${D(J.animal)}`:e===`Adjective + Animal`?`${D(J.adjective)} ${D(J.animal)}`:e===`Adjective + Being`?`${D(J.adjective)} ${D(J.being)}`:e===`Adjective + Genitive`?`${D(J.adjective)} ${D(J.genitive)}`:e===`Color + Being`?`${D(J.color)} ${D(J.being)}`:e===`Color + Genitive`?`${D(J.color)} ${D(J.genitive)}`:e===`Being + of + Genitive`?`${D(J.being)} of ${D(J.genitive)}`:e===`Being + of the + Genitive`?`${D(J.being)} of the ${D(J.theGenitive)}`:e===`Animal + of + Genitive`?`${D(J.animal)} of ${D(J.genitive)}`:e===`Adjective + Being + of + Genitive`?`${D(J.adjective)} ${D(J.being)} of ${D(J.genitive)}`:e===`Adjective + Animal + of + Genitive`?`${D(J.adjective)} ${D(J.animal)} of ${D(J.genitive)}`:(K.error(`Unknown generation approach`),D(J.being))}},qr=new class{generate(){pe(`${options.map.seed}|lore`,()=>{let[e,t]=[C.getEra(),ye.mapName()];A.rolls(`era`)&&this.setEra(e),A.rolls(`mapName`)&&this.rename(t)})}rename(e){options.map.lore.name=x(e)}setYear(e){if(typeof e!=`number`||!Number.isFinite(e))throw Error(`The year must be a number`);let{calendar:t}=options.map.lore,n=Math.round(e)-t.year;t.year+=n,h.shiftYears(n)}setEra(e,t){let{calendar:n}=options.map.lore;n.era=x(e),n.eraShort=t===void 0?C.getEraShort(n.era):x(t)}setDescription(e){if(typeof e!=`string`)throw Error(`The description must be text`);options.map.lore.description=e}},Jr=[`bubble`,`pin`,`square`,`squarish`,`diamond`,`hex`,`hexy`,`shieldy`,`shield`,`pentagon`,`heptagon`,`circle`,`no`],Yr={1:[`Camels`,`Antelopes`,`Jackals`,`Hyenas`,`Scorpions`,`Locusts`],2:[`Camels`,`Goats`,`Wolves`,`Foxes`,`Eagles`,`Falcons`],3:[`Antelopes`,`Buffalo`,`Elephants`,`Lions`,`Hyenas`,`Cranes`,`Zebras`],4:[`Bisons`,`Horses`,`Deer`,`Hares`,`Geese`,`Larks`,`Wolves`],5:[`Apes`,`Elephants`,`Leopards`,`Tigers`,`Parrots`,`Mantises`],6:[`Deer`,`Boars`,`Badgers`,`Foxes`,`Crows`,`Rooks`,`Bears`,`Wolves`],7:[`Apes`,`Jaguars`,`Panthers`,`Snakes`,`Spiders`,`Parrots`],8:[`Elk`,`Deer`,`Bears`,`Beavers`,`Owls`,`Ravens`],9:[`Elk`,`Moose`,`Wolves`,`Wolverines`,`Martens`,`Bears`,`Ravens`],10:[`Reindeer`,`Musk oxen`,`Wolves`,`Foxes`,`Geese`,`Hares`,`Owls`],12:[`Herons`,`Cranes`,`Ibises`,`Geese`,`Crocodiles`,`Frogs`]},Xr={"Healing Spring":5,"Purifying Well":2,"Enchanted Reservoir":1,"Creek of Luck":1,"Fountain of Youth":1,"Wisdom Spring":1,"Spring of Life":1,"Spring of Youth":1,"Healing Stream":1},Zr={stone:10,wooden:1,lengthy:2,formidable:2,rickety:1,beaten:1,weathered:1},Qr=[`Dark`,`Light`,`Bright`,`Golden`,`White`,`Black`,`Red`,`Pink`,`Purple`,`Blue`,`Green`,`Yellow`,`Amber`,`Orange`,`Brown`,`Grey`],$r=`Antelope.Ape.Badger.Bear.Beaver.Bison.Boar.Buffalo.Cat.Crane.Crocodile.Crow.Deer.Dog.Eagle.Elk.Fox.Goat.Goose.Hare.Hawk.Heron.Horse.Hyena.Ibis.Jackal.Jaguar.Lark.Leopard.Lion.Mantis.Marten.Moose.Mule.Narwhal.Owl.Panther.Rat.Raven.Rook.Scorpion.Shark.Sheep.Snake.Spider.Swan.Tiger.Turtle.Wolf.Wolverine.Camel.Falcon.Hound.Ox`.split(`.`),ei=`New.Good.High.Old.Great.Big.Major.Happy.Main.Huge.Far.Beautiful.Fair.Prime.Ancient.Golden.Proud.Lucky.Fat.Honest.Giant.Distant.Friendly.Loud.Hungry.Magical.Superior.Peaceful.Frozen.Divine.Favorable.Brave.Sunny.Flying`.split(`.`),ti=[`Boiled`,`Grilled`,`Roasted`,`Spit-roasted`,`Stewed`,`Stuffed`,`Jugged`,`Mashed`,`Baked`,`Braised`,`Poached`,`Marinated`,`Pickled`,`Smoked`,`Dried`,`Dry-aged`,`Corned`,`Fried`,`Pan-fried`,`Deep-fried`,`Dressed`,`Steamed`,`Cured`,`Syrupped`,`Flame-Broiled`],ni={Cattle:[`beef`,`veal`],Sheep:[`lamb`,`mutton`],Game:[`hare`,`rabbit`,`hart`,`deer`,`antlers`,`bear`,`buffalo`,`badger`,`beaver`,`boar`,`pheasant`],Fish:[`carp`,`bass`,`pike`,`catfish`,`sturgeon`,`escallop`,`eel`],Whales:[`whale`,`seal`],Camels:[`camel`],Grain:[`bread`,`pie`,`cake`,`pottage`,`pudding`,`pasta`],Olives:[`olives`],Dates:[`dates`],Cheese:[`cheese`]},ri=[`pork`,`bacon`,`chicken`,`goose`,`duck`,`pigeon`,`chevon`,`eggs`,`onions`,`carrot`,`potato`,`beet`,`garlic`,`cabbage`,`spinach`,`peas`,`beans`,`pumpkin`,`apples`,`pears`,`rat tails`,`pig ears`],ii=[`rice`,`chickpea`,`eggplant`,`zucchini`,`pepper`,`tomatoes`,`melon`,`oranges`,`mango`],ai=[`hot`,`cold`,`fire`,`ice`,`smoky`,`misty`,`shiny`,`sweet`,`bitter`,`salty`,`sour`,`sparkling`,`smelly`],oi={Wine:[`wine`,`brandy`],Beer:[`beer`,`ale`],Liquor:[`gin`,`whisky`,`rum`,`vodka`,`tequila`,`absinthe`,`liquor`,`spirits`],Grain:[`kvass`],Honey:[`mead`,`nectar`],Sugarcane:[`rum`],Tea:[`tea`],Cattle:[`milk`],Horses:[`kumis`]},si=[`water`,`cider`,`juice`,`sap`],ci=[`A gorgeous waterfall flows here.`,`The rapids of an exceptionally beautiful waterfall.`,`An impressive waterfall has cut through the land.`,`The cascades of a stunning waterfall.`,`A river drops down from a great height forming a wondrous waterfall.`,`A breathtaking waterfall cuts through the landscape.`],li=[`Locals`,`Elders`,`Inscriptions`,`Tipplers`,`Legends`,`Whispers`,`Rumors`,`Journeying folk`,`Tales`],ui=[`great`,`big`,`huge`,`prime`,`golden`,`proud`,`lucky`,`fat`,`giant`,`hungry`,`magical`,`superior`,`terrifying`,`horrifying`,`feared`],di=[`Ogre`,`Troll`,`Cyclops`,`Giant`,`Monster`,`Beast`,`Dragon`,`Undead`,`Ghoul`,`Vampire`,`Hag`,`Banshee`,`Bearded Devil`,`Roc`,`Hydra`,`Warg`],fi=[`steals cattle at night`,`prefers eating children`,`doesn't mind human flesh`,`keeps the region at bay`,`eats kids whole`,`abducts young women`,`terrorizes the region`,`harasses travelers in the area`,`snatches people from homes`,`attacks anyone who dares to approach its lair`,`attacks unsuspecting victims`],pi=`Apes.Badgers.Bears.Beavers.Bisons.Boars.Cats.Crows.Dogs.Foxes.Hares.Hawks.Hyenas.Jackals.Jaguars.Leopards.Lions.Owls.Panthers.Rats.Ravens.Rooks.Scorpions.Sharks.Snakes.Spiders.Tigers.Wolfs.Wolverines.Falcons`.split(`.`),mi={brigands:4,bandits:3,robbers:1,highwaymen:1},hi=[`Statue`,`Obelisk`,`Monument`,`Column`,`Monolith`,`Pillar`,`Megalith`,`Stele`,`Runestone`,`Sculpture`,`Effigy`,`Idol`],gi={cypriot:`𐠁𐠂𐠃𐠄𐠅𐠈𐠊𐠋𐠌𐠍𐠎𐠏𐠐𐠑𐠒𐠓𐠔𐠕𐠖𐠗𐠘𐠙𐠚𐠛𐠜𐠝𐠞𐠟𐠠𐠡𐠢𐠣𐠤𐠥𐠦𐠧𐠨𐠩𐠪𐠫𐠬𐠭𐠮𐠯𐠰𐠱𐠲𐠳𐠴𐠵𐠷𐠸𐠼𐠿      `,geez:`ሀለሐመሠረሰቀበተኀነአከወዐዘየደገጠጰጸፀፈፐ   `,coptic:`ⲲⲴⲶⲸⲺⲼⲾⳀⳁⳂⳃⳄⳆⳈⳊⳌⳎⳐⳒⳔⳖⳘⳚⳜⳞⳠⳢⳤ⳥⳧⳩⳪ⳫⳬⳭⳲ⳹⳾   `,tibetan:`ༀ༁༂༃༄༅༆༇༈༉༊་༌༐༑༒༓༔༕༖༗༘༙༚༛༜༠༡༢༣༤༥༦༧༨༩༪༫༬༭༮༯༰༱༲༳༴༵༶༷༸༹༺༻༼༽༾༿`,mongolian:`᠀᠐᠑᠒ᠠᠡᠦᠧᠨᠩᠪᠭᠮᠯᠰᠱᠲᠳᠵᠻᠼᠽᠾᠿᡀᡁᡆᡍᡎᡏᡐᡑᡒᡓᡔᡕᡖᡗᡙᡜᡝᡞᡟᡠᡡᡭᡮᡯᡰᡱᡲᡳᡴᢀᢁᢂᢋᢏᢐᢑᢒᢓᢛᢜᢞᢟᢠᢡᢢᢤᢥᢦ`},_i=[`City`,`Town`,`Settlement`,`Pyramid`,`Fort`,`Stronghold`,`Temple`,`Sacred site`,`Mausoleum`,`Outpost`,`Fortification`,`Fortress`,`Castle`],vi={Library:3,Archive:1,Collection:1},yi=[`Fantastical`,`Wondrous`,`Incomprehensible`,`Magical`,`Extraordinary`,`Unmissable`,`World-famous`,`Breathtaking`],bi=[`Joust`,`Competition`,`Melee`,`Tournament`,`Contest`],xi=[`cunning`,`might`,`speed`,`the greats`,`acumen`,`brutality`],Si=[`gala`,`dance`,`performance`,`ball`,`soiree`,`jamboree`,`exhibition`,`carnival`,`festival`,`jubilee`,`celebration`,`gathering`,`fete`],Ci=[`great and the good`,`nobility`,`local elders`,`foreign dignitaries`,`spiritual leaders`,`suspected revolutionaries`],wi=[`Entrancing`,`Diaphanous`,`Illusory`,`Distant`,`Peculiar`],Ti={Cave:10,Cavern:8,Chasm:6,Ravine:6,Fracture:5,Grotto:4,Pit:4,Sinkhole:2,Hole:2},Ei={"a good spot to hid treasure":5,"the home of strange monsters":5,"totally empty":4,"endlessly deep and unexplored":4,"completely flooded":2,"slowly filling with lava":1},Di=[`Demonic`,`Interdimensional`,`Abyssal`,`Cosmic`,`Cataclysmic`,`Subterranean`,`Ancient`],Oi=[`all known nearby beings to flee in terror`,`cracks in reality itself to form`,`swarms of foes to spill forth`,`nearby plants to wither and decay`,`an emmissary to step through with an all-powerful relic`],ki={Necropolis:5,Crypt:2,Tomb:2,Graveyard:1,Cemetery:2,Mausoleum:1,Sepulchre:1},Ai=[`A foreboding necropolis shrouded in perpetual darkness, where eerie whispers echo through the winding corridors and spectral guardians stand watch over the tombs of long-forgotten souls.`,`A towering necropolis adorned with macabre sculptures and guarded by formidable undead sentinels. Its ancient halls house the remains of fallen heroes, entombed alongside their cherished relics.`,`This ethereal necropolis seems suspended between the realms of the living and the dead. Wisps of mist dance around the tombstones, while haunting melodies linger in the air, commemorating the departed.`,`Rising from the desolate landscape, this sinister necropolis is a testament to necromantic power. Its skeletal spires cast ominous shadows, concealing forbidden knowledge and arcane secrets.`,`An eerie necropolis where nature intertwines with death. Overgrown tombstones are entwined by thorny vines, and mournful spirits wander among the fading petals of once-vibrant flowers.`,`A labyrinthine necropolis where each step echoes with haunting murmurs. The walls are adorned with ancient runes, and restless spirits guide or hinder those who dare to delve into its depths.`,`This cursed necropolis is veiled in perpetual twilight, perpetuating a sense of impending doom. Dark enchantments shroud the tombs, and the moans of anguished souls resound through its crumbling halls.`,`A sprawling necropolis built within a labyrinthine network of catacombs. Its halls are lined with countless alcoves, each housing the remains of the departed, while the distant sound of rattling bones fills the air.`,`A desolate necropolis where an eerie stillness reigns. Time seems frozen amidst the decaying mausoleums, and the silence is broken only by the whispers of the wind and the rustle of tattered banners.`,`A foreboding necropolis perched atop a jagged cliff, overlooking a desolate wasteland. Its towering walls harbor restless spirits, and the imposing gates bear the marks of countless battles and ancient curses.`],ji=[{subject:`Bandits`,verb:`have set an ambush`},{subject:`Wild beasts`,verb:`have been sighted`},{subject:`A lone traveler`,verb:`was seen wandering`},{subject:`Cultists`,verb:`gather in secret`},{subject:`A pilgrim`,verb:`walks the road`},{subject:`Refugees`,verb:`have made camp`},{subject:`Smugglers`,verb:`move under cover of night`},{subject:`A hermit`,verb:`dwells alone`},{subject:`Mercenaries`,verb:`ride through`},{subject:`Poachers`,verb:`have been active`}];function Mi(e){return e?Ke(e.replaceAll(`-`,` `)):`Marker`}var Ni=new Set([`volcanoes`,`hot-springs`,`battlefields`,`dungeons`,`hill-monsters`,`sacred-forests`,`sacred-pineries`,`sacred-palm-groves`,`statues`,`ruins`,`migration`,`mirage`,`caves`,`rifts`,`disturbed-burials`,`necropolises`,`encounters`]),Pi=(e,t)=>n=>{if(typeof n!=`number`||!(n>=e&&n<=t))throw Error(`Expected a number from ${e} to ${t}`);return n},Fi={size:Pi(1,500),px:Pi(1,50),dx:Pi(0,100),dy:Pi(0,100),pin:e=>ie(e,Jr,`The pin`),fill:vn,stroke:vn,iconFill:vn,iconStroke:vn},Ii=new class{configuration;occupied=[];tradeIndex;tradeSource=null;get config(){return this.configuration??=this.getDefaultConfig(),this.configuration}set config(e){this.configuration=e}getConfig(){return this.config}setConfig(e){this.config=e}generate(){this.resetConfig(),pack.markers=[],this.occupied=[],this.generateTypes()}regenerate(){this.occupied=[],pack.markers=pack.markers.filter(({lock:e,cell:t})=>e?(this.occupied[t]=!0,!0):!1),this.generateTypes()}add(e){let t=this.config.find(t=>t.type===e.type);if(t){let{icon:n,type:r,dx:i,dy:a,px:o,size:s,pin:c,fill:l,stroke:u}=t;return e=this.addMarker({icon:n,type:r,dx:i,dy:a,px:o,size:s,pin:c,fill:l,stroke:u},e),t.add(e,e.cell),e}let n=Tn(pack.markers)?.i+1||0,r={...e,i:n,name:e.name||Mi(e.type),tags:e.tags??[]};return pack.markers.push(r),this.occupied[e.cell]=!0,r}rename(e,t){let n=pack.markers.find(t=>t.i===e);if(!n)throw Error(`Marker ${e} does not exist`);n.name=x(t)}setIcon(e,t){this.living(e).icon=_e.reference(t)}setType(e,t){this.living(e).type=x(t)}setHidden(e,t){let n=this.living(e);t?n.hidden=!0:delete n.hidden}move(e,t,n){let r=this.living(e),i=H.requireCell(t,n);Object.assign(r,{x:M(t,1),y:M(n,1),cell:i})}setPinned(e,t){let n=this.living(e);t?n.pinned=!0:delete n.pinned}setLocked(e,t){let n=this.living(e);t?n.lock=!0:delete n.lock}setAppearance(e,t){let n=this.living(e);if(typeof t!=`object`||!t)throw Error(`The appearance must be an object`);let r={};for(let[e,n]of Object.entries(t)){if(!(e in Fi))throw Error(`Unknown marker appearance ${e}; known: ${Object.keys(Fi).join(`, `)}`);r[e]=n===null?null:Fi[e](n)}for(let[e,t]of Object.entries(r))t===null?delete n[e]:Object.assign(n,{[e]:t})}living(e){let t=pack.markers.find(t=>t.i===e);if(!t)throw Error(`Marker ${e} does not exist`);return t}place(e,t,n,r={}){if(typeof r!=`object`||!r||Array.isArray(r))throw Error(`The marker details must be an object: { name, note, icon }`);let i=Object.keys(r).find(e=>![`name`,`note`,`icon`].includes(e));if(i)throw Error(`Unknown marker detail ${i}; known: name, note, icon`);let{name:a,note:o,icon:s}=r,c=H.requireCell(e,t),l={x:M(e,2),y:M(t,2),cell:c,type:x(n)},u=this.config.some(e=>e.type===l.type);if(!u&&!o)throw Error(`Marker type ${l.type} generates no legend; give the marker a note`);a!==void 0&&(l.name=x(a)),s===void 0?u||(l.icon=_e.glyph(`❓`)):l.icon=_e.reference(s);let d=this.add(l);return l.name&&(d.name=l.name),o&&wn.write(`marker:${d.i}`,o),d.i}remove(e){this.living(e),pack.markers=pack.markers.filter(t=>t.i!==e)}listParty({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.burg[t])}addParty(e,t){pack.markers.some(t=>t.type===`party`&&t.i!==e.i&&t.note)||(e.name=`The Party`,e.note=`Current location of the adventuring party.`)}getDefaultConfig(){let e=options.map.cultures.set.includes(`Fantasy`);return[{type:`volcanoes`,icon:`🌋`,dx:52,px:13,min:10,each:500,multiplier:1,list:this.listVolcanoes.bind(this),add:this.addVolcano.bind(this)},{type:`hot-springs`,icon:`♨️`,dy:52,min:30,each:1200,multiplier:1,list:this.listHotSprings.bind(this),add:this.addHotSpring.bind(this)},{type:`water-sources`,icon:`💧`,min:1,each:1e3,multiplier:1,list:this.listWaterSources.bind(this),add:this.addWaterSource.bind(this)},{type:`guild-halls`,icon:`🏛️`,min:1,each:1,multiplier:1,list:this.listGuildHalls.bind(this),add:this.addGuildHall.bind(this)},{type:`mines`,icon:`⛏️`,dx:48,px:13,min:1,each:6,multiplier:1,list:this.listMines.bind(this),weight:this.weighMines.bind(this),add:this.addMine.bind(this)},{type:`bridges`,icon:`🌉`,px:14,min:1,each:5,multiplier:1,list:this.listBridges.bind(this),weight:e=>Math.sqrt(this.trade.burgTrade[pack.cells.burg[e]]||0),add:this.addBridge.bind(this)},{type:`merchant-houses`,icon:`⚖️`,min:3,each:8,multiplier:1,list:this.listMerchantHouses.bind(this),weight:e=>Math.max(0,this.trade.margin[pack.cells.market?.[e]]||0),add:this.addMerchantHouse.bind(this)},{type:`inns`,icon:`🍻`,px:14,min:1,each:10,multiplier:1,list:this.listInns.bind(this),weight:this.weighInns.bind(this),add:this.addInn.bind(this)},{type:`lighthouses`,icon:`🚨`,px:14,min:1,each:2,multiplier:1,list:this.listLighthouses.bind(this),add:this.addLighthouse.bind(this)},{type:`waterfalls`,icon:`💦`,dy:54,px:16,min:1,each:5,multiplier:1,list:this.listWaterfalls.bind(this),add:this.addWaterfall.bind(this)},{type:`battlefields`,icon:`⚔️`,dy:52,min:50,each:700,multiplier:1,list:this.listBattlefields.bind(this),add:this.addBattlefield.bind(this)},{type:`dungeons`,icon:`🗝️`,dy:51,px:13,min:30,each:200,multiplier:1,list:this.listDungeons.bind(this),add:this.addDungeon.bind(this)},{type:`lake-monsters`,icon:`🐉`,dy:48,min:2,each:10,multiplier:1,list:this.listLakeMonsters.bind(this),add:this.addLakeMonster.bind(this)},{type:`sea-monsters`,icon:`🦑`,min:50,each:700,multiplier:1,list:this.listSeaMonsters.bind(this),add:this.addSeaMonster.bind(this)},{type:`hill-monsters`,icon:`👹`,dy:54,px:13,min:30,each:600,multiplier:1,list:this.listHillMonsters.bind(this),add:this.addHillMonster.bind(this)},{type:`sacred-mountains`,icon:`🗻`,dy:48,min:1,each:5,multiplier:1,list:this.listSacredMountains.bind(this),add:this.addSacredMountain.bind(this)},{type:`sacred-forests`,icon:`🌳`,min:30,each:1e3,multiplier:1,list:this.listSacredForests.bind(this),add:this.addSacredForest.bind(this)},{type:`sacred-pineries`,icon:`🌲`,px:13,min:30,each:800,multiplier:1,list:this.listSacredPineries.bind(this),add:this.addSacredPinery.bind(this)},{type:`sacred-palm-groves`,icon:`🌴`,px:13,min:1,each:100,multiplier:1,list:this.listSacredPalmGroves.bind(this),add:this.addSacredPalmGrove.bind(this)},{type:`brigands`,icon:`💰`,px:13,min:50,each:100,multiplier:1,list:this.listBrigands.bind(this),weight:this.weighBrigands.bind(this),add:this.addBrigands.bind(this)},{type:`pirates`,icon:`🏴‍☠️`,dx:51,min:40,each:400,multiplier:1,list:this.listPirates.bind(this),weight:this.weighPirates.bind(this),add:this.addPirates.bind(this)},{type:`statues`,icon:`🗿`,min:80,each:1200,multiplier:1,list:this.listStatues.bind(this),add:this.addStatue.bind(this)},{type:`ruins`,icon:`🏺`,min:80,each:1200,multiplier:1,list:this.listRuins.bind(this),add:this.addRuins.bind(this)},{type:`libraries`,icon:`📚`,min:10,each:1200,multiplier:1,list:this.listLibraries.bind(this),add:this.addLibrary.bind(this)},{type:`circuses`,icon:`🎪`,min:80,each:1e3,multiplier:1,list:this.listCircuses.bind(this),add:this.addCircus.bind(this)},{type:`jousts`,icon:`🤺`,dx:48,min:5,each:500,multiplier:1,list:this.listJousts.bind(this),add:this.addJoust.bind(this)},{type:`fairs`,icon:`🎠`,min:50,each:1e3,multiplier:1,list:this.listFairs.bind(this),weight:this.weighFairs.bind(this),add:this.addFair.bind(this)},{type:`customs-houses`,icon:`🛃`,min:1,each:3,multiplier:1,list:this.listCustomsHouses.bind(this),weight:this.weighCustomsHouses.bind(this),add:this.addCustomsHouse.bind(this)},{type:`canoes`,icon:`🛶`,min:500,each:2e3,multiplier:1,list:this.listCanoes.bind(this),add:this.addCanoe.bind(this)},{type:`migration`,icon:`🐗`,min:20,each:1e3,multiplier:1,list:this.listMigrations.bind(this),add:this.addMigration.bind(this)},{type:`dances`,icon:`💃🏽`,min:50,each:1e3,multiplier:1,list:this.listDances.bind(this),add:this.addDances.bind(this)},{type:`mirage`,icon:`꩜`,min:10,each:600,multiplier:1,list:this.listMirage.bind(this),add:this.addMirage.bind(this)},{type:`caves`,icon:`🦇`,min:60,each:1e3,multiplier:1,list:this.listCaves.bind(this),add:this.addCave.bind(this)},{type:`portals`,icon:`🌀`,px:14,min:16,each:8,multiplier:+e,list:this.listPortals.bind(this),add:this.addPortal.bind(this)},{type:`rifts`,icon:`🎆`,min:5,each:3e3,multiplier:+e,list:this.listRifts.bind(this),add:this.addRift.bind(this)},{type:`disturbed-burials`,icon:`💀`,min:20,each:3e3,multiplier:+e,list:this.listDisturbedBurial.bind(this),add:this.addDisturbedBurial.bind(this)},{type:`necropolises`,icon:`🪦`,min:20,each:1e3,multiplier:1,list:this.listNecropolis.bind(this),add:this.addNecropolis.bind(this)},{type:`encounters`,icon:`🧙`,min:10,each:600,multiplier:1,list:this.listEncounters.bind(this),add:this.addEncounter.bind(this)},{type:`party`,icon:`🚩`,size:46,pin:`pin`,fill:`#ffffff`,stroke:`#d4351c`,min:1,each:2**53-1,multiplier:1,list:this.listParty.bind(this),add:this.addParty.bind(this)}].map(e=>({...e,icon:_e.glyph(e.icon)}))}resetConfig(){this.config=this.getDefaultConfig()}generateTypes(){this.config.forEach(({type:e,icon:t,dx:n,dy:r,px:i,size:a,pin:o,fill:s,stroke:c,min:l,each:u,multiplier:d,list:f,weight:p,add:m})=>{if(d===0)return;let h=Array.from(f(pack)),g=p&&h.map(p),_=Ni.has(e)?options.map.graph.points/1e4:1,v=this.getQuantity(h,l,u*_,d);for(;v&&h.length;){let[l]=g?this.extractWeighted(h,g):this.extractAnyElement(h),u=this.addMarker({icon:t,type:e,dx:n,dy:r,px:i,size:a,pin:o,fill:s,stroke:c},{cell:l});u&&(m(u,l),v--)}}),this.occupied=[]}getQuantity(e,t,n,r){if(!e.length||e.length<t/r)return 0;let i=Math.ceil(e.length/n*r);return Math.min(e.length,i)}extractAnyElement(e){let t=Math.floor(Math.random()*e.length);return e.splice(t,1)}extractWeighted(e,t){let n=t.reduce((e,t)=>e+t,0),r=Math.random(),i=Math.floor(r*e.length);if(n){let e=r*n-t[0];for(i=0;e>=0&&i<t.length-1;)e-=t[++i]}return t.splice(i,1),e.splice(i,1)}get trade(){return this.tradeIndex&&this.tradeSource===pack.deals||(this.tradeIndex=this.indexTrade(),this.tradeSource=pack.deals),this.tradeIndex}indexTrade(){let{burgs:e,markets:t}=pack,n=[],r=[],i=[],a=[],o=new Map;for(let t of pack.deals??[]){let[s,c,l,u,d,f,,p]=t;if(u===ke.kept||(n[c]=(n[c]||0)+d*f,a[s]=(a[s]||0)+d*f,r[c]=(r[c]||0)+me.getMargin(t),i[s]??=new Set,i[s].add(l),!p))continue;let m=this.getStatePair(e[s]?.state||0,be.getState(be.get(c)));o.set(m,(o.get(m)||0)+p)}for(let{i:e,rural:i}of t??[])i&&(n[e]=(n[e]||0)+i.earned+i.spent,r[e]=(r[e]||0)+(i.margin||0));return{volume:n,margin:r,goods:i.map(e=>e.size),burgTrade:a,tariffs:o,guilds:this.indexGuilds()}}indexGuilds(){let e=[],t=[],n=new Map,r=[],i=[];for(let a of pack.burgs)if(a.i&&!a.removed)for(let[o,s]of a.production??[]){let c=O.get(o);if(!c?.recipes?.length)continue;let l=(a.state||0)*65536+o;e[o]=(e[o]||0)+s,t[o]=(t[o]||0)+1,n.set(l,(n.get(l)||0)+s),r[a.i]=(r[a.i]||0)+s*c.value,i.push({burg:a,good:c,units:s,stateKey:l})}let a=new Map;for(let{burg:o,good:s,units:c,stateKey:l}of i){let i=c*s.value;if(i<15||i/r[o.i]<.25)continue;let u=c/e[s.i]*Math.sqrt(t[s.i]*(c/n.get(l)));u<.75||u<=(a.get(o.i)?.renown??0)||a.set(o.i,{good:s,renown:u})}return a}getStatePair(e,t){return e<t?e*65536+t:t*65536+e}getMarketTrade(e){return Math.sqrt(this.trade.volume[pack.cells.market?.[e]]||0)}addMarker(e,t){let{cell:n}=t;if(n===void 0)return;let r=Tn(pack.markers)?.i+1||0,[i,a]=this.getMarkerCoordinates(n),o=t.type??e.type,s={...e,x:i,y:a,...t,cell:n,i:r,name:t.name||Mi(o),tags:t.tags??[]};return pack.markers.push(s),this.occupied[n]=!0,s}getMarkerCoordinates(e){let{cells:t,burgs:n}=pack,r=t.burg[e];if(r){let{x:e,y:t}=n[r];return[e,t]}return t.p[e]}listVolcanoes({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.h[t]>=70)}addVolcano(e,t){let{cells:n}=pack,r=C.getCulture(n.culture[t]),i=c(.3)?`Mount ${r}`:c(.7)?`${r} Volcano`:r,a=c(.6)?`Dormant`:c(.4)?`Active`:`Erupting`;e.name=i,e.note=`${a} volcano. Height: ${sn(n.p[t],pack,grid)}.`}listHotSprings({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.h[t]>50&&e.culture[t])}addHotSpring(e,t){let{cells:n}=pack,r=C.getCulture(n.culture[t]),i=on(le(35,15,20,100)),a=c(.3)?`Hot Springs of ${r}`:c(.7)?`${r} Hot Springs`:r,o=`A geothermal springs with naturally heated water that provide relaxation and medicinal benefits. Average temperature is ${i}.`;e.name=a,e.note=o}listWaterSources({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.h[t]>30&&e.r[t])}addWaterSource(e,t){let{cells:n}=pack,r=w(Xr);e.name=`${C.getCulture(n.culture[t])} ${r}`,e.note=`This legendary water source is whispered about in ancient tales and believed to possess mystical properties. The spring emanates crystal-clear water, shimmering with an otherworldly iridescence that sparkles even in the dimmest light.`}getMinedGood(e){let t=O.get(pack.cells.good[e]);if(t?.tags.some(e=>e===`ore`||e===`mineral`))return pack.burgs[pack.cells.burg[e]]?.production?.some(([e])=>e===t.i)?t:void 0}getMarketGoods(e){let t=pack.cells.market?.[e],n=be.get(t);if(!n)return new Set;let r=Object.keys(n.goods).filter(e=>n.goods[+e].stock>0).map(Number);for(let[,e,n]of pack.deals??[])e===t&&r.push(n);return new Set(r.map(e=>O.get(e)?.name).filter(e=>e!==void 0))}getDeposit(e){let t=O.get(pack.cells.good[e]);if(pack.cells.burg[e]&&t?.tags.some(e=>e===`ore`||e===`mineral`))return t}listMines({cells:e}){return e.i.filter(e=>!this.occupied[e]&&this.getDeposit(e))}weighMines(e){let t=this.getDeposit(e);return t?t.value**2*(t.tags.includes(`luxury`)?4:1):0}addMine(e,t){let{cells:n}=pack,r=this.getMinedGood(t),i=(r??this.getDeposit(t))?.name.toLowerCase()??`ore`,a=pack.burgs[n.burg[t]];if(!a?.i)return;if(!r&&pack.deals?.length){e.name=`${a.name} — old ${i} mine`,e.note=`The ${i} mine by ${a.name} is played out. Its shafts stand empty, and the miners have long gone to work the fields.`;return}let o=M(a.population*options.map.units.population.scale*options.map.units.population.urbanization.rate);e.name=`${a.name} — ${i} mining town`,e.note=`${a.name} is a mining town of ${o} people just nearby the ${i} mine.`}listBridges({cells:e,burgs:t}){let n=ge(e.fl.filter(e=>e));return e.i.filter(r=>!this.occupied[r]&&e.burg[r]&&e.t[r]!==1&&t[e.burg[r]].population>20&&e.r[r]&&e.fl[r]>n)}addBridge(e,t){let{cells:n}=pack,r=pack.burgs[n.burg[t]],i=pack.rivers.find(e=>e.i===pack.cells.r[t]),a=i?`${i.name} ${i.type}`:`river`,o=i&&c(.2)?`${i.name} Bridge`:`${r.name} Bridge`,s=`A ${w(Zr)} bridge spans over the ${a} at ${r.name}. Carts and pack trains cross it from dawn to dusk, bound for the market.`;e.name=o,e.note=s}listInns({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.pop[t]>5&&S.isCrossroad(t))}weighInns(e){return this.getMarketTrade(e)}addInn(e,t){let n=c(.3)?`inn`:`tavern`,r=c(.7),i=D($r),a=r?c(.6)?`${D(Qr)} ${i}`:`${D(ei)} ${i}`:`${D(ei)} ${Ke(n)}`,o=this.getMarketGoods(t),s=e=>Object.entries(e).flatMap(([e,t])=>o.has(e)?t:[]),l=(e,t)=>e.length&&c(.7)?D(e):D(t),u=grid.cells.temp[pack.cells.g[t]]>=18?[...ri,...ii]:ri,d=s(ni),f=[...u,...d].includes(i.toLowerCase()),p=r&&f&&c(.5)?i:l(d,u),m=`A big and famous roadside ${n}. Delicious ${`${D(ti)} ${p}`.toLowerCase()} with ${`${c(.5)?D(ai):D(Qr)} ${l(s(oi),si)}`.toLowerCase()} is served here.`;e.name=`The ${a}`,e.note=m}listLighthouses({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.harbor[t]>6&&e.c[t].some(t=>e.h[t]<20&&S.isConnected(t)))}addLighthouse(e,t){let{cells:n}=pack,r=n.burg[t]?pack.burgs[n.burg[t]].name:C.getCulture(n.culture[t]);e.name=`${T(r)} Lighthouse`,e.note=`A lighthouse to serve as a beacon for ships in the open sea.`}listWaterfalls({cells:e}){return e.i.filter(t=>e.r[t]&&!this.occupied[t]&&e.h[t]>=50&&e.c[t].some(t=>e.h[t]<40&&e.r[t]))}addWaterfall(e,t){let{cells:n}=pack,r=n.burg[t]?pack.burgs[n.burg[t]].name:C.getCulture(n.culture[t]);e.name=`${T(r)} Waterfall`,e.note=D(ci)}listBattlefields({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.state[t]&&e.pop[t]>2&&e.h[t]<50&&e.h[t]>25)}addBattlefield(e,t){let{cells:n,states:r}=pack,i=options.map.lore.calendar.year,a=D(h.list({type:`war`,state:r[n.state[t]].i})),[o,s]=a?h.yearsOf(a):[i-100,i-1],c=k(1,12),l=re.format(re.write({year:k(o,s),month:c,day:k(1,28)}),`long`,`en`),u=`${C.getCulture(n.culture[t])} Battlefield`,d=`A historical battle${a?` of the ${a.name}`:``}. \r\nDate: ${l}.`;e.name=u,e.note=d}listDungeons({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.pop[t]&&e.pop[t]<3)}addDungeon(e,t){let n=`${options.map.seed}${t}`,r=`<div>Undiscovered dungeon. See <a href="https://watabou.github.io/one-page-dungeon/?seed=${n}" target="_blank">One page dungeon</a></div><iframe style="pointer-events: none;" src="https://watabou.github.io/one-page-dungeon/?seed=${n}" sandbox="allow-scripts allow-same-origin"></iframe>`;e.name=`Dungeon`,e.note=r}listLakeMonsters({features:e}){return e.filter(e=>e.type===`lake`&&e.subtype===`freshwater`&&!this.occupied[e.firstCell]).map(e=>e.firstCell)}addLakeMonster(e,t){let n=pack.features[pack.cells.f[t]];if(n.type!==`lake`)return;let r=`${n.name} Monster`,i=le(10,5,5,100),a=`${D(li)} say a relic monster of ${i} ${options.map.units.height.unit} long inhabits ${n.name} Lake. Truth or lie, folks are afraid to fish in the lake.`;e.name=r,e.note=a}listSeaMonsters({cells:e,features:t}){return e.i.filter(n=>!this.occupied[n]&&e.h[n]<20&&S.isConnected(n)&&t[e.f[n]].type===`ocean`)}addSeaMonster(e,t){let n=`${C.getCultureShort(0)} Monster`,r=`Old sailors tell stories of a gigantic sea monster inhabiting these dangerous waters. Rumors say it can be ${le(25,10,10,100)} ${options.map.units.height.unit} long.`;e.name=n,e.note=r}listHillMonsters({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.h[t]>=50&&e.pop[t])}addHillMonster(e,t){let{cells:n}=pack,r=D(di),i=C.getCulture(n.culture[t]),a=`${i} ${r}`,o=`${D(li)} speak of a ${D(ui)} ${r} who inhabits ${i} hills and ${D(fi)}.`;e.name=a,e.note=o}listSacredMountains({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.h[t]>=70&&e.c[t].some(t=>e.culture[t])&&e.c[t].every(t=>e.h[t]<60))}addSacredMountain(e,t){let{cells:n,religions:r}=pack,i=n.c[t].map(e=>n.culture[e]).find(e=>e),a=n.religion[t]||n.c[t].map(e=>n.religion[e]).find(e=>e),o=`${C.getCulture(i)} Mountain`,s=sn(n.p[t],pack,grid),c=`A sacred mountain${a?` of ${r[a].name}`:``}. Height: ${s}.`;e.name=o,e.note=c}listSacredForests({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.culture[t]&&e.religion[t]&&[6,8].includes(e.biome[t]))}addSacredForest(e,t){let{cells:n,religions:r}=pack,i=n.culture[t],a=n.religion[t],o=`${C.getCulture(i)} Forest`,s=`A forest sacred to local ${r[a].name}.`;e.name=o,e.note=s}listSacredPineries({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.culture[t]&&e.religion[t]&&e.biome[t]===9)}addSacredPinery(e,t){let{cells:n,religions:r}=pack,i=n.culture[t],a=n.religion[t],o=`${C.getCulture(i)} Pinery`,s=`A pinery sacred to local ${r[a].name}.`;e.name=o,e.note=s}listSacredPalmGroves({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.culture[t]&&e.religion[t]&&e.biome[t]===1&&e.pop[t]>1&&S.isConnected(t))}addSacredPalmGrove(e,t){let{cells:n,religions:r}=pack,i=n.culture[t],a=n.religion[t],o=`${C.getCulture(i)} Palm Grove`,s=`A palm grove sacred to local ${r[a].name}.`;e.name=o,e.note=s}listBrigands({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.culture[t]&&S.hasRoad(t))}weighBrigands(e){return this.getMarketTrade(e)*(1.2-(pack.cells.prosperity?.[e]||0)/100)}addBrigands(e,t){let{cells:n}=pack,r=n.culture[t],i=n.biome[t],a=((e,t)=>e>=70?`highlander`:[1,2].includes(t)?`desert`:[3,4].includes(t)?`mounted`:[5,6,7,8,9].includes(t)?`forest`:t===12?`swamp`:`angry`)(n.h[t],i),o=`${C.getCulture(r)} ${D(pi)}`,s=`A gang of ${a} ${w(mi)}.`;e.name=o,e.note=s}listPirates({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.h[t]<20&&S.isConnected(t))}weighPirates(e){let{cells:t}=pack,n=0;for(let r of new Set(Object.values(t.routes[e]??{}))){let e=S.byId(r)?.points;e?.length&&(n=Math.max(n,this.getMarketTrade(e[0][2])+this.getMarketTrade(Tn(e)[2])))}return n}addPirates(e,t){e.name=`Pirates`,e.note=`Pirate ships have been spotted in these waters.`}listStatues({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.h[t]>=20&&e.h[t]<40)}addStatue(e,t){let{cells:n}=pack,r=n.culture[t],i=D(hi),a=`${C.getCulture(r)} ${i}`,o=gi[D(Object.keys(gi))],s=Array(k(40,100)).fill(null).map(()=>D(o.split(``))).join(``),c=`An ancient ${i.toLowerCase()}. It has an inscription, but no one can translate it:
        <div style="font-size: 1.8em; line-break: anywhere;">${s}</div>`;e.name=a,e.note=c}listRuins({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.culture[t]&&e.h[t]>=20&&e.h[t]<60)}addRuins(e,t){let n=D(_i),r=`Ruined ${n}`,i=`Ruins of an ancient ${n.toLowerCase()}. Untold riches may lie within.`;e.name=r,e.note=i}listLibraries({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.culture[t]&&e.burg[t]&&e.pop[t]>10)}addLibrary(e,t){let{cells:n}=pack,r=w(vi);e.name=`${C.getCulture(n.culture[t])} ${r}`,e.note=`A vast collection of knowledge, including many rare and ancient tomes.`}listCircuses({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.culture[t]&&e.h[t]>=20&&S.isConnected(t))}addCircus(e,t){let n=D(yi),r=`Travelling ${n} Circus`,i=`Roll up, roll up, this ${n.toLowerCase()} circus is here for a limited time only.`;e.name=r,e.note=i}listJousts({cells:e,burgs:t}){return e.i.filter(n=>!this.occupied[n]&&e.burg[n]&&t[e.burg[n]].population>20)}addJoust(e,t){let{cells:n,burgs:r}=pack;if(!n.burg[t])return;let i=r[n.burg[t]].name,a=D(bi),o=D(xi),s=`${i} ${a}`,c=`Warriors from around the land gather for a ${a.toLowerCase()} of ${o} in ${i}, with fame, fortune and favour on offer to the victor.`;e.name=s,e.note=c}listFairs({cells:e,burgs:t}){return e.i.filter(n=>!this.occupied[n]&&e.burg[n]&&t[e.burg[n]].population<20&&t[e.burg[n]].population>5)}weighFairs(e){return this.trade.goods[pack.cells.burg[e]]||0}addFair(e,t){let{cells:n,burgs:r}=pack;if(!n.burg[t])return;let i=r[n.burg[t]],a=i.name,o=(i.production??[]).toSorted((e,t)=>t[1]-e[1]).map(([e])=>O.get(e)?.name.toLowerCase()).filter(e=>e!==void 0),s=[...new Set(o)].slice(0,3),c=s.length?`offering local ${p(s)} alongside foreign goods and services`:`with all manner of local and foreign goods and services on offer`,l=`${a} Fair`,u=`A fair is being held in ${a}, ${c}.`;e.name=l,e.note=u}getCustomsBorder(e){let{cells:t}=pack,n=t.state[e],r;for(let[i,a]of Object.entries(t.routes[e]??{})){let e=t.state[+i];if(!n||!e||e===n||S.byId(a)?.group!==`roads`)continue;let o=this.trade.tariffs.get(this.getStatePair(n,e))||0;o>(r?.tariffs??0)&&(r={state:e,tariffs:o})}return r}listCustomsHouses({cells:e}){let t=new Map;for(let n of e.i){if(this.occupied[n]||!e.routes[n])continue;let r=this.getCustomsBorder(n),i=r&&this.getStatePair(e.state[n],r.state);i!==void 0&&!t.has(i)&&t.set(i,n)}return[...t.values()]}weighCustomsHouses(e){return this.getCustomsBorder(e)?.tariffs??0}addCustomsHouse(e,t){let{cells:n,states:r}=pack,i=r[n.state[t]],a=this.getCustomsBorder(t),o=a?` from ${r[a.state].name}`:``;e.name=`${n.burg[t]?pack.burgs[n.burg[t]].name:C.getCulture(n.culture[t])} Customs House`,e.note=`A customs house of ${i?.name||`the state`} on the road${o}. Carts queue at its barrier while the wardens weigh their loads and collect the tariffs.`}listGuildHalls({cells:e}){return e.i.filter(t=>!this.occupied[t]&&this.trade.guilds.has(e.burg[t]))}addGuildHall(e,t){let n=pack.burgs[pack.cells.burg[t]],r=n&&this.trade.guilds.get(n.i);if(!r){e.name=n?.i?`${n.name} Guild Hall`:`Guild Hall`,e.note=`The hall of a craft guild that keeps the secrets of its trade.`;return}let i=r.good.name.toLowerCase();e.name=`${n.name} ${Ke(i)} Guild`;let a=this.getMinedGood(t),o=a&&r.good.recipes?.some(e=>a.i in e)?`, worked from the ${a.name.toLowerCase()} of its own mines`:``;e.note=`${n.name} is famed for its ${i}${o}. The guild hall of its makers keeps the secrets of the craft, and its masters set the price far beyond the town.`}listMerchantHouses({cells:e,burgs:t}){return(pack.markets??[]).map(e=>t[e.centerBurgId]?.cell).filter(t=>t!==void 0&&!this.occupied[t]&&e.burg[t]>0)}addMerchantHouse(e,t){let{cells:n,burgs:r}=pack,i=r[n.burg[t]],a=n.market?.[t],o=this.trade.margin[a]||0,s=(pack.markets??[]).filter(({i:e})=>(this.trade.margin[e]||0)>o).length?`one of the richest`:`the richest`;e.name=`House of ${C.getCulturePerson(n.culture[t])}`,e.note=`A merchant family of ${i?.name||`the town`}, ${s} in the land. Its factors buy and sell across the whole market, and a share of every deal ends in its coffers.`}listCanoes({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.r[t])}addCanoe(e,t){let n=pack.rivers.find(e=>e.i===pack.cells.r[t]),r=`A small location along the ${n?`${n.name} ${n.type}`:`river`} to launch boats from sits here, along with a weary looking owner, willing to sell passage along the river.`;e.name=`Minor Jetty`,e.note=r}listMigrations({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.h[t]>=20&&e.pop[t]<=2&&Yr[e.biome[t]])}addMigration(e,t){let n=D(Yr[pack.cells.biome[t]]??[`Birds`]),r=`${n} migration`,i=`A huge group of ${n.toLowerCase()} are migrating, whether part of their annual routine, or something more extraordinary.`;e.name=r,e.note=i}listDances({cells:e,burgs:t}){return e.i.filter(n=>!this.occupied[n]&&e.burg[n]&&t[e.burg[n]].population>15)}addDances(e,t){let{cells:n,burgs:r}=pack,i=r[n.burg[t]].name,a=D(Si),o=`${i} ${a}`,s=`A ${a} has been organised at ${i} as a chance to gather the ${D(Ci)} of the area together to be merry, make alliances and scheme around the crisis.`;e.name=o,e.note=s}listMirage({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.biome[t]===1)}addMirage(e,t){let n=D(wi),r=`${n} mirage`,i=`This ${n.toLowerCase()} mirage has been luring travellers out of their way for eons.`;e.name=r,e.note=i}listCaves({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.h[t]>=50&&e.pop[t])}addCave(e,t){let{cells:n}=pack,r=w(Ti),i=C.getCulture(n.culture[t]);n.biome[t]===11&&(r=`Glacial ${r}`);let a=`${i} ${r}`,o=`The ${a}. Locals claim that it is ${w(Ei)}.`;e.name=a,e.note=o}listPortals({burgs:e}){return e.slice(1,Math.ceil(e.length/10)+1).filter(({cell:e,removed:t})=>!t&&!this.occupied[e]).map(e=>e.cell)}addPortal(e,t){let{cells:n,burgs:r}=pack;n.burg[t]&&(e.name=`${r[n.burg[t]].name} Portal`,e.note=`An element of the magic portal system connecting major cities. The portals were installed centuries ago, but still work fine.`)}listRifts({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.pop[t]<=3&&pack.biomes[e.biome[t]].habitability)}addRift(e,t){let n=D(Di),r=`${n} Rift`,i=`A rumoured ${n.toLowerCase()} rift in this area is causing ${D(Oi)}.`;e.name=r,e.note=i}listDisturbedBurial({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.h[t]>=20&&e.pop[t]>2)}addDisturbedBurial(e,t){e.name=`Disturbed Burial`,e.note=`A burial site has been disturbed in this area, causing the dead to rise and attack the living.`}listNecropolis({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.h[t]>=20&&e.pop[t]<2)}addNecropolis(e,t){let{cells:n}=pack,r=`${C.getCulture(n.culture[t])} ${w(ki)}`,i=D(Ai);e.name=r,e.note=i}listEncounters({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.h[t]>=20&&e.pop[t]>1)}addEncounter(e,t){if(typeof navigator>`u`||navigator.onLine!==!1){let n=`<div>You have encountered a character.</div><iframe src="https://deorum.vercel.app/encounter/${t}" width="375" height="600" sandbox="allow-scripts allow-same-origin allow-popups"></iframe>`;e.name=`Random encounter`,e.note=n;return}let{cells:n}=pack,r=C.getCulture(n.culture[t]),i=(pack.biomes[n.biome[t]]?.name||`wilderness`).toLowerCase(),{subject:a,verb:o}=D(ji),s=`${a} of ${r}`,c=`${a} ${o} in the ${i} of ${r} lands.`;e.name=s,e.note=c}},Li=new Fr(`Generation Pipeline`,[{id:`grid`,run:({graph:e})=>rn.prepare(e)},{id:`heightmap`,run:()=>ln.generate()},{id:`markupGrid`,run:()=>Pe.markupGrid()},{id:`depressionLakes`,run:()=>rn.addDeepDepressionLakes()},{id:`nearSeaLakes`,run:()=>rn.openNearSeaLakes()},{id:`mapSize`,run:()=>Ce.generate()},{id:`temperatures`,run:()=>dn.generate()},{id:`precipitation`,run:()=>Xe.generate()},{id:`clearPack`,run:()=>H.clear()},{id:`clearGraphOverride`,run:()=>en.clear()},{id:`regraph`,run:()=>H.generate()},{id:`markupPack`,run:()=>Pe.markupPack()},{id:`defaultRuler`,run:()=>Wt.createDefaultRuler()},{id:`rivers`,run:()=>r.generate()},{id:`biomes`,run:()=>cn.generate()},{id:`featureGroups`,run:()=>Pe.defineGroups()},{id:`ice`,run:()=>un.generate()},{id:`goods`,run:()=>O.generate()},{id:`rankCells`,run:()=>_.rankCells()},{id:`cultures`,run:()=>se.generate()},{id:`culturesExpand`,run:()=>se.expand()},{id:`nameBases`,run:()=>o.loadUsed()},{id:`cultureNames`,run:()=>se.defineNames()},{id:`lore`,run:()=>qr.generate()},{id:`riversSpecify`,run:()=>r.specify()},{id:`featureNames`,run:()=>Pe.defineNames()},{id:`burgs`,run:()=>Ne.generate()},{id:`states`,run:()=>i.generate()},{id:`routes`,run:()=>S.generate()},{id:`development`,run:()=>t.generate()},{id:`religions`,run:()=>Kr.generate()},{id:`burgsSpecify`,run:()=>Ne.specify()},{id:`routeNames`,run:()=>S.defineNames()},{id:`stateStatistics`,run:()=>i.collectStatistics()},{id:`stateForms`,run:()=>i.defineStateForms()},{id:`provinces`,run:()=>y.generate()},{id:`provincePoles`,run:()=>y.getPoles()},{id:`markets`,run:()=>be.generate()},{id:`production`,run:()=>Kt.produce()},{id:`taxes`,run:()=>$t.collect()},{id:`military`,run:()=>hn.generate()},{id:`markers`,run:()=>Ii.generate()},{id:`zones`,run:()=>Ir.generate()},{id:`addedLabels`,run:()=>Ut.initiate()},{id:`journeys`,run:()=>Cn.generate()},{id:`legends`,run:()=>ut.initiate()}]),Ri=new Fr(`Erase Heightmap`,[{id:`markupGrid`,run:()=>Pe.markupGrid()},{id:`depressionLakes`,run:({erosion:e})=>e&&rn.addDeepDepressionLakes()},{id:`nearSeaLakes`,run:({erosion:e})=>e&&rn.openNearSeaLakes()},{id:`temperatures`,run:()=>dn.generate()},{id:`precipitation`,run:()=>Xe.generate()},{id:`regraph`,run:()=>H.generate()},{id:`markupPack`,run:()=>Pe.markupPack()},{id:`rivers`,run:({erosion:e})=>r.generate(e)},{id:`biomes`,run:()=>cn.define()},{id:`featureGroups`,run:()=>Pe.defineGroups()},{id:`ice`,run:()=>un.generate()},{id:`goods`,run:()=>O.generate()},{id:`rankCells`,run:()=>_.rankCells()},{id:`cultures`,run:()=>se.generate()},{id:`culturesExpand`,run:()=>se.expand()},{id:`nameBases`,run:()=>o.loadUsed()},{id:`cultureNames`,run:()=>se.defineNames()},{id:`riversSpecify`,run:()=>r.specify()},{id:`featureNames`,run:()=>Pe.defineNames()},{id:`burgs`,run:()=>Ne.generate()},{id:`states`,run:()=>i.generate()},{id:`routes`,run:()=>S.generate()},{id:`development`,run:()=>t.generate()},{id:`religions`,run:()=>Kr.generate()},{id:`burgsSpecify`,run:()=>Ne.specify()},{id:`routeNames`,run:()=>S.defineNames()},{id:`stateStatistics`,run:()=>i.collectStatistics()},{id:`stateForms`,run:()=>i.defineStateForms()},{id:`provinces`,run:()=>y.generate()},{id:`provincePoles`,run:()=>y.getPoles()},{id:`markets`,run:()=>be.generate()},{id:`production`,run:()=>Kt.produce()},{id:`taxes`,run:()=>$t.collect()},{id:`military`,run:()=>hn.generate()},{id:`markers`,run:()=>Ii.generate()},{id:`zones`,run:()=>Ir.generate()}]),zi=/^hatch\d+$/,Bi=`#000000`,Vi=100,Hi=0,Ui=`http://www.w3.org/2000/svg`,Wi=new class{fill({hatch:e,color:t=Bi,background:n=``,angle:r=Hi,size:i=Vi}){return`url(#${e}${(n?[t,n]:t===Bi?[]:[t]).map(e=>`-${e.slice(1)}`).join(``)}${r===Hi?``:`-r${r}`}${i===Vi?``:`-s${i}`})`}bases(){return this.#e().filter(({id:e})=>zi.test(e))}parse(e){let t=e.match(yn);if(!t)return null;let[,n,r,i,a,o]=t;return{hatch:n,color:r?`#${r}`:Bi,background:i?`#${i}`:``,angle:a?+a:Hi,size:o?+o:Vi}}recolor(e,t,{color:n,background:r=``,angle:i=Hi,size:a=Vi}){let o=e.cloneNode(!0);o.id=t;for(let e of o.querySelectorAll(`*`))e.style.stroke&&(e.style.stroke=n),e.style.fill&&(e.style.fill=n);if(r){let t=document.createElementNS(Ui,`rect`);for(let n of[`width`,`height`])t.setAttribute(n,e.getAttribute(n));t.setAttribute(`fill`,r),o.prepend(t)}let s=[i!==Hi&&`rotate(${i})`,e.getAttribute(`patternTransform`),a!==Vi&&`scale(${a/Vi})`].filter(Boolean);return s.length&&o.setAttribute(`patternTransform`,s.join(` `)),o}ensure(e){let t=this.parse(e);if(!t)return;let n=e.slice(5,-1),r=B(t.hatch);r&&!B(n)&&r.parentElement.append(this.recolor(r,n,t))}sync(){let e=new Set(Gi());for(let t of e)this.ensure(t);for(let t of this.#e())!zi.test(t.id)&&!e.has(`url(#${t.id})`)&&t.remove()}#e(){return Array.from(document.querySelectorAll(`#defs-hatching > pattern`))}};function Gi(){let{biomes:e,cultures:t,states:n,religions:r,provinces:i,zones:a,markets:o,legends:s}=pack;return[...[e,t,n,r,i,a,o].flat().map(e=>e?.color),...s.flatMap(({items:e})=>e.map(e=>e[1]))].filter(e=>typeof e==`string`)}function Ki(){I.eraseAll();for(let e of V(`deftemp`).querySelectorAll(`path, clipPath, svg`))e.remove();Qe(),V(`coas`).innerHTML=``,nt(),$e.releaseAll()}var qi=`standard`;function Ji(e){qi=e}var Yi=()=>qi!==`standard`,Xi=()=>qi===`globe`,Zi=`fmg-help-token`,Qi=`fmg-help-signin-pending`,$i=`#token=`,ea=()=>localStorage.getItem(Zi),ta=e=>localStorage.setItem(Zi,e),na=()=>localStorage.removeItem(Zi);function ra(){if(!location.hash.startsWith($i))return;let e=sessionStorage.getItem(Qi)===`1`;sessionStorage.removeItem(Qi),e&&ta(location.hash.slice(7)),history.replaceState(null,``,location.pathname+location.search)}function ia(e){sessionStorage.setItem(Qi,`1`),location.assign(e)}var aa=/^(chrome|moz|safari-web)-extension:/,oa=/ResizeObserver loop|dynamically imported module|Importing a module script failed|^Script error\.?$/i,sa=new Set,ca=``;function la(e,t){let n=e instanceof Error?e:Error(String(e)),r=(n.stack||n.toString()).replace(/\b(https?|file):\/\/[^\s)]*\//g,``),i=[r,`FMG ${ca}`,navigator.userAgent].join(`
`),a=L(`https://github.com/Azgaar/Fantasy-Map-Generator/issues`,`GitHub`);U.message({id:`errorDialog`,title:F(`Error`),width:`28em`,message:`${t?`<p>${t}</p>`:``}
      ${F(`If the issue persists, please copy the message below and report it on {{- github}}.`,{github:a})}
      <p id="errorBox" style="white-space: pre-wrap">${P(r)}</p>`,buttons:[{label:F(`Copy`),onClick:()=>(navigator.clipboard?.writeText(i).then(()=>W(F(`Copied to clipboard`),`success`)),!1)},{label:F(`Close`)}]})}function ua(e){ca=e,window.addEventListener(`error`,e=>{(!e.filename||fa(e.filename))&&da(e.error??e.message)}),window.addEventListener(`unhandledrejection`,e=>da(e.reason))}function da(e){if(e instanceof DOMException&&e.name===`AbortError`)return;let t=e instanceof Error?e.message:String(e);!t||oa.test(t)||aa.test(e instanceof Error?e.stack??``:``)||sa.has(t)||(sa.add(t),la(e,F(`Something went wrong. The last action may not have finished`)))}function fa(e){if(aa.test(e))return!1;try{return new URL(e).origin===location.origin}catch{return!1}}var pa=6e4;function ma(){let e=Date.now();async function t(){let t=options.app.autosave.interval;if(t&&!options.map.viewOnly&&!((Date.now()-e)/pa<t)){if(options.app.mode)return W(F(`Autosave: map cannot be saved in edit mode`),`warn`);try{W(F(`Autosave: saving map...`),`warn`),await G.Save.writeToStorage(await G.Save.prepareMapData(),`auto`),W(F(`Autosave: map is saved`),`success`)}catch(e){K.error(e),la(e,F(`Autosave failed: {{error}}`,{error:He(e)}))}finally{e=Date.now()}}}setInterval(t,pa/2),_a()}var ha,ga=!1;function _a(){if(!options.app.autosave.remind)return;let e=[F(`Please don't forget to save the project to desktop from time to time`),F(`Please remember to save the map to your desktop`),F(`Saving will ensure your data won't be lost in case of issues`),F(`Safety is number one priority. Please save the map`),F(`Don't forget to save your map on a regular basis!`),F(`Just a gentle reminder for you to save the map`),F(`Please don't forget to save your progress (saving to desktop is the best option)`),F(`Don't want to get reminded about need to save? Press CTRL+Q`)];ha=setInterval(()=>{options.app.mode||W(D(e),`warn`)},15*pa),ga=!0}function va(){ga?(W(F(`Save reminder is turned off. Press CTRL+Q again to re-initiate`),`warn`),clearInterval(ha),E.set(e=>e.app.autosave.remind=!1),ga=!1):(W(F(`Save reminder is turned on. Press CTRL+Q to turn off`),`warn`),E.set(e=>e.app.autosave.remind=!0),_a())}function ya(e){let t=t=>{let n=Number(e.get(t));return Number.isFinite(n)&&n>0?n:void 0};return{width:t(`width`),height:t(`height`)}}var ba={};function xa(e){Object.assign(ba,e)}vt(`assistant-bubble`,`
  body.view-only #assistantBubble {
    display: none !important;
  }

  #assistantBubble {
    position: fixed;
    right: 16px;
    bottom: 64px; /* clear of the scale bar in the corner */
    width: 40px;
    height: 40px;
    padding: 0;
    align-items: center;
    justify-content: center;
    border: 0;
    border-radius: 50%;
    background: var(--light-solid);
    cursor: pointer;
    user-select: none;
    box-shadow:
      0 1px 1px -1px rgb(0 0 0 / 13%),
      0 2px 5px -2px rgb(0 0 0 / 18%);
    animation: assistantBubbleIn 0.3s cubic-bezier(0.14, 0, 0, 1) backwards;
    z-index: 99;
  }

  #assistantBubble:focus-visible {
    outline: 2px solid var(--dark-solid);
    outline-offset: 3px;
  }

  /* the badge alone squishes under the press, the circle stays put, as the launcher did */
  #assistantBubble > .assistantBubbleBadge {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 18px;
    border-radius: 7px;
    background: #0d0b0c; /* fallback for browsers without color-mix */
    background: color-mix(in srgb, var(--dark-solid) 40%, #000000);
    color: var(--light-solid); /* the glyphs read as holes cut in the badge */
    font-size: 13px;
    line-height: 1;
    transition: transform 0.25s cubic-bezier(0.14, 0, 0, 1);
  }

  #assistantBubble:active > .assistantBubbleBadge {
    transform: scale(0.75);
  }

  /* both glyphs sit on top of each other: the question mark morphs into the rounded square
     under the pointer, and stays there while the dialog is open */
  #assistantBubble .icon-help,
  #assistantBubble .assistantBubbleMinimize {
    position: absolute;
    transition:
      opacity 0.2s ease-out,
      transform 0.25s cubic-bezier(0.14, 0, 0, 1);
  }

  #assistantBubble .icon-help {
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  #assistantBubble .assistantBubbleMinimize {
    inset: 0;
    width: 9px;
    height: 8px;
    margin: auto;
    border: 2px solid currentcolor;
    border-radius: 3px;
    opacity: 0;
    transform: scale(0.6);
  }

  #assistantBubble:hover .icon-help,
  #assistantBubble.open .icon-help {
    opacity: 0;
    transform: scale(0.6);
  }

  #assistantBubble:hover .assistantBubbleMinimize,
  #assistantBubble.open .assistantBubbleMinimize {
    opacity: 1;
    transform: none;
  }

  @keyframes assistantBubbleIn {
    from {
      opacity: 0;
      transform: scale(0.85);
    }

    to {
      opacity: 1;
      transform: none;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    #assistantBubble,
    #assistantBubble > .assistantBubbleBadge,
    #assistantBubble .icon-help,
    #assistantBubble .assistantBubbleMinimize {
      animation: none;
      transition: none;
    }
  }
`);function Sa(e=options.app.ui.assistant===`show`){let t=B(`assistantBubble`);t&&(t.style.display=e?`flex`:`none`)}function Ca(e){let t=B(`assistantBubble`);t?.classList.toggle(`open`,e),t?.setAttribute(`aria-expanded`,String(e))}function wa(e,t){return`<button id="${e}" data-tip="${t}" class="icon-book"></button>`}function Ta(e){return`<span data-col="note" data-tip="${e}" class="icon-book pointer"></span>`}function Ea(e){return`<span id="${e}" data-tip="${N(F(`Speak the name`),F(`You can change voice and language in options`))}" class="speaker" style="font-size: 0.9em; cursor: pointer">🔊</span>`}function Da(e){return`<span id="${e}" data-tip="${F(`Rename`)}" class="icon-pencil pointer"></span>`}var Oa=`renameOffer`;function ka(e,t,n){U.confirm({id:Oa,title:F(`Rename`),message:F(`Rename {{from}} to {{to}}?`,{from:e,to:t}),confirm:F(`Rename`),onConfirm:n})}function Aa(){let e=pn();e.length&&U.message({id:`generationReports`,message:e.join(`<br><br>`)})}function ja(){let e=document.querySelectorAll(`.burgEconomyDialog, .economyOverviewDialog, .stabilityDialog, [id^='stateEconomy'][id$='Table'], #marketOverview, #marketDeals, #tradeDetails, #stateBudgetEditor, #limitationPicker`);for(let{id:t}of e)U.close(t)}function Ma(){U.refresh()}var Na=/(ftp|http|https):\/\/(\w+:{0,1}\w*@)?(\S+)(:[0-9]+)?(\/|\/([\w#!:.?+=&%@!\-/]))?/,Pa=()=>new URL(window.location.href).searchParams;async function Fa(){let e=Pa(),t=ya(e),n=e.get(`maplink`);if(n){if(K.warn(`Load map from URL`),Na.test(n)){await G.Load.loadMapFromURL(n,!0);return}G.Load.showUploadErrorMessage(F(`Map link is not a valid URL`),n)}if(e.get(`seed`))K.warn(`Generate map for seed`,e.get(`seed`)),await Ia(t);else{if(options.app.onLoad===`lastSaved`)try{let e=await G.BrowserSaves.latest(),t=e&&await G.BrowserSaves.read(e.id);if(t){K.warn(`Loading last stored map`),await G.Load.uploadMap(t);return}}catch(e){K.error(e)}K.warn(`Generate random map`),await Ia(t)}}async function Ia(e){await jn.applyOnLoad();let t=await ba.generate(e);ba.applyLayersPreset(),await I.loadIcons(),I.drawAll(),t&&Ot(),Rt(),La(),Sa(),t&&Aa()}function La(){let e=Pa();if(ba.applyURLLayers(e),e.get(`from`)===`MFCG`&&document.referrer){let t=e.get(`seed`)??``;if(t.length===13)e.set(`burg`,t.slice(-4));else{Ra(e);return}}let t=e.get(`scale`),n=e.get(`cell`),r=e.get(`burg`);if(!t&&!n&&!r)return;let i=+(t??0)||8;if(n){let[e,t]=pack.cells.p[+n];Rn(e,t,i,1600)}else if(r){let e=Number.isNaN(+r)?pack.burgs.find(e=>e.name===r):pack.burgs[+r];e&&Rn(e.x,e.y,i,1600)}else Rn(+(e.get(`x`)??0)||options.map.graph.width/2,+(e.get(`y`)??0)||options.map.graph.height/2,i,1600)}function Ra(e){let{cells:t}=pack,n=pack.burgs;if(n.length<2)return void K.error(`Cannot select a burg for MFCG`);let r=+(e.get(`size`)??0),i=+(e.get(`coast`)??0),a=+(e.get(`port`)??0),o=+(e.get(`river`)??0),s=(e,r,i)=>r&&i?n.filter(e=>e.port&&t.r[e.cell]):!r&&e&&i?n.filter(e=>!e.port&&t.t[e.cell]===1&&t.r[e.cell]):!e&&!i?n.filter(e=>t.t[e.cell]!==1&&!t.r[e.cell]):!e&&i?n.filter(e=>t.t[e.cell]!==1&&t.r[e.cell]):e&&i?n.filter(e=>t.t[e.cell]===1&&t.r[e.cell]):[],c=s(i,a,o);c.length||(c=s(i,!a,!o)),c.length||(c=s(!i,0,!o)),c.length||(c=[n[1]]);let l=e=>Math.abs((e.population??0)-r),u=Xn(c,(e,t)=>l(e)-l(t)),d=u===void 0?0:c[u].i;if(!d)return void K.error(`Cannot select a burg for MFCG`);let f=n[d];for(let[e,t]of new URL(document.referrer).searchParams)e===`name`?f.name=t:e===`size`?f.population=+t:e===`seed`?f.MFCG=t:e===`shantytown`?f.shanty=+t:f[e]=+t;let p=e.get(`name`);p&&p!==`null`&&(f.name=p);let m=R(I.get(`labels`).find()).select(`[data-label-type='burg'][data-id='${d}']`);m.empty()||m.text(f.name??``).classed(`drag`,!0).on(`mouseover`,function(){R(this).classed(`drag`,!1),m.on(`mouseover`,null)}),Rn(f.x,f.y,8,1600),W(F(`Here stands the glorious city of {{burg}}`,{burg:f.name}),`success`)}function za(){let e=!document.querySelectorAll(`i.icon-lock`).length,t=`?seed=${V(`seedInput`).value}&width=${options.map.graph.width}&height=${options.map.graph.height}${e?`&options=default`:``}`;navigator.clipboard.writeText(location.host+location.pathname+t).then(()=>W(F(`Map URL is copied to clipboard`),`success`)).catch(e=>W(F(`Could not copy URL: {{error}}`,{error:String(e)}),`error`))}var Ba=[[`[data-layer=burgIcons], [data-layer=goods] > [data-group=goodsBurgs]`,`data-id`,`burg`],[`[data-layer=emblems] > [data-group=burgEmblems]`,`data-i`,`burg`],[`[data-layer=emblems] > [data-group=provinceEmblems]`,`data-i`,`province`],[`[data-layer=emblems] > [data-group=stateEmblems]`,`data-i`,`state`],[`[data-layer=goods] > [data-group=goodsIcons]`,`data-i`,`good`],[`[data-layer=ice]`,`data-id`,`ice`],[`[data-layer=relief]`,`data-id`,`relief`],[`[data-layer=lakes], [data-layer=coastline]`,`data-f`,`feature`]];function Va(e){for(let t=e;t&&t.id!==`viewbox`&&t.id!==`map`;t=t.parentElement){let e=t.getAttribute(`data-label-type`),n=e===`added`?`addedLabel`:e,r=t.getAttribute(`data-id`);if(n&&r!==null&&Fe.includes(n)){let e=b.parseKey(`${n}:${r}`);if(e)return e}for(let[e,n,r]of Ba){let i=t.getAttribute(n),a=i!==null&&t.closest(e)?b.parseKey(`${r}:${i}`):void 0;if(a)return a}let i=t.parentElement?.dataset.layer===`rulers`?t.parentElement:null;if(i)return{type:`measurer`,id:Array.from(i.children).indexOf(t)};let a=b.resolveElement(t.id);if(a)return a}}vt(`notes`,`
  #notes {
    display: none;
    position: fixed;
    width: 28vw;
    right: 1vw;
    top: 1vw;
    font-size: 1.2em;
    border: 1px solid #5e4fa2;
    background: rgba(255, 250, 228, 0.7);
    box-shadow: 2px 2px 5px -3px #3a2804;
  }

  @media screen and (max-width: 600px) {
    #notes {
      width: 50vw;
    }
  }

  #notesHeader {
    font-weight: bold;
    font-size: 1.3em;
    padding: 16px 0 4px 12px;
    border-bottom: 1px solid #5e4fa2;
  }

  #notesBody {
    padding: 14px 12px;
    max-height: 80vh;
    overflow: auto;
  }

  #notesBody > iframe {
    user-select: none;
  }

  #notesBody p {
    margin: 4px;
  }
`);var Ha=e=>{let{parentNode:t,host:n,defaultView:r}=e,i=t||n||r;return i?[e,...Ha(i)]:[e]};function Ua(e){let t=e.currentTarget;if(!t||!pack.cells?.p)return;let n=_t(e,t),r=H.findCell(n[0],n[1]);r!==void 0&&(Ga(e),qa(n,e,r,rn.findCell(n[0],n[1])))}var Wa=null;function Ga(e){if(B(`notesEditor`))return;let t=Va(e.target instanceof Element?e.target:null),n=t&&b.key(t),r=t&&wn.get(t);if(t&&r){if(Wa===n)return;Wa=n??null;let e=B(`notes`);e&&(e.style.display=`block`);let i=B(`notesHeader`);i&&(i.textContent=b.getName(t));let a=B(`notesBody`);a&&(a.innerHTML=r);return}if(options.app.notesPinned||B(`markerEditor`)||e.shiftKey)return;let i=B(`notes`);i&&(i.style.display=`none`);let a=B(`notesHeader`);a&&(a.innerHTML=``);let o=B(`notesBody`);o&&(o.innerHTML=``),Wa=null}function Ka(e){let[t,n]=nn(e,pack);return F(`Cell population: {{total}}; Rural: {{rural}}; Urban: {{urban}}`,{total:ze(t+n),rural:ze(t),urban:ze(n)})}function qa(e,t,n,r){let i=t.target,a=t.composedPath?t.composedPath():Ha(i),o=!!a[a.length-8],s=a[a.length-7]?.dataset?.layer??``,c=Gn(i)||(o?Ja({group:s,target:i,event:t,path:a,cellId:n})??no(e,n,r,pack.cells.h[n]>=20):``);Bt.readout(c||``)}function Y(e,t=F(`Click to edit`)){return options.map.viewOnly?e||void 0:e?N(e,t):t}function Ja({group:e,target:t,event:n,path:r,cellId:i}){let a=t.parentNode,o=t.closest(`[data-label-type='burg'][data-id], [data-layer=burgIcons] [data-id]`);if(o){let e=Number(o.dataset.id),t=pack.burgs[e];if(!t)return Y();let n=ze((t.population||0)*options.map.units.population.scale*options.map.units.population.urbanization.rate),r={burg:t.name,group:t.group,population:n},i=t.port?F(`{{burg}} {{group}} port`,r):F(`{{burg}} {{group}}`,r);return Y(N(i,`${F(`Population`)}: ${n}`))}let s=t.closest(`[data-layer=labels] [data-label-type]`);if(s)return Y(P(Ya(s)));if(e===`military`)return Y(P(t.closest(`[data-layer=military] > g > g`)?.dataset.name??``));if(e===`emblems`&&t.tagName===`use`)return Xa(t,a,n);if(e===`rivers`){let e=Va(t);return Y(P(e?b.getName(e):``))}if(e===`routes`){let e=Va(t);if(e&&b.get(e)){let t=b.getName(e);return Y(t?P(t):void 0)}}else{if(e===`relief`||e===`ice`)return Y();if(e===`markers`)return Y(void 0,F(`Click to edit the Marker. Hold Shift to not close the assosiated note`));if(e===`rulers`)return B(`measurersEditor`)?F(`Drag the measurer or its points to edit`):F(`Measurers Editor`);if(e===`markets`)return Za(t)??``;if(e===`goods`)return to(t,i)??``;if(e===`lakes`&&pack.cells.h[i]<20){let e=pack.features[Number(t.dataset.f)],n=e?.name?[P(e.name)]:[],r=e?.subtype||`lake`;return Y(N(...n,Ie[r]??r))}if(e===`zones`){let e=Number(r[r.length-8].dataset.id);return pack.zones.find(t=>t.i===e)?.name}if(e===`journeys`){let e=t.id?.match(/^segment(\d+)_(\d+)$/);if(e){let t=pack.journeys?.find(t=>t.i===+e[1]),n=t?.segments?.find(t=>t.i===+e[2]);if(t&&n){let e=P(`${t.name}: ${n.name}`);return Y(n.note?N(e,`“${P(n.note)}”`):e)}}return Y()}}}function Ya(e){let t=e.querySelectorAll(`tspan`);return(t.length?Array.from(t,e=>e.textContent??``).join(` `):e.textContent??``).replaceAll(`|`,` `).trim()}function Xa(e,t,n){let[r,i]=t.dataset.group===`burgEmblems`?[pack.burgs,`burg`]:t.dataset.group===`provinceEmblems`?[pack.provinces,`province`]:[pack.states,`state`],a=r[Number(e.dataset.i)];n.shiftKey&&Kn(i,a),R(e).raise(),R(t).raise();let o=`fullName`in a&&a.fullName||a.name,s=F(i===`burg`?`{{name}} burg emblem`:i===`province`?`{{name}} province emblem`:`{{name}} state emblem`,{name:o});return Y(N(s,F(`Hold Shift to show associated area or place`)))}function Za(e){let t=e.closest(`[data-id]`);if(!t)return;let n=be.get(Number(t.dataset.id));if(n)return Y(F(`{{burg}} market`,{burg:be.getName(n)}),F(`Click to view`))}function Qa(e,t=(e,t)=>`${t}`){return[...e].flatMap(([e,t])=>{let n=O.get(+e);return n&&t>0&&O.isDisplayed(n)?[{good:n,units:t,worth:t*n.value}]:[]}).sort((e,t)=>t.worth-e.worth).map(({good:e,units:n,worth:r})=>({good:e,worth:r,badge:$a(e,t(e,n))}))}function $a(e,t){return`<svg width="1.2em" height="1.2em" style="vertical-align: middle; margin: 0 0.1em 0 0.3em">${ct(e)}</svg>${t}`}function eo(e,t){let n=e.dataset.cells?.split(`,`).map(Number)??[],r=Math.min(Math.max(0,n.indexOf(t)),n.length-2),i=n.length>1?ot.get(n[r],n[r+1]):void 0;if(!i)return;let a=Qa(i.goods,(e,t)=>{let n=M(t,+(t<10));return e.unit?n===1?`${n} ${e.unit}`:`${n} ${e.unit}s`:`${n}`}),o=a.slice(0,5).map(({badge:e})=>e);a.length>5&&o.push(`…`);let s=o.join(` `);return i.water?F(`By water a day: {{- goods}}`,{goods:s}):F(`By land a day: {{- goods}}`,{goods:s})}function to(e,n){if(e.closest(`[data-layer=goods] > [data-group=goodsTraffic]`))return eo(e,n);let r=e.closest(`[data-layer=goods] > [data-group=goodsIcons] [data-i]`);if(r){let e=O.get(Number(r.dataset.i));if(!e)return;let n=Number(r.dataset.cell),i=Xt.ofCell(n)[e.i]||0,a=F(`Deposit production: {{- production}}`,{production:$a(e,`${i}`)}),o=t.ofCell(n);return i||!e.development||o>=e.development?a:N(a,F(`Needs development {{required}}, here {{level}}`,{required:e.development,level:o}))}if(e.closest(`[data-layer=goods] > [data-group=goodsCells]`)){let e=Qa(Object.entries(Xt.ofCell(n))).map(({badge:e})=>e).join(` `);return F(`Cell rural production: {{- production}}`,{production:e})}if(e.closest(`[data-layer=goods] > [data-group=goodsBurgs]`)){let t=e.closest(`[data-id]`),n=t&&pack.burgs[Number(t.dataset.id)];if(!n||n.removed)return;R(t).raise();let r=e.closest(`[data-goods]`)?.dataset.goods?.split(`,`).map(Number),i=Qa(Object.entries(Kt.getBurgProduction(n))),a=i.reduce((e,{worth:t})=>e+t,0)||1,o=i.filter(({good:e})=>!r||r.includes(e.i)).map(({badge:e,worth:t})=>{let n=t/a*100;return`${e} (${n<1?`<1`:M(n)}%)`}).join(` `);return Y(F(`{{burg}} urban production: {{- production}}`,{burg:n.name,production:o}),F(`Click to view`))}}function no(e,t,n,r){let{cells:i}=pack;if(I.isOn(`precipitation`)&&r)return F(`Annual Precipitation: {{value}}`,{value:an(t,pack,grid)});if(I.isOn(`population`))return Ka(t);if(I.isOn(`temperature`))return`${F(`Temperature`)}: ${on(grid.cells.temp[n])}`;if(Un()&&i.development?.[t])return Wn(i.development[t]);if(I.isOn(`biomes`)&&i.biome[t]){let e=i.biome[t];return`${F(`Biome`)}: ${P(pack.biomes[e].name)}`}if(I.isOn(`religions`)&&i.religion[t]){let e=i.religion[t],n=pack.religions[e],r=n.name;return n.type===`Cult`?`${F(`Cult`)}: ${P(r)}`:n.type===`Heresy`?`${F(`Heresy`)}: ${P(r)}`:n.type===`Folk`?`${F(`Folk religion`)}: ${P(r)}`:`${F(`Organized religion`)}: ${P(r)}`}if(i.state[t]&&(I.isOn(`provinces`)||I.isOn(`states`))){let e=i.state[t],n=i.province[t];return(n?`${pack.provinces[n].fullName}, `:``)+pack.states[e].fullName}if(I.isOn(`cultures`)&&i.culture[t]){let e=i.culture[t],n=pack.cultures[e],r=n?.ancestry?.trim(),a=r?`${n.name} (${r})`:n?.name||``;return`${F(`Culture`)}: ${P(a)}`}if(I.isOn(`cells`))return`${F(`Cell`)}: ${t} (${F(`Grid`)}: ${n})`;if(I.isOn(`heightmap`))return`${F(`Height`)}: ${sn(e,pack,grid)}`}var ro=mt(Ua,100);function io(){Hn(),R(`#viewbox`).style(`cursor`,`default`).on(`.drag`,null).on(`click`,fo).on(`contextmenu`,po).on(`touchmove mousemove`,ro),R(I.get(`legend`).getEl()).on(`pointerover`,()=>Bt.readout(N(F(`Drag to change the position`),F(`Click to hide the legend box`)))).on(`pointerout`,()=>Bt.readout(``)).on(`click`,ao).call(Ft().on(`start`,lt)),R(I.get(`scaleBar`).find()).on(`pointerover`,()=>Bt.readout(F(`Units Editor`))).on(`pointerout`,()=>Bt.readout(``)).on(`click`,()=>j.UnitsEditor.open())}function ao(e){let t=et(e)?.dataset.legend;t&&st.hide(t)}var oo={ice:e=>j.IceEditor.open(e),relief:e=>j.ReliefEditor.open(e),goodsCells:()=>j.GoodsEditor.open(),goodsTraffic:()=>j.GoodsEditor.open()},so={emblems:e=>j.EmblemsEditor.open(void 0,void 0,void 0,e),routes:e=>j.RouteEditor.open(e.id),rivers:e=>j.RiverEditor.open(e.id),journeys:(e,t)=>j.JourneyEditor.open(Number(t.id.replace(`journey`,``))),markers:e=>j.MarkersEditor.open(void 0,e),rulers:()=>j.MeasurersEditor.open(),goodsIcons:()=>j.GoodsEditor.open(),goodsBurgs:(e,t)=>j.BurgEconomyOverview.open(Number(t.dataset.id)),lakes:e=>j.LakesEditor.open(e),trade:(e,t)=>j.TradeDetails.open(R(t).datum()),markets:(e,t)=>{e.classList.contains(`pin`)&&j.MarketOverview.open(Number(t.dataset.id))}},co={burgIcons:e=>j.BurgEditor.open(Number(e.dataset.id)),markers:e=>j.MarkersEditor.open(void 0,e),rulers:()=>j.MeasurersEditor.open()};function lo(e){if(e.dataset.layer)return e.dataset.layer;let t=e.parentElement?.dataset.layer,n=e.dataset.group;return t&&I.has(t)&&I.get(t).children.some(e=>e.id===n)&&n?n:``}function uo(e){let t=e,n=t.parentElement,r=n?.parentElement,i=r?.parentElement,a=i?.parentElement;if(!n||!r||!i||!a)return!1;let o=t.closest(`[data-layer=labels] text[data-label-type]`);if(o){let e=Number(o.dataset.id),t=o.dataset.labelType,n=B(`${t}Editor`)?.dataset.entity===`${t}:${e}`;return t===`burg`&&!n?j.BurgEditor.open(e):t===`state`&&!n?j.StateEditor.open(e):j.LabelsEditor.open(t,e),!0}let s=t.closest(`[data-layer=military] > g > g`);if(s)return j.RegimentEditor.open(`#${s.id}`),!0;let c=oo[lo(n)]||so[lo(r)]||co[lo(i)];return c?.(t,n),!!c}function fo(e){e?.target&&!options.map.viewOnly&&uo(e.target)}function po(e){e.shiftKey||options.app.mode||options.map.viewOnly||(e.preventDefault(),j.ContextMenu.open(e))}async function mo(){if(ra(),Nn(),ua(Nt),Er(),kn(),E.restore(),await E.fromIndexedDB(),Mn(options.map.military.units),gs(),Ks(),On(options.map.graph.width,options.map.graph.height),io(),!Nr())try{await Fa()}finally{br()}ma()}async function ho(e){try{let{seed:t,graph:n,width:r,height:i,points:a,jitter:o}=e||{};return E.setGraphSize(r,i),Sr(t),E.randomize(),_e.syncCustom(),n&&(a!==void 0&&(options.map.graph.points=a),o!==void 0&&(options.map.graph.jitter=o),options.map.graph.sampling=n.sampling),await Li.run({graph:n}),Wi.sync(),E.persist(),gs(),Ln(),!0}catch(e){return K.error(e),Bt.clear(),U.message({message:`${F(`An error has occurred on map generation. Please retry.`)}<br>${F(`If error is critical, clear the stored data and try again.`)}
      <p id="errorBox">${ft(e)}</p>`,title:F(`Generation error`),width:`32em`,buttons:[{label:F(`Cleanup data`),onClick:()=>(jt(),!1)},{label:F(`Regenerate`),onClick:()=>{go(`generation error`)}},{label:F(`Ignore`)}]}),!1}}var go=mt(async e=>{let t=typeof e==`string`?e:`user request`;K.warn(`Generate new random map: ${t}`);let n=we(options.generation.graph.density)>1e4;n&&yr(),U.closeAll(`#worldConfigurator, #options3d`,{minimized:!0}),options.app.mode=null,await o.loadAll(),Pn(1e3),Ki();let r=await ho(typeof e==`string`?void 0:e);zt(),await I.loadIcons(),I.drawAll(),r&&Ot(),Yi()&&j.View3d.redraw(),B(`worldConfigurator`)?.offsetParent&&j.WorldConfigurator.open(),Rt(),n&&br(),Bt.clear(),r&&Aa()},250);function _o(e){if(options.app.mode){W(F(`New map cannot be generated when edit mode is active, please exit the mode and retry`),`error`);return}let t=kt.at(-1);(t?(Date.now()-t.registeredAt)/6e4:0)<1?go(e):U.confirm({title:F(`Generate New Map`),message:`${F(`Are you sure you want to generate a new map?`)}<br>${F(`All unsaved changes made to the current map will be lost`)}`,confirm:F(`Generate`),onConfirm:()=>{U.closeAll(),go(e)}})}var vo=`advancedOptions`,yo={default:{label:F(`Default`),sampling:`square`,jitter:Dt},organicHexes:{label:F(`Organic hexes`),sampling:`hexPointy`,jitter:.5},pointyHexBoard:{label:F(`Hex board (pointy)`),sampling:`hexPointy`,jitter:0},flatHexBoard:{label:F(`Hex board (flat)`),sampling:`hexFlat`,jitter:0},squareBoard:{label:F(`Square board`),sampling:`square`,jitter:0},isometricBoard:{label:F(`Isometric board`),sampling:`diamond`,jitter:0}};function bo({sampling:e,jitter:t}){return Object.entries(yo).find(([,n])=>n.sampling===e&&n.jitter===t)?.[0]??`custom`}var X=({label:e,tip:t,control:n,icon:r=``})=>`
  <tr data-tip="${t}">
    <td>${r}</td>
    <td>${e}</td>
    <td>${n}</td>
  </tr>`,xo=(...e)=>`<div class="inline">${e.join(``)}</div>`,So=e=>`<i data-locked="0" id="lock_${e}" class="icon-lock-open"></i>`,Co=(e,t)=>`<slider-input id="${e}" data-option="${e}" ${t}></slider-input>`,wo=(e,t,n=!1)=>`<option value="${e}" ${n?`disabled`:``}>${t}</option>`,To=()=>Object.entries(yo).map(([e,{label:t}])=>wo(e,t)).join(``)+wo(`custom`,F(`Custom`),!0),Eo=()=>[X({label:F(`Map size`),tip:F(`Coordinate extent of the next map, fixed for its life. The Viewport size in Options is only how much of it you see. For full-globe maps use aspect ratio 2:1`),icon:`<i data-tip="${F(`Reset to default`)}" id="restoreDefaultMapSize" class="icon-ccw"></i>`,control:xo(`<input id="mapWidthInput" data-option="mapWidth" type="number" min="240" />`,`<span>x</span>`,`<input id="mapHeightInput" data-option="mapHeight" type="number" min="135" />`)}),X({label:F(`Lattice`),tip:F(`Ready-made sampling and jitter pairs. Regular boards need jitter 0`),control:`<select id="graphPreset" data-option="graphPreset">${To()}</select>`}),X({label:F(`Sampling`),tip:F(`The lattice the map cells are built on. Square with high jitter is the classic natural look`),control:`<select id="sampling" data-option="sampling">${yt.map(e=>wo(e,d[e])).join(``)}</select>`}),X({label:F(`Jitter`),tip:F(`How far cell centers move off the lattice. 0 keeps perfectly regular cells, higher values look more natural`),control:Co(`jitter`,`min="0" max="${Et}" step="0.05"`)}),X({label:F(`Provinces ratio`),tip:F(`Set what share of eligible burgs in each state will become province centers. Higher values create more provinces`),icon:So(`provincesRatio`),control:Co(`provincesRatio`,`min="0" max="100"`)}),X({label:F(`Size variety`),tip:F(`Define how much states and cultures can vary in size. Defines expansionism value`),icon:So(`sizeVariety`),control:Co(`sizeVariety`,`min="0" max="10" step=".1"`)}),X({label:F(`Growth rate`),tip:F(`Set the growth rate of states and cultures. Determines how much land stays neutral`),icon:So(`growthRate`),control:Co(`growthRate`,`min=".1" max="2" step=".1"`)})].join(``),Do=()=>[X({label:F(`Autosave interval`),tip:F(`Set autosave interval in minutes. Set 0 to disable autosave. Map is saved to browser memory`),control:Co(`autosaveInterval`,`min="0" max="60" step="1"`)}),X({label:F(`On load`),tip:F(`Set what Generator should do on load`),control:`
        <select id="onloadBehavior" data-option="onloadBehavior">
          ${wo(`random`,F(`Generate random map`))}
          ${wo(`lastSaved`,F(`Open last saved map`))}
        </select>`}),X({label:F(`Speaker voice`),tip:F(`Select speech synthesis voice to pronounce generated names`),control:xo(`<select id="speakerVoice" data-option="speakerVoice"></select>`,`<span id="speakerTest" data-tip="${F(`Click to test the voice`)}" style="cursor: pointer">🔊</span>`)}),X({label:F(`Emblem shape`),tip:F(`Select emblem shape. Can be changed individually in the Emblem Editor`),control:xo(`<select id="emblemShape" data-option="emblemShape">${jo()}</select>`,`<svg viewBox="0 0 200 210" style="width: 1.5em; height: 1.5em; margin: -0.4em 0.1em; fill: #fff; stroke: #000; stroke-width: 5px"><path id="emblemShapeImage" /></svg>`)})].join(``),Oo={economy:{label:F(`Economy`),tip:F(`The Economy Overview shows every step of the burg's run: what it weighed before making each good, every market it could have bought from with the price at its door, and the goods that could cover each need. Recorded from the next production run, about three times slower`)},battle:{label:F(`Battles`),tip:F(`The battle plan shows what the simulation sees: the grid the troops move on and what each node is to them, the walls and gates, where every battalion is going and what it is at, and the state of the battle`)},temperature:{label:F(`Temperature`),tip:F(`Log sea temperatures by latitude to the console when the climate is generated`)},cloud:{label:F(`Cloud storage`),tip:F(`Log cloud storage responses to the console`)}},ko=()=>fn.map(e=>X({label:Oo[e].label,tip:Oo[e].tip,control:gr(`debug_${e}`,``,`data-debug="${e}"`)})).join(``),Ao=[[F(`Diversiform`),[[`culture`,F(`Culture-specific`)],[`random`,F(`Culture-random`)],[`state`,F(`State-specific`)]]],[F(`Basic`),[[`heater`,F(`Heater`)],[`spanish`,F(`Spanish`)],[`french`,F(`French`)]]],[F(`Regional`),[[`horsehead`,F(`Horsehead`)],[`horsehead2`,F(`Horsehead Edgy`)],[`polish`,F(`Polish`)],[`hessen`,F(`Hessen`)],[`swiss`,F(`Swiss`)]]],[F(`Historical`),[[`boeotian`,F(`Boeotian`)],[`roman`,F(`Roman`)],[`kite`,F(`Kite`)],[`oldFrench`,F(`Old French`)],[`renaissance`,F(`Renaissance`)],[`baroque`,F(`Baroque`)]]],[F(`Specific`),[[`targe`,F(`Targe`)],[`targe2`,`${F(`Targe`)} 2`],[`pavise`,F(`Pavise`)],[`wedged`,F(`Wedged`)],[`embowed`,F(`Embowed`)]]],[F(`Banner`),[[`flag`,F(`Flag`)],[`pennon`,F(`Pennon`)],[`guidon`,F(`Guidon`)],[`banner`,F(`Banner`)],[`dovetail`,F(`Dovetail`)],[`gonfalon`,F(`Gonfalon`)],[`pennant`,F(`Pennant`)]]],[F(`Simple`),[[`round`,F(`Round`)],[`oval`,F(`Oval`)],[`vesicaPiscis`,F(`Vesica Piscis`)],[`square`,F(`Square`)],[`diamond`,F(`Diamond`)],[`hexagon`,F(`Hexagon`)]]],[F(`Fantasy`),[1,2,3,4,5].map(e=>[`fantasy${e}`,`${F(`Fantasy`)} ${e}`])],[F(`Middle Earth`),[[`noldor`,F(`Noldor`)],[`gondor`,F(`Gondor`)],[`easterling`,F(`Easterling`)],[`erebor`,F(`Erebor`)],[`ironHills`,F(`Iron Hills`)],[`urukHai`,F(`UrukHai`)],[`moriaOrc`,F(`Moria Orc`)]]]];function jo(){return Ao.map(([e,t])=>`<optgroup label="${e}">${t.map(([e,t])=>wo(e,t)).join(``)}</optgroup>`).join(``)}function Mo(){let e=vo;return`
    <div id="${e}" class="dialog" style="display: none">
      <style>
        #${e} table { border-collapse: collapse; }
        #${e} th { text-align: left; font-style: italic; padding-top: 0.5em; }
        #${e} td:last-child { width: 13em; }
        #${e} td:last-child > *, #${e} .inline > :is(select, input) { width: 100%; }
        #${e} .inline { display: flex; align-items: center; gap: 0.3em; }
        #${e} slider-input input[type="range"] { flex: 1; }
        #${e} slider-input input[type="number"] { width: 3.5em; }
        #${e} i { cursor: pointer; }
      </style>
      <table>
        <tr><th colspan="3">${F(`Map settings (apply to new maps)`)}</th></tr>
        ${Eo()}
        <tr><th colspan="3">${F(`Interface settings`)}</th></tr>
        ${Do()}
        <tr data-tip="${F(`Diagnostics for checking how the generator works. They may change the view and record more, but never what is saved in the map file`)}"><th colspan="3">${F(`Debugging`)}</th></tr>
        ${ko()}
      </table>
    </div>`}function No(){U.closeAll(`#${vo}, .stable`),U.open(vo,{title:F(`Advanced Options`),width:`auto`,position:{my:`right top`,at:`right-10 top+10`,of:`svg`},buttons:[{label:F(`New Map`),onClick:()=>_o()}],persistent:!0})}var Po={open:No},Fo={quality:{shapeRendering:`geometricPrecision`,stateHalos:!0,viewportRedraw:`continuous`},balance:{shapeRendering:`optimizeSpeed`,stateHalos:!1,viewportRedraw:`continuous`},speed:{shapeRendering:`optimizeSpeed`,stateHalos:!1,viewportRedraw:`settled`}};function Io(e){let t=Object.keys(e);for(let[n,r]of Object.entries(Fo))if(t.every(t=>r[t]===e[t]))return n;return`custom`}var Lo=new Set;function Ro(e){return Lo.add(e),()=>Lo.delete(e)}function zo(e){Object.hasOwn(Fo,e)&&Vo(t=>t.app.performance={...Fo[e]})}function Bo(e,t){Vo(n=>n.app.performance[e]=t)}function Vo(e){E.set(e),Ho();for(let e of Lo)e()}function Ho(){let{shapeRendering:e,stateHalos:t}=options.app.performance;B(`viewbox`)?.setAttribute(`shape-rendering`,e);let n=I.get(`states`).find(document,`statesHalo`);n&&(n.style.display=t?``:`none`,t&&pack.cells&&!n.childElementCount&&I.draw(`states`))}var Uo=`performanceSettings`,Wo=Fo.balance,Go=[{key:`shapeRendering`,label:F(`Shape rendering`),tip:F(`SVG shape-rendering hint for the map. Crisp edges drops anti-aliasing. Chromium-based browsers rasterize on the GPU and ignore the hint for speed purposes, so it makes no difference there`),choices:[{value:`geometricPrecision`,label:F(`Geometric precision`)},{value:`auto`,label:F(`Auto`)},{value:`optimizeSpeed`,label:F(`Optimize speed`)},{value:`crispEdges`,label:F(`Crisp edges`)}]},{key:`stateHalos`,label:F(`State halos`),tip:F(`Blurred glow along state borders. It is an SVG blur filter, which is costly on big maps`),choices:[{value:`true`,label:F(`Shown`)},{value:`false`,label:F(`Hidden`)}]},{key:`viewportRedraw`,label:F(`Redraw on zoom`),tip:F(`When labels, icons and relief are redrawn and text re-sized during a zoom or pan. 'After zoom' does it once per gesture: faster on big maps, but new content appears all at once`),choices:[{value:`continuous`,label:F(`While zooming`)},{value:`settled`,label:F(`After zoom`)}]}],Ko={quality:F(`Quality`),balance:F(`Balance`,{context:`preset`}),speed:F(`Speed`),custom:F(`Custom`)};function qo(){U.closeAll(`#${Uo}, .stable`),Jo();let e=Ro(Xo);U.open(Uo,{title:F(`Performance Settings`),position:{my:`right top`,at:`right-10 top+10`,of:`svg`},onClose:()=>{e(),U.destroy(Uo)}})}function Jo(){U.destroy(Uo),V(`dialogs`).insertAdjacentHTML(`beforeend`,Qo());for(let{key:e}of Go){let t=V(`${Uo}_${e}`);t.addEventListener(`change`,()=>Yo(e,t.value)),V(`${Uo}_${e}Reset`).addEventListener(`click`,()=>Yo(e,String(Wo[e])))}}function Yo(e,t){e===`stateHalos`?Bo(e,t===`true`):Bo(e,t)}function Xo(){let e=options.app.performance;for(let{key:t}of Go)V(`${Uo}_${t}`).value=String(e[t]);V(`${Uo}Preset`).textContent=Zo()}var Zo=()=>Ko[Io(options.app.performance)];function Qo(){let e=options.app.performance,t=Go.map(({key:t,label:n,tip:r,choices:i})=>{let a=String(e[t]);return`
      <tr data-tip="${r}">
        <td>${n}</td>
        <td><select id="${Uo}_${t}" style="width: 100%">${i.map(e=>`<option value="${e.value}" ${e.value===a?`selected`:``}>${e.label}</option>`).join(``)}</select></td>
        <td>
          <button id="${Uo}_${t}Reset" data-tip="${F(`Reset to the Balance preset value`)}"
            style="font-size: .85em; padding: 1px 5px; margin-left: .3em">↺</button>
        </td>
      </tr>`}).join(``);return`
    <div id="${Uo}" class="dialog" style="display: none">
      <p data-tip="${F(`The preset on the Options tab these settings amount to`)}" style="margin: 0 0 .5em">
        ${F(`Preset`)}: <b id="${Uo}Preset">${Zo()}</b>
      </p>
      <table style="border-collapse: collapse; width: 100%">
        <tbody>${t}</tbody>
      </table>
    </div>`}var $o={open:qo},es={"africa-centric":{id:0,name:F(`Africa Centric`)},arabia:{id:1,name:F(`Arabia`)},atlantics:{id:2,name:F(`Atlantics`)},britain:{id:3,name:F(`Britain`)},caribbean:{id:4,name:F(`Caribbean`)},"east-asia":{id:5,name:F(`East Asia`)},eurasia:{id:6,name:F(`Eurasia`)},europe:{id:7,name:F(`Europe`)},"europe-accented":{id:8,name:F(`Europe Accented`)},"europe-and-central-asia":{id:9,name:F(`Europe and Central Asia`)},"europe-central":{id:10,name:F(`Europe Central`)},"europe-north":{id:11,name:F(`Europe North`)},greenland:{id:12,name:F(`Greenland`)},hellenica:{id:13,name:F(`Hellenica`)},iceland:{id:14,name:F(`Iceland`)},"indian-ocean":{id:15,name:F(`Indian Ocean`)},"mediterranean-sea":{id:16,name:F(`Mediterranean Sea`)},"middle-east":{id:17,name:F(`Middle East`)},"north-america":{id:18,name:F(`North America`)},"us-centric":{id:19,name:F(`US-centric`)},"us-mainland":{id:20,name:F(`US Mainland`)},world:{id:21,name:F(`World`,{context:`heightmap`})},"world-from-pacific":{id:22,name:F(`World from Pacific`)}},ts=F(`Click to lock the option and always use the current value on new map generation`),ns=F(`Click to unlock the option and allow it to be randomized on new map generation`),rs=e=>e.dataset.ids?e.dataset.ids.split(`,`):[e.id.slice(5)];function is(e,t){for(let n of e.querySelectorAll(`[data-locked]`)){let e=rs(n);n.addEventListener(`click`,()=>{let r=n.className!==`icon-lock`;for(let n of e)r?A.set(n,t(n)):A.clear(n)})}as()}function as(){let e=A.all();for(let t of document.querySelectorAll(`[data-locked]`)){let n=rs(t).some(t=>Object.hasOwn(e,t));t.dataset.locked=n?`1`:`0`,t.className=n?`icon-lock`:`icon-lock-open`,t.dataset.tip=n?ns:ts}}A.subscribe(as);var os={mapWidth:{read:e=>e.generation.graph.width,update:ws,pin:`mapWidth`,event:`change`},mapHeight:{read:e=>e.generation.graph.height,update:ws,pin:`mapHeight`,event:`change`},seed:{read:e=>e.map.seed,update:Cr,event:`change`},graphPreset:{read:e=>bo(e.generation.graph),update:Es},sampling:Z({read:e=>e.generation.graph.sampling,write:(e,t)=>e.generation.graph.sampling=t,parse:e=>e,effect:()=>hs(`graphPreset`)}),jitter:Z({read:e=>e.generation.graph.jitter,write:(e,t)=>e.generation.graph.jitter=t,parse:Number,effect:()=>hs(`graphPreset`)}),points:Z({read:e=>e.generation.graph.density,write:(e,t)=>e.generation.graph.density=t,parse:Number,pin:`points`,effect:ys}),template:Z({read:e=>e.generation.template,write:(e,t)=>e.generation.template=t,parse:String,pin:`template`}),resolveDepressionsSteps:Z({read:e=>e.generation.resolveDepressionsSteps,write:(e,t)=>e.generation.resolveDepressionsSteps=t,parse:Number,pin:`resolveDepressionsSteps`}),lakeElevationLimit:Z({read:e=>e.generation.lakeElevationLimit,write:(e,t)=>e.generation.lakeElevationLimit=t,parse:Number,pin:`lakeElevationLimit`,effect:()=>options.app.mode===`heightmap`&&j.HeightmapEditor.redrawDrainage()}),cultures:Z({read:e=>e.generation.cultures.limit,write:(e,t)=>e.generation.cultures.limit=t,parse:Number,pin:`cultures`,effect:bs}),culturesSet:Z({read:e=>e.generation.cultures.set,write:(e,t)=>{e.generation.cultures.set=t,E.capCultures()},parse:String,pin:`culturesSet`,effect:bs}),namesMode:Z({read:e=>e.map.names.mode,write:(e,t)=>e.map.names.mode=t,parse:e=>e}),statesNumber:Z({read:e=>e.generation.states.limit,write:(e,t)=>e.generation.states.limit=t,parse:Number,pin:`statesNumber`}),provincesRatio:Z({read:e=>e.generation.provinces.ratio,write:(e,t)=>e.generation.provinces.ratio=t,parse:Number,pin:`provincesRatio`}),religionsNumber:Z({read:e=>e.generation.religions.limit,write:(e,t)=>e.generation.religions.limit=t,parse:Number,pin:`religionsNumber`}),manors:Z({read:e=>e.generation.burgs.limit,write:(e,t)=>e.generation.burgs.limit=t,parse:Number,pin:`manors`,effect:vs}),sizeVariety:Z({read:e=>e.generation.states.sizeVariety,write:(e,t)=>e.generation.states.sizeVariety=e.generation.cultures.sizeVariety=t,parse:Number,pin:`sizeVariety`}),growthRate:Z({read:e=>e.generation.states.growthRate,write:(e,t)=>e.generation.states.growthRate=e.generation.cultures.growthRate=t,parse:Number,pin:`growthRate`}),uiSize:Z({read:e=>e.app.ui.size,write:(e,t)=>e.app.ui.size=t,parse:Number,effect:ks,event:`change`}),tooltipSize:Z({read:e=>e.app.ui.tooltipSize,write:(e,t)=>e.app.ui.tooltipSize=t,parse:Number,effect:js}),azgaarAssistant:Z({read:e=>e.app.ui.assistant,write:(e,t)=>e.app.ui.assistant=t,parse:e=>e===`hide`?`hide`:`show`,effect:e=>Sa(e===`show`)}),speakerVoice:Z({read:e=>e.app.ui.speakerVoice||null,write:(e,t)=>e.app.ui.speakerVoice=t,parse:String}),emblemShape:Z({read:e=>e.app.emblems.shape,write:(e,t)=>e.app.emblems.shape=t,parse:String,effect:Os}),performancePreset:{read:e=>Io(e.app.performance),update:zo},onloadBehavior:Z({read:e=>e.app.onLoad,write:(e,t)=>e.app.onLoad=t,parse:e=>e===`lastSaved`?`lastSaved`:`random`}),autosaveInterval:Z({read:e=>e.app.autosave.interval,write:(e,t)=>e.app.autosave.interval=t,parse:Number}),viewportWidth:{read:()=>Dn.width,update:Ls,event:`change`},viewportHeight:{read:()=>Dn.height,update:Ls,event:`change`},zoomExtentMin:{read:e=>e.app.zoomExtent.min,update:Is,event:`change`},zoomExtentMax:{read:e=>e.app.zoomExtent.max,update:Is,event:`change`},themeHue:{read:e=>z(e.app.ui.themeColor).h,update:Ps},themeColor:{read:e=>e.app.ui.themeColor,update:e=>Ms(e,options.app.ui.transparency)},transparency:{read:e=>e.app.ui.transparency,update:e=>Ms(options.app.ui.themeColor,+e)}};function Z(e){let{read:t,write:n,parse:r,pin:i,effect:a,event:o}=e;return{read:t,pin:i,event:o,update(e){let t=r(e);E.set(e=>n(e,t)),i&&A.set(i,t),a?.(t)}}}var ss=new Intl.Collator,cs=Object.entries(Ve).sort(([e,t],[n,r])=>e===`en`?-1:n===`en`?1:ss.compare(t,r)),ls=`
  <p data-tip="${F(`Settings for the next map. Generate a new map to apply them`)}">
    ${F(`Map settings (apply to new maps)`)}:
  </p>
  <table>
    <tr
      data-tip="${F(`Map seed number. Press 'Enter' to apply. A seed reproduces the same map only if the map size and the settings are the same`)}"
    >
      <td>
        <i
          data-tip="${F(`Show seed history to apply a previous seed`)}"
          id="optionsMapHistory"
          class="icon-hourglass-1"
        ></i>
      </td>
      <td>${F(`Map seed`)}</td>
      <td>
        <input id="seedInput" data-option="seed" class="long" type="number" min="1" max="999999999" step="1" />
      </td>
      <td>
        <i
          data-tip="${F(`Copy map seed as URL. It will produce the same map only if options are default or the same`)}"
          id="optionsCopySeed"
          class="icon-docs"
        ></i>
      </td>
    </tr>
    <tr
      data-tip="${F(`Set number of points to be used for graph generation. Highly affects performance. 10K is the only recommended value`)}"
    >
      <td>
        <i data-locked="0" id="lock_points" class="icon-lock-open"></i>
      </td>
      <td>${F(`Points number`)}</td>
      <td>
        <input
          id="pointsInput"
          data-option="points"
          type="range"
          min="1"
          max="13"
          value="4"
          data-cells="10000"
        />
      </td>
      <td>
        <output id="pointsOutputFormatted" data-option-output="points" style="color: #053305">10K</output>
      </td>
    </tr>
    <tr data-tip="${F(`Select template or precreated heightmap to be used on generation`)}">
      <td>
        <i data-locked="0" id="lock_template" class="icon-lock-open"></i>
      </td>
      <td>${F(`Heightmap`)}</td>
      <td id="templateInputContainer" class="pointer">
        <select id="templateInput" data-option="template" style="pointer-events: none"></select>
      </td>
      <td></td>
    </tr>
    <tr data-tip="${F(`Define how many Cultures should be generated`)}">
      <td>
        <i data-locked="0" id="lock_cultures" class="icon-lock-open"></i>
      </td>
      <td>${F(`Cultures number`)}</td>
      <td>
        <input id="culturesInput" data-option="cultures" type="range" min="1" />
      </td>
      <td>
        <input id="culturesOutput" data-option="cultures" type="number" min="1" />
      </td>
    </tr>
    <tr data-tip="${F(`Select a set of cultures to be used for names and cultures generation`)}">
      <td>
        <i data-locked="0" id="lock_culturesSet" class="icon-lock-open"></i>
      </td>
      <td>${F(`Cultures set`)}</td>
      <td>
        <select id="culturesSet" data-option="culturesSet">
          <option value="world" data-max="32" selected>${F(`All-world`)}</option>
          <option value="european" data-max="21">${F(`European`)}</option>
          <option value="oriental" data-max="17">${F(`Oriental`)}</option>
          <option value="english" data-max="10">${F(`English`)}</option>
          <option value="antique" data-max="10">${F(`Antique`)}</option>
          <option value="highFantasy" data-max="20">${F(`High Fantasy`)}</option>
          <option value="darkFantasy" data-max="18">${F(`Dark Fantasy`)}</option>
          <option value="random" data-max="100">${F(`Random`)}</option>
        </select>
      </td>
      <td></td>
    </tr>
    <tr data-tip="${F(`How places are named: with meanings, or plain names generated or picked from the name base lists`)}">
      <td></td>
      <td>${F(`Names`)}</td>
      <td>
        <select id="namesMode" data-option="namesMode">
          <option value="semantic">${F(`Semantic`)}</option>
          <option value="chain">${F(`Generated`)}</option>
          <option value="pick">${F(`Picked`)}</option>
        </select>
      </td>
      <td></td>
    </tr>
    <tr data-tip="${F(`Define how many states and capitals should be generated`)}">
      <td>
        <i data-locked="0" id="lock_statesNumber" class="icon-lock-open"></i>
      </td>
      <td>${F(`States number`)}</td>
      <td colspan="2">
        <slider-input id="statesNumber" data-option="statesNumber" min="0" max="100"></slider-input>
      </td>
    </tr>
    <tr data-tip="${F(`Define a number of non-capital settlements to be placed (if enough suitable land exists)`)}">
      <td>
        <i data-locked="0" id="lock_manors" class="icon-lock-open"></i>
      </td>
      <td>${F(`Number of burgs`)}</td>
      <td>
        <input id="manorsInput" data-option="manors" type="range" min="0" max="1000" step="1" value="1000" />
      </td>
      <td>
        <output id="manorsOutput" data-option-output="manors" value="auto"></output>
      </td>
    </tr>
    <tr
      data-tip="${F(`Define how many organized religions and cults should be generated. Cultures will have their own folk religions in any case`)}"
    >
      <td>
        <i data-locked="0" id="lock_religionsNumber" class="icon-lock-open"></i>
      </td>
      <td>${F(`Religions number`)}</td>
      <td colspan="2">
        <slider-input
          id="religionsNumber"
          data-option="religionsNumber"
          min="0"
          max="50"
          step="1"
        ></slider-input>
      </td>
    </tr>
  </table>
  <p data-tip="${F(`Interface preferences saved in this browser. Changes apply immediately`)}">
    ${F(`Interface settings`)}:
  </p>
  <table>
    <tr data-tip="${F(`Select the interface language. It applies after a reload`)}">
      <td></td>
      <td>${F(`Language`)}</td>
      <td>
        <select id="interfaceLanguage">
          ${cs.map(([e,t])=>`<option value="${e}" ${e===Ge.language?`selected`:``}>${t}</option>`).join(``)}
        </select>
      </td>
      <td></td>
    </tr>
    <tr
      data-tip="${F(`Set user interface size. Please note browser zoom also affects interface size (Ctrl + or Ctrl - to change)`)}"
    >
      <td></td>
      <td>${F(`Interface size`)}</td>
      <td colspan="2">
        <slider-input id="uiSize" data-option="uiSize" min=".6" max="3" step=".1"></slider-input>
      </td>
    </tr>
    <tr data-tip="${F(`Set tooltip size`)}">
      <td></td>
      <td>${F(`Tooltip size`)}</td>
      <td colspan="2">
        <slider-input id="tooltipSize" data-option="tooltipSize" min="1" max="32" value="14"></slider-input>
      </td>
    </tr>
    <tr data-tip="${F(`Set theme hue for dialogs and tool windows`)}">
      <td>
        <i data-tip="${F(`Reset to default`)}" id="themeColorRestore" class="icon-ccw"></i>
      </td>
      <td>${F(`Theme color`)}</td>
      <td>
        <input id="themeHueInput" data-option="themeHue" type="range" min="0" max="359" />
      </td>
      <td>
        <input id="themeColorInput" data-option="themeColor" type="color" />
      </td>
    </tr>
    <tr data-tip="${F(`Set dialog and tool windows transparency`)}">
      <td></td>
      <td>${F(`Transparency`)}</td>
      <td colspan="2">
        <slider-input id="transparencyInput" data-option="transparency" min="0" max="100"></slider-input>
      </td>
    </tr>
    <tr data-tip="${F(`Rendering preset: visual quality traded for speed. Pick 'Speed' if the map feels slow`)}">
      <td></td>
      <td>${F(`Performance`)}</td>
      <td>
        <select id="performancePreset" data-option="performancePreset">
          <option value="quality">${F(`Quality`)}</option>
          <option value="balance" selected>${F(`Balance`,{context:`preset`})}</option>
          <option value="speed">${F(`Speed`)}</option>
          <option value="custom" disabled hidden>${F(`Custom`)}</option>
        </select>
      </td>
      <td>
        <i data-tip="${F(`Open the performance settings`)}" id="openPerformanceSettings" class="icon-cog"></i>
      </td>
    </tr>
    <tr data-tip="${F(`Toggle Azgaar Assistant (help bubble on the bottom right corner)`)}">
      <td></td>
      <td>${F(`Azgaar Assistant`)}</td>
      <td>
        <select id="azgaarAssistant" data-option="azgaarAssistant">
          <option value="show" selected>${F(`Show`)}</option>
          <option value="hide">${F(`Hide`)}</option>
        </select>
      </td>
    </tr>
    <tr
      data-tip="${F(`Size of the map window on screen. Independent of the map size: it is how much of the map you see at once. Set by hand it is remembered, until you fit it back to the window`)}"
    >
      <td>
        <i data-tip="${F(`Fit the viewport to the browser window`)}" id="viewportFit" class="icon-ccw"></i>
      </td>
      <td>${F(`Viewport size`)}</td>
      <td>
        <input id="viewportWidth" data-option="viewportWidth" class="paired" type="number" min="100" />
        <span>x</span>
        <input id="viewportHeight" data-option="viewportHeight" class="paired" type="number" min="100" />
        <span>px</span>
      </td>
      <td></td>
    </tr>
    <tr data-tip="${F(`Set minimum and maximum possible zoom level`)}">
      <td>
        <i data-tip="${F(`Reset to default`)}" id="zoomExtentDefault" class="icon-ccw"></i>
      </td>
      <td>${F(`Zoom extent`)}</td>
      <td>
        <span data-tip="${F(`Minimum possible zoom level (should be > 0)`)}">${F(`min`)}</span>
        <input
          data-tip="${F(`Minimum possible zoom level (should be > 0)`)}"
          id="zoomExtentMin" data-option="zoomExtentMin"
          class="paired"
          type="number"
          min=".2"
          step=".1"
          max="20"
          value="1"
        />
        <span data-tip="${F(`Maximum possible zoom level (should be > 1)`)}">${F(`max`)}</span>
        <input
          data-tip="${F(`Maximum possible zoom level (should be > 1)`)}"
          id="zoomExtentMax" data-option="zoomExtentMax"
          class="paired"
          type="number"
          min="1"
          max="50"
          value="20"
        />
      </td>
      <td>
        <i
          data-tip="${F(`Allow dragging the map beyond the canvas borders`)}"
          id="translateExtent"
          data-on="0"
          class="icon-hand-paper-o"
        ></i>
      </td>
    </tr>
  </table>
  <p data-tip="${F(`Open the map configurators or reset all options`)}">${F(`Configure`)}:</p>
  <div class="optionsActions">
    <button
      id="configureWorld"
      data-tip="${F(`Open the World Configurator to set the map position on the globe and the world climate`)}"
    >
      ${F(`Climate`)}
    </button>
    <button
      id="setupLore"
      data-tip="${F(`Click to name the map, date its calendar and describe the world`)}"
    >
      ${F(`Lore`)}
    </button>
    <button
      id="openAdvancedOptions"
      data-tip="${F(`Open advanced options: settings for experienced users`)}"
    >
      ${F(`Advanced`)}
    </button>
    <button
      id="optionsReset"
      data-tip="${F(`Click to restore default options and reload the page`)}"
    >
      ${F(`Reset`)}
    </button>
  </div>
`,us=new WeakMap;V(`optionsContent`).innerHTML=ls,V(`dialogs`).insertAdjacentHTML(`beforeend`,Mo()),ds(),Hs(),Ro(()=>hs(`performancePreset`));function ds(){for(let e of[V(`options`),V(vo)])e.addEventListener(`input`,Cs),e.addEventListener(`change`,Cs);V(`interfaceLanguage`).addEventListener(`change`,e=>Ws(e.target));let e=e=>{let t=e.target;t.id===`restoreDefaultMapSize`?Ts():t.id===`configureWorld`?j.WorldConfigurator.open():t.id===`setupLore`?j.LoreEditor.open():t.id===`optionsMapHistory`?wr():t.id===`optionsCopySeed`?za():t.id===`templateInputContainer`?j.HeightmapSelection.open():t.id===`viewportFit`?Rs():t.id===`zoomExtentDefault`?zs():t.id===`translateExtent`?Vs(t):t.id===`openPerformanceSettings`?$o.open():t.id===`speakerTest`?Us():t.id===`themeColorRestore`?Ns():t.id===`openAdvancedOptions`?Po.open():t.id===`optionsReset`&&Pt()};V(`optionsContent`).addEventListener(`click`,e),V(vo).addEventListener(`click`,e),V(vo).addEventListener(`change`,fs)}function fs(e){if(!e.target.dataset.debug)return;let t=fn.filter(e=>B(`debug_${e}`)?.checked);E.set(e=>e.app.debug=t),E.persist(),K.setDebug(t)}function ps(){for(let e of fn){let t=B(`debug_${e}`);t&&(t.checked=options.app.debug.includes(e))}}function ms(e){return document.querySelectorAll(`:is(#options, #${vo}) [data-option="${e}"]`)}function Q(e){let t=ms(e)[0];if(!t)throw Error(`Missing option control: ${e}`);return t}function hs(e,t){let n=os[e].read(options);if(n!==null)for(let r of ms(e))r!==t&&(r.value=String(n),us.delete(r))}function gs(){let e=ms(`template`)[0],t=options.generation.template;e&&t&&gt(e,t,Ee[t]?.name||es[t]?.name||t);for(let e of Object.keys(os))hs(e);vs(),ys(),bs(),xs(),_s(),ps()}function _s(){let e=!!options.map.viewOnly;document.body.classList.toggle(`view-only`,e),e&&B(`layersTab`)?.click();let t=B(`saveButton`);t&&(t.disabled=e,t.dataset.tip=F(e?`The map is in view-only mode and cannot be saved`:`Save fully-functional map file`))}function vs(){let e=V(`options`).querySelector(`[data-option-output="manors"]`);e&&(e.value=Le()?F(`Auto`):String(options.generation.burgs.limit))}function ys(){let{density:e}=options.generation.graph,t=we(e),n=ms(`points`)[0];n&&(n.value=String(e),n.dataset.cells=String(t));let r=V(`options`).querySelector(`[data-option-output="points"]`);r&&(r.value=`${t/1e3}K`,r.style.color=fe(t))}function bs(){let e=String(Oe[options.generation.cultures.set]?.max??0);for(let t of ms(`cultures`))t.max=e,t.value=String(options.generation.cultures.limit)}function xs(){let e=V(`options`).querySelector(`[data-option="pngResolution"]`);e&&(e.value=String(options.app.export.pngResolution))}function Ss(e){return Object.values(os).find(t=>t.pin===e)?.read(options)??void 0}function Cs(e){let t=e.target,n=t.dataset.option;if(!n||!Object.hasOwn(os,n))return;let r=os[n];(r.event!==`change`||e.type===`change`)&&((e.type!==`change`||us.get(t)!==t.value)&&(r.update(t.value),hs(n,t)),e.type===`input`?us.set(t,t.value):(us.delete(t),E.persist()))}function ws(){let e=e=>{let t=Q(e),n=Math.max(+t.value||0,+t.min||1);return t.value=String(n),n},t=e(`mapWidth`),n=e(`mapHeight`);if(E.set(e=>{e.generation.graph.width=t,e.generation.graph.height=n}),A.set(`mapWidth`,t),A.set(`mapHeight`,n),options.generation.graph.width>window.innerWidth||options.generation.graph.height>window.innerHeight){let e=`${window.innerWidth} x ${window.innerHeight}`;W(F(`Map size is larger than the window ({{size}}). It can affect performance`,{size:e}),`warn`)}}function Ts(){E.set(e=>{e.generation.graph.width=window.innerWidth,e.generation.graph.height=window.innerHeight}),A.clear(`mapWidth`),A.clear(`mapHeight`),gs()}function Es(e){let t=yo[e];t&&(E.set(e=>Object.assign(e.generation.graph,{sampling:t.sampling,jitter:t.jitter})),hs(`sampling`),hs(`jitter`))}function Ds(e){E.set(t=>t.generation.graph.density=e),ys()}function Os(e){De.setShape(e);let t=V(`emblemShapeImage`),{shieldPaths:n}=rt,r=n[e];r?t.setAttribute(`d`,r):t.removeAttribute(`d`);let i=[`culture`,`state`,`random`].includes(e)?null:e;if(e===`random`)for(let e of pack.cultures)e.removed||(e.shield=se.getRandomShield());for(let e of pack.states){if(!e.i||e.removed||!e.coa||`icon`in e.coa)continue;let t=i||De.getShield(e.culture??0);t!==e.coa.shield&&(e.coa.shield=t,rt.trigger(`stateCOA${e.i}`,e.coa))}for(let e of pack.provinces){if(!e.i||e.removed||!e.coa||`icon`in e.coa)continue;let t=i||De.getShield(pack.cells.culture[e.center]??0,e.state);t!==e.coa.shield&&(e.coa.shield=t,rt.trigger(`provinceCOA${e.i}`,e.coa))}for(let e of pack.burgs){if(!e.i||e.removed||!e.coa||`icon`in e.coa)continue;let t=i||De.getShield(e.culture??0,e.state);t!==e.coa.shield&&(e.coa.shield=t,rt.trigger(`burgCOA${e.i}`,e.coa))}}function ks(e){if(Number.isNaN(e)||e<.5)return;let t=Math.min(e,As());Q(`uiSize`).value=String(t),document.body.style.fontSize=`${M(t*10,2)}px`,V(`options`).style.width=`${t*300}px`}var As=()=>M(Math.min(window.innerHeight/465,window.innerWidth/302),1);function js(e){document.documentElement.style.setProperty(`--tooltip-size`,`${e}px`)}function Ms(e,t){E.set(n=>{n.app.ui.themeColor=e,n.app.ui.transparency=t}),Fs(e,t)}function Ns(){Ms(Ae,options.app.ui.transparency)}function Ps(e){let{s:t,l:n}=z(options.app.ui.themeColor);Ms(z(+e,t,n).hex(),options.app.ui.transparency)}function Fs(e,t){Q(`transparency`).value=String(t);let n=(100-t)/100,r=Math.min(n+.3,1),{h:i,s:a,l:o}=z(e);Q(`themeColor`).value=e,Q(`themeHue`).value=String(i);let s=[[`--bg-opacity`,String(n)],[`--bg-main`,z(i,a,o,n).toString()],[`--bg-lighter`,z(i,a,o+.02,n).toString()],[`--bg-light`,z(i,a-.02,o+.06,n).toString()],[`--light-solid`,z(i,a+.01,o+.05,1).toString()],[`--dark-solid`,z(i,a,o-.2,1).toString()],[`--header`,z(i,a,o-.03,r).toString()],[`--header-active`,z(i,a,o-.09,r).toString()],[`--bg-disabled`,z(i,a-.04,o+.09).toString()],[`--bg-dialogs`,z(0,0,.98,n).toString()]];for(let[e,t]of s)document.documentElement.style.setProperty(e,t)}function Is(e){let t=Q(`zoomExtentMin`),n=Q(`zoomExtentMax`);+t.value>+n.value&&([t.value,n.value]=[n.value,t.value]),Bs(Math.max(+t.value,.01),Math.min(+n.value,200)),q(qe(+e,.01,200))}function Ls(){let e=+Q(`viewportWidth`).value,t=+Q(`viewportHeight`).value;e>0&&t>0&&(It(e,t),E.set(e=>e.app.viewport={width:Dn.width,height:Dn.height}))}function Rs(){E.set(e=>e.app.viewport=null),Rt()}function zs(){E.set(e=>e.app.zoomExtent.max=E.getDefaultOptions().app.zoomExtent.max),Q(`zoomExtentMax`).value=String(options.app.zoomExtent.max),Lt(),q(options.app.zoomExtent.min)}function Bs(e,t){E.set(n=>n.app.zoomExtent={min:e,max:t}),Q(`zoomExtentMin`).value=String(e),Q(`zoomExtentMax`).value=String(t),In(e,t),Vn()}function Vs(e){let t=!+(e.dataset.on??0);e.dataset.on=String(+t);let{width:n,height:r}=options.map.graph;t?Fn(-n/2,-r/2,n*1.5,r*1.5):Fn(0,0,n,r)}function Hs(){let e=0,t=Q(`speakerVoice`),n=setInterval(()=>{let r=speechSynthesis.getVoices();if(r.length){clearInterval(n);for(let[e,n]of r.entries())t.options.add(new Option(n.name,String(e)));t.value=options.app.ui.speakerVoice||String(r.findIndex(e=>e.lang===`en-US`))}else{if(++e<10)return;clearInterval(n),t.options.length||t.options.add(new Option(F(`No voices available`),``))}},1e3)}function Us(){let e=new SpeechSynthesisUtterance(F(`The quick brown fox jumps over the lazy dog`)),t=speechSynthesis.getVoices();t.length&&(e.voice=t[Number(options.app.ui.speakerVoice)]??e.voice),speechSynthesis.speak(e)}function Ws(e){let t=e.value;We(t)&&(E.set(e=>e.app.language=t),E.persist(),t!==Ge.language&&U.confirm({title:F(`Change language`),message:N(F(`The interface switches to {{language}} after a reload`,{language:Ve[t]}),F(`If you have unsaved changes, save the map first`)),confirm:F(`Reload`),cancel:F(`Not now`),onConfirm:()=>{window.onbeforeunload=null,location.reload()}}))}var Gs=()=>qe(M(window.innerWidth/1280,1),1,As());function Ks(){let e=options.generation.template;if(e){let t=Ee[e]?.name||es[e]?.name||e;gt(Q(`template`),e,t)}is(V(`options`),Ss),is(V(vo),Ss);let{ui:t,emblems:n}=options.app;De.setShape(n.shape),js(t.tooltipSize),Q(`uiSize`).setAttribute(`max`,String(As())),ks(t.size??Gs()),Fs(t.themeColor,t.transparency),Ho(),Lt()}var qs={discord:L(`https://discordapp.com/invite/X7E84HU`,`Discord`),reddit:L(`https://www.reddit.com/r/FantasyMapGenerator`,`Reddit`),patreon:L(`https://www.patreon.com/azgaar`,`Patreon`)},Js={armoria:L(`https://armoria.azgaarsfmg.com/`,`Armoria`),deorum:L(`https://deorum.vercel.app`,`Deorum`)},Ys=`https://github.com/Azgaar/Fantasy-Map-Generator/wiki`,Xs={quickStart:L(`${Ys}/Quick-Start-Tutorial`,F(`Quick start tutorial`)),qaa:L(`${Ys}/Q&A`,F(`Q&A page`)),video:L(`https://youtube.com/playlist?list=PLtgiuDC8iVR2gIG8zMTRn7T_L0arl9h1C`,F(`Video tutorial`))},Zs=[L(`https://github.com/Azgaar/Fantasy-Map-Generator`,F(`GitHub repository`)),L(`https://github.com/Azgaar/Fantasy-Map-Generator/blob/master/LICENSE`,F(`License`)),L(`${Ys}/Changelog`,F(`Changelog`)),L(`${Ys}/Hotkeys`,F(`Hotkeys`)),L(`https://trello.com/b/7x832DG4/fantasy-map-generator`,F(`Devboard`)),`<a href="mailto:azgaar.fmg@yandex.by" target="_blank">${F(`Contact Azgaar`)}</a>`];function Qs(){return`${F(`Fantasy Map Generator (FMG) is a free open-source application. It means that you own all created maps and can use them as you wish.`)}

    <p>
      ${F(`The development is community-backed, you can donate on {{- patreon}}. You can also help creating overviews, tutorials and spreding the word about the Generator.`,{patreon:qs.patreon})}
    </p>

    <p>
      ${F(`The best way to get help is to contact the community on {{- discord}} and {{- reddit}}. Before asking questions, please check out the {{- quickStart}}, the {{- qaa}}, and {{- video}}.`,{...qs,...Xs})}
    </p>

    <ul style="columns:2">${Zs.map(e=>`<li>${e}</li>`).join(``)}</ul>

    <p>${F(`Check out our other projects`)}:
      <ul>
        <li>${F(`{{- armoria}}: a tool for creating heraldic coats of arms`,{armoria:Js.armoria})}</li>
        <li>${F(`{{- deorum}}: a vast gallery of customizable fantasy characters`,{deorum:Js.deorum})}</li>
      </ul>
    </p>`}function $s(){U.message({message:Qs(),title:document.title,width:`28em`})}var ec=`
  <div id="exportMapData" style="display: none" class="dialog">
    <div style="margin-bottom: 0.3em; font-weight: bold">${F(`Download image`)}</div>
    <div>
      <button data-action="svg" data-tip="${F(`Download the map as vector image (open directly in browser or Inkscape)`)}">.svg</button>
      <button data-action="png" data-tip="${F(`Download visible part of the map as .png (lossless compressed)`)}">.png</button>
      <button data-action="jpeg" data-tip="${F(`Download visible part of the map as .jpeg (lossy compressed) image`)}">.jpeg</button>
      <button data-action="tiles" data-tip="${F(`Split map into smaller png tiles and download as zip archive`)}">${F(`tiles`)}</button>
      <span data-tip="${F(`Check to not allow system to automatically hide labels`)}">
        ${gr(`showLabels`,F(`Show all labels`))}
      </span>
    </div>
    <div
      data-tip="${F(`Define scale of a saved png/jpeg image (e.g. 5x). Saving big images is slow and may cause a browser crash!`)}"
      style="margin-bottom: 0.3em"
    >
      ${F(`PNG / JPEG scale`)}:
      <input id="pngResolutionInput" data-stored="pngResolution" type="range" min="1" max="8" value="1" style="width: 10em" />
      <input id="pngResolutionOutput" data-stored="pngResolution" type="number" min="1" max="8" value="1" />
    </div>
    <p>${F(`Generator uses pop-up window to download files. Please ensure your browser does not block popups.`)}</p>
    <div style="margin: 1em 0 0.3em; font-weight: bold">${F(`Export to GeoJSON`)}</div>
    <div>
      <button data-action="geojsonCells" data-tip="${F(`Export to GeoJSON`)}">${F(`Cells`)}</button>
      <button data-action="geojsonRoutes" data-tip="${F(`Export to GeoJSON`)}">${F(`Routes`)}</button>
      <button data-action="geojsonRivers" data-tip="${F(`Export to GeoJSON`)}">${F(`Rivers`)}</button>
      <button data-action="geojsonMarkers" data-tip="${F(`Export to GeoJSON`)}">${F(`Markers`)}</button>
      <button data-action="geojsonZones" data-tip="${F(`Export to GeoJSON`)}">${F(`Zones`)}</button>
    </div>
    <p>
      ${N(F(`GeoJSON format is used in GIS tools such as QGIS.`),F(`Check out {{- wiki}} for guidance.`,{wiki:L(`https://github.com/Azgaar/Fantasy-Map-Generator/wiki/GIS-data-export`,F(`wiki`))}))}
    </p>
    <div style="margin: 1em 0 0.3em; font-weight: bold">${F(`Export to JSON`)}</div>
    <div>
      <button data-action="jsonFull" data-tip="${F(`Download full data in JSON`)}">${F(`Full`)}</button>
      <button data-action="jsonMinimal" data-tip="${F(`Download minimal data in JSON`)}">${F(`Minimal`)}</button>
      <button data-action="jsonPackCells" data-tip="${F(`Download map metadata and pack cells data in JSON`)}">${F(`Pack cells`)}</button>
      <button data-action="jsonGridCells" data-tip="${F(`Download map metadata and grid cells data in JSON`)}">${F(`Grid cells`)}</button>
    </div>
    <p>${F(`Export in JSON format can be used as an API replacement.`)}</p>
  </div>

  <div id="saveMapData" style="display: none" class="dialog">
    <style>
      #saveToStorageButton:disabled { opacity: 0.5; cursor: default; }
    </style>
    <div style="margin-top: 0.3em">
      <strong>${F(`Save map to`)}</strong>
      <button
        data-action="saveToMachine"
        data-tip="${F(`Save to a new file; Shift-click to overwrite the last saved file`)}"
        data-shortcut="Ctrl + S"
        style="font-weight: 600"
      >
        ${F(`machine`)}
      </button>
      <button id="saveToDropboxButton" data-action="saveToDropbox" data-tip="${F(`Save Map to Dropbox`)}" data-shortcut="Ctrl + C">
        dropbox
      </button>
      <button id="saveToStorageButton" data-action="saveToStorage" data-tip="${F(`Save the project to browser storage only`)}" data-shortcut="F6">${F(`browser`)}</button>
    </div>
    <p>
      ${F(`Each save creates a new file, so earlier saves stay as backups. Where your browser supports it, Shift-click machine or press Ctrl + Shift + S to overwrite the last saved file.`)}
    </p>
    <p>
      ${F(`Maps are saved in .map format, that can be loaded back via the Load in menu. There is no way to restore the progress if file is lost. Please keep old save files on your machine or cloud storage as backups.`)}
    </p>
    <p>
      ${F(`Browser storage is only a backup: the browser can clear it at any time. It keeps one quick save and the latest autosaves, listed in the Load menu.`)}
    </p>
    <div data-tip="${F(`Saved map opens for browsing only, with editing disabled. Not a protection: the file itself can still be changed`)}">
      ${gr(`saveViewOnly`,F(`View-only mode`))}
    </div>
  </div>

  <div id="loadMapData" style="display: none" class="dialog">
    <div>
      <strong>${F(`Load map from`)}</strong>
      <button id="loadMapFromMachine" data-tip="${F(`Load map file (.map or .gz) from your local disk`)}">${F(`machine`)}</button>
      <button data-action="loadFromURL" data-tip="${F(`Load map file (.map or .gz) file from URL. Note that the server should allow CORS`)}">
        URL
      </button>
    </div>
    <p style="margin-bottom: 0.3em"><strong>${F(`Saved in the browser`)}</strong></p>
    <style>
  #browserSaves {
    display: grid;
    grid-template-columns: auto minmax(9em, 1fr) auto auto auto auto;
    row-gap: 0.2em;
    width: auto;
    max-height: 16em;
    overflow-y: auto;
    scrollbar-width: thin;
  }

  .browserSave {
    display: grid;
    grid-column: 1 / -1;
    grid-template-columns: subgrid;
    column-gap: 0.9em;
    padding: 0.3em 0.5em;
    border: 1px solid #00000022;
    cursor: pointer;
  }

  .browserSave:hover {
    border-color: #00000055;
    background-color: #00000010;
  }

  #browserSaves > i {
    grid-column: 1 / -1;
    opacity: 0.7;
  }

  .browserSaveKind {
    padding: 0 0.5em;
    border-radius: 1em;
    font-size: 0.85em;
    text-align: center;
    background-color: #00000014;
  }

  .browserSaveKind.quick {
    background-color: var(--header);
    color: #fff;
  }

  .browserSaveName {
    overflow: hidden;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .browserSaveSize {
    text-align: right;
    opacity: 0.7;
  }
</style>
    <div id="browserSaves"></div>
    <div id="loadFromDropbox">
      <p style="margin-bottom: 0.3em">
        <b>${F(`Or load from your Dropbox account`)}</b>
        <button id="dropboxConnectButton" data-action="connectDropbox" data-tip="${F(`Connect your Dropbox account to be able to load maps from it`)}">
          ${F(`Connect`)}
        </button>
      </p>
      <select id="loadFromDropboxSelect" style="width: 22em"></select>
      <div id="loadFromDropboxButtons" style="margin-bottom: 0.6em">
        <button data-action="loadFromDropbox" data-tip="${F(`Load map file (.map or .gz) from your Dropbox`)}">${F(`Load`)}</button>
        <button data-action="shareDropboxLink" data-tip="${F(`Select file and create a link to share with your friends`)}">${F(`Share`)}</button>
      </div>
      <div style="margin-top: 0.3em">
        <div id="sharableLinkContainer" style="display: none">
          <a id="sharableLink" target="_blank"></a>
          <i data-action="copyLink" data-tip="${F(`Copy link to the clipboard`)}" class="icon-clone pointer"></i>
        </div>
      </div>
    </div>
  </div>

  <div id="exportToPngTilesScreen" style="display: none" class="dialog">
    <style>
      #exportToPngTilesScreen div.label { display: inline-block; width: 5em; }
    </style>
    <p>${F(`Map will be split into tiles and downloaded as a single zip file. Avoid saving too large images`)}</p>
    <div data-tip="${F(`Number of columns`)}" style="margin-bottom: 0.3em">
      <div class="label">${F(`Columns`)}:</div>
      <input id="tileColsInput" data-stored="tileCols" type="range" min="2" max="26" value="8" style="width: 10em" />
      <input id="tileColsOutput" data-stored="tileCols" type="number" min="2" value="8" />
    </div>
    <div data-tip="${F(`Number of rows`)}" style="margin-bottom: 0.3em">
      <div class="label">${F(`Rows`)}:</div>
      <input id="tileRowsInput" data-stored="tileRows" type="range" min="2" max="26" value="8" style="width: 10em" />
      <input id="tileRowsOutput" data-stored="tileRows" type="number" min="2" value="8" />
    </div>
    <div data-tip="${F(`Image scale relative to image size (e.g. 5x)`)}" style="margin-bottom: 0.3em">
      <div class="label">${F(`Scale`)}:</div>
      <input id="tileScaleInput" data-stored="tileScale" type="range" min="1" max="4" value="1" style="width: 10em" />
      <input id="tileScaleOutput" data-stored="tileScale" type="number" min="1" value="1" />
    </div>
    <div data-tip="${F(`Calculated size of image if combined`)}" style="margin-bottom: 0.3em">
      <div class="label">${F(`Total size`)}:</div>
      <div id="tileSize" style="display: inline-block">1000 x 1000 px</div>
    </div>
    <div id="tileStatus" style="font-style: italic"></div>
  </div>
`,tc={svg:()=>G.ExportMap.exportToSvg(),png:()=>G.ExportMap.exportToPng(),jpeg:()=>G.ExportMap.exportToJpeg(),tiles:()=>hc(),geojsonCells:()=>G.ExportMap.saveGeoJsonCells(),geojsonRoutes:()=>G.ExportMap.saveGeoJsonRoutes(),geojsonRivers:()=>G.ExportMap.saveGeoJsonRivers(),geojsonMarkers:()=>G.ExportMap.saveGeoJsonMarkers(),geojsonZones:()=>G.ExportMap.saveGeoJsonZones(),jsonFull:()=>G.ExportJson.exportToJson(`Full`),jsonMinimal:()=>G.ExportJson.exportToJson(`Minimal`),jsonPackCells:()=>G.ExportJson.exportToJson(`PackCells`),jsonGridCells:()=>G.ExportJson.exportToJson(`GridCells`),saveToMachine:e=>G.Save.toMachine(e.shiftKey,nc()),saveToDropbox:()=>G.Save.toDropbox(nc()),saveToStorage:()=>G.Save.toStorage(),loadFromURL:()=>mc(),loadBrowserSave:e=>G.Load.loadFromBrowser(lc(e)),downloadBrowserSave:e=>G.BrowserSaves.download(lc(e)),removeBrowserSave:e=>uc(lc(e)),connectDropbox:()=>dc(),loadFromDropbox:()=>G.Load.loadFromDropbox(),shareDropboxLink:()=>G.Load.createSharableDropboxLink(),copyLink:()=>fc()},nc=()=>V(`saveViewOnly`).checked;function rc(){V(`saveToStorageButton`).disabled=nc()}var ic=e=>[{label:F(`Close`),onClick:()=>U.close(e)}];function ac(){V(`saveViewOnly`).checked=!1,rc(),U.open(`saveMapData`,{title:F(`Save map`),width:`25em`,position:{my:`center`,at:`center`,of:`svg`},buttons:ic(`saveMapData`),persistent:!0})}function oc(){V(`showLabels`).checked=options.app.labels.showAll,U.open(`exportMapData`,{title:F(`Export map data`),width:`26em`,position:{my:`center`,at:`center`,of:`svg`},buttons:ic(`exportMapData`),persistent:!0})}async function sc(){if(U.open(`loadMapData`,{title:F(`Load Map`),width:`auto`,position:{my:`center`,at:`center`,of:`svg`},buttons:ic(`loadMapData`),onClose:()=>V(`browserSaves`).replaceChildren(),persistent:!0}),cc(),!B(`loadFromDropbox`))return;V(`sharableLinkContainer`).style.display=`none`;let e=V(`dropboxConnectButton`),t=V(`loadFromDropboxButtons`),n=V(`loadFromDropboxSelect`);if(!await G.Cloud.isConnected()){e.style.display=`inline-block`,t.style.display=`none`,n.style.display=`none`;return}e.style.display=`none`,n.style.display=`block`,n.innerHTML=`<option value="" disabled selected>${F(`Loading`)}…</option>`;let r=await G.Cloud.list();if(!r.length)t.style.display=`none`,n.innerHTML=`<option value="" disabled selected>${F(`Save files to Dropbox first`)}</option>`;else{t.style.display=`block`,n.innerHTML=``;for(let{name:e,updated:t,size:i,path:a}of r){let r=`${new Date(t).toLocaleDateString()}: ${e} [${M(i/1024/1024,2)} MB]`;n.options.add(new Option(r,a))}}}async function cc(){let e=(await G.BrowserSaves.list().catch(()=>[])).map(({id:e,kind:t,name:n,savedAt:r,size:i})=>{let a=r?new Date(r).toLocaleString(void 0,{dateStyle:`medium`,timeStyle:`short`}):``;return`<div data-id="${e}" data-action="loadBrowserSave" data-tip="${F(`Load`)}" class="browserSave">
      <span class="browserSaveKind ${t}">${F(t===`quick`?`Quick save`:`Autosave`)}</span>
      <span class="browserSaveName">${P(n)||`<i>${F(`Unnamed`)}</i>`}</span>
      <span>${a}</span>
      <span class="browserSaveSize">${M(i/1024/1024,1)} MB</span>
      <span data-action="downloadBrowserSave" data-tip="${F(`Download`)}" class="icon-download pointer"></span>
      <span data-action="removeBrowserSave" data-tip="${F(`Remove`)}" class="icon-trash-empty pointer"></span>
    </div>`});V(`browserSaves`).innerHTML=e.join(``)||`<i>${F(`No maps saved in the browser`)}</i>`}var lc=e=>e.target.closest(`[data-id]`)?.dataset.id??``;function uc(e){U.confirm({title:F(`Remove`),message:`${F(`Are you sure you want to remove this map from the browser storage?`)}<br>${F(`This action cannot be reverted`)}`,confirm:F(`Remove`),onConfirm:async()=>{await G.BrowserSaves.remove(e),U.isOpen(`loadMapData`)&&cc()}})}async function dc(){await G.Cloud.connect(),await G.Cloud.isConnected()&&sc()}function fc(){let e=V(`sharableLink`).getAttribute(`href`)??``;navigator.clipboard.writeText(e).then(()=>W(F(`Link is copied to the clipboard`),`success`))}var pc=/(ftp|http|https):\/\/(\w+:{0,1}\w*@)?(\S+)(:[0-9]+)?(\/|\/([\w#!:.?+=&%@!\-/]))?/;function mc(){U.message({message:`${F(`Provide URL to map file`)}:
    <input id="mapURL" type="url" style="width: 24em" placeholder="https://e-cloud.com/test.map" />
    <br /><i>${F(`Please note server should allow CORS for file to be loaded. If CORS is not allowed, save file to Dropbox and provide a direct link`)}</i>`,title:F(`Load Map from URL`),width:`27em`,buttons:[{label:F(`Load`),onClick:()=>{let e=V(`mapURL`).value;if(!pc.test(e))return W(F(`Please provide a valid URL`),`error`),!1;G.Load.loadMapFromURL(e)}},{label:F(`Cancel`)}]})}function hc(){V(`tileStatus`).innerHTML=``,U.closeAll(),bc();let e=Array.from(V(`exportToPngTilesScreen`).querySelectorAll(`input`));for(let t of e)t.addEventListener(`input`,gc);U.open(`exportToPngTilesScreen`,{title:F(`Download tiles`),width:`23em`,buttons:[{label:F(`Download`),onClick:()=>G.ExportMap.exportToPngTiles()},{label:F(`Cancel`),onClick:()=>{U.close(`exportToPngTilesScreen`)}}],onClose:()=>{for(let t of e)t.removeEventListener(`input`,gc);R(I.get(`debug`).find()).selectAll(`*`).remove()},persistent:!0})}function gc(){let{nextElementSibling:e,previousElementSibling:t}=this;e instanceof HTMLInputElement&&(e.value=this.value),t instanceof HTMLInputElement&&(t.value=this.value),_c(this),bc()}function _c(e){let t=+e.value;t>0&&E.set(n=>{let{tiles:r}=n.app.export;e.dataset.stored===`pngResolution`?n.app.export.pngResolution=t:e.dataset.stored===`tileCols`?r.cols=t:e.dataset.stored===`tileRows`?r.rows=t:e.dataset.stored===`tileScale`&&(r.scale=t)})}var vc=`ABCDEFGHIJKLMNOPQRSTUVWXYZ`,yc=e=>(e>=26?vc[Math.floor(e/26)-1]:``)+vc[e%26];function bc(){let{cols:e,rows:t,scale:n}=options.app.export.tiles,r=options.map.graph.width*n*e,i=options.map.graph.height*n*t,a=r*i,o=V(`tileSize`);o.innerHTML=`${r} x ${i} px`,o.style.color=a>1e9?`#d00b0b`:a>1e8?`#9e6409`:`#1a941a`;let s=options.map.graph.width/e|0,c=options.map.graph.height/t|0,l=[],u=[];for(let e=0,t=0;e+c<=options.map.graph.height;e+=c,t++)for(let n=0,r=1;n+s<=options.map.graph.width;n+=s,r++){l.push(`<rect x=${n} y=${e} width=${s} height=${c} />`);let i=`${yc(t)}${r}`;u.push(`<text x=${n+s/2} y=${e+c/2}>${i}</text>`)}R(I.get(`debug`).find()).html(`<g fill="none" stroke="#000">${l.join(``)}</g>
    <g fill="#000" stroke="none" text-anchor="middle" dominant-baseline="central" font-size="18px">${u.join(``)}</g>`)}var xc=Jn(`.map,.gz`);xc.id=`mapToLoad`,xc.onchange=()=>{let e=xc.files?.[0];xc.value=``,U.closeAll(),e&&G.Load.uploadMap(e)};function Sc(){xc.click()}function Cc(){V(`dialogs`).insertAdjacentHTML(`afterbegin`,ec);for(let e of[`exportMapData`,`saveMapData`,`loadMapData`])V(e).addEventListener(`click`,e=>{let t=e.target.closest(`[data-action]`)?.dataset.action;t&&tc[t]?.(e)});for(let e of document.querySelectorAll(`[data-stored="pngResolution"]`))e.addEventListener(`input`,()=>{for(let t of document.querySelectorAll(`[data-stored="pngResolution"]`))t.value=e.value;_c(e)});V(`showLabels`).addEventListener(`change`,function(){E.set(e=>e.app.labels.showAll=this.checked),I.draw(`labels`)}),V(`saveViewOnly`).addEventListener(`change`,rc),V(`loadMapFromMachine`).addEventListener(`click`,Sc)}Cc();var wc=`input, textarea, button, select, option`,Tc=(e,t)=>{let n=e.target;return n.closest(wc)?null:n.closest(t)};function Ec(e,t){getComputedStyle(e).position===`static`&&(e.style.position=`relative`),e.addEventListener(`mousedown`,e=>{Tc(e,t)&&e.preventDefault()}),e.addEventListener(`pointerdown`,n=>{let r=Tc(n,t);if(n.button!==0||!r)return;let i=r.getBoundingClientRect(),a=getComputedStyle(e),o={left:parseFloat(a.left)||0,top:parseFloat(a.top)||0};At(n,(t,n)=>{let r=o.left+qe(t,-i.left,window.innerWidth-i.right),a=o.top+qe(n,-i.top,window.innerHeight-i.bottom);Object.assign(e.style,{left:`${r}px`,top:`${a}px`,right:`auto`,bottom:`auto`})})})}function Dc(e){let t=e.target;t.tagName===`BUTTON`&&(!t.classList.contains(`pressed`)&&t.id!==`viewStandard`?j.View3d.open(t.id):j.View3d.enterStandard())}vt(`options-panel`,`
  #optionsContainer {
    user-select: none;
  }

  #collapsible {
    margin: 11px;
    border: 0;
    position: absolute;
    z-index: 2;
    display: grid;
    grid-template-columns: 2fr 7fr;
  }

  #optionsTrigger {
    padding: 0.6em 0.45em;
  }

  #optionsTrigger.glow {
    animation: glowing 3s infinite ease-in-out;
  }

  @keyframes glowing {
    0% { box-shadow: 0 0 1px #f44336; }
    50% { box-shadow: 0 0 10px #f44336; }
    100% { box-shadow: 0 0 1px #f44336; }
  }

  @media (max-width: 600px) {
    #optionsTrigger {
      font-size: 2em;
      padding: 0;
      width: 1.3em;
      height: 1.6em;
      border: solid 1px #5e4fa2;
    }
  }

  #options {
    position: absolute;
    font-family: var(--monospace);
    border: solid 1px #5e4fa2;
    margin: 10px;
    padding-bottom: 0.3em;
    background: var(--bg-light);
  }

  #options .drag-trigger {
    border-left: 1em solid transparent;
    border-right: 1em solid #000;
    border-top: 1em solid transparent;
    position: absolute;
    right: -1px;
    bottom: -1px;
    opacity: 0.3;
    touch-action: none; /* a drag, not a scroll */
  }

  #options .drag-trigger:hover {
    cursor: move;
    opacity: 0.6;
  }

  div.tab > button#optionsHide {
    width: auto;
    font-family: var(--sans-serif);
    padding: 0.6em 0.45em;
  }

  #options input,
  #options select,
  #options button {
    font-family: var(--monospace);
  }

  #options p {
    font-style: italic;
    font-weight: bold;
    margin: 0.8em 0 0 0;
  }

  #options .tip {
    color: #444;
    font-size: 0.9em;
    font-family: sans-serif;
    font-style: italic;
    margin-left: 0.5em;
  }

  #aboutContent {
    text-align: justify;
  }

  #aboutContent p {
    font-weight: normal;
    font-style: normal;
  }

  #aboutContent .aboutActions {
    display: flex;
    gap: 0.5em;
    margin: 0.8em 0 0.4em 0;
  }

  #aboutContent ul.share-buttons {
    margin: 4px 0 0 0;
    padding-left: 8%;
  }

  #aboutContent ul.share-buttons li {
    float: left;
    width: 16%;
    list-style-type: none;
    text-align: center;
  }

  #aboutContent ul.share-buttons img {
    width: 2em;
  }

  #aboutContent a {
    color: #1d1b1c;
    font-weight: bold;
    text-decoration: underline;
  }

  #optionsContent span {
    font-size: 0.9em;
  }

  #options i {
    color: #31272c;
    font-size: 0.85em;
    cursor: pointer;
  }

  #options input[type="color"] {
    width: 2em;
    height: 1em;
    border: 0;
    padding: 1px;
  }

  #options select {
    height: 1.5em;
    border: 0;
    cursor: pointer;
    font-size: smaller;
    width: 100%;
  }

  #options input[type="text"] {
    border: 0px;
    width: 62%;
    font-size: smaller;
  }

  #options output {
    text-align: right;
    font-size: smaller;
    white-space: nowrap;
  }

  #options input[type="number"] {
    font-size: 0.8em;
    border: 0;
    text-align: right;
    background-color: transparent;
    width: 3.3em;
    appearance: textfield;
    -moz-appearance: textfield;
  }

  #options input[type="number"]::-webkit-inner-spin-button,
  #options input[type="number"]::-webkit-outer-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  #options input[type="number"]:hover {
    outline: 1px solid var(--dark-solid);
  }

  #options input.paired {
    text-align: center;
    background-color: white;
  }

  #options input.long {
    width: 100%;
    background-color: white;
    text-align: left;
  }

  #options input[type="range"] {
    width: 100%;
    height: 8px;
    background: 0;
    appearance: none;
    margin-left: 0;
    border: 0;
    padding: 0;
  }

  #options input[type="range"]::-webkit-slider-thumb {
    -webkit-appearance: none;
    border-radius: 15%;
    width: 0.91em;
    height: 0.91em;
    background: var(--light-solid);
    border: 1px solid var(--dark-solid);
    cursor: pointer;
    margin-top: -0.4em;
    box-shadow: 0.5px 0.5px 0px var(--dark-solid);
  }

  #options input[type="range"]::-moz-range-thumb {
    -moz-appearance: none;
    border-radius: 15%;
    width: 0.73em;
    height: 0.73em;
    background: var(--light-solid);
    border: 1px solid var(--dark-solid);
    cursor: pointer;
    box-shadow: 0.5px 0.5px 0px var(--dark-solid);
  }

  #options input[type="range"]::-webkit-slider-runnable-track {
    height: 2px;
    background: #ffffff;
  }

  #options input[type="range"]::-moz-range-track {
    -moz-appearance: none;
    background-color: #ffffff;
    height: 2px;
  }

  #options .head {
    display: flex;
    align-items: center;
    gap: 0.4em;
    margin: 0.3em 0;
  }

  #options .head > p {
    flex: 0 0 8.5em;
    margin: 0;
  }

  #options .head > select {
    flex: 1 1 auto;
    min-width: 0;
  }

  #options .head > button.sideButton {
    flex: none;
    margin-block: 0;
  }

  /* .tabcontent rules stay unscoped: the tabs' own id rules (#stylePreset…) must keep beating them */
  .tabcontent {
    display: none;
    padding: 0 12px 2px 12px;
    opacity: 0.9;
  }

  .tabcontent button {
    background-color: var(--bg-lighter);
    border: none;
    padding: 0.45em 0.75em;
    margin: 0.35em 0;
    transition: 0.1s;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  .tabcontent button.pressed {
    background-color: var(--header);
    font-style: italic;
  }

  .tabcontent button:hover {
    background-color: var(--header);
  }

  .tabcontent button.sideButton {
    border-radius: 15%;
    font-size: 0.8em;
    margin-block: -1em;
  }

  #styleContent button:active {
    transform: translate(0px, 1px);
  }

  #toolsContent button {
    padding: 0.35em 0;
    margin: 0.16em 0.12em;
    white-space: normal;
    hyphens: auto;
  }

  #toolsContent > .grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    margin: 0.2em 0;
  }

  #toolsContent .separator {
    display: flex;
    align-items: center;
    text-align: center;
    font-style: italic;
    font-weight: bold;
    color: #222;
    margin: 0.8em 0 0 0;
  }

  #toolsContent .separator::before,
  #toolsContent .separator::after {
    content: "";
    flex: 1;
    border-bottom: 1px solid #333;
  }

  #toolsContent .separator:not(:empty)::before {
    margin-right: 0.25em;
  }

  #toolsContent .separator:not(:empty)::after {
    margin-left: 0.25em;
  }

  #mapLayers {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0.4em;
    margin: 0.4em 0;
    user-select: none;
  }

  #mapLayers > button {
    margin: 0;
    padding: 0.35em 0.15em;
    background-color: var(--bg-main);
  }

  #mapLayers > button.buttonoff {
    background-color: var(--bg-disabled);
    color: #444444aa;
  }

  #viewMode > button {
    padding: 0.35em;
    margin: 0.3em 0.3em 0.6em 0.3em;
    float: left;
    width: 30.7%;
  }

  #optionsContent table {
    border-spacing: 0;
    line-height: 1.2em;
  }

  #optionsContent table td:nth-of-type(1) {
    width: 3%;
  }

  #optionsContent table td:nth-of-type(2) {
    width: 40%;
  }

  #optionsContent table td:nth-of-type(4) {
    text-align: right;
    width: 6%;
  }

  #optionsContent .optionsActions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.3em;
    margin: 0.3em 0.3em 0;
  }

  #optionsContent .optionsActions > button {
    flex: 1;
    min-width: max-content;
  }

  #sticked {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-evenly;
    width: 100%;
  }

  #sticked button {
    background-color: transparent;
    font-weight: bold;
    border: 0;
    padding: 1px 2px;
  }

  #sticked button:hover {
    color: white;
  }

  #saveButton:disabled {
    opacity: 0.5;
    cursor: default;
  }

  #heightmapFinalize {
    right: 10px;
    bottom: 10px;
    position: absolute;
    display: none;
  }

  #heightmapFinalize > div {
    width: 12em;
    background: var(--dark-solid);
    cursor: move;
    touch-action: none;
  }

  #finalizeHeightmap {
    width: 100%;
    border: none;
    padding: 0.45em 0.75em;
    margin: 0.4em 0;
    white-space: nowrap;
    font-family: var(--monospace);
    animation: glowing 2s infinite;
  }

  @media only screen and (max-width: 420px) {
    .tabcontent {
      max-width: 100%;
    }

    #options .drag-trigger {
      display: none;
    }
  }

  body.view-only #options :is(#styleTab, #optionsTab, #toolsTab) {
    display: none !important;
  }
`);var Oc={layersTab:`layersContent`,styleTab:`styleContent`,optionsTab:`optionsContent`,toolsTab:`toolsContent`,aboutTab:`aboutContent`};function kc(e){localStorage.getItem(`fmg-disable-click-arrow-tooltip`)||(Bt.unpin(`firstVisit`),localStorage.setItem(Mt,`true`),V(`optionsTrigger`).classList.remove(`glow`)),V(`regenerate`).style.display=`none`,V(`options`).style.display=`block`,V(`optionsTrigger`).style.display=`none`,e?.stopPropagation()}function Ac(e){V(`options`).style.display=`none`,V(`optionsTrigger`).style.display=`block`,e?.stopPropagation()}function jc(e){V(`options`).style.display===`none`?kc(e):Ac(e)}function Mc(e){kc(),Nc(e)}function Nc(e){let t=V(`options`).querySelector(`.tab > button.active`);if(t?.id===e)return;t?.id===`styleTab`&&j.StyleEditor.close(),t?.classList.remove(`active`),V(e).classList.add(`active`);for(let e of V(`options`).querySelectorAll(`.tabcontent`))e.style.display=`none`;let n=e===`toolsTab`&&options.app.mode===`heightmap`?`heightmapMenu`:Oc[e];n&&(V(n).style.display=`block`),e===`styleTab`&&j.StyleEditor.open()}function Pc(e){let t=e.target;if(t.closest(`[data-option]`))return;let{id:n,value:r}=t;if(n.endsWith(`Input`)){let e=B(`${n.slice(0,-5)}Output`);e&&(e.value=r)}else if(n.endsWith(`Output`)){let e=B(`${n.slice(0,-6)}Input`);e&&(e.value=r)}}function Fc(){Ec(V(`optionsContainer`),`.drag-trigger`),Ec(V(`heightmapFinalize`),`div`),localStorage.getItem(`fmg-disable-click-arrow-tooltip`)&&(Bt.unpin(`firstVisit`),V(`optionsTrigger`).classList.remove(`glow`));let e=V(`optionsTrigger`);e.addEventListener(`mouseenter`,()=>{e.classList.contains(`glow`)||V(`options`).style.display===`none`&&(V(`regenerate`).style.display=`block`)}),V(`collapsible`).addEventListener(`mouseleave`,()=>{V(`regenerate`).style.display=`none`}),V(`options`).querySelector(`div.tab`)?.addEventListener(`click`,e=>{let t=e.target;t.tagName===`BUTTON`&&Nc(t.id)});for(let e of[`options`,`dialogs`])V(e).addEventListener(`input`,Pc);V(`sticked`).addEventListener(`click`,e=>{let t=e.target.id;t===`newMapButton`?_o():t===`saveButton`?ac():t===`exportButton`?oc():t===`loadButton`?sc():t===`zoomReset`?Pn(1e3):t===`searchButton`&&j.Omnibar.open()}),V(`viewMode`).addEventListener(`click`,Dc),V(`optionsTrigger`).addEventListener(`click`,kc),V(`regenerate`).addEventListener(`click`,()=>_o()),V(`optionsHide`).addEventListener(`click`,Ac)}Fc();var Ic={political:[`borders`,`burgIcons`,`ice`,`labels`,`lakes`,`rivers`,`routes`,`scaleBar`,`states`,`vignette`],cultural:[`borders`,`burgIcons`,`cultures`,`labels`,`lakes`,`rivers`,`routes`,`scaleBar`,`vignette`],religions:[`borders`,`burgIcons`,`labels`,`lakes`,`religions`,`rivers`,`routes`,`scaleBar`,`vignette`],provinces:[`borders`,`burgIcons`,`labels`,`lakes`,`provinces`,`rivers`,`scaleBar`,`vignette`],biomes:[`biomes`,`ice`,`lakes`,`rivers`,`scaleBar`,`vignette`],heightmap:[`heightmap`,`lakes`,`rivers`,`vignette`],physical:[`coordinates`,`heightmap`,`ice`,`lakes`,`rivers`,`scaleBar`,`vignette`],poi:[`borders`,`burgIcons`,`heightmap`,`ice`,`lakes`,`markers`,`rivers`,`routes`,`scaleBar`,`vignette`],goods:[`borders`,`goods`,`ice`,`lakes`,`rivers`,`scaleBar`,`vignette`],trade:[`borders`,`burgIcons`,`ice`,`lakes`,`markets`,`rivers`,`routes`,`scaleBar`,`trade`,`vignette`],military:[`borders`,`burgIcons`,`labels`,`lakes`,`military`,`rivers`,`routes`,`scaleBar`,`states`,`vignette`],emblems:[`borders`,`burgIcons`,`emblems`,`ice`,`lakes`,`rivers`,`routes`,`scaleBar`,`states`,`vignette`],landmass:[`scaleBar`]},$={...Ic};Lc();function Lc(){let e=JSON.parse(localStorage.getItem(`presets`)||`null`);if(e)for(let t in e)e[t].every(e=>I.has(e))&&($[t]=e[t],Ic[t]||V(`layersPreset`).add(new Option(t,t)))}function Rc(){let e=localStorage.getItem(`preset`)||V(`layersPreset`).value,t=e in $?e:`political`;Vc(t),I.restore({order:I.state.order,active:$[t]})}function zc(e){let t=e.get(`layers`);if(t){let e=t.split(`,`).map(e=>e.trim()).filter(e=>I.has(e));e.length?I.set(e):K.error(`URL param layers="${t}" has no valid layer ids`);return}let n=e.get(`preset`),r=n&&Bc(n);r?(Vc(r),I.set($[r])):n&&K.error(`URL param preset="${n}" is invalid`)}function Bc(e){let t=e.toLowerCase().trim(),n=Object.keys($).find(e=>e.toLowerCase()===t);if(n)return n;let r=Array.from(V(`layersPreset`).options).find(e=>e.text.toLowerCase()===t);return r?.value&&r.value in $?r.value:void 0}function Vc(e){V(`layersPreset`).value=e,localStorage.setItem(`preset`,e),V(`removePresetButton`).style.display=Ic[e]?`none`:`inline-block`,V(`savePresetButton`).style.display=`none`}function Hc(e){e in $&&(Vc(e),I.set($[e]))}function Uc(){U.confirm({title:F(`Save Layers Preset`),message:`<label>${F(`Preset name`)}: <input id="layersPresetName" type="text" autocomplete="off" /></label>`,confirm:F(`Save`),onConfirm:()=>{let e=V(`layersPresetName`).value.trim();e&&($[e]=I.all.filter(e=>ir.has(e.id)&&I.isOn(e.id)).map(e=>e.id),V(`layersPreset`).add(new Option(e,e,!1,!0)),localStorage.setItem(`presets`,JSON.stringify($)),localStorage.setItem(`preset`,e),V(`removePresetButton`).style.display=`inline-block`,V(`savePresetButton`).style.display=`none`)}}),V(`layersPresetName`).focus()}function Wc(){let e=V(`layersPreset`).value;delete $[e],V(`layersPreset`).options.remove(Array.from(V(`layersPreset`).options).findIndex(t=>t.value===e)),V(`layersPreset`).value=`custom`,V(`removePresetButton`).style.display=`none`,V(`savePresetButton`).style.display=`inline-block`,localStorage.setItem(`presets`,JSON.stringify($)),localStorage.removeItem(`preset`)}function Gc(){let e=e=>[...e].sort().join(`,`),t=e(I.all.filter(e=>ir.has(e.id)&&I.isOn(e.id)).map(e=>e.id)),n=Object.keys($).find(n=>e($[n])===t);V(`layersPreset`).value=n??`custom`,V(`removePresetButton`).style.display=n&&!Ic[n]?`inline-block`:`none`,V(`savePresetButton`).style.display=n?`none`:`inline-block`}V(`layersPreset`).addEventListener(`change`,e=>{Hc(e.target.value)}),V(`savePresetButton`).addEventListener(`click`,Uc),V(`removePresetButton`).addEventListener(`click`,Wc),I.subscribe(Gc);var Kc=e=>e.link===!0,qc=[{id:`assistant`,name:F(`Azgaar Assistant`),aliases:`help chat question ask faq support how why what ?`,matches:Jc,run:(e,t)=>t&&Jc(t)?j.Assistant.ask(t):j.Assistant.open()},{id:`startTour`,name:F(`Start Interactive Tour`),aliases:`help guide tutorial`,run:()=>G.UiTour.start()},{id:`newMap`,name:F(`Generate New Map`),aliases:`regenerate random create`,run:()=>_o()},{id:`saveToMachine`,name:F(`Save Map File`),aliases:`save .map disk`,run:()=>G.Save.toMachine()},{id:`overwriteMapFile`,name:F(`Overwrite Saved Map File`),aliases:`save same file update replace .map`,run:()=>G.Save.toMachine(!0)},{id:`loadFromFile`,name:F(`Load Map from File`),aliases:`open upload disk`,run:()=>Sc()},{id:`quickLoad`,name:F(`Quick Load Map`),aliases:`browser storage restore`,run:()=>G.Load.quickLoad()},{id:`saveToStorage`,name:F(`Save Map to browser storage`),aliases:`browser storage`,run:()=>G.Save.toStorage()},{id:`saveToDropbox`,name:F(`Save Map to Dropbox`),aliases:`cloud`,run:()=>G.Save.toDropbox()},{id:`loadFromURL`,name:F(`Load Map from URL`),aliases:`open link`,run:()=>mc()},{id:`saveButton`,name:F(`Show Save Panel`),link:!0,aliases:`store dialog`,run:()=>ac()},{id:`loadButton`,name:F(`Load Map`),aliases:`open dialog`,run:()=>sc()},{id:`exportButton`,name:F(`Show Export Panel`),link:!0,aliases:`map download image data`,run:()=>oc()},{id:`copyMapURL`,name:F(`Copy Map URL`),aliases:`seed link share clipboard`,run:()=>za()},{id:`seedHistory`,name:F(`Show Seed History`),link:!0,aliases:`previous maps restore`,run:()=>wr()},{id:`editStatesButton`,name:F(`States Overview`),link:!0,aliases:`countries kingdoms nations`,run:()=>j.StatesOverview.open()},{id:`overviewBurgsButton`,name:F(`Burgs Overview`),link:!0,aliases:`settlements cities towns villages`,run:()=>j.BurgsOverview.open()},{id:`editCulturesButton`,name:F(`Cultures Editor`),link:!0,aliases:`people`,run:()=>j.CulturesEditor.open()},{id:`editReligions`,name:F(`Religions Editor`),link:!0,aliases:`faith beliefs`,run:()=>j.ReligionsEditor.open()},{id:`editProvincesButton`,name:F(`Provinces Editor`),link:!0,aliases:`territories counties`,run:()=>j.ProvincesEditor.open()},{id:`editHeightmapButton`,name:F(`Edit Heightmap`),link:!0,aliases:`terrain elevation`,run:()=>j.HeightmapEditor.open()},{id:`editBiomesButton`,name:F(`Biomes Editor`),link:!0,aliases:`environment terrain`,run:()=>j.BiomesEditor.open()},{id:`editReliefRules`,name:F(`Relief Rules`),link:!0,aliases:`terrain icons mountains hills trees biome rules`,run:()=>j.ReliefRulesEditor.open()},{id:`editDiplomacyButton`,name:F(`Diplomacy Overview`),link:!0,aliases:`relations allies wars`,run:()=>j.DiplomacyOverview.open()},{id:`overviewFeaturesButton`,name:F(`Geographical Features Overview`),link:!0,aliases:`islands lakes oceans landmasses water bodies continents`,run:()=>j.FeaturesOverview.open()},{id:`overviewRiversButton`,name:F(`Rivers Overview`),link:!0,aliases:`waterways`,run:()=>j.RiversOverview.open()},{id:`overviewRoutesButton`,name:F(`Routes Overview`),link:!0,aliases:`roads paths trails`,run:()=>j.RoutesOverview.open()},{id:`overviewMarkersButton`,name:F(`Markers Overview`),link:!0,aliases:`points of interest`,run:()=>j.MarkersOverview.open()},{id:`overviewLabelsButton`,name:F(`Labels Overview`),link:!0,aliases:`text typography`,run:()=>j.LabelsOverview.open()},{id:`editZonesButton`,name:F(`Zones Editor`),link:!0,aliases:`areas regions`,run:()=>j.ZonesEditor.open()},{id:`overviewMilitaryButton`,name:F(`Military Overview`),link:!0,aliases:`armies regiments`,run:()=>j.MilitaryOverview.open()},{id:`regiments`,name:F(`Regiments Overview`),link:!0,aliases:`military armies`,run:()=>j.RegimentsOverview.open()},{id:`editEmblemButton`,name:F(`Edit Emblem`),link:!0,aliases:`heraldry coat of arms`,run:()=>j.EmblemsEditor.openDefault()},{id:`openChronicleButton`,name:F(`Chronicle`),link:!0,aliases:`history events wars battles alliances relations timeline`,run:()=>j.Chronicle.open()},{id:`editNotesButton`,name:F(`Notes Editor`),link:!0,aliases:`lore descriptions legends`,run:()=>j.NotesEditor.open()},{id:`lore`,name:F(`Setup Lore`),link:!0,aliases:`description history story`,run:()=>j.LoreEditor.open()},{id:`editNamesBaseButton`,name:F(`Namesbases Overview`),link:!0,aliases:`names language`,run:()=>j.NamesbasesOverview.open()},{id:`editUnitsButton`,name:F(`Units Editor`),link:!0,aliases:`scale distance population`,run:()=>j.UnitsEditor.open()},{id:`editCoastlineSettings`,name:F(`Coastline Settings`),link:!0,aliases:`coast islands oceans`,run:()=>j.CoastlineEditor.open()},{id:`editMeasurersButton`,name:F(`Measurers Editor`),link:!0,aliases:`rulers distances`,run:()=>j.MeasurersEditor.open()},{id:`editGoods`,name:F(`Goods Editor`),link:!0,aliases:`resources products economy`,run:()=>j.GoodsEditor.open()},{id:`editDevelopmentButton`,name:F(`Development Editor`),link:!0,aliases:`technology tech level era civilization progress`,run:()=>j.DevelopmentEditor.open()},{id:`eras`,name:F(`Eras`),link:!0,aliases:`development technology rename`,run:()=>j.ErasEditor.open()},{id:`overviewMarketsButton`,name:F(`Markets Overview`),link:!0,aliases:`economy trade`,run:()=>j.MarketsOverview.open()},{id:`productionChains`,name:F(`Production Chains`),link:!0,aliases:`goods recipes economy`,run:()=>j.ProductionChains.open()},{id:`editTradeAnimationButton`,name:F(`Trade Animation Editor`),link:!0,aliases:`economy`,run:()=>j.TradeAnimationEditor.open()},{id:`overviewJourneysButton`,name:F(`Journeys Overview`),link:!0,aliases:`travel quests`,run:()=>j.JourneysOverview.open()},{id:`transports`,name:F(`Transport Types`),link:!0,aliases:`journeys travel speed`,run:()=>j.TransportEditor.open()},{id:`burgGroups`,name:F(`Configure burg groups`),link:!0,aliases:`settlements cities towns villages types`,run:()=>j.BurgGroupEditor.open()},{id:`labelGroups`,name:F(`Configure Label Groups`),link:!0,aliases:`labels text typography fonts`,run:()=>j.LabelGroupsConfigurator.open()},{id:`routeGroups`,name:F(`Edit route groups`),link:!0,aliases:`roads paths trails types`,run:()=>j.RouteGroupsEditor.open()},{id:`riverGroups`,name:F(`Edit river groups`),link:!0,aliases:`rivers streams frozen dry lava types`,run:()=>j.RiverGroupsEditor.open()},{id:`world`,name:F(`World Configurator`),link:!0,aliases:`climate size latitude temperature`,run:()=>j.WorldConfigurator.open()},{id:`overviewCellsButton`,name:F(`Cell Details`),link:!0,aliases:`cell information`,run:()=>j.CellInfo.open()},{id:`overviewChartsButton`,name:F(`Data Charts`),link:!0,aliases:`statistics graphs`,run:()=>j.ChartsOverview.open()},{id:`addBurgTool`,name:F(`Add Burg`),aliases:`add burgs settlement city town village`,run:()=>j.BurgCreator.toggle()},{id:`addLabel`,name:F(`Add Label`),aliases:`text`,run:()=>j.LabelCreator.toggle()},{id:`addMarker`,name:F(`Add Marker`),aliases:`point of interest`,run:()=>j.MarkerCreator.toggle()},{id:`addRiver`,name:F(`Add River`),aliases:`waterway`,run:()=>j.RiverAutoCreator.toggle()},{id:`drawRiver`,name:F(`Draw River`),aliases:`add waterway manually`,run:()=>j.RiverCreator.open()},{id:`addRoute`,name:F(`Add Route`),aliases:`road trail path`,run:()=>j.RouteCreator.open()},{id:`selectHeightmap`,name:F(`Select Heightmap Template`),aliases:`precreated generation options`,run:()=>j.HeightmapSelection.open()},{id:`openSubmapTool`,name:F(`Create Submap`),aliases:`generate region`,run:()=>j.SubmapTool.open()},{id:`openTransformTool`,name:F(`Transform Map`),aliases:`rotate resize`,run:()=>j.TransformTool.open()},{id:`openWrapTool`,name:F(`Wrap Tool`),link:!0,aliases:`reshape cells brush`,run:()=>j.WrapTool.open()},{id:`openMinimapButton`,name:F(`Minimap`),link:!0,aliases:`navigation`,run:()=>j.Minimap.open()},{id:`viewMesh`,name:F(`3D Preview`),link:!0,aliases:`view mode mesh`,run:()=>j.View3d.open(`viewMesh`)},{id:`viewGlobe`,name:F(`Open Globe View`),link:!0,aliases:`view mode planet`,run:()=>j.View3d.open(`viewGlobe`)},{id:`showStatesChart`,name:F(`States bubble chart`),link:!0,aliases:`countries kingdoms area population bubble`,run:()=>j.StatesOverview.showChart()},{id:`showProvincesChart`,name:F(`Provinces chart`),link:!0,aliases:`territories area population treemap`,run:()=>j.ProvincesEditor.showChart()},{id:`showBurgsChart`,name:F(`Burgs bubble chart`),link:!0,aliases:`settlements cities population bubble`,run:()=>j.BurgsOverview.showChart()},{id:`showCulturesHierarchy`,name:F(`Cultures tree`),link:!0,aliases:`people origins tree`,run:()=>j.CulturesEditor.showHierarchy()},{id:`showReligionsHierarchy`,name:F(`Religions tree`),link:!0,aliases:`faith beliefs origins tree`,run:()=>j.ReligionsEditor.showHierarchy()},{id:`regenerateStates`,name:`${F(`Regenerate`)}: ${F(`States`)}`,aliases:`generate countries kingdoms`,run:()=>Zc(`regenerateStates`,ol)},{id:`regenerateProvinces`,name:`${F(`Regenerate`)}: ${F(`Provinces`)}`,link:!0,aliases:`generate counties`,run:()=>j.ProvincesRegeneration.open()},{id:`regenerateBurgs`,name:`${F(`Regenerate`)}: ${F(`Burgs`)}`,aliases:`generate settlements cities towns`,run:()=>Zc(`regenerateBurgs`,sl)},{id:`regenerateCultures`,name:`${F(`Regenerate`)}: ${F(`Cultures`)}`,aliases:`generate people`,run:()=>Zc(`regenerateCultures`,dl)},{id:`regenerateReligions`,name:`${F(`Regenerate`)}: ${F(`Religions`)}`,aliases:`generate faith`,run:()=>Zc(`regenerateReligions`,ul)},{id:`regenerateRivers`,name:`${F(`Regenerate`)}: ${F(`Rivers`)}`,aliases:`generate waterways`,run:()=>Zc(`regenerateRivers`,il)},{id:`regenerateRoutes`,name:`${F(`Regenerate`)}: ${F(`Routes`)}`,aliases:`generate roads`,run:()=>Zc(`regenerateRoutes`,rl)},{id:`regenerateStateLabels`,name:`${F(`Regenerate`)}: ${F(`State Labels`)}`,aliases:`generate text placement`,run:()=>Zc(`regenerateStateLabels`,tl)},{id:`regenerateReliefIcons`,name:`${F(`Regenerate`)}: ${F(`Relief`)}`,aliases:`generate mountains forests`,run:()=>Zc(`regenerateReliefIcons`,nl)},{id:`regenerateEmblems`,name:`${F(`Regenerate`)}: ${F(`Emblems`)}`,aliases:`generate heraldry`,run:()=>Zc(`regenerateEmblems`,ll)},{id:`regenerateMarkers`,name:`${F(`Regenerate`)}: ${F(`Markers`)}`,link:!0,aliases:`generate points of interest settings configure multiplier`,run:()=>j.MarkersSettings.open()},{id:`regenerateZones`,name:`${F(`Regenerate`)}: ${F(`Zones`)}`,aliases:`generate regions`,run:e=>Zc(`regenerateZones`,()=>pl(e))},{id:`regenerateMilitary`,name:`${F(`Regenerate`)}: ${F(`Military`)}`,aliases:`generate armies regiments`,run:()=>el()},{id:`regeneratePopulation`,name:`${F(`Regenerate`)}: ${F(`Population`)}`,aliases:`generate people`,run:()=>Zc(`regeneratePopulation`,al)},{id:`regenerateEconomy`,name:`${F(`Regenerate`)}: ${F(`Economy`)}`,aliases:`generate goods resources deposits markets production trade`,run:()=>$c([`production`])},{id:`regenerateIce`,name:`${F(`Regenerate`)}: ${F(`Ice`)}`,aliases:`generate glaciers icebergs`,run:()=>Zc(`regenerateIce`,fl)},{id:`zoomReset`,name:F(`Reset Zoom`),aliases:`fit view whole map`,run:()=>Pn(1e3)},{id:`zoomIn`,name:F(`Zoom In`),aliases:`view closer`,run:()=>zn(1.2)},{id:`zoomOut`,name:F(`Zoom Out`),aliases:`view farther`,run:()=>zn(.8)},{id:`toggleOptions`,name:F(`Toggle Menu`),aliases:`options panel show hide`,run:()=>jc()},{id:`layersTab`,name:F(`Layers Tab`),link:!0,aliases:`menu panel`,run:()=>Mc(`layersTab`)},{id:`styleTab`,name:F(`Style Tab`),link:!0,aliases:`menu panel editor`,run:()=>Mc(`styleTab`)},{id:`optionsTab`,name:F(`Options Tab`),link:!0,aliases:`menu panel settings`,run:()=>Mc(`optionsTab`)},{id:`toolsTab`,name:F(`Tools Tab`),link:!0,aliases:`menu panel`,run:()=>Mc(`toolsTab`)},{id:`aboutTab`,name:F(`About Tab`),link:!0,aliases:`menu panel info credits`,run:()=>Mc(`aboutTab`)},{id:`exportSvg`,name:F(`Export as SVG`),aliases:`download vector image`,run:()=>G.ExportMap.exportToSvg()},{id:`exportPng`,name:F(`Export as PNG`),aliases:`download image`,run:()=>G.ExportMap.exportToPng()},{id:`exportJpeg`,name:F(`Export as JPEG`),aliases:`download image`,run:()=>G.ExportMap.exportToJpeg()},{id:`exportTiles`,name:F(`Export as PNG Tiles`),aliases:`download zip`,run:()=>hc()},{id:`exportJsonFull`,name:`${F(`Export to JSON`)}: ${F(`Full`)}`,aliases:`download data`,run:()=>G.ExportJson.exportToJson(`Full`)},{id:`exportJsonMinimal`,name:`${F(`Export to JSON`)}: ${F(`Minimal`)}`,aliases:`download data`,run:()=>G.ExportJson.exportToJson(`Minimal`)},{id:`exportJsonPackCells`,name:`${F(`Export to JSON`)}: ${F(`Pack cells`)}`,aliases:`download data`,run:()=>G.ExportJson.exportToJson(`PackCells`)},{id:`exportJsonGridCells`,name:`${F(`Export to JSON`)}: ${F(`Grid cells`)}`,aliases:`download data`,run:()=>G.ExportJson.exportToJson(`GridCells`)},{id:`exportGeoJsonCells`,name:`${F(`Export to GeoJSON`)}: ${F(`Cells`)}`,aliases:`download gis`,run:()=>G.ExportMap.saveGeoJsonCells()},{id:`exportGeoJsonRoutes`,name:`${F(`Export to GeoJSON`)}: ${F(`Routes`)}`,aliases:`download gis`,run:()=>G.ExportMap.saveGeoJsonRoutes()},{id:`exportGeoJsonRivers`,name:`${F(`Export to GeoJSON`)}: ${F(`Rivers`)}`,aliases:`download gis`,run:()=>G.ExportMap.saveGeoJsonRivers()},{id:`exportGeoJsonMarkers`,name:`${F(`Export to GeoJSON`)}: ${F(`Markers`)}`,aliases:`download gis`,run:()=>G.ExportMap.saveGeoJsonMarkers()},{id:`exportGeoJsonZones`,name:`${F(`Export to GeoJSON`)}: ${F(`Zones`)}`,aliases:`download gis`,run:()=>G.ExportMap.saveGeoJsonZones()},{id:`exportCsvBurgs`,name:`${F(`Export to CSV`)}: ${F(`Burgs`)}`,aliases:`download table settlements cities towns`,run:()=>j.BurgsOverview.exportCsv()},{id:`exportCsvBiomes`,name:`${F(`Export to CSV`)}: ${F(`Biomes`)}`,aliases:`download table environment terrain`,run:()=>j.BiomesEditor.exportCsv()},{id:`exportCsvChronicle`,name:`${F(`Export to CSV`)}: ${F(`Chronicle`)}`,aliases:`download table history events wars battles`,run:()=>j.Chronicle.exportCsv()},{id:`exportCsvRelations`,name:`${F(`Export to CSV`)}: ${F(`Relations`)}`,aliases:`download table diplomacy matrix`,run:()=>j.DiplomacyOverview.exportCsv()},{id:`exportCsvGoods`,name:`${F(`Export to CSV`)}: ${F(`Goods`)}`,aliases:`download table resources economy`,run:()=>j.GoodsEditor.exportCsv()},{id:`exportCsvMarkers`,name:`${F(`Export to CSV`)}: ${F(`Markers`)}`,aliases:`download table points of interest`,run:()=>j.MarkersOverview.exportCsv()},{id:`exportCsvMarkets`,name:`${F(`Export to CSV`)}: ${F(`Markets`)}`,aliases:`download table economy trade`,run:()=>j.MarketsOverview.exportCsv()},{id:`exportCsvMilitary`,name:`${F(`Export to CSV`)}: ${F(`Military`)}`,aliases:`download table armies forces`,run:()=>j.MilitaryOverview.exportCsv()},{id:`exportCsvRegiments`,name:`${F(`Export to CSV`)}: ${F(`Regiments`)}`,aliases:`download table military armies`,run:()=>j.RegimentsOverview.exportCsv()},{id:`exportCsvNotes`,name:`${F(`Export to CSV`)}: ${F(`Notes`)}`,aliases:`download table lore legends descriptions`,run:()=>j.NotesEditor.exportCsv()},{id:`exportCsvZones`,name:`${F(`Export to CSV`)}: ${F(`Zones`)}`,aliases:`download table areas regions`,run:()=>j.ZonesEditor.exportCsv()},{id:`showInfo`,name:F(`Show App Info`),link:!0,aliases:`about version help`,run:()=>$s()},{id:`getApp`,name:F(`Get Desktop App`),aliases:`install download electron`,run:()=>G.AppOffer.open()},{id:`toggleSaveReminder`,name:F(`Toggle Save Reminder`),aliases:`autosave notification`,run:()=>va()},{id:`optionsReset`,name:F(`Reset Options`),aliases:`restore defaults clear cache reload`,run:()=>Pt()},{id:`savePresetButton`,name:F(`Save Layers Preset`),aliases:`displayed layers`,run:()=>Uc()},...Object.entries(cr).map(([e,t])=>({id:`preset:${e}`,name:F(`Apply Layers Preset: {{- preset}}`,{preset:t}),aliases:`layers preset show`,run:()=>Hc(e)})),...[...ir].map(([e,t])=>({id:`layer:${e}`,name:F(`Toggle {{- layer}}`,{layer:t.label}),aliases:`layer visibility show hide`,layer:e,run:()=>I.toggle(e)}))];function Jc(e){let t=e.trim();return t.includes(`?`)||/^(how|what|why|where|when|which|who|can|could|should|is|are|do|does|did|will|would)\s+\S/i.test(t)}async function Yc(e){await e(),ja(),Ma()}var Xc=(e=``,t=``)=>`<div style="display: flex; flex-direction: column; gap: 0.6em;">
    <div>${F(`Regeneration will remove all the custom changes for the element.`)}</div>
    ${e}
    <div>${F(`Are you sure you want to proceed?`)}</div>
    ${t}
  </div>`;function Zc(e,t){let n=`regenerateDontAsk-${e}`;if(sessionStorage.getItem(n))return void Yc(t);let r=()=>{B(`regenerateDontAsk`)?.checked&&sessionStorage.setItem(n,`true`)};U.confirm({title:F(`Regenerate element`),message:Xc(``,`<div>
        ${gr(`regenerateDontAsk`,`<i>${F(`Do not ask again`)}</i>`)}
      </div>`),confirm:F(`Proceed`),onConfirm:()=>{r(),Yc(t)}})}var Qc=[`restore`,`deposits`,`markets`,`territories`,`production`];function $c(e){let t={restore:F(`Restore default goods`),deposits:F(`Regenerate good deposits`),markets:F(`Regenerate markets`),territories:F(`Regenerate market areas`),production:F(`Regenerate production and trade deals`)},n=e=>V(`regeneratePart-${e}`);U.confirm({title:F(`Economy Regeneration`),message:Xc(`<div style="display: flex; flex-direction: column; gap: 0.3em;">${Qc.map(n=>`<div>
      ${gr(`regeneratePart-${n}`,t[n],e.includes(n)?`checked`:``)}
    </div>`).join(``)}</div>`),confirm:F(`Proceed`),onConfirm:()=>Yc(()=>cl(new Set(Qc.filter(e=>n(e).checked))))});for(let[t,r]of[[`restore`,`deposits`],[`markets`,`territories`]]){let i=n(t),a=n(r),o=()=>{a.checked=i.checked||e.includes(r),a.disabled=i.checked};i.addEventListener(`change`,o),o()}}function el({units:e,stateId:t}={}){let n=t?pack.states[t]:void 0,r=n?[n.i]:void 0,i=e=>()=>Yc(()=>{e(),B(`regimentEditor`)&&U.close(`regimentEditor`),I.draw(`military`)}),a=[{label:F(`Update`),tip:F(`Update troop numbers in existing regiments. New regiments form only where a state has none nearby`),onClick:i(()=>hn.raiseUnits(e??options.map.military.units.map(({name:e})=>e),r))},{label:F(`Regenerate`),tip:F(`Regenerate regiments from scratch. Manual changes to them will be lost`),onClick:i(()=>hn.regenerate(r))},e?{label:F(`Keep`),tip:F(`Change nothing now. The new settings apply at the next recalculation`)}:{label:F(`Cancel`),tip:``}],o=e?F(`Units are saved. Troops of changed units are not updated yet: {{units}}`,{units:e.join(`, `)}):n?F(`Recalculate military forces of {{state}}?`,{state:P(n.name)}):F(`Are you sure you want to recalculate military forces for all states?`);U.message({title:F(`Recalculate military`),message:[o,...a.filter(({tip:e})=>e).map(({label:e,tip:t})=>`<b>${e}</b>: ${t}`)].join(`<br><br>`),width:`32em`,buttons:a})}function tl(){for(let e of pack.states)e.i&&!e.removed&&e.label&&delete e.label;I.draw(`labels`)}function nl(){ee.generate(),I.draw(`relief`)}function rl(){S.regenerate(),I.draw(`routes`,`goods`,`trade`)}function il(){r.regenerate(),Ne.syncPorts(),S.sync(),I.draw(`rivers`,`burgIcons`)}function al(){_.regenerate(),i.collectStatistics(),I.draw(`population`,`goods`)}function ol(){let{warning:e,error:t}=i.regenerate();if(t)return void W(t,`error`);e&&W(e,`warn`),Kt.regenerate(),hn.regenerate(),nt(),I.draw(`states`,`borders`,`provinces`,`labels`,`burgIcons`,`military`,`markets`,`goods`,`trade`,`emblems`)}function sl(){Ne.regenerate(),i.collectStatistics(),be.regenerate(),Kt.regenerate(),I.draw(`burgIcons`,`labels`,`routes`,`population`,`markets`,`goods`,`trade`,`emblems`)}function cl(e){let t=e.has(`restore`);if(t){let e=options.map.goods.map(e=>e.i);O.restoreDefaults(),E.save(),i.pruneTariffs({goods:e.filter(e=>!O.get(e))}),O.generate()}else e.has(`deposits`)&&O.regenerate();let n=e.has(`markets`);n?be.regenerate():e.has(`territories`)&&be.expand(),e.has(`production`)?Kt.regenerate():(t||n)&&Kt.clear(),I.draw(`markets`,`goods`,`trade`)}function ll(){De.regenerate(),I.draw(`emblems`)}function ul(){Kr.regenerate(),I.draw(`religions`,`goods`)}async function dl(){se.regenerate(),await o.loadUsed(),se.defineNames(),I.draw(`cultures`,`goods`)}function fl(){un.regenerate(),I.draw(`ice`)}function pl(e){function t(e){Ir.regenerate(e),Ma(),I.draw(`zones`,`goods`)}!e||!dt(e)?t(le(1,.5,.6,5,2)):U.prompt(F(`Please provide zones number multiplier`),{default:1,step:.01,min:0,max:100},e=>t(e))}var ml=`
  <div class="separator">${F(`Edit`)}</div>
  <div class="grid">
    <button id="editBiomesButton" data-tip="${F(`Biomes Editor`)}" data-shortcut="Shift + B">
      ${F(`Biomes`)}
    </button>
    <button id="overviewBurgsButton" data-tip="${F(`Burgs Overview`)}" data-shortcut="Shift + T">
      ${F(`Burgs`)}
    </button>
    <button
      id="editCoastlineSettings"
      data-tip="${F(`Coastline Settings`)}"
    >
      ${F(`Coastlines`)}
    </button>
    <button id="openChronicleButton" data-tip="${F(`Chronicle: events history`)}">
      ${F(`Chronicle`)}
    </button>
    <button id="editCulturesButton" data-tip="${F(`Cultures Editor`)}" data-shortcut="Shift + C">
      ${F(`Cultures`)}
    </button>
    <button id="editDevelopmentButton" data-tip="${F(`Development Editor`)}" data-shortcut="Shift + X">
      ${F(`Development`)}
    </button>
    <button
      id="editDiplomacyButton"
      data-tip="${F(`Diplomacy Overview`)}"
      data-shortcut="Shift + D"
    >
      ${F(`Diplomacy`)}
    </button>
    <button id="editEmblemButton" data-tip="${F(`Edit Emblem`)}" data-shortcut="Shift + Y">
      ${F(`Emblems`)}
    </button>
    <button id="overviewFeaturesButton" data-tip="${F(`Geographical Features Overview`)}" data-shortcut="Shift + F">
      ${F(`Features`)}
    </button>
    <button id="editGoods" data-tip="${F(`Goods Editor`)}" data-shortcut="Shift + G">${F(`Goods`)}</button>
    <button
      id="editHeightmapButton"
      data-tip="${F(`Click to open Heightmap customization menu`)}"
      data-shortcut="Shift + H"
    >
      ${F(`Heightmap`)}
    </button>
    <button id="overviewMarkersButton" data-tip="${F(`Markers Overview`)}" data-shortcut="Shift + K">
      ${F(`Markers`)}
    </button>
    <button id="overviewMarketsButton" data-tip="${F(`Markets Overview`)}">
      ${F(`Markets`)}
    </button>
    <button id="editMeasurersButton" data-tip="${F(`Measurers Editor`)}" data-shortcut="Shift + =">
      ${F(`Measurers`)}
    </button>
    <button id="overviewLabelsButton" data-tip="${F(`Labels Overview`)}" data-shortcut="Shift + L">
      ${F(`Labels`)}
    </button>
    <button
      id="overviewMilitaryButton"
      data-tip="${F(`Military Overview`)}"
      data-shortcut="Shift + M"
    >
      ${F(`Military`)}
    </button>
    <button id="editNamesBaseButton" data-tip="${F(`Namesbases Overview`)}" data-shortcut="Shift + N">
      ${F(`Namesbase`)}
    </button>
    <button id="editNotesButton" data-tip="${F(`Notes Editor`)}" data-shortcut="Shift + O">${F(`Notes`)}</button>
    <button id="editProvincesButton" data-tip="${F(`Provinces Editor`)}" data-shortcut="Shift + P">
      ${F(`Provinces`)}
    </button>
    <button id="editReligions" data-tip="${F(`Religions Editor`)}" data-shortcut="Shift + R">
      ${F(`Religions`)}
    </button>
    <button id="overviewRiversButton" data-tip="${F(`Rivers Overview`)}" data-shortcut="Shift + V">
      ${F(`Rivers`)}
    </button>
    <button id="overviewRoutesButton" data-tip="${F(`Routes Overview`)}" data-shortcut="Shift + U">
      ${F(`Routes`)}
    </button>
    <button id="overviewJourneysButton" data-tip="${F(`Journeys Overview`)}" data-shortcut="Shift + J">
      ${F(`Journeys`)}
    </button>
    <button id="editStatesButton" data-tip="${F(`States Overview`)}" data-shortcut="Shift + S">
      ${F(`States`)}
    </button>
    <button id="editTradeAnimationButton" data-tip="${F(`Trade Animation Editor`)}">
      ${F(`Trade`)}
    </button>
    <button id="editUnitsButton" data-tip="${F(`Units Editor`)}" data-shortcut="Shift + Q">${F(`Units`)}</button>
    <button id="editZonesButton" data-tip="${F(`Zones Editor`)}" data-shortcut="Shift + Z">${F(`Zones`)}</button>
  </div>
  <div class="separator">${F(`Regenerate`)}</div>
  <div id="regenerateFeature" class="grid">
    <button
      id="regenerateBurgs"
      data-tip="${N(F(`Click to regenerate all unlocked burgs and routes, then markets and production`),F(`States will remain as they are`),F(`Note: burgs are only generated in populated areas with culture assigned`))}"
    >
      ${F(`Burgs`)}
    </button>
    <button id="regenerateCultures" data-tip="${F(`Click to regenerate non-locked cultures`)}">${F(`Cultures`)}</button>
    <button
      id="regenerateEconomy"
      data-tip="${F(`Open regeneration dialog`)}"
    >
      ${F(`Economy`)}
    </button>
    <button id="regenerateEmblems" data-tip="${F(`Click to regenerate all emblems`)}">${F(`Emblems`)}</button>
    <button id="regenerateIce" data-tip="${F(`Click to regenerate icebergs and glaciers`)}">${F(`Ice`)}</button>
    <button
      id="regenerateStateLabels"
      data-tip="${F(`Click to update state labels placement based on current borders`)}"
    >
      ${F(`State Labels`)}
    </button>
    <button id="regenerateMarkers" data-tip="${F(`Click to configure markers generation and regenerate unlocked markers`)}">
      ${F(`Markers`)}
    </button>
    <button
      id="regenerateMilitary"
      data-tip="${F(`Recalculate military forces based on current options`)}"
    >
      ${F(`Military`)}
    </button>
    <button id="regeneratePopulation" data-tip="${F(`Click to recalculate rural and urban population`)}">
      ${F(`Population`)}
    </button>
    <button
      id="regenerateProvinces"
      data-tip="${N(F(`Click to select states and regenerate their non-locked provinces`),F(`States will remain as they are`))}"
    >
      ${F(`Provinces`)}
    </button>
    <button
      id="regenerateReliefIcons"
      data-tip="${F(`Click to regenerate all relief icons based on current cell biome and elevation`)}"
    >
      ${F(`Relief`)}
    </button>
    <button id="regenerateReligions" data-tip="${F(`Click to regenerate non-locked religions`)}">${F(`Religions`)}</button>
    <button id="regenerateRivers" data-tip="${F(`Click to regenerate all rivers (restore default state)`)}">
      ${F(`Rivers`)}
    </button>
    <button id="regenerateRoutes" data-tip="${F(`Click to regenerate all unlocked routes`)}">${F(`Routes`)}</button>
    <button
      id="regenerateStates"
      data-tip="${F(`Click to regenerate non-locked states. Emblems, military forces and production will be regenerated as well, burgs will remain as they are, but capitals will be different`)}"
    >
      ${F(`States`)}
    </button>
    <button
      id="regenerateZones"
      data-tip="${F(`Click to regenerate zones. Hold Ctrl and click to set zones number multiplier`)}"
    >
      ${F(`Zones`)}
    </button>
  </div>
  <div class="separator">${F(`Add`)}</div>
  <div id="addFeature" class="grid">
    <button
      id="addBurgTool"
      data-tip="${N(F(`Click on map to place a burg`),F(`Hold Shift to add multiple`))}"
      data-shortcut="Shift + 1"
    >
      ${F(`Burg`)}
    </button>
    <button
      id="addLabel"
      data-tip="${N(F(`Click on map to place label`),F(`Hold Shift to add multiple`))}"
      data-shortcut="Shift + 2"
    >
      ${F(`Label`)}
    </button>
    <button
      id="addMarker"
      data-tip="${N(F(`Click on map to place a marker`),F(`Hold Shift to add multiple`))}"
      data-shortcut="Shift + 3"
    >
      ${F(`Marker`)}
    </button>
    <input type="hidden" id="addedMarkerType" name="addedMarkerType" value="" />
    <button
      id="addRiver"
      data-tip="${N(F(`Click on map to place a river`),F(`Hold Shift to add multiple`))}"
      data-shortcut="Shift + 4"
    >
      ${F(`River`)}
    </button>
    <button id="addRoute" data-tip="${F(`Open route creation dialog`)}" data-shortcut="Shift + 5">${F(`Route`)}</button>
  </div>
  <div class="separator">${F(`Show`)}</div>
  <div class="grid">
    <button id="overviewCellsButton" data-tip="${F(`Cell Details`)}" data-shortcut="Shift + E">
      ${F(`Cells`)}
    </button>
    <button
      id="overviewChartsButton"
      data-tip="${F(`Data Charts`)}"
      data-shortcut="Shift + A"
    >
      ${F(`Charts`)}
    </button>
    <button id="openMinimapButton" data-tip="${F(`Click to open minimap overview. Click minimap to center view`)}">
      ${F(`Minimap`)}
    </button>
  </div>
  <div class="separator">${F(`Create`)}</div>
  <div class="grid">
    <button id="openSubmapTool" data-tip="${F(`Click to generate a submap from the current viewport`)}">${F(`Submap`)}</button>
    <button id="openTransformTool" data-tip="${F(`Click to transform the map`)}">${F(`Transform`)}</button>
    <button id="openWrapTool" data-tip="${F(`Adjust cell shapes with a brush`)}">${F(`Wrap`)}</button>
  </div>
`;V(`toolsContent`).innerHTML=ml,V(`toolsContent`).addEventListener(`click`,e=>{if(options.app.mode)return W(F(`Exit customization mode first`),`error`);if(!(e instanceof MouseEvent)||!(e.target instanceof HTMLElement)||e.target.tagName!==`BUTTON`)return;let t=qc.find(t=>t.id===e.target.id);t&&t.run(e)});var hl=`ken burgan
Sera's Nafitlaan
Richard Rogers
Hylobate
Colin deSousa
Aurelia De La Silla
Maciej Kontny
Ricky L Cain
Iggyflare
Garrett Renner
Michael Harris
Joshua Maly
Nigel Guest
Theo Hodges
BERTHEAS Frédéric
lilMoni
Δημήτρης Μάρκογιαννακης
Lee S.
Chris Dibbs
jarrad tait
Jacen Solo
Hannes Rotestam
Preston Hicks
Лонгин
Will Fink
ControlFreq
IllAngel
John Giardina
Thiago Prado
Zhang Dijon
NoBurny
thibault tersinet
scarletsky 
Nich Smith
Omegus
Karl Abrahamsson
Sara Fernandes
peetey897
Cooper Janse
G F
Glen Aultman-Bettridge
Nathan Rogers
Benjamin Mock
CadmiumMan 
Kirk Edwards
Leigh G
Thom Colyer
Frederik
C pstj
Zachary Pecora
Trevor D'Arcey
Ryan Gauvin
Shawn Moore
Jim Channon
Kyarou
Actual_Dio
Jim B Johnson
Robert Rinne
Zion 
Kenji Yamada
DerWolf 
RLKZ1022
Neyimadd
Aaron Blair
Mira Cyr
Bird Law Expert
S A Rudy
Sam Spoerle
angel carrillo
Alden Z
Holly Loveless
Sea Wolf
Atenfox 
Cyberate
E. Jason Davis
Caro Lyns
David Kaul
Charlotte Wiland
Kyle Barrett
Ian Grau-Fay
cameron cannon
RedSpaz
John Wick
Randy Ross
Rita
Ele
Johnathan Xavier Hutchinson
Andrew Stein
Ghettov Milan
Malke
TameMoon
Daniel Cooper
Markus Peham
The Next Level
Alexander Whittaker
Sidr Dim
William Markus
Jordan
Pleaseworkforonce 
Damon Gallaty
Trentin Bergeron
Emarandzeb
Laulajatar
Dale McBane
Chris Kohut
Preston Mitchell
Andrew Kircher
Frank Fewkes
Moist mongol
Joshua Xiong
Jan Bundesmann
www15o
Game Master Pro
jason baldrick
Exp1nt
w 
Shubham Jakhotiya
Braxton Istace
LesterThePossum
Rurikid
ojacid .
james 
A Patreon of the Ahts
BigE0021
Angelique Badger
Jonathan Williams
AntiBlock 
Redsauz
Florian Kelber
John Patrick Callahan Jr
Alexandra Vesey
Bas Kroot
Dzmitry Malyshau
PedanticSteve
Josh Wren
BLRageQuit
Dario Spadavecchia
Neutrix 
Markell
Rocky
Robert Landry
Skylar Mangum-Turner
Nick Mowry
Anjen Pai
Hope You're Well
Alexandre Boivin
Racussa
Mike Conley
Karen Blythe
Mark Sprietsma
Xavier privé
Tommy Mayfield
Václav Švec
Binks
Mackenzie 
Linn Browning
Writer's Consultant Page by George J.Lekkas
Andrew Hines
Wexxler 
Jason Matthew Wuerfel
Milo Cohen
Alan Buehne
Dominick Ormsby
Espen Sæverud
Rasmus Legêne
rbbalderama
Nobody679
Prince of Morgoth
Jaryd Armstrong
Gary Smith
ThyHolyDevil
良义 金
Andrew Pirkola
Dig
Chris Gray
Tyshaun Wise
Phoenix
Ethan Cook
Jordan Bellah
Petro Lombaard
Kass Frisson
Lazer Elf
Gavin Madrigal
Rox
PinkEvil
Martin Lorber
Emanuel Pietri
Alex Beard
Jeffrey Henning
Eric Alexander Cartaya
Dust Bunny
GameNight 
Beingus
Crys Cain
Lon Varnadore
Thomas Mortensen Hansen
Drinarius
Ed Wright
Adrian Wright
Zklaus 
Chris Bloom
PlayByMail.Net
Maxim Lowe
Aquelion
Tiber
Daydream1013
Page One Project
Clonetone
Egoensis 
Brad Wardell
Heaven N Lee
BarnabyJones
Paul Ingram
Lance Saba
Chad Riley
Austin
Rowland Kingman
Decimus Vitalis
Grayson McClead
Battleturtle1
Kristin Chernoff
Justin Mcclain
Patrick Jones
Esther Busch
Chance Mena
JimmyTheBob
Antiroo 
Dalton Clark
Guilherme Aguiar
Simon Drapeau
Akirsop
Radovan Zapletal
Vanessa Anjos
Rikard Wolff
Justa Badge
teco 47
Jake
Miguel Alejandro
Blargh Blarghmoomoo
Jakob Siegel
Grant A. Murray
Jarno Hallikainen
Jan Ka
Joshua Vaught
MaxOliver 
WarWizardGames
Evan-DiLeo 
Eric Moore
Kyle S
Alex Debus
Uniquenameosaurus 
Dean Dunakin
Jack 
Bryan Brake
McNeil Atticus Inksmudge
Char 
Tom Van Orden jr
Kendall Patterson
Akylos 
Barna Csíkos
Nicholas Grabstas
OldFarkas
Riley Seaman
Daniel Gill
Kyle Robertson
Natasha Taylor
Pierrick Bertrand
Jared.K
Dylan Devenny
logic_error
SashaTK
Steve Johnson
MontyBoosh 
Achillain 
Jaden 
Vito Martono
Thirty-OneR 
Eric Foley
ThatGuyGW 
Dee Chiu
James H. Anthony
Kevin Cossutta
MadNomadMedia
Darinius Dragonclaw Studios
Tsahyla (Triston Lightyear)
Christopher Whitney
María Martín López
Annie Rishor
Aram Sabatés
Jeppe Skov Jensen
Martin Seeger
Oneiris (Oni)
EternalDeiwos
Richard Keating
StroboWolf 
Rick Falkvinge
Zewen Senpai
Adam Butler
Kassidy 
Sadie Blackthorne
ErrorForever 
Seth Fusion
Gus 
Paul 
Lucid 
Allen Varney
Hannah May
Sankroh
Eliot Miller
Detocroix 
Meg Ziegler
rob bee
Anoplexian 
Marten F
Erin D. Smale
Johnpaul Morrow
Roekai 
Drunken_Legends 
Jesse Holmes
Maxwell Hill
Jan Dvořák
SirTobit 
G0atfather
Allen S. Rout
Pippa Mitchell
Austin Miller
Caner Oleas Pekgönenç
Alison Bull Bear
Bradley Edwards
Tertiary 
Daniel
Joshua E Goodwin
Shaun Alexander
Ryan Lege
Myrrhlin
Jesper Cockx
Noirbard 
Dice
Brian Drennen
Giant Monster Games
Reya C.
Krk
Endwords 
Jacob Harrington
RK
Michael Greiner
Steven Bennett
Brice Moss
Whakomatic x
Stephen Herron
kosmobius
ZizRenanim
Barished 
Maur Razimtheth
Aaron bateson
Diklyquill
Shawn Taylor
Brady R Rathbun
FlippantFeline 
Shadow
J 
Tamashi Toh
Huw Williams
Graves
ShadeByTheSea
The Dungeon Masters
Valerie Elise
Empi3
William Pucs
Michael Carmody
Marco Veldman
naikibens220
Jordon Phillips
_gfx_ 
F. Casanova
Jared McDaris
BlastWind 
Taldonix
Connor McMartin
Nexoness 
Guy 
Maggie 
AdvancedAzrielAngel
Alfred García
Norbert Žigmund
Jennifer
Titanium Tomes
John Ackley
Invad3r233
Jonathan Killstring
Jessica Thomas
Nikita Kondratjuks
Steve Hyatt
PoliticsBuff 
Ian arless
Karnat 
Hilton Williams
Kevin 
Katharina Haase
Hisham Bedri
Bird
JOSHUA QUALTIERI
Preston Brooks
Troy Schuler
DerGeisterbär 
L. V. Werneck
Marcus Hellyrr
yami
Daniel Eric Crosby
Augusto Chiarle
Doug Churchman
David Roza
Alexander Thomas
Ashley Wilson-Savoury
Nathan L Myers
Theresa Walsh
JP Roberts III
William Henry
OldbeanOldboy
Javasharp
Diagonath 
Gun Metal Games
Scott Marner
Alloyed Clavicle
Valerii Matskevych
Spencer Sherman
Nolan Moore
James Schellenger
Pat 
Dino Princip
Shawn Spencer
Timothée CALLET
KC138
Nylian 
Kate 
Markus Finster
CanadianGold 
AstralJacks 
Keith Marshall
Scott Davis
Joseph Miranda
Shaptarshi Joarder
Branndon
EP
Johan Fröberg
Sasquatch 
Chase Mayers
Sizz_TV 
Ryan Westcott
Nathan Mitchell
Curt Flood
Mikey 
E.M. White
Billy 
Vlad Tomash
Xariun
Luke Nelson
W Maxwell Cassity-Guilliom
Marty H
Aaron Meyer
Max Amillios
chris 
cyninge 
Omegavoid 
Fritjof Olsson
Crazypedia 
Duncan Thomson
William Merriott
Gold Tamarin
Lhoris 
Jonathan
Jon
Massimo Vella
Feuver 
aymeric 
Eric Schumann
Rei 
Fondue 
Paavi1
Wil Sisney
David Patterson
L
Justin Scheffers
Commieboo
Garrison Wood
Emsiron
Frosty
John Joseph Adams
The_Lone_Wanderer
Andrew Stein
Groonfish
soup
Bruno Haack Vilar
Ian Burke
Tentacle Shogun
Andrew Chandler
Fritz Wulfram
Doom Chupacabra
Zakharov
Dylan Fox
Alfred Piccioni
Avery Vreeland
Kennedy
Zack Wolf
Matjam
Jeff Johnston
Hunter Hawthorne
Sunsette 
Travis Love
Dakian Delomast
Kyle
Davis Walker
Naomi
Clément D
Jake Herr
ReV0LT
Jack Dawson
Queso y Libertad
RadioJay21H
NEO
Crecs
A AASD
Mikhail Ushakov
NoFun
AmbiguousCake
Madeline Naiman
2FingerzDown
Josiah Lulf
Vector Tragedy
yann
Blarghle Hargle
Jelke Boonstra
afistupmabum
Rob Frantz
Driver
Tr4v3l3r
Cooper Cantrell
Maximilien Bouillot
J.E. Ellis
Igor
John Todd
burning.rosary
Shane Roppel
Hank Agrippa
Noah Morris
Phil Karecki
Matthew Jarocki
Lucius Licinius Lucullus
Andrew Haney
Noah Morris
Phil Karecki
Matthew Jarocki
Lucius Licinius Lucullus
Andrew Haney
Jesse Luke
Lord_Luce
Neko no Maigo
Hossyboy 
Yasui Masatake
Jesse Roy
Remain
Douglas Rector
J Clark
Raine Logan
Matty Ice
DieMuetze
Dan Popoli
Marwyn
Kederalia
Whyse Wytch
Elliyevee
James Miller
Pirate Fish
David Leitner
Vyritecht
emre
Don't mail me
Isaac Wooten
MisterPete
Johanna Martin
Marmalade_MacGuffin
James Benware
FortunesFaded
breadsticks
Murderbits
Ben Jones
Marco Faltracco
L
silentArtifact
Keith Potter
Morgan Gilbert
Alengork Gamer
Don Johnson
Mish
effervescent
Trevor Sansom
Eric Christian Berg
Jamin
Aurelia De La Sella
morgan
Barry Gill
Wolf
Titan_650
Sebastian Tampu
dr_not_sam
Mie96
Riley
Amber Davis
tomtom1969vlbg
Eric Knight
Adeline Lefizelier
Jerry Palmer
Colin Lewis
ｌうｃｙ
Peyton
Silvershade
jim8333
Kevin
Jeffrey Brown
Tyler Riggs
Justin Warrington
Sovrynth Systems
Coffee
Justin
Paul Facknitz
William Fichou
Morphine
ussis6nad
Ælyndor
Patrick McEntee
y John
Sean O'Daniels
ShadowMole
FlightlessDutchman
Gawain Yeo
Tom Hollingworth
Scott Gunn
Gabe Hurd
Benjamin Sardinsky
Task_Failer
Gawain Yeo
Tom Hollingworth
Scott Gunn
Gabe Hurd
Benjamin Sardinsky
Task_Failer
Sable Crow
HaginZuria
Conor Pewterbaugh
Warren
f
YeOldeRaven`,gl=`https://github.com/Azgaar/Fantasy-Map-Generator`,_l=`${gl}/wiki`,vl=`
  <div class="aboutActions">
    <button
      id="startTourButton"
      data-tip="${F(`Take an interactive tour of the map generator`)}"
      style="flex: 1; border: 1px solid var(--header);"
    >
      ${F(`Interactive Tour`)}
    </button>
    <button
      id="getAppButton"
      data-tip="${F(`Install the Generator on your computer`)}"
      style="flex: 1; border: 1px solid var(--header);"
    >
      ${F(`Desktop App`)}
    </button>
  </div>
  <p>
    ${N(F(`{{- generator}} is an {{- openSource}} tool by Azgaar and Team.`,{generator:L(gl,F(`Fantasy Map Generator`)),openSource:L(`${gl}/blob/master/LICENSE`,F(`open source`))}),F(`You may use maps as they are, edit them or even create a new map from scratch.`),F(`Check out the {{- quickStart}}, {{- qaa}}, {{- video}} and {{- hotkeys}} for guidance.`,{quickStart:L(`${_l}/Quick-Start-Tutorial`,F(`Quick start tutorial`)),qaa:L(`${_l}/Q&A`,F(`Q&A page`)),video:L(`https://youtube.com/playlist?list=PLtgiuDC8iVR2gIG8zMTRn7T_L0arl9h1C`,F(`Video tutorial`)),hotkeys:L(`${_l}/Hotkeys`,F(`hotkeys`))}))}
  </p>
  <p>
    ${N(F(`Join our {{- discord}} and {{- reddit}} to ask questions, get help and share maps.`,{discord:L(`https://discordapp.com/invite/X7E84HU`,F(`Discord server`)),reddit:L(`https://www.reddit.com/r/FantasyMapGenerator/`,F(`Reddit community`))}),F(`The created maps can be used for free, even for commercial purposes.`))}
  </p>
  <p>
    ${N(F(`The project is under active development.`),F(`Creator and main maintainer: Azgaar.`),F(`To track the development progress see the {{- devboard}}.`,{devboard:L(`https://trello.com/b/7x832DG4/fantasy-map-generator`,F(`devboard`))}),F(`For older versions see the {{- changelog}}.`,{changelog:L(`${_l}/Changelog`,F(`changelog`))}),F(`Please report bugs {{- here}}.`,{here:L(`${gl}/issues`,F(`here`))}),F(`You can also contact me directly via {{- email}}.`,{email:`<a href="mailto:azgaar.fmg@yandex.by" target="_blank">${F(`email`)}</a>`}))}
  </p>
  <div
    style="
      background-color: #e85b46;
      padding: 0.4em;
      width: max-content;
      margin: 0.6em auto 0 auto;
      border: 1px solid #943838;
    "
  >
    <a
      href="https://www.patreon.com/azgaar"
      target="_blank"
      style="color: white; text-decoration: none; font-family: sans-serif"
    >
      <div>
        <div style="width: 0.8em; display: inline-block; padding: 0 0.2em; fill: white">
          <svg viewBox="0 0 569 546">
            <circle cx="362.589996" cy="204.589996" data-fill="1" id="Oval" r="204.589996" />
            <rect data-fill="2" height="545.799988" id="Rectangle" width="100" x="0" y="0" />
          </svg>
        </div>
        ${F(`SUPPORT ON PATREON`)}
      </div>
    </a>
  </div>
  <p>
    ${F(`Thanks for all supporters on {{- patreon}}!`,{patreon:`<a id="supportersLink" data-tip="${F(`Click to see list of supporters`)}">Patreon</a>`})}
  </p>
  <div style="display: flex; justify-content: center; padding: 0.4em; font-family: cursive">
    <a href="https://u24.gov.ua/" style="width: 80%" data-tip="${F(`Support Ukraine`)}" target="_blank">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 200">
        <rect width="100%" height="100%" fill="#005bbb"></rect>
        <rect y="50%" width="100%" height="50%" fill="#ffd500"></rect>
        <text x="50%" text-anchor="middle" font-size="5em" y="32%" fill="#f5f5f5">${F(`Support Ukraine`)}</text>
        <text x="50%" text-anchor="middle" font-size="4em" y="78%" fill="#005bdd">u24.gov.ua</text>
      </svg>
    </a>
  </div>
  <div style="text-align: left">
    <p>${F(`Check out our other projects`)}:</p>
    <div>• <a href="https://armoria.azgaarsfmg.com/" target="_blank">Armoria</a>: ${F(`a tool for creating coats of arms`)}</div>
    <div>• <a href="https://deorum.vercel.app" target="_blank">Deorum</a>: ${F(`gallery of fantasy characters`)}</div>
  </div>
  <ul class="share-buttons">
    <li>
      <a
        href="https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fazgaar.github.io%2FFantasy-Map-Generator%2F&quote="
        data-tip="${F(`Share on Facebook`)}"
        target="_blank"
        ><img alt="${F(`Share on Facebook`)}" src="images/Facebook.png" loading="lazy"
      /></a>
    </li>
    <li>
      <a
        href="https://twitter.com/intent/tweet?source=https%3A%2F%2Fazgaar.github.io%2FFantasy-Map-Generator&text=%23FantasyMapGenerator%0A%0Ahttps%3A//azgaar.github.io/Fantasy-Map-Generator"
        target="_blank"
        data-tip="${F(`Tweet`)}"
        ><img alt="${F(`Tweet`)}" src="images/Twitter.png" loading="lazy"
      /></a>
    </li>
    <li>
      <a
        href="http://pinterest.com/pin/create/button/?url=https%3A%2F%2Fazgaar.github.io%2FFantasy-Map-Generator"
        target="_blank"
        data-tip="${F(`Pin it`)}"
        ><img alt="${F(`Pin it`)}" src="images/Pinterest.png" loading="lazy"
      /></a>
    </li>
    <li>
      <a
        href="http://www.reddit.com/submit?url=https%3A%2F%2Fazgaar.github.io%2FFantasy-Map-Generator"
        target="_blank"
        data-tip="${F(`Submit to Reddit`)}"
        ><img alt="${F(`Submit to Reddit`)}" src="images/Reddit.png" loading="lazy"
      /></a>
    </li>
    <li>
      <a href="https://discord.gg/X7E84HU" target="_blank" data-tip="${F(`Join Discord server`)}"
        ><img alt="${F(`Join Discord server`)}" src="images/Discord.png" loading="lazy"
      /></a>
    </li>
  </ul>
`;V(`aboutContent`).innerHTML=vl;function yl(){let e=window.innerWidth<800?2:5,t=hl.split(`
`).sort();U.message({title:F(`Patreon supporters`),width:`min-width`,message:`<ul style="column-count: ${e}; column-gap: 2em">${t.map(e=>`<li>${e}</li>`).join(``)}</ul>`})}V(`startTourButton`).addEventListener(`click`,()=>G.UiTour.start()),V(`getAppButton`).addEventListener(`click`,()=>G.AppOffer.open()),V(`supportersLink`).addEventListener(`click`,yl),document.addEventListener(`keydown`,bl),document.addEventListener(`keyup`,xl);function bl(e){if(!El())return;let{code:t,ctrlKey:n,metaKey:r,altKey:i,shiftKey:a}=e;(n||r)&&t===`KeyS`?(e.preventDefault(),e.repeat||G.Save.toMachine(a)):(i&&!n&&!a&&e.preventDefault(),n&&[`KeyS`,`KeyC`].includes(t)&&e.preventDefault(),[`F1`,`F2`,`F6`,`F9`,`Tab`].includes(t)&&e.preventDefault(),wl(e)&&e.preventDefault())}function xl(e){if(!El()||(e.stopPropagation(),options.map.viewOnly&&!Cl(e)))return;let{code:t,key:n,ctrlKey:r,metaKey:i,shiftKey:a,altKey:o}=e,s=r||i||n===`Control`;if(s&&t===`KeyS`)return;let c=(a||n===`Shift`)&&!o,l=o&&(a||n===`Shift`)&&!s,u=lr(t),d=Dl();if(wl(e))B(`battleRun`)?.click();else if(t===`Space`)Tl(e);else if(t===`F1`)G.ReleaseNotes.open();else if(t===`F2`)_o();else if(t===`F6`)G.Save.toStorage();else if(t===`F9`)G.Load.quickLoad();else if(t===`Tab`)jc(e);else if(t===`Escape`)U.closeAll(void 0,{byEscape:!0}),Ac();else if(t===`Delete`)Al();else if(t===`KeyO`&&B(`canvas3d`))j.View3d.toggleOptions();else if(s&&t===`KeyQ`)va();else if(s&&t===`KeyC`)G.Save.toDropbox();else if(s&&t===`KeyZ`)B(`undo`)?.click();else if(s&&t===`KeyY`)B(`redo`)?.click();else if((c||l)&&t===`KeyH`)j.HeightmapEditor.open();else if((c||l)&&t===`KeyB`)j.BiomesEditor.open();else if((c||l)&&t===`KeyS`)j.StatesOverview.open();else if((c||l)&&t===`KeyP`)j.ProvincesEditor.open();else if((c||l)&&t===`KeyD`)j.DiplomacyOverview.open();else if((c||l)&&t===`KeyL`)j.LabelsOverview.open();else if((c||l)&&t===`KeyC`)j.CulturesEditor.open();else if((c||l)&&t===`KeyN`)j.NamesbasesOverview.open();else if((c||l)&&t===`KeyZ`)j.ZonesEditor.open();else if((c||l)&&t===`KeyR`)j.ReligionsEditor.open();else if((c||l)&&t===`KeyY`)j.EmblemsEditor.openDefault();else if((c||l)&&t===`KeyQ`)j.UnitsEditor.open();else if((c||l)&&t===`KeyO`)j.NotesEditor.open();else if((c||l)&&t===`KeyA`)j.ChartsOverview.open();else if((c||l)&&t===`KeyT`)j.BurgsOverview.open();else if((c||l)&&t===`KeyU`)j.RoutesOverview.open();else if((c||l)&&t===`KeyF`)j.FeaturesOverview.open();else if((c||l)&&t===`KeyV`)j.RiversOverview.open();else if((c||l)&&t===`KeyM`)j.MilitaryOverview.open();else if((c||l)&&t===`KeyK`)j.MarkersOverview.open();else if((c||l)&&t===`KeyE`)j.CellInfo.open();else if((c||l)&&t===`KeyG`)j.GoodsEditor.open();else if((c||l)&&t===`KeyJ`)j.JourneysOverview.open();else if((c||l)&&t===`KeyW`)j.WrapTool.open();else if((c||l)&&t===`KeyX`)j.DevelopmentEditor.open();else if((c||l)&&t===`Equal`&&!d)j.MeasurersEditor.open();else if(n===`!`)j.BurgCreator.toggle();else if(n===`@`)j.LabelCreator.toggle();else if(n===`#`)j.MarkerCreator.toggle();else if(n===`$`)j.RiverAutoCreator.toggle();else if(n===`%`)j.RouteCreator.open();else if(t===`BracketRight`)kl(t);else if(t===`BracketLeft`&&kl(t))return;else u&&(t!==`Equal`||!options.app.mode&&!d)?I.toggle(u):t===`ArrowLeft`?Bn(10,0):t===`ArrowRight`?Bn(-10,0):t===`ArrowUp`?Bn(0,10):t===`ArrowDown`?Bn(0,-10):n===`+`||n===`-`||n===`=`?Ol(n,d):n===`0`?Pn(1e3):n===`1`?q(1):n===`2`?q(2):n===`3`?q(3):n===`4`?q(4):n===`5`?q(5):n===`6`?q(6):n===`7`?q(7):n===`8`?q(8):n===`9`&&q(9)}var Sl=[`Space`,`F1`,`F2`,`F9`,`Tab`,`Escape`,`KeyO`,`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`];function Cl({code:e,key:t,ctrlKey:n,metaKey:r,altKey:i,shiftKey:a}){return n||r||i?!1:Sl.includes(e)?!0:/^[\d=+-]$/.test(t)?!(a&&e===`Equal`):!a&&!!lr(e)}function wl({code:e,ctrlKey:t,metaKey:n,altKey:r,shiftKey:i}){return e===`Space`&&!t&&!n&&!r&&!i&&U.isOpen(`battleScreen`)}function Tl(e){if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||Dl())return;let t=document.activeElement;t&&t!==document.body||j.Omnibar.open()}function El(){let e=document.activeElement,t=e?.tagName,n=e?.contentEditable;return!([`INPUT`,`SELECT`,`TEXTAREA`].includes(t??``)||t===`DIV`&&n===`true`||document.getSelection()?.toString())}function Dl(){return[...document.querySelectorAll(`[data-brush-size]`)].find(e=>e.offsetParent)??null}function Ol(e,t=Dl()){if(t){let n=Number(t.dataset.keyStep)||5,r=e===`-`?-n:n,i=Number(t.getAttribute(`min`))||5,a=Number(t.getAttribute(`max`))||100;t.value=String(qe(+t.value+r,i,a)),t.dispatchEvent(new Event(`input`,{bubbles:!0}))}else zn(e===`+`?1.2:.8)}function kl(e){return!B(`brushesButtons`)?.querySelector(`button.pressed`)&&!Dl()?!1:(Ol(e===`BracketLeft`?`-`:`+`),!0)}function Al(){let e=Array.from(document.querySelectorAll(`[role='dialog'] .fastDelete`)).find(e=>e.style.display!==`none`);e&&e.click();let t=Array.from(document.querySelectorAll(`[role='dialog']`)).filter(e=>e.style.display!==`none`);t.length&&t.forEach(e=>{e.querySelectorAll(`button`).forEach(e=>{e.textContent===F(`Remove`)&&e.click()})})}var jl=new WeakMap;function Ml(e,t=`${e}Header`){let n=B(t);if(!n)return;let r=Il(n);Rl(e,n),Fl(n);for(let t of Array.from(n.querySelectorAll(`.sortable`)))t.addEventListener(`click`,()=>Pl(e,t));Yn.onReset(e,`sorting`,()=>{zl(n,r),Fl(n)})}function Nl(e,t){let n=t.classList.contains(`alphabetically`)?`name`:`number`,r=t.className.includes(`icon-sort`),i=t.className.includes(`-down`)?`-up`:`-down`;!r&&n===`name`&&(i=`-up`);let a=t.parentNode;for(let e of Array.from(a.querySelectorAll(`div.sortable`)))for(let t of Array.from(e.classList))t.includes(`icon-sort`)&&e.classList.remove(t);t.classList.add(`icon-sort-${n}${i}`),Ll(e,a)}function Pl(e,t){Nl(e,t),Fl(t.parentNode)}function Fl(e){let t=e.querySelector(`div[class*='icon-sort']`);if(!t)return;let n=t.dataset.sortby,r=t.classList.contains(`alphabetically`),i=t.className.includes(`-down`)?-1:1,a=e.nextElementSibling;Array.from(a.children).sort((e,t)=>{let a=r?e.dataset[n]:Number(e.dataset[n]),o=r?t.dataset[n]:Number(t.dataset[n]);return a===void 0||o===void 0?0:(a>o?1:a<o?-1:0)*i}).forEach(e=>{a.appendChild(e)})}function Il(e){let t=e.querySelector(`div[class*='icon-sort']`);return t?{sortBy:t.dataset.sortby,alphabetically:t.classList.contains(`alphabetically`),direction:t.className.includes(`-down`)?-1:1}:null}function Ll(e,t){let n=Il(t);n&&Yn.set(e,`sorting`,n)}function Rl(e,t){let n=Yn.get(e,`sorting`,()=>Il(t));n&&(Array.from(t.querySelectorAll(`.sortable`)).find(e=>e.dataset.sortby===n.sortBy)?zl(t,n):Yn.remove(e,`sorting`))}function zl(e,t){for(let t of Array.from(e.querySelectorAll(`.sortable`)))for(let e of Array.from(t.classList))e.includes(`icon-sort`)&&t.classList.remove(e);if(!t)return;let n=Array.from(e.querySelectorAll(`.sortable`)).find(e=>e.dataset.sortby===t.sortBy);if(!n)return;let r=n.classList.contains(`alphabetically`)?`name`:`number`,i=t.direction===-1?`down`:`up`;n.classList.add(`icon-sort-${r}-${i}`)}function Bl(e,t,n){let r=n[t.sortBy];if(!r)return e;let i=e.map(e=>({item:e,key:r(e)}));i.sort((e,n)=>{if(t.alphabetically){let r=String(e.key),i=String(n.key);return(r>i?1:r<i?-1:0)*t.direction}return(Number(e.key)-Number(n.key))*t.direction});for(let t=0;t<i.length;t++)e[t]=i[t].item;return e}function Vl(e,t){let n=V(`${e}Header`),r=Il(n);Rl(e,n);for(let r of Array.from(n.querySelectorAll(`.sortable`)))r.addEventListener(`click`,()=>{Nl(e,r),t()});Yn.onReset(e,`sorting`,()=>{jl.delete(n),zl(n,r),t()})}function Hl(e,t,n){let r=V(`${e}Header`),i=Il(r);if(!i)return t;let a={};for(let e of n)e.sortBy&&(a[e.key]=e.sortBy);let o=[i,...(jl.get(r)||[]).filter(e=>e.sortBy!==i.sortBy)];jl.set(r,o);for(let e of o.toReversed())Bl(t,e,a);return t}vt(`fill-box`,`
  fill-box:not([disabled]) {
    cursor: pointer;
  }

  fill-box > svg {
    vertical-align: middle;
    pointer-events: none;
  }

  fill-box > svg > rect {
    stroke: #666666;
    stroke-width: 2;
  }
`);var Ul=document.createElement(`template`);Ul.innerHTML=`
  <svg>
    <rect x="0" y="0" width="100%" height="100%">
  </svg>
`;var Wl=class extends HTMLElement{constructor(){super(),this.appendChild(Ul.content.cloneNode(!0)),this.querySelector(`rect`)?.setAttribute(`fill`,this.fill),this.querySelector(`svg`)?.setAttribute(`width`,this.size),this.querySelector(`svg`)?.setAttribute(`height`,this.size)}connectedCallback(){this.dataset.tip||=N(F(`Fill style`),F(`Click to change`))}get fill(){return this.getAttribute(`fill`)||`#333`}set fill(e){this.setAttribute(`fill`,e),this.querySelector(`rect`)?.setAttribute(`fill`,e)}get size(){return this.getAttribute(`size`)||`1em`}};customElements.define(`fill-box`,Wl),vt(`slider-input`,`
  slider-input {
    display: flex;
    align-items: center;
    gap: .4em;
  }
`);var Gl=document.createElement(`template`);Gl.innerHTML=`
  <input type="range" />
  <input type="number" />
`;var Kl=class extends HTMLElement{static observedAttributes=[`min`,`max`,`step`];constructor(){super(),this.appendChild(Gl.content.cloneNode(!0));let e=this.querySelector(`input[type=range]`),t=this.querySelector(`input[type=number]`);e.min=t.min=this.getAttribute(`min`)||`0`,e.max=t.max=this.getAttribute(`max`)||`100`,e.step=t.step=this.getAttribute(`step`)||`1`,e.value=t.value=this.value||this.getAttribute(`value`)||`50`,e.addEventListener(`input`,this.handleEvent.bind(this)),t.addEventListener(`input`,this.handleEvent.bind(this)),e.addEventListener(`change`,this.handleEvent.bind(this)),t.addEventListener(`change`,this.handleEvent.bind(this))}attributeChangedCallback(e,t,n){if(n!==null)for(let t of this.querySelectorAll(`input`))t.setAttribute(e,n)}handleEvent(e){let t=e.target.value;if(Number.isNaN(Number(t))||t===``)return e.stopPropagation();let n=this.querySelector(`input[type=range]`),r=this.querySelector(`input[type=number]`);this.value=n.value=r.value=t,this.dispatchEvent(new CustomEvent(e.type,{detail:{value:t},bubbles:!0,composed:!0}))}set value(e){let t=this.querySelector(`input[type=range]`),n=this.querySelector(`input[type=number]`);t.value=n.value=e}get value(){return this.querySelector(`input[type=number]`).value}get valueAsNumber(){return this.querySelector(`input[type=number]`).valueAsNumber}};customElements.define(`slider-input`,Kl);var ql=(e,t)=>{R(I.get(`debug`).find()).selectAll(`text`).remove(),R(I.get(`debug`).find()).selectAll(`text`).data(e).enter().append(`text`).attr(`x`,(e,n)=>t[n][0]).attr(`y`,(e,n)=>t[n][1]).text(e=>e)},Jl=(e,t)=>{let n=Se(e),r=Te(e),i=Zn.get(styles.heightmap.groups.landHeights.options.scheme);e=e.map(e=>1-Be(e,r,n)),R(I.get(`debug`).find()).selectAll(`polygon`).remove(),R(I.get(`debug`).find()).selectAll(`polygon`).data(e).enter().append(`polygon`).attr(`points`,(e,n)=>String(rn.getPolygon(n,t))).attr(`fill`,e=>i(e)).attr(`stroke`,e=>i(e))},Yl=e=>{R(I.get(`debug`).find()).select(`#connections`).remove();let t=R(I.get(`debug`).find()).append(`g`).attr(`id`,`connections`).attr(`stroke-width`,.8),n=e.cells.p,r=e.cells.routes;for(let e in r)for(let i in r[e]){let[a,o]=n[e],[s,c]=n[i],[l,u]=[(a+s)/2,(o+c)/2],d=r[e][i];t.append(`line`).attr(`x1`,a).attr(`y1`,o).attr(`x2`,l).attr(`y2`,u).attr(`data-id`,d).attr(`stroke`,Sn[d%12])}},Xl=([e,t],{color:n=`red`,radius:r=.5})=>{R(I.get(`debug`).find()).append(`circle`).attr(`cx`,e).attr(`cy`,t).attr(`r`,r).attr(`fill`,n)},Zl=(e,{color:t=`red`,width:n=.5})=>{let r=St().curve(rr);R(I.get(`debug`).find()).append(`path`).attr(`d`,Ue(r(e))).attr(`stroke`,t).attr(`stroke-width`,n).attr(`fill`,`none`)},Ql=`river-cells.river-points.river-ownership.river-ends.river-parent.river-sea.river-unique.river-outlet.route-points.route-steps.route-links.route-cache.journey-points.journey-steps.marker-cells.burg-cells.burg-positions.burg-features.burg-routes.burg-markets.cell-burgs.state-centers.state-capitals.state-provinces.province-centers.province-capitals.culture-centers.religion-centers.regiment-cells.zone-cells.market-centers.cell-owners.lake-links.cell-arrays.cell-values.feature-data`.split(`.`),$l=[`h`,`t`,`f`,`haven`,`harbor`,`biome`,`pop`,`s`,`culture`,`state`,`province`,`religion`,`burg`,`good`,`r`,`fl`,`conf`,`market`],eu=new class{rules=Ql;check(){let e=new Map,t=(t,n)=>{let r=e.get(t)??[];r.push(String(n)),e.set(t,r)},{cells:n,features:r}=pack,i=n.i.length,a=e=>Number.isInteger(e)&&e>=0&&e<i,o=e=>a(e)&&!wt(e,pack),s=(e,t)=>e===t||n.c[e]?.includes(t),c=e=>{let t=-1;for(let n=e.length-1;n>=0;n--){let[r,i,o]=e[n];if(!a(o))return!0;let c=H.findCell(r,i);if(!s(o,c)&&!(a(t)&&s(t,c)))return!0;e[n-1]?.[2]!==o&&(t=o)}return!1},l=(e=[])=>e.filter(e=>e.i&&!e.removed),u=(e,t)=>!(!e[t]?.i||e[t].removed),d=e=>a(e)&&r[n.f[e]]?.type===`ocean`,{width:f,height:p}=options.map.graph,m=(e,t)=>e>0&&e<f&&t>0&&t<p,h=new Set(pack.rivers.map(e=>e.i));for(let e of pack.rivers){if(!Array.isArray(e.cells)){t(`river-cells`,e.i);continue}(e.cells.some(e=>e!==-1&&!a(e))||e.points&&e.points.length!==e.cells.length)&&t(`river-cells`,e.i),e.points?.some((t,n)=>a(e.cells[n])&&H.findCell(...t)!==e.cells[n])&&t(`river-points`,e.i),e.cells.some(e=>o(e)&&!h.has(n.r[e]))&&t(`river-ownership`,e.i),a(e.source)&&(a(e.mouth)||e.mouth===-1)||t(`river-ends`,e.i),e.parent&&!h.has(e.parent)&&t(`river-parent`,e.i),e.cells.slice(0,-1).some(d)&&t(`river-sea`,e.i);let r=e.cells.filter((t,n)=>t!==-1&&t!==e.cells[n-1]);new Set(r).size!==r.length&&t(`river-unique`,e.i);let i=e.cells.indexOf(-1),s=e.points?.at(-1);i!==-1&&(i<e.cells.length-1||s&&m(...s))&&t(`river-outlet`,e.i)}let g=new Set(pack.routes.map(e=>e.i)),_=new Set;for(let e of pack.routes){c(e.points)&&t(`route-points`,e.i);for(let n=1;n<e.points.length;n++){let[r,i]=[e.points[n-1][2],e.points[n][2]];_.add(`${r}-${i}`).add(`${i}-${r}`),a(r)&&a(i)&&!s(r,i)&&t(`route-steps`,e.i)}}for(let[e,r]of Object.entries(n.routes??{}))for(let[n,i]of Object.entries(r))a(+e)&&a(+n)&&g.has(i)&&_.has(`${e}-${n}`)||t(`route-links`,e);for(let e of S.listConnections())_.has(e)||t(`route-cache`,e);for(let e of pack.journeys??[])for(let n of e.segments){let{points:r}=n;c(r)&&t(`journey-points`,e.i),de.getDomain(n.transport)!==`air`&&r.some(([,,e],t)=>t&&a(e)&&!s(r[t-1][2],e))&&t(`journey-steps`,e.i)}for(let e of pack.markers)a(e.cell)&&H.findCell(e.x,e.y)===e.cell||t(`marker-cells`,e.i);let v=new Set,y=new Set((pack.markets??[]).map(e=>e.i));for(let e of l(pack.burgs)){(!o(e.cell)||n.burg[e.cell]!==e.i||v.has(e.cell))&&t(`burg-cells`,e.i),v.add(e.cell),a(e.cell)&&H.findCell(e.x,e.y)!==e.cell&&t(`burg-positions`,e.i);let i=e.port?r[e.port]:void 0;(e.feature!==n.f[e.cell]||e.port&&(!i||i.land))&&t(`burg-features`,e.i),a(e.cell)&&!Object.keys(n.routes?.[e.cell]??{}).length&&t(`burg-routes`,e.i),y.has(n.market?.[e.cell]??0)||t(`burg-markets`,e.i)}for(let e=0;e<i;e++){let r=n.burg[e];r&&(!u(pack.burgs,r)||pack.burgs[r].cell!==e)&&t(`cell-burgs`,e)}for(let e of l(pack.states)){let r=pack.burgs[e.capital];!e.capital||!u(pack.burgs,e.capital)?t(`state-capitals`,e.i):e.center!==r.cell&&t(`state-centers`,e.i),!e.capital&&n.state[e.center]!==e.i&&t(`state-centers`,e.i),e.provinces?.some(e=>!u(pack.provinces,e))&&t(`state-provinces`,e.i);for(let n of e.military??[])a(n.cell)||t(`regiment-cells`,`${e.i}-${n.i}`)}for(let e of l(pack.provinces)){e.burg&&!u(pack.burgs,e.burg)&&t(`province-capitals`,e.i);let r=n.province[e.center]===e.i;(!a(e.center)||!r&&pack.burgs[e.burg]?.cell!==e.center)&&t(`province-centers`,e.i)}for(let e of l(pack.cultures))o(e.center)||t(`culture-centers`,e.i);for(let e of l(pack.religions))o(e.center)||t(`religion-centers`,e.i);for(let e of pack.zones)e.cells.some(e=>!a(e))&&t(`zone-cells`,e.i);for(let e of pack.markets??[])u(pack.burgs,e.centerBurgId)||t(`market-centers`,e.i);let b=[[n.state,pack.states],[n.culture,pack.cultures],[n.province,pack.provinces],[n.religion,pack.religions]];for(let[e,n]of b)for(let r=0;r<i;r++)e?.[r]&&!u(n,e[r])&&t(`cell-owners`,r);for(let e of r)e?.type===`lake`&&(e.outlet&&!h.has(e.outlet)||e.inlets?.some(e=>!h.has(e)))&&t(`lake-links`,e.i);for(let e of $l)n[e]?.length!==i&&t(`cell-arrays`,e);for(let e=0;e<i;e++)(!Number.isFinite(n.pop?.[e])||o(e)&&!n.biome?.[e])&&t(`cell-values`,e);for(let e of r)e&&(!e.name||e.type!==`ocean`&&!e.group)&&t(`feature-data`,e.i);return Ql.flatMap(t=>{let n=e.get(t);return n?[{rule:t,count:n.length,examples:n.slice(0,5)}]:[]})}},tu=new class{smoothHeightmap(){grid.cells.h.forEach((e,t)=>{let n=[e,...grid.cells.c[t].map(e=>grid.cells.h[e])],r=ge(n);grid.cells.h[t]=wt(t,grid)?Math.min(r,19):Math.max(r,20)})}resamplePrimaryGridData(e,t,n,r,i){grid.cells.h=new Uint8Array(grid.points.length),grid.cells.temp=new Int8Array(grid.points.length),grid.cells.prec=new Uint8Array(grid.points.length);let a=t.cells.p.map(([e,t],n)=>[e,t,n]),o=Ct(a),s=Ct(a.filter(([,,n])=>wt(t.cells.g[n],e))),{width:c,height:l}=i;grid.points.forEach(([r,i],a)=>{let[u,d]=n(r,i),f=o.find(u,d,1/0)?.[2];if(f===void 0)return;let p=t.cells.g[f],m=u<0||u>c||d<0||d>l,h=m?s.find(u,d,1/0)?.[2]:void 0,g=h===void 0?19:e.cells.h[t.cells.g[h]];grid.cells.h[a]=m?g:e.cells.h[p],grid.cells.temp[a]=e.cells.temp[p],grid.cells.prec[a]=e.cells.prec[p]}),r>=2&&this.smoothHeightmap()}process(e){let{projection:t,inverse:n,scale:r}=e,i=structuredClone(grid),a=Qn.snapshot(),{graph:o}=options.map,s={width:o.width,height:o.height};if(o.width=e.width??o.width,o.height=e.height??o.height,o.points=we(options.generation.graph.density),grid=rn.generate(options.map.seed),pack={},this.resamplePrimaryGridData(i,a.pack,n,r,s),Pe.markupGrid(),rn.addDeepDepressionLakes(),rn.openNearSeaLakes(),Ce.calculate(),dn.generate(),H.generate(),!pack.cells.i.length)throw Error(`The area holds no land`);Pe.markupPack(),un.generate(),Wt.createDefaultRuler(),Qn.restore(a,{projection:t,inverse:n,scale:r,rivers:`restore`,relief:!1})}},nu=e=>{let t=new SpeechSynthesisUtterance(e),n=speechSynthesis.getVoices();n.length&&(t.voice=n[Number(options.app.ui.speakerVoice)]??t.voice),speechSynthesis.speak(t)},ru={get pack(){return pack},get grid(){return grid},get options(){return options},get styles(){return styles},...En,...bn,...pt,...qn,...bt,...f,...ht,...Re,...ve,...l,...je,...Je,...tn,speak:nu,getFileName:tr,VERSION:Nt,DEAL_KINDS:ke,mapHistory:kt,log:K,fonts:An,heightmapTemplates:Ee,precreatedHeightmaps:es,Accounts:mn,AddedLabels:Ut,Biomes:cn,Burgs:Ne,Coastline:ne,Coordinates:Ce,Cultures:se,CustomIcons:xe,Deals:me,Development:t,EconomyDebug:Gt,Emblems:De,ErasePipeline:Ri,Features:Pe,GenerationPipeline:Li,Goods:O,Corruption:Jt,GraphOverride:en,Grid:rn,HeightmapGenerator:ln,Ice:un,IconSets:ue,Icons:_e,Journeys:Cn,Labels:u,Lakes:m,Legends:ut,Dates:re,Events:h,Lore:qr,MapEntities:b,MapIntegrity:eu,MapRestoration:Qn,Markers:Ii,Markets:be,Measurers:Wt,Military:hn,NameBases:o,Names:C,Notes:wn,Ocean:Ze,Options:E,Output:Xt,Pack:H,Pins:A,Population:_,Precipitation:Xe,Production:Kt,Prosperity:Zt,Provinces:y,Relief:ee,Religions:Kr,Resample:tu,Rivers:r,Routes:S,Stability:gn,StateOrders:Yt,States:i,Styles:$n,Tags:a,Taxes:$t,Temperature:dn,Trade:qt,TradeRoutes:Qt,TradeTraffic:ot,Transports:de,Zones:Ir,Layers:I,StyleWriter:er,ViewportLayers:tt,TradeAnimation:at,EmblemRenderer:rt,getLabelsData:it,fitLegendBox:Ye,Controllers:j,Services:G,toast:W,StatusLine:Bt,Dialog:U,zoomTo:Rn,resetZoom:Pn,setMapZoom:q,setZoomExtent:In,setTranslateExtent:Fn,invokeActiveZooming:Ln,regenerateMap:go,regeneratePrompt:_o,generateMapWithSeed:Cr,restoreSeed:Tr,showSeedHistoryDialog:wr,applyLayersPreset:Rc,applyURLLayers:zc,toggleOptions:jc,hideOptions:Ac,changeCellsDensity:Ds,initiateAutosave:ma,toggleSaveReminder:va,copyMapURL:za,cleanupData:jt,drawCellsValue:(e,t=pack.cells.p)=>ql(e,t),drawPolygons:e=>Jl(e,grid),drawRouteConnections:()=>Yl(pack),drawPoint:Xl,drawPath:Zl,getVertexPath:e=>te(e,pack)};Object.defineProperty(window,"FMG",{value:ru}),xa({generate:ho,regenerateMap:go,regeneratePrompt:_o,syncOptionInputs:gs,changeCellsDensity:Ds,openTab:Mc,pickMapFile:Sc,showExportPane:oc,applyLayersPreset:Rc,applyURLLayers:zc,mapCommands:qc,openEconomyRegeneration:$c,openMilitaryRegeneration:el,isLinkable:Kc});export{ea as A,qr as B,Ma as C,ba as D,Ca as E,Ki as F,or as G,Ir as H,Wi as I,rr as K,Ri as L,Yi as M,Xi as N,la as O,Ji as P,Ii as R,ka as S,Ea as T,gr as U,Kr as V,ir as W,Oa as _,Ml as a,wa as b,mo as boot,Dc as c,Ho as d,io as f,Ia as g,La as h,Fl as i,ia as j,na as k,is as l,Va as m,tu as n,Vl as o,uo as p,eu as r,Hl as s,nu as t,es as u,ja as v,Aa as w,Ta as x,Da as y,Mi as z};