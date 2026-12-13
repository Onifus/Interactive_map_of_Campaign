import{B as e,i as t,o as n}from"./node-utils-DZOQ1SIg.js";import{t as r}from"./controllers-giRj72ER.js";import{Vn as i,g as a,tr as o}from"./options-model-7_SKwtv2.js";import{g as s,r as c,t as l}from"./pack-generator-_h43_zbv.js";import{y as u}from"./color-utils-BSTuseue.js";import{A as d,j as f,t as p}from"./layers-BieeO5oI.js";import{t as m}from"./drag-DBsoJCzI.js";import{n as h,t as g}from"./brush-circle-jTkHtmou.js";import{t as _}from"./dialog-wfmHf93L.js";import{f as v}from"./app-hGBC1d86.js";import{t as y}from"./status-line-BXymBlDz.js";import{t as b}from"./toasts-DsaQWZkL.js";import{t as x}from"./brush-utils-B5xtY9tr.js";import{D as S,r as C}from"./index-COZyPlgz.js";import{a as w,t as T}from"./relief-previews-DB3j5xMZ.js";var E=null,D=0,O=()=>`<option value="">${C(`Default (style)`)}</option>`+i.sets.map(e=>`<option value="${e}">${o[e]}</option>`).join(``),k=e=>i.types.flatMap(({type:t,label:n,variants:r})=>u(1,r+1).map(r=>{let a=i.symbolId({type:t,variant:r},e);return w(a,` data-type="${t}" data-variant="${r}" data-symbol="${a}" data-tip="${C(`Select {{icon}}`,{icon:n})}"`)})).join(``),A=()=>t(`reliefEditorSet`).value||styles.relief.options.set;function j(e){let n=e.dataset.type;if(!n)return null;let r=t(`reliefEditorSet`).value;return i.ref(n,Number(e.dataset.variant)||1,r||void 0)}function M(e,t){return!t||`type`in e&&i.symbolId(e,styles.relief.options.set)===t}function ee(n){options.app.mode||(_.closeAll(`.stable`),p.show(`relief`),E=$(n),e(p.get(`relief`).getEl()).call(m().on(`start`,P)).classed(`draggable`,!0),N(),F(),t(`reliefEditorSet`).value=E&&`set`in E&&E.set||``,q(),L(),_.open(`reliefEditor`,{title:C(`Edit Relief Icons`),width:`27em`,position:{my:`left top`,at:`left+10 top+10`,of:`#map`},onClose:ne}))}function N(){_.destroy(`reliefEditor`);let e={Size:`${C(`Size`)}:`,Radius:`${C(`Radius`)}:`,Spacing:`${C(`Spacing`)}:`},n=(t,n,r,i,a,o=!1)=>`
    <div id="relief${t}Div" class="reliefRow" data-tip="${n}"${o?` hidden`:``}>
      <div class="reliefEditorLabel">${e[t]}</div>
      <input id="relief${t}" type="range" min="${r}" max="${i}" value="${a}" />
      <input id="relief${t}Number" type="number" min="${r}" value="${a}" />
    </div>`,i=`<div id="reliefEditor" class="dialog">
    <style>
      #reliefEditor { display: flex; flex-direction: column; gap: 4px; }
      #reliefEditor > div { width: auto; }
      #reliefEditor [hidden] { display: none !important; }
      #reliefEditor .reliefRow { display: flex; align-items: center; gap: 4px; }
      #reliefEditor .reliefEditorLabel { flex: none; width: 4em; font-style: italic; }
      #reliefEditor .reliefRow input[type="range"] { flex: 1; min-width: 0; }
      #reliefEditor .reliefRow input[type="number"] { flex: none; width: 4em; }
      #reliefEditor .reliefSet { display: flex; align-items: center; gap: 4px; margin-left: auto; min-width: 0; }
      #reliefEditor .reliefSet .reliefEditorLabel { width: auto; }
      #reliefEditorSet { min-width: 0; }
      #reliefIconsDiv { display: grid; grid-template-columns: repeat(auto-fill, minmax(36px, 1fr)); gap: 3px; }
      #reliefSetIcons { display: contents; }
      #reliefIconsSeletionAny { text-anchor: middle; dominant-baseline: central; font-size: 12px; }
      #reliefBottom { margin: 6px 0 0 6px; }
      #reliefIconsDiv svg {
        box-sizing: border-box;
        width: 100%;
        height: auto;
        aspect-ratio: 1;
        padding: 3px;
        background-color: #e7e6e4;
        border: 1px solid #a9a9a9;
        border-radius: 2px;
        cursor: pointer;
      }
      #reliefIconsDiv svg:hover { border-color: #5c5c5c; background-color: #eef6fb; }
      #reliefIconsDiv svg.pressed { border-color: #b3352c; background-color: #f2f2f2; }
    </style>
    <div id="reliefTools" class="reliefRow">
      <div class="reliefEditorLabel">${C(`Mode`)}:</div>
      <button id="reliefIndividual" data-tip="${C(`Edit individual selected icon`)}" class="icon-info pressed"></button>
      <button id="reliefBulkAdd" data-tip="${C(`Place icons in a bulk`)}" class="icon-brush"></button>
      <button id="reliefBulkRemove" data-tip="${C(`Remove icons in a bulk`)}" class="icon-eraser"></button>
      <label class="reliefSet" data-tip="${C(`Relief set the icons are drawn in: the style's, or one pinned for the icon`)}">
        <span class="reliefEditorLabel">${C(`Set`)}:</span>
        <select id="reliefEditorSet">${O()}</select>
      </label>
    </div>
    ${n(`Size`,C(`Set icon size for individual icon or for bulk placement`),2,50,5)}
    ${n(`Radius`,C(`Set brush radius for icons placement on deletion`),1,100,15,!0)}
    ${n(`Spacing`,C(`Set spacing between relief icons`),2,20,5,!0)}
    <div id="reliefIconsDiv" data-tip="${C(`Select icon`)}">
      <div id="reliefSetIcons"></div>
      <svg id="reliefIconsSeletionAny" hidden viewBox="0 0 40 40" data-tip="${C(`Select any type of icons`)}"><text x="20" y="20">${C(`Any`)}</text></svg>
    </div>
    <div id="reliefBottom">
      <button id="reliefEditStyle" data-tip="${C(`Edit style in Style Editor`)}" class="icon-adjust"></button>
      <button id="reliefEditRules" data-tip="${C(`Edit the relief rules: hills, mountains and other relief placed by elevation`)}" class="icon-mountain"></button>
      <button id="reliefPickIcon" data-tip="${C(`Select own your own relief icon`)}" class="icon-plus"></button>
      <button id="reliefCopy" data-tip="${C(`Copy selected relief icon`)}" class="icon-clone"></button>
      <button id="reliefMoveFront" data-tip="${C(`Move selected relief icon to front`)}" class="icon-level-up"></button>
      <button id="reliefMoveBack" data-tip="${C(`Move selected relief icon back`)}" class="icon-level-down"></button>
      <button
        id="reliefRemove"
        data-tip="${C(`Remove selected relief icon or icon type`)}"
        data-shortcut="Delete"
        class="icon-trash fastDelete"
      ></button>
    </div>
  </div>`;t(`dialogs`).insertAdjacentHTML(`beforeend`,i);for(let e of document.querySelectorAll(`#reliefEditor .reliefRow input[type=range]`)){let n=t(`${e.id}Number`);e.addEventListener(`input`,()=>n.value=e.value),n.addEventListener(`input`,()=>e.value=n.value)}t(`reliefIndividual`).addEventListener(`click`,z),t(`reliefBulkAdd`).addEventListener(`click`,B),t(`reliefBulkRemove`).addEventListener(`click`,U),t(`reliefSize`).addEventListener(`input`,G),t(`reliefSizeNumber`).addEventListener(`input`,G),t(`reliefEditorSet`).addEventListener(`change`,K),t(`reliefIconsDiv`).addEventListener(`click`,e=>{let t=e.target.closest(`svg`);t&&J.call(t)}),t(`reliefEditStyle`).addEventListener(`click`,()=>void r.StyleEditor.open(`relief`)),t(`reliefEditRules`).addEventListener(`click`,()=>void r.ReliefRulesEditor.open()),t(`reliefPickIcon`).addEventListener(`click`,Y),t(`reliefCopy`).addEventListener(`click`,Z),t(`reliefMoveFront`).addEventListener(`click`,()=>Q(`front`)),t(`reliefMoveBack`).addEventListener(`click`,()=>Q(`back`)),t(`reliefRemove`).addEventListener(`click`,te)}function P(e){let t=$(e.sourceEvent?.target);if(!t)return;let n=t.x-e.x,r=t.y-e.y;e.on(`drag`,e=>{t.x=S(n+e.x,2),t.y=S(r+e.y,2),f()})}function F(){t(`reliefTools`).querySelector(`button.pressed`)?t(`reliefBulkAdd`).classList.contains(`pressed`)?B():t(`reliefBulkRemove`).classList.contains(`pressed`)&&U():z()}function I(e){let n=t(`reliefIconsDiv`);if(n.querySelectorAll(`svg.pressed`).forEach(e=>{e.classList.remove(`pressed`)}),!E)return;let r=i.symbolId(E,e);n.querySelector(`svg[data-symbol="${r}"]`)?.classList.add(`pressed`)}function L(){if(!E)return;let e=S(E.s*styles.relief.options.size);t(`reliefSize`).value=t(`reliefSizeNumber`).value=String(e)}function R(e){t(`reliefSizeDiv`).hidden=!e.size,t(`reliefRadiusDiv`).hidden=!e.radius,t(`reliefSpacingDiv`).hidden=!e.spacing,t(`reliefIconsSeletionAny`).toggleAttribute(`hidden`,!e.any)}function z(){t(`reliefTools`).querySelectorAll(`button.pressed`).forEach(e=>{e.classList.remove(`pressed`)}),t(`reliefIndividual`).classList.add(`pressed`),R({size:!0,radius:!1,spacing:!1,any:!1}),h(),L(),v(),y.unpin(`reliefBrush`)}function B(){t(`reliefTools`).querySelectorAll(`button.pressed`).forEach(e=>{e.classList.remove(`pressed`)}),t(`reliefBulkAdd`).classList.add(`pressed`),R({size:!0,radius:!0,spacing:!0,any:!1});let n=t(`reliefIconsDiv`);n.querySelector(`svg.pressed`)?.id===`reliefIconsSeletionAny`&&(t(`reliefIconsSeletionAny`).classList.remove(`pressed`),n.querySelector(`svg[data-type]`)?.classList.add(`pressed`)),e(`#viewbox`).style(`cursor`,`crosshair`).call(m().on(`start`,H)).on(`touchmove mousemove`,V),y.pin(`reliefBrush`,C(`Drag to place relief icons within radius`))}function V(e){let r=n(e,this),i=+t(`reliefRadiusNumber`).value;g(r[0],r[1],i)}function H(e){let r=t(`reliefIconsDiv`).querySelector(`svg.pressed`),a=r&&j(r);if(!a){b(C(`Select icon`),`error`);return}let o=+t(`reliefRadiusNumber`).value,c=+t(`reliefSpacingNumber`).value,d=+t(`reliefSizeNumber`).value,p=styles.relief.options.size,m=s(pack.relief.map(({x:e,y:t,s:n})=>[e+n/2,t+n/2])),h=x(o/2,(e,t)=>{u(Math.ceil(o/10)).forEach(()=>{let n=Math.PI*2*Math.random(),r=o*Math.random(),s=e+r*Math.cos(n),u=t+r*Math.sin(n);if(m.find(s,u,c)||pack.cells.h[l.findCell(s,u)]<20)return;let f=S(d/p/2*(Math.random()*.4+.8),2);m.add([s,u]),i.insert({...a,x:S(s-f,2),y:S(u-f,2),s:S(f*2,2)})})}),[_,v]=n(e,this),y=!1;e.on(`drag`,function(e){let[t,r]=n(e,this);g(t,r,o),y||(y=!0,h.moveTo(_,v)),h.moveTo(t,r),f()})}function U(){t(`reliefTools`).querySelectorAll(`button.pressed`).forEach(e=>{e.classList.remove(`pressed`)}),t(`reliefBulkRemove`).classList.add(`pressed`),R({size:!1,radius:!0,spacing:!1,any:!0}),e(`#viewbox`).style(`cursor`,`crosshair`).call(m().on(`start`,W)).on(`touchmove mousemove`,V),y.pin(`reliefBrush`,C(`Drag to remove relief icons in radius`))}function W(e){let r=t(`reliefIconsDiv`).querySelector(`svg.pressed`);if(!r){b(C(`Select icon`),`error`);return}let i=+t(`reliefRadiusNumber`).value,a=r.dataset.symbol,o=s();for(let e of pack.relief)M(e,a)&&o.add([e.x+e.s/2,e.y+e.s/2,e]);let l=x(i/2,(e,t)=>{let n=c(e,t,i,o);if(!n.length)return;let r=new Set(n.map(e=>e[2]));for(let e of n)o.remove(e);pack.relief=pack.relief.filter(e=>!r.has(e)),E&&r.has(E)&&(E=null),f()}),[u,d]=n(e,this),p=!1;e.on(`drag`,function(e){let[t,r]=n(e,this);g(t,r,i),p||(p=!0,l.moveTo(u,d)),l.moveTo(t,r)})}function G(){if(!E||!t(`reliefIndividual`).classList.contains(`pressed`))return;let e=+t(`reliefSizeNumber`).value/styles.relief.options.size,n=(e-E.s)/2;E.s=e,E.x=S(E.x-n,2),E.y=S(E.y-n,2),f()}function K(){if(E&&`type`in E&&t(`reliefIndividual`).classList.contains(`pressed`)){let e=t(`reliefEditorSet`).value;e?E.set=e:delete E.set,f()}q()}async function q(){let e=++D,n=t(`reliefSetIcons`);n.replaceChildren();let r=A();try{if(await a.retry(i.iconSetId(r)),e!==D||!n.isConnected)return;n.innerHTML=k(r),I(r),await T(n,r)}catch{}}function J(){if(!this.classList.contains(`pressed`)&&(t(`reliefIconsDiv`).querySelectorAll(`svg.pressed`).forEach(e=>{e.classList.remove(`pressed`)}),this.classList.add(`pressed`),t(`reliefIndividual`).classList.contains(`pressed`)&&E)){let e=j(this);if(!e)return;X({...e,x:E.x,y:E.y,s:E.s})}}function Y(){if(!E)return void b(C(`Please select a relief icon on the map`),`error`);let e=E;r.IconPicker.open({current:`icon`in e?e.icon:``,live:!0,onPick:t=>{if(!E)return;let{x:n,y:r,s:i}=e;X(t?{icon:t,x:n,y:r,s:i}:e),I(A())}})}function X(e){let t=pack.relief.indexOf(E);t>=0&&(pack.relief[t]=e),E=e,f()}function Z(){if(!E)return;let{x:e,y:t}=E;do e-=3,t-=3;while(pack.relief.some(n=>n.x===e&&n.y===t));let n={...E,x:e,y:t};pack.relief.push(n),E=n,f()}function Q(e){if(!E)return;let t=pack.relief.indexOf(E);t<0||(pack.relief.splice(t,1),e===`front`?pack.relief.push(E):pack.relief.unshift(E),f())}function te(){let e=t(`reliefTools`).querySelector(`button.pressed`)?.id===`reliefIndividual`,n=t(`reliefIconsDiv`).querySelector(`svg.pressed`)?.dataset.symbol,r=e?new Set(E?[E]:[]):new Set(pack.relief.filter(e=>M(e,n))),i=e?C(`Are you sure you want to remove the icon?`):n?C(`Are you sure you want to remove all {{icon}} icons ({{icons}})?`,{icon:n,icons:r.size}):C(`Are you sure you want to remove all icons ({{icons}})?`,{icons:r.size});_.confirm({title:C(`Remove`),message:i,confirm:C(`Remove`),onConfirm:()=>{pack.relief=pack.relief.filter(e=>!r.has(e)),E=null,f(),_.close(`reliefEditor`)}})}function $(e){if(e?.tagName!==`use`)return null;let t=e.dataset.id;return t&&d(t)||null}function ne(){D++;let n=!t(`reliefIndividual`).classList.contains(`pressed`);e(p.get(`relief`).find()).on(`.drag`,null).classed(`draggable`,!1),E=null,h(),n&&v(),y.unpin(`reliefBrush`),_.destroy(`reliefEditor`)}var re={open:ee};export{re as ReliefEditor};
