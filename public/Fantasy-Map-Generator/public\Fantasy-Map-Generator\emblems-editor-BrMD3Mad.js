import{B as e,a as t,i as n}from"./node-utils-DZOQ1SIg.js";import{IconPicker as r}from"./icon-picker-DkE1y0TC.js";import{n as i,t as a}from"./pictures-Dr3oJEKc.js";import{t as o}from"./tinctures-CsgIeV6I.js";import{Br as s,Lr as c,Pr as l,g as u,m as d,rt as f}from"./options-model-7_SKwtv2.js";import{t as ee}from"./drag-DBsoJCzI.js";import{at as p,dt as m,t as h,ut as te,yt as g}from"./layers-BieeO5oI.js";import{cloneEmblem as ne,emblemURL as re,loadEmblemIcons as _}from"./emblem-image-1CsijIDG.js";import{n as v}from"./file-name-B95gRTjS.js";import{t as y}from"./dialog-wfmHf93L.js";import{r as ie}from"./highlight-BwdUrd2f.js";import{t as b}from"./status-line-BXymBlDz.js";import{t as x}from"./toasts-DsaQWZkL.js";import{u as ae}from"./common-utils-WLCLjkSy.js";import{r as oe}from"./local-db-TeeI9UQv.js";import{D as S,f as se,p as ce,r as C,u as le,w}from"./index-COZyPlgz.js";import{t as ue}from"./drawability-ChXguDT3.js";var de=c({type:l(`armoria:coa`),version:l(1),session:s(),coa:i.schema,svg:s()}),fe=class{sessions=new Map;start(e,t,n,r=new URL(i.GUI).origin){for(let[e,n]of this.sessions)n.key===t&&this.sessions.delete(e);let a=crypto.randomUUID();return this.sessions.set(a,{target:e,key:t,map:n,origin:r}),a}receive(e,t){let n=de.safeParse(e.data);if(!n.success)return null;let{session:r,coa:i,svg:a}=n.data,o=this.sessions.get(r);return!o||e.origin!==o.origin||o.map!==t?null:{target:o.target,coa:i,svg:a}}},T=C(`Size of this emblem, 0 hides it. Change a whole category in Menu ⭢ Style ⭢ Emblems`),pe=`
  #emblemEditor { padding: .5em .7em .6em; }
  #emblemEditor > div { width: auto; }
  #emblemEditor .preview { width: 12em; height: 12em; margin: 0 auto .2em; }
  #emblemEditor .preview svg { width: 100%; height: 100%; overflow: visible; }
  #emblemArmiger { display: block; margin-bottom: .5em; text-align: center; }
  #emblemEditor .fields { display: grid; grid-template-columns: 6.4em minmax(0, 1fr); align-items: center; gap: .3em .4em; }
  #emblemEditor .fields .row { display: contents; }
  #emblemEditor .fields .row.hidden { display: none; }
  #emblemEditor .tincture { display: flex; align-items: center; gap: .35em; }
  #emblemEditor .tincture select { flex: 1; min-width: 0; }
  #emblemEditor .swatch { flex: none; width: 1.1em; height: 1.1em; border: 1px solid #0006; border-radius: 2px; }
  #emblemEditor .fields label { white-space: nowrap; padding: .15em .35em; border-radius: 3px; transition: background-color .3s ease-out; }
  #emblemEditor .fields label.active { background-color: #54ca7733; font-weight: bold; }
  #emblemEditor .fields select { width: 100%; min-width: 0; margin: 0; }
  #emblemEditor .fields hr { grid-column: 1 / -1; width: 100%; margin: .2em 0; border: 0; border-top: 1px solid #0000001f; }
  #emblemEditor .size { display: flex; align-items: center; gap: .4em; }
  #emblemEditor .size input[type="range"] { flex: 1; min-width: 0; margin: 0; }
  #emblemEditor .size input[type="number"] { width: 3.8em; margin: 0; }
  #emblemEditor .armoria { margin-top: .6em; }
  #emblemEditor .armoria button { width: 100%; margin: 0; padding: .4em; font-weight: bold; }
  #emblemEditor .armoria p { margin: .3em 0 0; font-size: .85em; opacity: .75; text-align: center; }
  #emblemEditor .toolbar { display: grid; grid-template-columns: repeat(7, 1fr); gap: .25em; margin-top: .7em; }
  #emblemEditor .control { display: flex; align-items: center; gap: .3em; margin-top: .4em; }
  #emblemEditor .control.hidden { display: none; }
  #emblemEditor .control input[type="text"] { flex: 1; min-width: 0; margin: 0; }
  #emblemEditor .control input[type="number"] { width: 4.6em; margin: 0; }
  #emblemEditor .control button { margin: 0; }
  #emblemEditor #emblemDownloadControl button { flex: 1; }
  #emblemEditor #emblemPasteControl { flex-direction: column; align-items: stretch; }
  #emblemPaste { box-sizing: border-box; width: 100%; height: 18em; margin: 0; resize: vertical; font: .85em/1.3 monospace; white-space: pre; tab-size: 2; }
`,E,D,O,k,A=new fe,j=i.GUI;async function me(){let e=pack.states.find(e=>e.i&&!e.removed&&e.coa),t=pack.burgs.find(e=>e.i&&!e.removed&&e.coa),n=e?`state`:`burg`,r=e??t;if(!r?.coa){x(C(`No emblems to edit, please generate states and burgs first`),`error`);return}let i=`${n}COA${r.i}`;await m.trigger(i,r.coa),M(n,i,r)}function M(e,t,n,r){if(!options.app.mode){if(!t&&r)ge(r);else{if(!e||!t||!n?.coa)return;E=e,D=t,O=n}he(),$(),k?.(),k=te($),N(),y.open(`emblemEditor`,{title:C(`Edit Emblem`),resizable:!0,width:`22em`,height:`auto`,position:{my:`left top`,at:`left+10 top+10`,of:`svg`},onClose:Ie})}}function he(){y.destroy(`emblemEditor`);let e=`<div id="emblemEditor" class="dialog stable">
      <style>${pe}</style>
      <div class="preview"><svg viewBox="0 0 200 200"><use id="emblemImage"></use></svg></div>
      <b id="emblemArmiger"></b>
      <div class="fields">
        <label for="emblemStates" data-tip="${C(`Select state`)}">${C(`State`)}</label>
        <select id="emblemStates" data-tip="${C(`Select state`)}"></select>
        <label for="emblemProvinces" data-tip="${C(`Select province in state`)}">${C(`Province`)}</label>
        <select id="emblemProvinces" data-tip="${C(`Select province in state`)}"></select>
        <label for="emblemBurgs" data-tip="${C(`Select burg in province or state`)}">${C(`Burg`)}</label>
        <select id="emblemBurgs" data-tip="${C(`Select burg in province or state`)}"></select>
        <hr />
        <div id="emblemShapeRow" class="row">
        <label for="emblemShapeSelector" data-tip="${C(`Select shape of the emblem`)}">${C(`Shape`)}</label>
          <select id="emblemShapeSelector" data-tip="${C(`Select shape of the emblem`)}">
            <option value="">${C(`None`)}</option>
            <optgroup label="${C(`Basic`)}">
              <option value="heater">${C(`Heater`)}</option>
              <option value="spanish">${C(`Spanish`)}</option>
              <option value="french">${C(`French`)}</option>
            </optgroup>
            <optgroup label="${C(`Regional`)}">
              <option value="horsehead">${C(`Horsehead`)}</option>
              <option value="horsehead2">${C(`Horsehead Edgy`)}</option>
              <option value="polish">${C(`Polish`)}</option>
              <option value="hessen">${C(`Hessen`)}</option>
              <option value="swiss">${C(`Swiss`)}</option>
            </optgroup>
            <optgroup label="${C(`Historical`)}">
              <option value="boeotian">${C(`Boeotian`)}</option>
              <option value="roman">${C(`Roman`)}</option>
              <option value="kite">${C(`Kite`)}</option>
              <option value="oldFrench">${C(`Old French`)}</option>
              <option value="renaissance">${C(`Renaissance`)}</option>
              <option value="baroque">${C(`Baroque`)}</option>
            </optgroup>
            <optgroup label="${C(`Specific`)}">
              <option value="targe">${C(`Targe`)}</option>
              <option value="targe2">${C(`Targe`)} 2</option>
              <option value="pavise">${C(`Pavise`)}</option>
              <option value="wedged">${C(`Wedged`)}</option>
              <option value="embowed">${C(`Embowed`)}</option>
            </optgroup>
            <optgroup label="${C(`Banner`)}">
              <option value="flag">${C(`Flag`)}</option>
              <option value="pennon">${C(`Pennon`)}</option>
              <option value="guidon">${C(`Guidon`)}</option>
              <option value="banner">${C(`Banner`)}</option>
              <option value="dovetail">${C(`Dovetail`)}</option>
              <option value="gonfalon">${C(`Gonfalon`)}</option>
              <option value="pennant">${C(`Pennant`)}</option>
            </optgroup>
            <optgroup label="${C(`Simple`)}">
              <option value="round">${C(`Round`)}</option>
              <option value="oval">${C(`Oval`)}</option>
              <option value="vesicaPiscis">${C(`Vesica Piscis`)}</option>
              <option value="square">${C(`Square`)}</option>
              <option value="diamond">${C(`Diamond`)}</option>
              <option value="hexagon">${C(`Hexagon`)}</option>
            </optgroup>
            <optgroup label="${C(`Fantasy`)}">
              <option value="fantasy1">${C(`Fantasy`)} 1</option>
              <option value="fantasy2">${C(`Fantasy`)} 2</option>
              <option value="fantasy3">${C(`Fantasy`)} 3</option>
              <option value="fantasy4">${C(`Fantasy`)} 4</option>
              <option value="fantasy5">${C(`Fantasy`)} 5</option>
            </optgroup>
            <optgroup label="${C(`Middle Earth`)}">
              <option value="noldor">${C(`Noldor`)}</option>
              <option value="gondor">${C(`Gondor`)}</option>
              <option value="easterling">${C(`Easterling`)}</option>
              <option value="erebor">${C(`Erebor`)}</option>
              <option value="ironHills">${C(`Iron Hills`)}</option>
              <option value="urukHai">${C(`UrukHai`)}</option>
              <option value="moriaOrc">${C(`Moria Orc`)}</option>
            </optgroup>
          </select>
        </div>
        <div id="emblemFieldRow" class="row">
          <label for="emblemField" data-tip="${C(`Tincture of the field`)}">${C(`Field`)}</label>
          <div class="tincture"><span class="swatch"></span><select id="emblemField"></select></div>
        </div>
        <div id="emblemChargeRows" class="row">
          <label for="emblemChargeTincture" data-tip="${C(`Tincture of the main charge. A raster picture keeps its own colours`)}">${C(`Charge`)}</label>
          <div class="tincture"><span class="swatch"></span><select id="emblemChargeTincture"></select></div>
          <label for="emblemChargeSizeNumber" data-tip="${C(`Size of the main charge`)}">${C(`Charge size`)}</label>
          <div class="size" data-tip="${C(`Size of the main charge`)}">
            <input id="emblemChargeSizeSlider" type="range" min=".2" max="3" step=".05" />
            <input id="emblemChargeSizeNumber" type="number" min=".2" max="3" step=".05" />
          </div>
        </div>
        <label for="emblemSizeNumber" data-tip="${T}">${C(`Map size`,{context:`emblem`})}</label>
        <div class="size" data-tip="${T}">
          <input id="emblemSizeSlider" type="range" min="0" max="5" step=".1" />
          <input id="emblemSizeNumber" type="number" min="0" max="5" step=".1" />
        </div>
      </div>
      <div class="armoria">
        <button id="emblemsArmoria" type="button" data-tip="${C(`Open the emblem in Armoria, the heraldry editor: your changes show on the map as you make them`)}"><span class="icon-font"></span> ${C(`Edit in Armoria`)}</button>
      </div>
      <div class="toolbar">
        <button id="emblemsPaste" data-tip="${C(`Edit the COA string by hand, or paste an Armoria edit link, API link or COA string`)}" class="icon-pencil"></button>
        <button id="emblemsCharge" data-tip="${C(`Set the charge: choose, link or upload a picture to place on the field`)}" class="icon-chess-knight"></button>
        <button id="emblemsUpload" data-tip="${C(`Replace the whole emblem with a picture: choose, link or upload an image, such as a ready coat of arms`)}" class="icon-shield-alt"></button>
        <button id="emblemsDownload" data-tip="${C(`Download the emblem as an image`)}" class="icon-download"></button>
        <button id="emblemsGallery" data-tip="${C(`Download all emblems as an HTML gallery (open it in a browser; preparing takes a while)`)}" class="icon-layer-group"></button>
        <button id="emblemsRegenerate" data-tip="${C(`Regenerate the emblem`)}" class="icon-shuffle"></button>
        <button id="emblemsFocus" data-tip="${C(`Show the area or place of the emblem`)}" class="icon-target"></button>
      </div>
      <div id="emblemPasteControl" class="control hidden">
        <textarea id="emblemPaste" spellcheck="false" placeholder="${C(`Armoria link or COA string`)}" data-tip="${C(`The emblem's COA string: edit it, or replace it with an Armoria link or COA string, then Apply`)}"></textarea>
        <button id="emblemPasteApply" type="button" data-tip="${C(`Apply the pasted emblem`)} (Ctrl+Enter)">${C(`Apply`)}</button>
      </div>
      <div id="emblemDownloadControl" class="control hidden">
        <input id="emblemsDownloadSize" data-tip="${C(`Image size in pixels`)}" type="number" value="500" step="100" min="100" max="10000" />
        <span>px</span>
        <button id="emblemsDownloadSVG" data-tip="${C(`Scalable vector image: best quality, opens in a browser or Inkscape`)}">SVG</button>
        <button id="emblemsDownloadPNG" data-tip="${C(`Lossless raster image with a transparent background`)}">PNG</button>
        <button id="emblemsDownloadJPG" data-tip="${C(`Compressed raster image on a white background`)}">JPG</button>
      </div>
    </div>`;n(`dialogs`).insertAdjacentHTML(`beforeend`,e),n(`emblemStates`).oninput=_e,n(`emblemProvinces`).oninput=ve,n(`emblemBurgs`).oninput=ye,n(`emblemShapeSelector`).oninput=be,n(`emblemField`).oninput=xe,n(`emblemChargeTincture`).oninput=Se,n(`emblemChargeSizeSlider`).oninput=L,n(`emblemChargeSizeNumber`).oninput=L,n(`emblemSizeSlider`).oninput=V,n(`emblemSizeNumber`).oninput=V,n(`emblemsRegenerate`).onclick=Ee,n(`emblemsArmoria`).onclick=De,n(`emblemsCharge`).onclick=()=>ke(`charge`),n(`emblemsUpload`).onclick=()=>ke(`whole`),n(`emblemsPaste`).onclick=()=>J(`emblemPasteControl`),n(`emblemPasteApply`).onclick=()=>void W();let t=n(`emblemPaste`);t.onkeydown=e=>{e.key===`Enter`&&(e.ctrlKey||e.metaKey)&&W()},t.onpaste=()=>setTimeout(U),t.onchange=U,n(`emblemsDownload`).onclick=()=>J(`emblemDownloadControl`),n(`emblemsDownloadSVG`).onclick=()=>Y(`svg`),n(`emblemsDownloadPNG`).onclick=()=>Y(`png`),n(`emblemsDownloadJPG`).onclick=()=>Y(`jpeg`),n(`emblemsGallery`).onclick=Me,n(`emblemsFocus`).onclick=Te}function ge(e){let t=e.parentNode,n=t.dataset.group===`burgEmblems`?`burg`:t.dataset.group===`provinceEmblems`?`province`:`state`,r=+e.dataset.i,i=Z(n,r);if(!i)throw Error(`Cannot edit ${n} emblem ${r}`);E=n,D=`${E}COA${r}`,O=i}function N(){let e=E,t=O,r=n(`emblemStates`),i=n(`emblemProvinces`),a=n(`emblemBurgs`),o=0,s=0,c=0;for(let[t,n]of[[r,`state`],[i,`province`],[a,`burg`]])t.previousElementSibling?.classList.toggle(`active`,e===n);e===`state`?o=t.i:e===`province`?(s=t.i,o=pack.states[t.state].i):(c=t.i,s=pack.cells.province[t.cell]?pack.provinces[pack.cells.province[t.cell]].i:0,o=t.state??0);let l=pack.burgs.filter(e=>e.i&&!e.removed&&e.coa);r.options.length=0,l.filter(e=>!e.state).length&&r.options.add(new Option(pack.states[0].name,`0`,!1,!o)),pack.states.filter(e=>e.i&&!e.removed).forEach(e=>{r.options.add(new Option(e.name,String(e.i),!1,e.i===o))}),i.options.length=0,i.options.add(new Option(``,`0`,!1,!s)),pack.provinces.filter(e=>!e.removed&&e.state===o).forEach(e=>{i.options.add(new Option(e.name,String(e.i),!1,e.i===s))}),a.options.length=0,a.options.add(new Option(``,`0`,!1,!c)),l.filter(e=>s?pack.cells.province[e.cell]===s:e.state===o).forEach(e=>{a.options.add(new Option(e.capital?`👑 ${e.name}`:e.name,String(e.i),!1,e.i===c))}),a.options[0].disabled=!0,m.trigger(D,t.coa),P()}function P(){let e=O;if(!e.coa)return;n(`emblemImage`).setAttribute(`href`,`#${D}`);let t=e.fullName||e.name;E===`burg`&&(t=C(`Burg of {{- burg}}`,{burg:t})),n(`emblemArmiger`).textContent=t??``;let r=n(`emblemShapeSelector`);r.value=e.coa.shield??(`icon`in e.coa?``:`heater`);let i=e.coa,a=I(),o=!!a&&!f.chargeIcon(a.charge)&&!!u.kind(a.charge);n(`emblemShapeRow`).classList.toggle(`hidden`,!o&&!(`icon`in i)),n(`emblemFieldRow`).classList.toggle(`hidden`,!o),n(`emblemChargeRows`).classList.toggle(`hidden`,!o),o&&!(`icon`in i)&&B(`emblemField`,i.t1),o&&a&&(B(`emblemChargeTincture`,a.t),n(`emblemChargeSizeSlider`).value=String(a.size??1),n(`emblemChargeSizeNumber`).value=String(a.size??1));let s=n(`emblemPaste`);if(document.activeElement!==s){let e=H(i);s.value=e?JSON.stringify(e,null,2):``}let c=e.coa.size??1;n(`emblemSizeSlider`).value=String(c),n(`emblemSizeNumber`).value=String(c)}function _e(){let e=+n(`emblemStates`).value;if(e){if(!Q(`state`,e))return}else{let e=pack.burgs.filter(e=>e.i&&!e.removed&&!e.state);if(!e.length||!Q(`burg`,e[0].i))return}N()}function ve(){let e=+n(`emblemProvinces`).value;if(e){if(!Q(`province`,e))return}else if(!Q(`state`,+n(`emblemStates`).value))return;N()}function ye(){Q(`burg`,+n(`emblemBurgs`).value)&&N()}function be(){let e=n(`emblemShapeSelector`),r=e.value,i=O.coa;if(r)`icon`in i?O.coa=F(i.icon,r,i):i.shield=r;else if(!(`icon`in i)){let t=i.charges?.[0]&&f.chargeArt(i.charges[0].charge);if(!t){e.value=i.shield??`heater`,x(C(`Only an emblem with a charge can show it without a shield`),`warn`);return}O.coa={icon:t,...f.placement(i)}}K(i),t(D)?.remove(),m.trigger(D,O.coa),p(E,O.i),P()}function F(e,t,n){return{t1:`argent`,shield:t,charges:[{charge:f.chargeOf(e),t:`gules`,p:`e`,size:1.5}],...f.placement(n)}}function I(){let e=O.coa;return`icon`in e?void 0:e.charges?.[0]}function xe(){let e=O.coa;`icon`in e||(e.t1=n(`emblemField`).value,R())}function Se(){let e=I();e&&(e.t=n(`emblemChargeTincture`).value,R())}function L(e){let t=I(),n=+e.currentTarget.value;t&&n>0&&(t.size=n,R())}function R(){m.trigger(D,O.coa),P()}var z=[[C(`Metals`),o.metals],[C(`Colours`),o.colours],[C(`Stains`),o.stains]];function B(e,t){let r=n(e);r.innerHTML=(z.some(([,e])=>t in e)?``:`<option value="${ce(t)}">${ce(Ce(t))}</option>`)+z.map(([e,t])=>`<optgroup label="${e}">${Object.keys(t).map(e=>`<option value="${e}">${le(e)}</option>`).join(``)}</optgroup>`).join(``),r.value=t,r.previousElementSibling.style.background=we(t)}function Ce(e){let[t,n,r]=e.split(`-`);return r?`${le(t.replace(`semy_of_`,`semy of `).replace(/([a-z])([A-Z])/g,`$1 $2`).toLowerCase())}: ${n} and ${r}`:e}function we(e){let[,t,n]=e.split(`-`);return n?`repeating-linear-gradient(45deg, ${g[t]??t} 0 3px, ${g[n]??n} 3px 6px)`:g[e]??e}function Te(){ie(E,O)}function V(e){let t=w(+e.currentTarget.value||0,0,5);n(`emblemSizeSlider`).value=String(t),n(`emblemSizeNumber`).value=String(t);let{x:r,y:i}=O.coa;f.place(`${E}:${O.i}`,r??null,i??null,t),p(E,O.i)}function Ee(){let e=O.coa;f.regenerateOne(`${E}:${O.i}`),K(e),m.trigger(D,O.coa),p(E,O.i),P()}function H(e){if(`icon`in e)return i.pictureCoa(d.get(e.icon));let{size:t,x:n,y:r,...a}=e;return a}function De(){let e=H(O.coa)??{t1:`sable`};e.charges?.some(({charge:e})=>!f.chargeIcon(e)&&u.kind(e))&&x(C(`Armoria cannot show pictures from the icon library: those charges are missing there`),`warn`);let t=A.start({type:E,id:O.i,entity:O,queue:Promise.resolve()},`${E}:${O.i}`,options.map,new URL(j).origin),n=new URL(j);n.searchParams.set(`coa`,JSON.stringify(e)),n.searchParams.set(`from`,`FMG`),n.searchParams.set(`session`,t),n.searchParams.set(`returnOrigin`,location.origin),ae(n.href)}function U(){let e=n(`emblemPaste`);try{e.value=JSON.stringify(i.parse(e.value),null,2)}catch{}}async function W(){try{let e=n(`emblemPaste`).value;await G(E,O.i,i.parse(e))}catch(e){x(se(e),`error`)}}async function G(e,t,n,r){let i=Z(e,t);if(!i)return;let o=options.map,s=i.coa;if(ue(n))i.coa={...n,...f.placement(s)};else{if(!r)throw Error(C(`This COA uses art FMG cannot draw`));let t=Oe(s),c=t??d.newId(),l=new File([r],`armoria.svg`,{type:`image/svg+xml`}),u=await a.fromFile(l,c,`emblem`);if(options.map!==o||Z(e,i.i)!==i)return;t?d.update(t,{...u,coa:n}):d.add({id:c,...u,coa:n}),i.coa={icon:c,...f.placement(i.coa)},t||x(C(`This COA uses art FMG cannot draw`),`warn`)}K(s),q(e,t)&&(m.trigger(D,i.coa),P()),p(e,t)}function Oe(e){if(`icon`in e&&i.pictureCoa(d.get(e.icon)))return Object.values(u.uses(e.icon)).reduce((e,t)=>e+(t??0),0)===1?e.icon:void 0}function K(e){`icon`in e&&i.pictureCoa(d.get(e.icon))&&(Object.keys(u.uses(e.icon)).length||d.remove(e.icon))}function q(e,t){return y.isOpen(`emblemEditor`)&&E===e&&O.i===t}window.addEventListener(`message`,e=>{let t=A.receive(e,options.map);if(!t)return;let n=t.target;n.queue=n.queue.then(async()=>{Z(n.type,n.id)===n.entity&&await G(n.type,n.id,t.coa,t.svg)}).catch(e=>x(se(e),`error`))});function ke(e){let t=O,n=E,a=D,o=options.map,s=t.coa,c=`icon`in s?``:s.charges?.[0]?f.chargeArt(s.charges[0].charge)??``:``;r.open({current:`icon`in s?s.icon:e===`charge`?c:``,preferCustom:!0,profile:`emblem`,onPick:r=>{if(!r||options.map!==o||Z(n,t.i)!==t)return;let s=t.coa,c=i.pictureCoa(d.get(r));if(c&&ue(c))t.coa={...c,...f.placement(s)},K({icon:r});else if(e===`whole`||c)t.coa={icon:r,...f.placement(s)};else if(`icon`in s){let e=s.shield??f.getShield(t.culture??0,t.state);t.coa=F(r,e,s)}else{let e=f.chargeOf(r);s.charges?.length?s.charges[0]={...s.charges[0],charge:e}:s.charges=[{charge:e,t:/^(argent|or)$/.test(s.t1)?`gules`:`or`,p:`e`,size:1.5}]}K(s),m.trigger(a,t.coa),p(n,t.i),q(n,t.i)&&P()}})}function J(e){for(let[t,r]of Object.entries({emblemPasteControl:`emblemsPaste`,emblemDownloadControl:`emblemsDownload`})){let i=t===e&&n(t).classList.contains(`hidden`);if(n(t).classList.toggle(`hidden`,!i),n(r).classList.toggle(`pressed`,i),!i)continue;let a=n(t).querySelector(`input, textarea`);a instanceof HTMLTextAreaElement&&a.setSelectionRange(0,0),a?.focus()}}async function Y(e){await m.trigger(D,O.coa);let t=n(D);await _([t]);let r=+n(`emblemsDownloadSize`).value,i=await re(t,r,e!==`svg`),a=document.createElement(`a`);a.download=`${v(`Emblem ${O.fullName||O.name}`)}.${e}`,e===`svg`?Ae(i,a):je(e,i,a,r),J(`emblemDownloadControl`)}function Ae(e,t){t.href=e,t.click()}function je(e,t,n,r){let i=document.createElement(`canvas`),a=i.getContext(`2d`);i.width=r,i.height=r;let o=new Image;o.src=t,o.onload=()=>{e===`jpeg`&&(a.fillStyle=`#fff`,a.fillRect(0,0,i.width,i.height)),a.drawImage(o,0,0,i.width,i.height);let t=i.toDataURL(`image/${e}`,.92);n.href=t,n.click(),window.setTimeout(()=>window.URL.revokeObjectURL(t),6e3)}}function X(e,t){return new XMLSerializer().serializeToString(ne(e,t))}async function Me(){let e=v(`Emblems Gallery`),r=pack.states.filter(e=>e.i&&!e.removed&&e.coa),i=pack.provinces.filter(e=>e.i&&!e.removed&&e.coa),a=pack.burgs.filter(e=>e.i&&!e.removed&&e.coa);await Ne(r,i,a),await _([...document.querySelectorAll(`#coas > svg`)]);let o=`<a href="javascript:history.back()">${C(`Go Back`)}</a>`,s=`<div><h2>${C(`States`)}</h2>${r.map(e=>{let t=n(`stateCOA${e.i}`);return`<figure id="state_${e.i}"><a href="#provinces_${e.i}"><figcaption>${e.fullName}</figcaption>${X(t,200)}</a></figure>`}).join(``)}</div>`,c=r.map(e=>{let t=i.filter(t=>t.state===e.i),r=t.map(e=>{let t=n(`provinceCOA${e.i}`);return`<figure id="province_${e.i}"><a href="#burgs_${e.i}"><figcaption>${e.fullName}</figcaption>${X(t,200)}</a></figure>`}).join(``);return t.length?`<div id="provinces_${e.i}">${o}<h2>${e.fullName} provinces</h2>${r}</div>`:``}).join(``),l=r.map(e=>{let n=a.filter(t=>t.state===e.i),r=i.filter(t=>t.state===e.i).map(e=>{let r=n.filter(t=>pack.cells.province[t.cell]===e.i),i=r.map(e=>{let n=t(`burgCOA${e.i}`);return n?`<figure id="burg_${e.i}"><figcaption>${e.name}</figcaption>${X(n,200)}</figure>`:``}).join(``);return r.length?`<div id="burgs_${e.i}">${o}<h2>${e.fullName} burgs</h2>${i}</div>`:``}).join(``),s=n.filter(e=>!pack.cells.province[e.cell]).map(e=>{let n=t(`burgCOA${e.i}`);return n?`<figure id="burg_${e.i}"><figcaption>${e.name}</figcaption>${X(n,200)}</figure>`:``}).join(``);return s&&(r+=`<div><h2>${e.fullName} burgs under direct control</h2>${s}</div>`),r}).join(``),u=a.filter(e=>!e.state),d=u.length?`<div><h2>${C(`Independent burgs`)}</h2>${u.map(e=>{let n=t(`burgCOA${e.i}`);return n?`<figure id="burg_${e.i}"><figcaption>${e.name}</figcaption>${X(n,200)}</figure>`:``}).join(``)}</div>`:``,f=`<a href="https://azgaar.github.io/Fantasy-Map-Generator" target="_blank">${C(`Azgaar's Fantasy Map Generator`)}</a>`,ee=`<a target="_blank" href="https://github.com/Azgaar/Armoria#license">${C(`the license`)}</a>`,p=`<!DOCTYPE html>
    <html>
      <head>
        <title>${C(`{{map}} Emblems Gallery`,{map:options.map.lore.name})}</title>
      </head>
      <style type="text/css">
        body { margin: 0; padding: 1em; font-family: serif; }
        h1, h2 { font-family: "Forum"; }
        div { width: 100%; max-width: 1018px; margin: 0 auto; border-bottom: 1px solid #ddd; }
        figure { margin: 0 0 2em; display: inline-block; transition: 0.2s; }
        figure:hover { background-color: #f6f6f6; }
        figcaption { text-align: center; margin: 0.4em 0; width: 200px; font-family: "Overlock SC"; }
        address { width: 100%; max-width: 1018px; margin: 0 auto; }
        a { color: black; }
        figure > a { text-decoration: none; }
        div > a { float: right; font-family: var(--monospace); margin-top: 0.8em; }
      </style>
      <link href="https://fonts.googleapis.com/css2?family=Forum&family=Overlock+SC" rel="stylesheet" />
      <body>
        <div><h1>${C(`{{map}} Emblems Gallery`,{map:options.map.lore.name})}</h1></div>
        ${s} ${c} ${l} ${d}
        <address>${C(`Generated by {{- generator}}. The tool is free, but images may be copyrighted, see {{- license}}`,{generator:f,license:ee})}</address>
      </body>
    </html>`;oe(p,`${e}.html`,`text/plain`)}async function Ne(e,t,n){b.pin(`emblemsDownload`,C(`Preparing for download...`),`warn`);let r=e.map(e=>m.trigger(`stateCOA${e.i}`,e.coa)),i=t.map(e=>m.trigger(`provinceCOA${e.i}`,e.coa)),a=n.map(e=>m.trigger(`burgCOA${e.i}`,e.coa)),o=[...r,...i,...a];await Promise.allSettled(o),b.unpin(`emblemsDownload`)}function Pe(e){let t=Number(this.getAttribute(`x`))-e.x,n=Number(this.getAttribute(`y`))-e.y;e.on(`drag`,function(e){this.setAttribute(`x`,String(t+e.x)),this.setAttribute(`y`,String(n+e.y))}),e.on(`end`,function(e){let r=Number(this.parentNode.getAttribute(`font-size`))*Number.parseFloat(this.getAttribute(`width`)||`1`)/2,i=Fe(this.parentElement?.dataset.group),a=Number(this.dataset.i),o=i&&Number.isInteger(a)?Z(i,a):void 0;if(!i||!o)return;let{width:s,height:c}=options.map.graph,l=w(S(t+e.x+r,2),0,s),u=w(S(n+e.y+r,2),0,c);f.place(`${i}:${a}`,l,u,o.coa.size??null),p(i,a)})}function Fe(e){if(e===`burgEmblems`)return`burg`;if(e===`provinceEmblems`)return`province`;if(e===`stateEmblems`)return`state`}function Z(e,t){let n=e===`burg`?pack.burgs[t]:e===`province`?pack.provinces[t]:pack.states[t];return n?.coa?n:void 0}function Q(e,t){let n=Z(e,t);return n?(E=e,D=`${e}COA${t}`,O=n,!0):!1}function $(){e(h.get(`emblems`).find()).selectAll(`use`).call(ee().on(`drag`,Pe)).classed(`draggable`,!0)}function Ie(){k?.(),k=void 0,e(h.get(`emblems`).find()).selectAll(`use`).on(`.drag`,null).attr(`class`,null),O=null,y.destroy(`emblemEditor`)}var Le={open:M,openDefault:me};export{Le as EmblemsEditor};
