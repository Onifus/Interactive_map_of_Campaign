import{B as e,a as t,f as n,i as r,o as i}from"./node-utils-DZOQ1SIg.js";import{t as a}from"./controllers-giRj72ER.js";import{An as o,Ft as s,jn as c}from"./options-model-7_SKwtv2.js";import{o as l,t as u}from"./pack-generator-_h43_zbv.js";import{U as d,V as f,f as p,o as m,s as ee,x as te}from"./app-hGBC1d86.js";import{o as h,s as g}from"./units-ZBYdi_vD.js";import{jt as ne,n as re,t as _}from"./layers-BieeO5oI.js";import{t as ie}from"./drag-DBsoJCzI.js";import{t as v}from"./csv-D2AA6S8c.js";import{a as y,i as b,o as ae,r as oe,t as x}from"./dialog-wfmHf93L.js";import{t as se}from"./highlighting-CnXPPlFs.js";import{t as S}from"./state-B2hBYDzv.js";import{n as ce}from"./highlight-BwdUrd2f.js";import{t as C}from"./status-line-BXymBlDz.js";import{t as w}from"./toasts-DsaQWZkL.js";import{r as le}from"./array-utils-CTckpNfk.js";import{r as T}from"./common-utils-WLCLjkSy.js";import{D as E,O as D,f as O,h as ue,n as k,r as A}from"./index-COZyPlgz.js";var j=`religionsEditor`,M=[`Id`,`Name`,`Color`,`Type`,`Form`,`Supreme Deity`,`Culture`,`Area`,`Cells`,`Believers`,`Origins`,`Potential`,`Expansionism`,`Tags`],de=`Religions`,N={my:`right top`,at:`right-10 top+10`,of:`svg`},P,F=[{key:`color`,width:`1.2em`,permanent:!0},{key:`name`,label:A(`Religion`),width:`14em`,permanent:!0,sortBy:e=>e.name||``,sortType:`alpha`},{key:`type`,label:A(`Type`),width:`7.5em`,defaultSort:`asc`,sortBy:e=>e.type||``,sortType:`alpha`},{key:`form`,label:A(`Form`),width:`7em`,mobileHidden:!0,sortBy:e=>e.form||``,sortType:`alpha`},{key:`deity`,label:A(`Deity`),width:`14em`,mobileHidden:!0,sortBy:e=>e.deity||``,sortType:`alpha`},{key:`area`,label:A(`Area`),width:`7em`,mobileHidden:!0,sortBy:e=>e.area||0},{key:`population`,label:A(`Population`),width:`6em`,sortBy:e=>(e.rural||0)*options.map.units.population.scale+(e.urban||0)*options.map.units.population.scale*options.map.units.population.urbanization.rate},{key:`expansion`,label:A(`Expansion`),width:`5em`,hidden:!0,mobileHidden:!0,sortBy:e=>e.expansion||``,sortType:`alpha`},{key:`expansionism`,label:A(`Expansionism`),width:`5em`,hidden:!0,mobileHidden:!0,sortBy:e=>e.expansionism||0},{key:`tags`,label:A(`Tags`),width:`10em`,hidden:!0,sortBy:e=>s.format(e.tags),sortType:`alpha`},{key:`note`,width:`1.1em`},{key:`locate`,width:`1.1em`},{key:`lock`,width:`1.1em`},{key:`remove`,width:`1.4em`,permanent:!0}];function fe(){let e=P?.search?.toLowerCase().trim(),t=pack.religions.filter(e=>!e.removed&&!(e.i&&!e.cells&&!P.showExtinct));return e?t.filter(t=>s.matches(e,t.name,t.tags,[t.deity,t.form,t.type])):t}var I=b({dialogId:j,getData:()=>ee(j,fe(),F),onUpdate:me});function L(){options.app.mode||(P=S.get(j,`filters`,()=>({showExtinct:!1,search:``})),x.closeAll(`#${j}, .stable`),_.show(`religions`),_.hide(`states`,`biomes`),_.hide(`cultures`,`provinces`),R(),B(),G(),I.reset(),x.open(j,{title:A(`Religions Editor`),width:`fit-content`,onClose:Q,position:N,onRefresh:z}))}function pe(){P.search=r(`religionsSearch`).value,S.set(j,`filters`,P),I.reset()}function R(){x.destroy(`religionsEditor`);let e=`<div id="religionsEditor" class="dialog stable editorDialog">
    <style>
      #religionsEditor .totalLine > div {
        margin-left: 12px;
      }

      #religionsEditor .states .icon-resize-full-alt {
        padding-right: 2px;
      }
    </style>
    <div id="religionsBody" class="table" data-type="absolute">${y({dialogId:j,columns:F})}</div>
    <div id="religionsFilters" data-tip="${A(`Apply a filter`)}" class="editorFilters">
      <label for="religionsSearch" data-tip="${A(`Filter by name, deity, form, type, or tag`)}">
        ${A(`Search`)}: <input id="religionsSearch" type="search" />
      </label>
    </div>

    <div id="religionsFooter" class="totalLine">
      <div data-tip="${A(`Total number of organized religions`)}">
        ${A(`Organized`,{context:`count`})}:&nbsp;<span id="religionsOrganized">0</span>
      </div>
      <div data-tip="${A(`Total number of heresies`)}">
        ${A(`Heresies`)}:&nbsp;<span id="religionsHeresies">0</span>
      </div>
      <div data-tip="${A(`Total number of cults`)}">
        ${A(`Cults`)}:&nbsp;<span id="religionsCults">0</span>
      </div>
      <div data-tip="${A(`Total number of folk religions`)}">
        ${A(`Folk`,{context:`count`})}:&nbsp;<span id="religionsFolk">0</span>
      </div>
      <div data-tip="${A(`Total land area`)}" data-col="area">
        ${A(`Land area`)}:&nbsp;<span id="religionsFooterArea">0</span>
      </div>
      <div data-tip="${A(`Total number of believers (population)`)}" data-col="population">
        ${A(`Believers`)}:&nbsp;<span id="religionsFooterPopulation">0</span>
      </div>
    </div>

    <div id="religionsBottom" class="editorToolbar">
      <button id="religionsEditorRefresh" data-tip="${A(`Refresh`)}" class="icon-cw"></button>
      <button id="religionsEditStyle" data-tip="${A(`Edit style in Style Editor`)}" class="icon-adjust"></button>
      <button id="religionsLegend" data-tip="${A(`Toggle Legend box`)}" class="icon-list-bullet"></button>
      <button id="religionsPercentage" data-tip="${A(`Toggle percentage / absolute values views`)}" class="icon-percent"></button>
      <button id="religionsHeirarchy" data-tip="${A(`Religions tree`)}" class="icon-sitemap"></button>
      <button id="religionsExtinct" data-tip="${A(`Show/hide extinct religions (religions without cells)`)}" class="icon-eye-off"></button>

      <button id="religionsManually" data-tip="${A(`Manually re-assign religions`)}" class="icon-brush"></button>
      <button id="religionsAdd" data-tip="${k(A(`Add`),A(`Hold Shift to add multiple`))}" class="icon-plus"></button>
      <button id="religionsExport" data-tip="${A(`Save data as a CSV file`)}" class="icon-download"></button>
      <button id="religionsImport" data-tip="${A(`Upload data from a CSV file`)}" class="icon-upload"></button>
      <button id="religionsRecalculate" data-tip="${A(`Recalculate religions based on current values of growth-related attributes`)}" class="icon-retweet"></button>
      <span
        data-tip="${A(`Allow religion center, extent, and expansionism changes to take an immediate effect`)}"
        class="editorToolbarPanel"
      >
        ${d(`religionsAutoChange`,`<i>${A(`auto-apply changes`)}</i>`)}
      </span>
    </div>
  </div>`;r(`dialogs`).insertAdjacentHTML(`beforeend`,e),J();let t=r(`religionsSearch`);t.value=P.search??``,t.addEventListener(`input`,pe),m(j,I.reset),se(j,({cellId:e})=>pack.cells.religion[e]),r(`religionsEditorRefresh`).addEventListener(`click`,z),oe({dialogId:j,columns:F,onUpdate:()=>x.update(j,{width:`fit-content`,position:N})}),r(`religionsEditStyle`).addEventListener(`click`,()=>void a.StyleEditor.open(`religions`)),r(`religionsLegend`).addEventListener(`click`,Ae),r(`religionsPercentage`).addEventListener(`click`,K),r(`religionsHeirarchy`).addEventListener(`click`,q),r(`religionsExtinct`).addEventListener(`click`,je),r(`religionsManually`).addEventListener(`click`,Me),r(`religionsAdd`).addEventListener(`click`,Pe),r(`religionsExport`).addEventListener(`click`,Ie),r(`religionsImport`).addEventListener(`click`,()=>v.pick(Be)),r(`religionsRecalculate`).addEventListener(`click`,()=>Z(!0))}function z(){B(),I.refresh()}function B(){let{cells:e,religions:t,burgs:n}=pack;t.forEach(e=>{e.cells=e.area=e.rural=e.urban=0});for(let r of e.i){if(e.h[r]<20)continue;let i=e.religion[r];t[i].cells+=1,t[i].area+=e.area[r],t[i].rural+=e.pop[r];let a=e.burg[r];a&&(t[i].urban+=n[a].population)}}function me(e){let t=` ${g()}`,n=``,i=0,a=0;for(let t of e.all)i+=h(t.area??0),a+=E((t.rural??0)*options.map.units.population.scale+(t.urban??0)*options.map.units.population.scale*options.map.units.population.urbanization.rate);for(let r of e.rows){let e=h(r.area??0),i=(r.rural??0)*options.map.units.population.scale,a=(r.urban??0)*options.map.units.population.scale*options.map.units.population.urbanization.rate,o=E(i+a),c=k(A(`Believers: {{total}}; Rural areas: {{rural}}; Urban areas: {{urban}}`,{total:D(o),rural:D(i),urban:D(a)}),A(`Click to change`));r.i?n+=`<div
      class="states"
      data-id=${r.i}
      data-name="${r.name}"
      data-color="${r.color}"
      data-area=${e}
      data-population=${o}
      data-type="${r.type}"
      data-form="${r.form}"
      data-deity="${r.deity||``}"
      data-expansion="${r.expansion}"
      data-expansionism="${r.expansionism}"
    >
      <fill-box fill="${r.color}" data-col="color"></fill-box>
      <input data-tip="${k(A(`Name`),A(`Click and type to change`))}" class="religionName"
        value="${r.name}" autocorrect="off" spellcheck="false" data-col="name" />
      <select data-tip="${A(`Religion type`)}" class="religionType" data-col="type">
        ${V(r.type)}
      </select>
      <input data-tip="${A(`Religion form`)}" class="religionForm"
        value="${r.form}" autocorrect="off" spellcheck="false" data-col="form" />
      <div data-col="deity">
        <span data-tip="${A(`Click to re-generate supreme deity`)}" class="icon-arrows-cw pointer"></span>
        <input data-tip="${A(`Religion supreme deity`)}" class="religionDeity"
          value="${r.deity||``}" autocorrect="off" spellcheck="false" />
      </div>
      <div data-col="area">
        <span data-tip="${A(`Religion area`)}" style="padding-right: 4px" class="icon-map-o"></span>
        <div data-tip="${A(`Religion area`)}" class="religionArea">${D(e)+t}</div>
      </div>
      <div data-col="population">
        <span data-tip="${c}" class="icon-male"></span>
        <div data-tip="${c}" class="religionPopulation pointer">${D(o)}</div>
      </div>
      ${he(r)}
      <div data-col="tags">
        <input
          data-tip="${A(`Tags (comma-separated)`)}"
          class="religionTags"
          value="${s.format(r.tags)}"
          placeholder="${A(`Tags`)}"
          autocorrect="off"
          spellcheck="false"
        />
      </div>
      ${te(A(`Edit free text notes (legend)`))}
      <span data-col="locate" data-tip="${A(`Locate on map`)}" class="icon-target"></span>
      <span data-col="lock" data-tip="${A(`Lock`)}" class="icon-lock${r.lock?``:`-open`}"></span>
      <span data-col="remove" data-tip="${A(`Remove`)}" class="icon-trash-empty"></span>
    </div>`:n+=`<div
        class="states"
        data-id="${r.i}"
        data-name="${r.name}"
        data-color=""
        data-area="${e}"
        data-population="${o}"
        data-type=""
        data-form=""
        data-deity=""
        data-expansion=""
        data-expansionism=""
      >
        <svg width="9" height="9" class="placeholder" data-col="color"></svg>
        <input data-tip="${k(A(`Name`),A(`Click and type to change`))}" class="religionName italic"
          value="${r.name}" autocorrect="off" spellcheck="false" data-col="name" />
        <select data-tip="${A(`Religion type`)}" class="religionType placeholder" data-col="type">
          ${V(r.type)}
        </select>
        <input data-tip="${A(`Religion form`)}" class="religionForm placeholder" value="" autocorrect="off" spellcheck="false" data-col="form" />
        <div data-col="deity">
          <span class="icon-arrows-cw placeholder"></span>
          <input class="religionDeity placeholder" value="" autocorrect="off" spellcheck="false" />
        </div>
        <div data-col="area">
          <span data-tip="${A(`Religion area`)}" style="padding-right: 4px" class="icon-map-o"></span>
          <div data-tip="${A(`Religion area`)}" class="religionArea">${D(e)+t}</div>
        </div>
        <div data-col="population">
          <span data-tip="${c}" class="icon-male"></span>
          <div data-tip="${c}" class="religionPopulation pointer">${D(o)}</div>
        </div>
        <div data-col="expansion">
          <span class="icon-resize-full-alt placeholder"></span>
          <span class="religionExtent placeholder">n/a</span>
        </div>
        <div data-col="expansionism">
          <span class="icon-resize-full placeholder"></span>
          <input class="religionExpantion placeholder" disabled type="number" value="0" />
        </div>
        <div data-col="tags"></div>
        <div data-col="note"></div>
        <div data-col="locate"></div>
        <div data-col="lock"></div>
        <div data-col="remove"></div>
      </div>`}let o=r(`religionsBody`);o.querySelectorAll(`:scope > .states`).forEach(e=>{e.remove()}),o.insertAdjacentHTML(`beforeend`,n);let c=pack.religions.filter(e=>e.i&&!e.removed);r(`religionsOrganized`).innerHTML=String(c.filter(e=>e.type===`Organized`).length),r(`religionsHeresies`).innerHTML=String(c.filter(e=>e.type===`Heresy`).length),r(`religionsCults`).innerHTML=String(c.filter(e=>e.type===`Cult`).length),r(`religionsFolk`).innerHTML=String(c.filter(e=>e.type===`Folk`).length),r(`religionsFooterArea`).innerHTML=D(i)+t,r(`religionsFooterPopulation`).innerHTML=D(a),r(`religionsFooterArea`).dataset.area=String(i),r(`religionsFooterPopulation`).dataset.population=String(a),ae(r(`religionsFooter`),e,I.goto),r(`religionsBody`).querySelectorAll(`:scope > .states`).forEach(e=>{e.addEventListener(`mouseenter`,U),e.addEventListener(`mouseleave`,W)}),r(`religionsBody`).querySelectorAll(`fill-box`).forEach(e=>void e.addEventListener(`click`,_e)),r(`religionsBody`).querySelectorAll(`div > input.religionName`).forEach(e=>void e.addEventListener(`input`,ve)),r(`religionsBody`).querySelectorAll(`div > select.religionType`).forEach(e=>void e.addEventListener(`change`,ye)),r(`religionsBody`).querySelectorAll(`div > input.religionForm`).forEach(e=>void e.addEventListener(`input`,be)),r(`religionsBody`).querySelectorAll(`div > input.religionDeity`).forEach(e=>void e.addEventListener(`input`,xe)),r(`religionsBody`).querySelectorAll(`div > span.icon-arrows-cw`).forEach(e=>void e.addEventListener(`click`,Ce)),r(`religionsBody`).querySelectorAll(`div > div.religionPopulation`).forEach(e=>void e.addEventListener(`click`,we)),r(`religionsBody`).querySelectorAll(`div > select.religionExtent`).forEach(e=>void e.addEventListener(`change`,Te)),r(`religionsBody`).querySelectorAll(`div > input.religionExpantion`).forEach(e=>void e.addEventListener(`change`,Ee)),r(`religionsBody`).querySelectorAll(`div > input.religionTags`).forEach(e=>void e.addEventListener(`change`,Se)),r(`religionsBody`).querySelectorAll(`div > span.icon-trash-empty`).forEach(e=>void e.addEventListener(`click`,De)),r(`religionsBody`).querySelectorAll(`div > span.icon-book`).forEach(e=>void e.addEventListener(`click`,Le)),r(`religionsBody`).querySelectorAll(`div > span.icon-target`).forEach(e=>void e.addEventListener(`click`,Re)),r(`religionsBody`).querySelectorAll(`div > span.icon-lock`).forEach(e=>void e.addEventListener(`click`,X)),r(`religionsBody`).querySelectorAll(`div > span.icon-lock-open`).forEach(e=>void e.addEventListener(`click`,X)),r(`religionsBody`).dataset.type===`percentage`&&(r(`religionsBody`).dataset.type=`absolute`,K()),x.update(j,{width:`fit-content`,position:N})}function V(e){let t=``;return[`Folk`,`Organized`,`Cult`,`Heresy`].forEach(n=>{t+=`<option ${e===n?`selected`:``} value="${n}">${c[n]??n}</option>`}),t}function he(e){if(e.type===`Folk`){let e=A(`Folk religions are not competitive and do not expand. Initially they cover all cells of their parent culture, but get ousted by organized religions when they expand`);return`
      <div data-col="expansion">
        <span data-tip="${e}" class="icon-resize-full-alt"></span>
        <span data-tip="${e}" class="religionExtent">${A(`culture`)}</span>
      </div>
      <div data-col="expansionism">
        <span data-tip="${e}" class="icon-resize-full"></span>
        <input data-tip="${e}" class="religionExpantion" disabled type="number" value='0' />
      </div>`}return`
    <div data-col="expansion">
      <span data-tip="${A(`Potential religion extent`)}" class="icon-resize-full-alt"></span>
      <select data-tip="${A(`Potential religion extent`)}" class="religionExtent">
        ${ge(e.expansion)}
      </select>
    </div>
    <div data-col="expansionism">
      <span data-tip="${k(A(`Religion expansionism`),A(`Defines competitive size`))}" class="icon-resize-full"></span>
      <input
        data-tip="${k(A(`Religion expansionism`),A(`Defines competitive size`),A(`Click to change, then click Recalculate to apply`))}"
        class="religionExpantion"
        type="number"
        min="0"
        max="99"
        step=".1"
        value=${e.expansionism}
      />
    </div>`}function ge(e){let t=``;return[`global`,`state`,`culture`].forEach(n=>{t+=`<option ${e===n?`selected`:``} value="${n}">${o[n]??n}</option>`}),t}var H=e=>Number(`data`in e?e.id:e.target?.dataset.id),U=T(t=>{let i=H(t),a=r(`religionsBody`).querySelector(`div[data-id='${i}']`);if(a&&a.classList.add(`active`),!_.isOn(`religions`)||options.app.mode)return;let o=n().duration(2e3).ease(ne);e(_.get(`religions`).find()).select(`#religion${i}`).raise().transition(o).attr(`stroke-width`,2.5).attr(`stroke`,`#d0240f`),e(_.get(`debug`).find()).select(`#religionsCenter${i}`).raise().transition(o).attr(`r`,`6em`).attr(`stroke`,`#d0240f`)},200);function W(t){let n=H(t),i=r(`religionsBody`).querySelector(`div[data-id='${n}']`);i&&i.classList.remove(`active`),e(_.get(`religions`).find()).select(`#religion${n}`).transition().attr(`stroke-width`,null).attr(`stroke`,null),e(_.get(`debug`).find()).select(`#religionsCenter${n}`).transition().attr(`r`,`4em`).attr(`stroke`,null)}function _e(){let t=this.getAttribute(`fill`)||`#ffffff`,n=+this.parentNode.dataset.id;a.ColorPicker.open(t,t=>{this.fill=t,pack.religions[n].color=t,e(_.get(`religions`).find()).select(`#religion${n}`).attr(`fill`,t),e(_.get(`debug`).find()).select(`#religionsCenter${n}`).attr(`fill`,t)})}function ve(){let e=+this.parentNode.dataset.id;this.parentNode.dataset.name=this.value,this.value.trim()&&f.rename(e,this.value)}function ye(){let e=+this.parentNode.dataset.id;this.parentNode.dataset.type=this.value,f.setType(e,this.value)}function be(){let e=+this.parentNode.dataset.id;this.parentNode.dataset.form=this.value,this.value.trim()&&f.setForm(e,this.value)}function xe(){let e=this.closest(`.states`),t=+e.dataset.id;e.dataset.deity=this.value,f.setDeity(t,this.value)}function Se(){let e=this.closest(`.states`),t=Number(e.dataset.id),n=pack.religions[t];n&&(s.set(n,this.value),this.value=s.format(n.tags),P.search&&I.refresh())}function Ce(){let e=this.closest(`.states`),t=+e.dataset.id,n=pack.religions[t].culture,r=f.getDeityName(n)??``;e.dataset.deity=r,pack.religions[t].deity=r,this.nextElementSibling.value=r}function we(){let e=+this.closest(`.states`).dataset.id,t=pack.religions[e];if(!t.cells){w(A(`No cells, cannot change population`),`error`);return}let n=E((t.rural??0)*options.map.units.population.scale),i=E((t.urban??0)*options.map.units.population.scale*options.map.units.population.urbanization.rate),a=n+i,o=e=>Number(e).toLocaleString(),s=pack.burgs.filter(t=>!t.removed&&pack.cells.religion[t.cell]===e);x.message({message:`<div>
    <i>${A(`All population of religion territory is considered believers of this religion. It means believers number change will directly affect population`)}</i>
    <div style="margin: 0.5em 0">
      ${A(`Rural`)}: <input type="number" min="0" step="1" id="ruralPop" value=${n} style="width:6em" />
      ${A(`Urban`)}: <input type="number" min="0" step="1" id="urbanPop" value=${i} style="width:6em"
        ${s.length?``:`disabled`} />
    </div>
    <div>${A(`Total population`)}: ${o(a)} ⇒ <span id="totalPop">${o(a)}</span>
      (<span id="totalPopPerc">100</span>%)
    </div>
  </div>`,title:A(`Change believers number`),width:`24em`,buttons:[{label:A(`Apply`),onClick:()=>{m()}},{label:A(`Cancel`)}]});let c=r(`ruralPop`),l=r(`urbanPop`),u=r(`totalPop`),d=r(`totalPopPerc`),p=()=>{let e=c.valueAsNumber+l.valueAsNumber;Number.isNaN(e)||(u.innerHTML=o(e),d.innerHTML=String(E(e/a*100)))};c.oninput=()=>p(),l.oninput=()=>p();function m(){try{f.setPopulation(e,+c.value||0,+l.value||0)}catch(e){w(O(e),`error`);return}_.draw(`population`),z()}}function Te(){let e=this.closest(`.states`),t=+e.dataset.id;e.dataset.expansion=this.value,f.setExpansion(t,this.value),Z()}function Ee(){let e=this.closest(`.states`),t=+e.dataset.id;e.dataset.expansionism=this.value,+this.value>=0&&+this.value<=99&&(f.setExpansionism(t,+this.value),Z())}function De(){if(options.app.mode)return;let e=+this.closest(`.states`).dataset.id;x.confirm({title:A(`Remove`),message:`${A(`Are you sure you want to remove the religion?`)}<br>${A(`This action cannot be reverted`)}`,confirm:A(`Remove`),onConfirm:()=>Oe(e)})}function Oe(t){e(_.get(`religions`).find()).select(`#religion${t}`).remove(),e(_.get(`religions`).find()).select(`#religion-gap${t}`).remove(),e(_.get(`debug`).find()).select(`#religionsCenter${t}`).remove(),f.remove(t),z()}function G(){let t=e(_.get(`debug`).find());t.select(`#religionCenters`).remove();let n=t.append(`g`).attr(`id`,`religionCenters`).attr(`stroke`,`#444444`).html(`<style>
    #religionCenters {
      font-size: var(--px);
      stroke-width: calc(1.5 * var(--px));
      cursor: move;
    }
    </style>`),r=pack.religions.filter(e=>e.i&&e.center&&!e.removed);P.showExtinct||(r=r.filter(e=>(e.cells??0)>0)),n.selectAll(`circle`).data(r).enter().append(`circle`).attr(`id`,e=>`religionsCenter${e.i}`).attr(`data-id`,e=>e.i).attr(`r`,`4em`).attr(`fill`,e=>e.color).attr(`cx`,e=>pack.cells.p[e.center][0]).attr(`cy`,e=>pack.cells.p[e.center][1]).attr(`data-tip`,e=>A(`{{religion}}. Drag to move the religion center`,{religion:e.name})).on(`mouseenter`,U).on(`mouseleave`,W).call(ie().on(`start`,ke))}function ke(e){let t=Number(this.dataset.id),n=ue(this.getAttribute(`transform`)),r=+n[0]-e.x,i=+n[1]-e.y;function a(e){let{x:n,y:a}=e;this.setAttribute(`transform`,`translate(${r+n},${i+a})`);let o=u.findCell(n,a);if(!(o==null||pack.cells.h[o]<20)){try{f.moveCenter(t,n,a)}catch(e){w(O(e),`error`);return}Z()}}let o=T(a,50);e.on(`drag`,o)}function Ae(){re.toggle(de,()=>pack.religions.filter(e=>e.i&&!e.removed&&e.area).sort((e,t)=>(t.area??0)-(e.area??0)).map(e=>[e.i,e.color,e.name]),A(`No religions to show`))}function K(){if(r(`religionsBody`).dataset.type===`absolute`){r(`religionsBody`).dataset.type=`percentage`;let e=+r(`religionsFooterArea`).dataset.area,t=+r(`religionsFooterPopulation`).dataset.population;r(`religionsBody`).querySelectorAll(`:scope > .states`).forEach(n=>{let{area:r,population:i}=n.dataset;n.querySelector(`.religionArea`).textContent=`${E(+r/e*100)}%`,n.querySelector(`.religionPopulation`).textContent=`${E(+i/t*100)}%`})}else r(`religionsBody`).dataset.type=`absolute`,I.refresh()}async function q(){options.app.mode||a.HierarchyTree.open({type:`religions`,data:pack.religions,onNodeEnter:U,onNodeLeave:W,getDescription:e=>{let{name:t,type:n,form:r,rural:i,urban:a}=e,o=()=>t.includes(n)||r.includes(n)?``:n===`Folk`?A(`Folk religion`):n===`Organized`?A(`Organized religion`):c[n]??n,s=(i??0)*options.map.units.population.scale+(a??0)*options.map.units.population.scale*options.map.units.population.urbanization.rate,l=s>0?A(`{{- population}} people`,{population:D(E(s))}):A(`Extinct`);return k(...[t,o(),r===n?``:r,l].filter(Boolean))},getShape:({type:e})=>{if(e===`Folk`)return`circle`;if(e===`Organized`)return`square`;if(e===`Cult`)return`hexagon`;if(e===`Heresy`)return`diamond`}})}function je(){P.showExtinct=!P.showExtinct,S.set(j,`filters`,P),J(),I.reset(),G()}function J(){r(`religionsBody`).dataset.extinct=P.showExtinct?`show`:`hide`,r(`religionsExtinct`).classList.toggle(`active`,P.showExtinct)}function Me(){_.show(`religions`),a.PaintEditor.open({title:A(`Paint Religions`),parentDialogId:j,onClose:L,items:pack.religions.filter(e=>!e.removed).map(e=>({id:e.i,name:e.name,color:e.color||`#ffffff`})),dontOverrideControl:!0,getValue:e=>pack.cells.religion[e],filterCell:e=>l(e,pack),onApply:Ne})}function Ne(e){for(let[t,n]of le(e))f.setCells(t,n);e.size&&(_.draw(`religions`),t(j)&&z(),G())}function Pe(){this.classList.contains(`pressed`)?Y():(options.app.mode=`addReligion`,this.classList.add(`pressed`),C.pin(`religionAdd`,A(`Click on the map to add a new religion`)),e(`#viewbox`).style(`cursor`,`crosshair`).on(`click`,Fe),r(`religionsBody`).querySelectorAll(`div > input, select, span, svg`).forEach(e=>{e.style.pointerEvents=`none`}))}function Y(){options.app.mode=null,p(),C.unpin(`religionAdd`),r(`religionsBody`).querySelectorAll(`div > input, select, span, svg`).forEach(e=>{e.style.removeProperty(`pointer-events`)});let e=r(`religionsAdd`);e.classList.contains(`pressed`)&&e.classList.remove(`pressed`)}function Fe(e){let[t,n]=i(e,this);try{f.add(t,n)}catch(e){w(O(e),`error`);return}e.shiftKey===!1&&Y(),_.draw(`religions`),z(),G()}function Ie(){let{scale:e,urbanization:t}=options.map.units.population,n=M.map(e=>e===`Area`?`Area ${g(`2`)}`:e),r=I.view().all.map(n=>[n.i,n.name,n.color,n.type,n.form,n.deity,n.i?pack.cultures[n.culture]?.name:``,h(n.area??0),n.cells,E((n.rural??0)*e+(n.urban??0)*e*t.rate),$(n),n.expansion,n.i?n.expansionism:``,s.format(n.tags)]);v.download(`Religions`,n,r)}function Le(){let e=+this.closest(`.states`).dataset.id;a.NotesEditor.open({type:`religion`,id:e})}function Re(){let t=+this.closest(`.states`).dataset.id,n=e(_.get(`religions`).find()).select(`#religion${t}`).node();n&&ce(n,4)}function X(){if(options.app.mode)return;let e=+this.closest(`.states`).dataset.id,t=this.classList;f.setLocked(e,!pack.religions[e].lock),t.toggle(`icon-lock-open`),t.toggle(`icon-lock`)}function Z(e){(e||r(`religionsAutoChange`).checked)&&(f.recalculate(),_.draw(`religions`),z(),G())}function Q(){e(_.get(`debug`).find()).select(`#religionCenters`).remove(),options.app.mode===`addReligion`&&Y(),a.ColorPicker.close(),x.destroy(`religionsEditor`)}var $=e=>(e.origins??[]).filter(e=>!!e).map(e=>pack.religions[e].name).join(`, `),ze=e=>e.split(`,`).map(e=>e.trim()).filter(Boolean);async function Be(e){let{scale:t,urbanization:n}=options.map.units.population,r=e=>pack.religions[e]?.removed?void 0:pack.religions[e],i=[`Name`,`Type`,`Form`,`Supreme Deity`,`Potential`,`Tags`],o=pack.religions.filter(e=>!e.removed),c=new Map(o.map(e=>[e.i,$(e)])),l=new Map(o.map(e=>[e.name,e.i])),u=e=>l.get(e)??v.byName(pack.religions,e).i;await a.CsvUpload.update(e,M,{find:r,units:[`Area`],text:i},(e,i)=>{let a=r(e);i.apply(`Name`,t=>f.rename(e,t),a.name),i.apply(`Color`,t=>f.recolor(e,t),a.color),i.apply(`Type`,t=>f.setType(e,t),a.type),i.apply(`Form`,t=>f.setForm(e,t),a.form),i.apply(`Supreme Deity`,t=>f.setDeity(e,t),a.deity),i.apply(`Potential`,t=>f.setExpansion(e,t),a.expansion),i.apply(`Expansionism`,t=>f.setExpansionism(e,+t),a.expansionism),i.assign(`Origins`,t=>f.setOrigins(e,t?ze(t).map(u):[0]),c.get(e)),i.assign(`Tags`,e=>s.set(a,e),s.format(a.tags)),i.population([(a.rural??0)*t,(a.urban??0)*t*n.rate],(t,n)=>f.setPopulation(e,t,n),[`Believers`])})&&(_.draw(`religions`),z())}var Ve={open:L,showHierarchy:q};export{Ve as ReligionsEditor};
