import{B as e,i as t,o as n}from"./node-utils-DZOQ1SIg.js";import{t as r}from"./controllers-giRj72ER.js";import{n as i}from"./named-places-Lioo174M.js";import{A as a,Ft as o,k as s,ln as c,v as l}from"./options-model-7_SKwtv2.js";import{n as ee}from"./prosperity-CxcqafeQ.js";import{h as te,n as u,w as ne}from"./units-ZBYdi_vD.js";import{dt as re,st as d,t as f}from"./layers-BieeO5oI.js";import{i as p}from"./development-view-ie9IT3uG.js";import{t as m}from"./dialog-wfmHf93L.js";import{S as h,_ as ie,b as ae,f as oe,v as g,y as se}from"./app-hGBC1d86.js";import{M as ce,N as le,i as _}from"./economy-view-CeCa-jq5.js";import{m as ue}from"./zoom-DssEiR_K.js";import{t as v}from"./status-line-BXymBlDz.js";import{t as y}from"./toasts-DsaQWZkL.js";import{u as de}from"./common-utils-WLCLjkSy.js";import{D as b,f as x,n as S,r as C,w}from"./index-COZyPlgz.js";var T={k:1,x:0,y:0};function E({k:e,x:t,y:n},r){return{k:e,x:w(t,r.width*(1-e),0),y:w(n,r.height*(1-e),0)}}function D(e,t,n,r,i=32){let a=w(e.k*n,1,Math.max(1,i)),o=a/e.k;return E({k:a,x:t.x-(t.x-e.x)*o,y:t.y-(t.y-e.y)*o},r)}function fe(e,t,n,r){return E({k:e.k,x:e.x+t,y:e.y+n},r)}var O=null,k=null,A={...T},j=32,M=1,N=0,P=!1;function pe(n){options.app.mode||(m.closeAll(`.stable`),f.show(`burgIcons`,`labels`),k=+n,O=e(f.get(`labels`).find()).select(`[data-label-type='burg'][data-id='${n}']`),O.size()||(O=e(f.get(`burgIcons`).find()).select(`[data-id='${n}']`)),me(),t(`burgEditor`).dataset.entity=`burg:${k}`,I(),m.open(`burgEditor`,{title:C(`Edit Burg`),onClose:He,position:{my:`left top`,at:`left+10 top+10`,of:`svg`}}),L())}function me(){m.destroy(`burgEditor`);let e=`<div id="burgEditor" class="dialog" data-burg-id="${F()}">
      <style>
        #burgBody > div > div { padding: 0.1em; }
        #burgBody div.label { display: inline-block; width: 6.5em; }
        #burgBody select,
        #burgBody input { width: 9em; }
        #burgEditor .burgFeature { padding: 1px; }
        #burgPreviewObject > iframe { position: absolute; border: none; pointer-events: none; transform-origin: 0 0; }
        #burgEditor .burgFeature.inactive { color: #ddd }
        #burgEditor .burgFeature.inactive:hover { color: #abaaaa }
      </style>
      <div id="burgBody" style="padding-bottom: 0.3em">
        <div style="display: flex; align-items: center">
          <svg data-tip="${S(C(`Burg emblem`),C(`Click to edit`))}" class="pointer" viewBox="0 0 200 200" width="13em" height="13em">
            <use id="burgEmblem"></use>
          </svg>
          <div style="display: grid; grid-auto-rows: minmax(2em, auto)">
            <div id="burgProvinceAndState" style="font-weight: bold; max-width: 16em"></div>
            <div>
              <div class="label">${C(`Name`)}:</div>
              <div id="burgNameBlock" style="display: inline-block; vertical-align: top; max-width: 10.5em">
                <span id="burgName"></span>
                ${se(`burgNameEdit`)}
                <div id="burgMeaning" style="font-size: 0.9em; font-style: italic; color: #666" data-tip="${C(`Meaning`)}"></div>
              </div>
            </div>
            <div data-tip="${C(`Select burg group. Groups defines burg icon, label size and style`)}">
              <div class="label">${C(`Group`)}:</div>
              <select id="burgGroup"></select>
              <span id="burgGroupConfigure" data-tip="${C(`Configure burg groups`)}" class="icon-cog pointer"></span>
            </div>
            <div data-tip="${C(`Select burg type. Type slightly affects emblem generation`)}">
              <div class="label">${C(`Type`)}:</div>
              <select id="burgType">
                <option value="Generic">${C(`Generic`)}</option>
                <option value="River">${C(`River`)}</option>
                <option value="Lake">${C(`Lake`)}</option>
                <option value="Naval">${C(`Naval`)}</option>
                <option value="Nomadic">${C(`Nomadic`)}</option>
                <option value="Hunting">${C(`Hunting`)}</option>
                <option value="Highland">${C(`Highland`)}</option>
              </select>
            </div>
            <div data-tip="${C(`Select dominant culture`)}">
              <div class="label">${C(`Culture`)}:</div>
              <select id="burgCulture"></select>
            </div>
            <div data-tip="${C(`Set burg population`)}">
              <div class="label">${C(`Population`)}:</div>
              <input id="burgPopulation" type="number" min="0" step="1" />
            </div>
            <div data-tip="${C(`Burg average yearly temperature`)}" style="display: flex; justify-content: space-between">
              <div>
                <div class="label">${C(`Temperature`)}:</div>
                <span id="burgTemperature"></span>
              </div>
              <div style="display: flex; gap: 0.5em">
                <i class="icon-info-circled" id="burgTemperatureLikeIn"></i>
                <i
                  id="burgTemperatureGraph"
                  data-tip="${C(`Show temperature graph for the burg`)}"
                  class="icon-chart-area pointer"
                ></i>
              </div>
            </div>
            <div data-tip="${C(`Burg height above mean sea level`)}">
              <div class="label">${C(`Elevation`)}:</div>
              <span id="burgElevation"></span> ${C(`above sea level`)}
            </div>
            <div>
              <div class="label">${C(`Features`,{context:`burg`})}:</div>
              <span
                id="burgCapital"
                data-tip="${S(C(`Shows whether the burg is a state capital`),C(`Click to toggle`))}"
                data-feature="capital"
                class="burgFeature icon-star pointer"
              ></span>
              <span
                id="burgPort"
                data-tip="${S(C(`Shows whether the burg is a port`),C(`Click to toggle`))}"
                data-feature="port"
                class="burgFeature icon-anchor pointer"
              ></span>
              <span
                id="burgCitadel"
                data-tip="${S(C(`Shows whether the burg has a citadel (castle)`),C(`Click to toggle`))}"
                data-feature="citadel"
                class="burgFeature icon-chess-rook pointer"
                style="font-size: 1.1em"
              ></span>
              <span
                id="burgWalls"
                data-tip="${S(C(`Shows whether the burg is walled`),C(`Click to toggle`))}"
                data-feature="walls"
                class="burgFeature icon-fort-awesome pointer"
              ></span>
              <span
                id="burgPlaza"
                data-tip="${S(C(`Shows whether the burg is a trade center (market center)`),C(`Click to toggle`))}"
                data-feature="plaza"
                class="burgFeature icon-store pointer"
                style="font-size: 1em"
              ></span>
              <span
                id="burgTemple"
                data-tip="${S(C(`Shows whether the burg is a religious center`),C(`Click to toggle`))}"
                data-feature="temple"
                class="burgFeature icon-chess-bishop pointer"
                style="font-size: 1.1em; margin-left: 3px"
              ></span>
              <span
                id="burgShanty"
                data-tip="${S(C(`Shows whether the burg has a shanty town`),C(`Click to toggle`))}"
                data-feature="shanty"
                class="burgFeature icon-campground pointer"
                style="font-size: 1em"
              ></span>
            </div>
            <div id="burgDevelopmentLine" data-tip="${C(`Development of the burg's land, 0–100, and its era: what it can make`)}">
              <div class="label">${C(`Development`)}:</div>
              <span id="burgDevelopment"></span>
            </div>
            <div id="burgProsperityLine">
              <div class="label">${C(`Prosperity`)}:</div>
              <span id="burgProsperity"></span>
            </div>
            <div data-tip="${S(_.wealth(),_.product())}">
              <div class="label">${C(`Wealth`)}:</div>
              <span id="burgWealth"></span>
              <span id="burgWealthEconomy" data-tip="${_.open()}" class="icon-chart-bar pointer" style="margin-left: 0.3em"></span>
            </div>
            <div data-tip="${C(`Burg tags (comma-separated)`)}">
              <div class="label"><label for="burgTags">${C(`Tags`)}:</label></div>
              <input
                id="burgTags"
                placeholder="${C(`Tags`)}"
                autocorrect="off"
                spellcheck="false"
              />
            </div>
          </div>
        </div>
        <div id="burgPreviewSection" data-tip="${C(`Burg map preview: scroll to zoom, drag to pan`)}" style="display: flex; flex-direction: column">
          <div style="display: flex; justify-content: space-between">
            <span>${C(`Burg preview`)}:</span>
            <div style="display: flex; gap: 0.5em">
              <i id="burgPreviewReset" data-tip="${C(`Reset preview zoom`)}" class="icon-ccw pointer"></i>
              <i id="burgLinkOpen" data-tip="${C(`Open burg map in a new tab`)}" class="icon-link-ext pointer"></i>
            </div>
          </div>
          <div
            id="burgPreviewObject"
            style="overflow: hidden; position: relative; touch-action: none; height: 320px; max-width: 60vw; max-height: 60vh"
          ></div>
        </div>
      </div>
      <div id="burgBottom">
        <button id="burgStyleShow" data-tip="${C(`Show`)}" class="icon-brush"></button>
        <div id="burgStyleSection" style="display: none">
          <button id="burgStyleHide" data-tip="${C(`Hide`)}" class="icon-brush"></button>
          <button
            id="burgEditLabelStyle"
            data-tip="${C(`Edit label style for burg group in Style Editor`)}"
            class="icon-font"
          ></button>
          <button
            id="burgEditGroupStyle"
            data-tip="${C(`Edit icon and anchor style for the burg group in Style Editor`)}"
            class="icon-dot-circled"
          ></button>
        </div>
        <button id="burgEditLabel" data-tip="${C(`Edit this burg label`)}" class="icon-font"></button>
        <button id="burgEditEmblem" data-tip="${C(`Edit Emblem`)}" class="icon-shield-alt"></button>
        <button id="burgSetPreviewLink" data-tip="${C(`Set custom burg map URL`)}" class="icon-map-o"></button>
        <button id="burgLocate" data-tip="${C(`Zoom map and center view in the burg`)}" class="icon-target"></button>
        <button
          id="burgEconomyButton"
          data-tip="${_.open()}"
          class="icon-chart-bar"
        ></button>
        <button
          id="burgRelocate"
          data-tip="${C(`Relocate burg. Click on map to move the burg`)}"
          class="icon-map-pin"
        ></button>
        ${ae(`burglLegend`,C(`Edit free text notes (legend)`))}
        <button id="burgLock" class="icon-lock-open" data-lock-tip></button>
        <button
          id="burgRemove"
          data-tip="${C(`Remove`)}"
          data-shortcut="Delete"
          class="icon-trash fastDelete"
        ></button>
      </div>
    </div>`;t(`dialogs`).insertAdjacentHTML(`beforeend`,e),t(`burgNameEdit`).addEventListener(`click`,z),t(`burgGroup`).addEventListener(`change`,he),t(`burgGroupConfigure`).addEventListener(`click`,Ve),t(`burgType`).addEventListener(`change`,ge),t(`burgCulture`).addEventListener(`change`,_e),t(`burgPopulation`).addEventListener(`change`,ve),t(`burgWealthEconomy`).addEventListener(`click`,$),t(`burgTags`).addEventListener(`change`,ye),t(`burgBody`).querySelectorAll(`.burgFeature`).forEach(e=>void e.addEventListener(`click`,be)),t(`burgLinkOpen`).addEventListener(`click`,Fe),t(`burgPreviewReset`).addEventListener(`click`,G),t(`burgPreviewObject`).addEventListener(`wheel`,Ae,{passive:!1}),t(`burgPreviewObject`).addEventListener(`dblclick`,je),t(`burgPreviewObject`).addEventListener(`pointerdown`,Me),t(`burgStyleShow`).addEventListener(`click`,Te),t(`burgStyleHide`).addEventListener(`click`,Ee),t(`burgEditLabelStyle`).addEventListener(`click`,De),t(`burgEditGroupStyle`).addEventListener(`click`,ke),t(`burgEmblem`).addEventListener(`click`,Y),t(`burgSetPreviewLink`).addEventListener(`click`,Ie),t(`burgEditEmblem`).addEventListener(`click`,Y),t(`burgLocate`).addEventListener(`click`,Le),t(`burgEditLabel`).addEventListener(`click`,Oe),t(`burgRelocate`).addEventListener(`click`,Z),t(`burglLegend`).addEventListener(`click`,Q),t(`burgLock`).addEventListener(`click`,we),t(`burgRemove`).addEventListener(`click`,Be),t(`burgTemperatureGraph`).addEventListener(`click`,ze),t(`burgEconomyButton`).addEventListener(`click`,$)}function F(){return k??+O.attr(`data-id`)}function I(){let e=t(`burgGroup`);e.options.length=0;for(let{name:t}of options.map.burgs.groups)e.options.add(new Option(t,t))}function L(){let e=F(),n=pack.burgs[e],r=pack.cells.province[n.cell],i=r?`${pack.provinces[r].fullName}, `:``,a=pack.states[n.state].fullName||pack.states[n.state].name;t(`burgProvinceAndState`).textContent=i+a,R(n),t(`burgGroup`).value=n.group,t(`burgType`).value=n.type||`Generic`,t(`burgPopulation`).value=String(b(n.population*options.map.units.population.scale*options.map.units.population.urbanization.rate)),t(`burgWealth`).innerHTML=`🟡 ${b(n.population>0?(n.product||0)/n.population:0,2)}`,t(`burgTags`).value=o.format(n.tags);let s=t(`burgCulture`);s.options.length=0,pack.cultures.filter(e=>!e.removed).forEach(e=>void s.options.add(new Option(e.name,String(e.i),!1,e.i===n.culture)));let c=grid.cells.temp[pack.cells.g[n.cell]];t(`burgTemperature`).innerHTML=u(c),t(`burgTemperatureLikeIn`).dataset.tip=C(`Average yearly temperature is like in {{place}}`,{place:ne(c)}),t(`burgElevation`).innerHTML=te(pack.cells.h[n.cell]),t(`burgCapital`).classList.toggle(`inactive`,!n.capital),t(`burgPort`).classList.toggle(`inactive`,!n.port),t(`burgCitadel`).classList.toggle(`inactive`,!n.citadel),t(`burgWalls`).classList.toggle(`inactive`,!n.walls),t(`burgPlaza`).classList.toggle(`inactive`,!n.plaza),t(`burgTemple`).classList.toggle(`inactive`,!n.temple),t(`burgShanty`).classList.toggle(`inactive`,!n.shanty);let l=ee.getBurg(n.i);t(`burgProsperity`).innerHTML=l?le(l.prosperity):`—`,t(`burgProsperityLine`).dataset.tip=l?ce(l.prosperity):_.noData();let d=pack.cells.development?.[n.cell];t(`burgDevelopment`).textContent=d===void 0?`—`:p(d),V();let f=`burgCOA${e}`;re.trigger(f,n.coa),t(`burgEmblem`).setAttribute(`href`,`#${f}`),J(n)}function R(e){t(`burgName`).textContent=e.name;let n=e.meaning&&(e.meaning.pattern!==`proper`||e.meaning.gloss);t(`burgMeaning`).textContent=n?a.gloss(e.meaning):``}function z(){let e=pack.burgs[F()];r.NameEditor.openPlace(`burg`,e.i,{owner:`burgEditor`,onApply:()=>{R(e),f.draw(`labels`)}})}function he(){let e=F(),t=pack.burgs[e],n=t.group;l.changeGroup(t,this.value),f.draw(`burgIcons`,`labels`);let r=s.regrouped(t,n);if(!r)return void m.close(ie);h(t.name,r.name,()=>{l.setName(t.i,r),m.isOpen(`burgEditor`)&&F()===t.i&&R(t),f.draw(`labels`)})}function ge(){let e=F();l.setType(e,this.value)}function _e(){let e=pack.burgs[F()],{base:t}=pack.cultures[e.culture];l.setCulture(e.i,+this.value),i([{type:`burg`,id:e.i}],t,()=>{m.isOpen(`burgEditor`)&&F()===e.i&&R(e),f.draw(`labels`)})}function ve(){let e=F(),n=pack.burgs[e],r=t(`burgPopulation`).valueAsNumber;Number.isFinite(r)&&r>=0&&l.setPopulation(e,r),J(n)}function ye(){let e=pack.burgs[F()];if(!e)return;let n=t(`burgTags`);o.set(e,n.value),n.value=o.format(e.tags)}function be(){let e=F(),t=pack.burgs[e],n=this.dataset.feature,r=Number(this.classList.contains(`inactive`));if(n===`plaza`&&!r){let t=pack.markets?.find(t=>t.centerBurgId===e);if(t){xe(t);return}}n===`port`?Se(e):n===`capital`?Ce(e):l.setBuilding(e,n,!!r),this.classList.toggle(`inactive`,!t[n]),J(t)}function xe(e){m.confirm({title:C(`Remove`),message:`${C(`This burg is the center of the market “{{market}}”. Remove the market?`,{market:c.getName(e)})}<br>${C(`This action cannot be reverted`)}`,confirm:C(`Remove`),onConfirm:()=>{c.removeMarket(e.i),g(),f.draw(`markets`,`goods`,`trade`),L()}})}function Se(e){B(()=>l.setPort(e,!pack.burgs[e].port))&&f.draw(`burgIcons`)}function Ce(e){pack.burgs[e].capital?y(C(`To change capital please assign a capital status to another burg of this state`),`error`):B(()=>l.setCapital(e))&&f.draw(`burgIcons`,`labels`)}function B(e){try{return e(),!0}catch(e){return y(x(e),`error`),!1}}function we(){let e=F();l.setLocked(e,!pack.burgs[e].lock),V()}function V(){let e=F();pack.burgs[e].lock?(t(`burgLock`).classList.remove(`icon-lock-open`),t(`burgLock`).classList.add(`icon-lock`)):(t(`burgLock`).classList.remove(`icon-lock`),t(`burgLock`).classList.add(`icon-lock-open`))}function Te(){document.querySelectorAll(`#burgBottom > button`).forEach(e=>{e.style.display=`none`}),t(`burgStyleSection`).style.display=`inline-block`}function Ee(){document.querySelectorAll(`#burgBottom > button`).forEach(e=>{e.style.display=`inline-block`}),t(`burgStyleSection`).style.display=`none`}function De(){let e=pack.burgs[F()];m.closeAll(`.stable`),r.StyleEditor.open(`labels`,e.label?.group||e.group)}function Oe(){let e=F();m.close(`burgEditor`),r.LabelsEditor.open(`burg`,e)}function ke(){let e=pack.burgs[F()];m.closeAll(`.stable`),r.StyleEditor.open(`burgIcons`,e.group)}function H(){let e=t(`burgPreviewObject`);return{width:e.clientWidth,height:e.clientHeight}}function U(){let e=t(`burgPreviewObject`),n=e.querySelector(`iframe`);if(!n)return;let{k:r,x:i,y:a}=A;n.style.transform=`translate(${i}px, ${a}px) scale(${r/M})`,n.style.left=`0`,n.style.top=`0`,e.style.cursor=r>1?`grab`:`default`,clearTimeout(N),P||(N=window.setTimeout(W,200))}function W(){if(P)return;let e=t(`burgPreviewObject`).querySelector(`iframe`);if(!e)return;let{k:n,x:r,y:i}=A;M=n,e.style.width=`${n*100}%`,e.style.height=`${n*100}%`,e.style.transform=`none`,e.style.left=`${r}px`,e.style.top=`${i}px`}function G(){A={...T},clearTimeout(N),P?U():W(),t(`burgPreviewObject`).style.cursor=`default`}function K(e){let n=t(`burgPreviewObject`).getBoundingClientRect();return{x:e.clientX-n.left,y:e.clientY-n.top}}function Ae(e){e.preventDefault();let t=Math.exp(-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002));A=D(A,K(e),t,H(),j),U()}function je(e){A=D(A,K(e),2,H(),j),U()}function Me(e){if(A.k<=1)return;e.preventDefault();let n=t(`burgPreviewObject`);n.setPointerCapture(e.pointerId),n.style.cursor=`grabbing`;let r={x:e.clientX,y:e.clientY},i=e=>{let t=e;A=fe(A,t.clientX-r.x,t.clientY-r.y,H()),r={x:t.clientX,y:t.clientY},U()},a=()=>{n.removeEventListener(`pointermove`,i),n.removeEventListener(`pointerup`,a),n.removeEventListener(`pointercancel`,a),n.style.cursor=`grab`};n.addEventListener(`pointermove`,i),n.addEventListener(`pointerup`,a),n.addEventListener(`pointercancel`,a)}var q=0;function Ne(){if(!q){let e=document.createElement(`canvas`).getContext(`webgl`);q=e?e.getParameter(e.MAX_TEXTURE_SIZE):4096}return q}function Pe(){let{width:e,height:t}=H(),n=Math.max(e,t,1);return Ne()/2/(devicePixelRatio*n)}function J(e){let n=l.getPreview(e).preview;if(!n){t(`burgPreviewSection`).style.display=`none`;return}t(`burgPreviewSection`).style.display=`block`;let r=t(`burgPreviewObject`);r.innerHTML=``;let i=document.createElement(`iframe`);if(i.setAttribute(`sandbox`,`allow-scripts allow-same-origin`),i.src=n,r.insertBefore(i,null),P=n.includes(`watabou.github.io`),P){let e=Math.max(1,Math.min(4,Pe()));M=e,i.style.width=`${e*100}%`,i.style.height=`${e*100}%`,j=Math.min(32,e*2.5)}else M=1,j=32;G()}function Fe(){let e=F(),t=pack.burgs[e],n=l.getPreview(t).link;n&&de(n)}function Ie(){let e=F(),t=pack.burgs[e];m.prompt(C(`Provide custom URL to the burg map. It can be a link to a generator or just an image. Leave empty to use the default map preview`),{default:l.getPreview(t).link||``,required:!1},n=>{try{l.setLink(e,String(n??``))}catch(e){y(x(e),`error`)}J(t)})}function Y(){let e=F(),t=pack.burgs[e];r.EmblemsEditor.open(`burg`,`burgCOA${e}`,t)}function Le(){let e=F(),t=pack.burgs[e];ue(t.x,t.y,8,2e3)}var X=!1;function Z(){t(`burgRelocate`).classList.toggle(`pressed`),t(`burgRelocate`).classList.contains(`pressed`)?(e(`#viewbox`).style(`cursor`,`crosshair`).on(`click`,Re),v.pin(`burgRelocate`,C(`Click on map to relocate burg. Hold Shift for continuous move`)),f.isOn(`cells`)||(f.show(`cells`),X=!0)):(v.unpin(`burgRelocate`),oe(),X&&=(f.hide(`cells`),!1))}function Re(e){let[t,r]=n(e,this);B(()=>l.move(F(),t,r))&&(f.draw(`burgIcons`,`labels`,`routes`,`goods`,`markets`,`trade`),e.shiftKey===!1&&Z())}function Q(){r.NotesEditor.open({type:`burg`,id:F()})}function ze(){let e=F();r.TemperatureGraph.open(e)}function $(){let e=F();r.BurgEconomyOverview.open(e)}function Be(){let e=F();pack.burgs[e].capital?m.message({message:`${S(C(`You cannot remove the capital`),C(`You must change the state capital first`))}`,title:C(`Remove`)}):pack.markets?.some(t=>t.centerBurgId===e)?m.message({message:`${C(`You cannot remove a market center burg. Please remove the market first`)}`,title:C(`Remove`)}):m.confirm({title:C(`Remove`),message:`${C(`Are you sure you want to remove the burg?`)}<br>${C(`This action cannot be reverted`)}`,confirm:C(`Remove`),onConfirm:()=>{l.remove(e),g(),d(`burg`,e),f.draw(`burgIcons`,`labels`,`goods`,`trade`),m.close(`burgEditor`)}})}function Ve(){r.BurgGroupEditor.open()}function He(){clearTimeout(N),t(`burgRelocate`).classList.contains(`pressed`)&&Z(),O=null,t(`burgPreviewObject`).replaceChildren(),m.destroy(`burgEditor`)}var Ue={open:pe,refreshName:()=>R(pack.burgs[F()])};export{Ue as BurgEditor};
