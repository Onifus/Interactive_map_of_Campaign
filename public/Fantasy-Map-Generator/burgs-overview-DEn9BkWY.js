import{B as e,a as t,i as n}from"./node-utils-DZOQ1SIg.js";import{t as r}from"./controllers-giRj72ER.js";import{A as i,Ft as a,ln as o,v as s}from"./options-model-7_SKwtv2.js";import{n as c}from"./prosperity-CxcqafeQ.js";import{h as l,n as u,w as d}from"./units-ZBYdi_vD.js";import{st as f,t as p}from"./layers-BieeO5oI.js";import{t as m}from"./stratify-CGdiYggi.js";import{t as h}from"./pack-CyBKcrr4.js";import{t as g}from"./csv-D2AA6S8c.js";import{t as _}from"./development-view-ie9IT3uG.js";import{a as v,i as y,o as ee,r as te,t as b}from"./dialog-wfmHf93L.js";import{o as ne,s as re,v as x}from"./app-hGBC1d86.js";import{t as ie}from"./highlighting-CnXPPlFs.js";import{t as S}from"./state-B2hBYDzv.js";import{F as C,M as ae,_ as oe,c as se,i as w,l as T,n as E,y as ce}from"./economy-view-CeCa-jq5.js";import{t as D}from"./hover-tooltip-DuCBsLxE.js";import{m as O}from"./zoom-DssEiR_K.js";import{t as k}from"./toasts-DsaQWZkL.js";import{a as le,o as ue}from"./common-utils-WLCLjkSy.js";import{D as A,O as j,n as M,r as N}from"./index-COZyPlgz.js";var P=`burgsOverview`,F=`Id.Burg.Meaning.Province.Province Full Name.State.State Full Name.Culture.Religion.Group.Type.Population.Market.Product.Wealth.Prosperity.Balance.Adjustments.X.Y.Latitude.Longitude.Elevation.Temperature.Temperature likeness.Capital.Port.Citadel.Walls.Plaza.Temple.Shanty Town.Emblem.Preview link.Tags`.split(`.`),I={my:`right top`,at:`right-10 top+10`,of:`svg`},L,R=[{key:`locate`,width:`0.8em`,permanent:!0},{key:`name`,label:N(`Burg`),width:`8em`,permanent:!0,sortBy:e=>e.name||``,sortType:`alpha`},{key:`province`,label:N(`Province`),width:`8em`,hidden:!0,mobileHidden:!0,sortType:`alpha`,sortBy:e=>{let t=pack.cells.province[e.cell];return t&&pack.provinces[t]?.name||``}},{key:`state`,label:N(`State`),width:`7em`,sortBy:e=>pack.states[e.state]?.name||``,sortType:`alpha`},{key:`culture`,label:N(`Culture`),width:`7em`,mobileHidden:!0,sortBy:e=>pack.cultures[e.culture]?.name||``,sortType:`alpha`},{key:`group`,label:N(`Group`),width:`7em`,mobileHidden:!0,sortBy:e=>e.group||``,sortType:`alpha`},{key:`population`,label:N(`Population`),width:`7em`,defaultSort:`desc`,sortBy:e=>e.population*options.map.units.population.scale*options.map.units.population.urbanization.rate},{key:`grossproduct`,label:N(`Product`),width:`6.5em`,hidden:!0,mobileHidden:!0,sortBy:e=>A(e.product||0,2)},{key:`prosperity`,label:N(`Prosperity`),width:`6.5em`,mobileHidden:!0,tip:M(w.prosperity(),w.openValue()),sortBy:e=>c.getBurg(e.i)?.prosperity??-1},{key:`development`,label:N(`Development`),width:`7.5em`,hidden:!0,mobileHidden:!0,tip:N(`Development of the burg's land, 0–100, and its era`),sortBy:e=>pack.cells.development?.[e.cell]??-1},{key:`productpercapita`,label:N(`Wealth`),width:`6.5em`,mobileHidden:!0,tip:M(w.wealth(),w.openValue()),sortBy:e=>A(e.population>0?(e.product||0)/e.population:0,2)},{key:`treasury`,label:N(`Balance`),width:`6.5em`,hidden:!0,mobileHidden:!0,sortBy:e=>A(e.treasury||0,2)},{key:`capital`,label:N(`Capital`),icon:`icon-star-empty`,width:`2.2em`,mobileHidden:!0,sortBy:e=>+!!e.capital},{key:`port`,label:N(`Port`),icon:`icon-anchor`,width:`2.2em`,mobileHidden:!0,sortBy:e=>+!!e.port},{key:`market`,label:N(`Market`),icon:`icon-store`,width:`2.2em`,mobileHidden:!0,sortBy:e=>+!!q(e)},{key:`tags`,label:N(`Tags`),width:`10em`,hidden:!0,sortBy:e=>a.format(e.tags),sortType:`alpha`},{key:`edit`,width:`1.1em`},{key:`lock`,width:`1.1em`},{key:`remove`,width:`1.4em`,permanent:!0}],z=y({dialogId:P,getData:()=>re(P,K(),R),onUpdate:de});function B(e={}){options.app.mode||(L=S.get(P,`filters`,()=>({search:``,stateId:-1,cultureId:-1})),b.closeAll(`#${P}, .stable`),p.show(`burgIcons`,`labels`),e.stateId!=null&&(L.stateId=e.stateId),e.cultureId!=null&&(L.cultureId=e.cultureId),V(),W(),ye(),z.reset(),b.open(P,{title:N(`Burgs Overview`),onClose:H,width:`fit-content`,position:I,onRefresh:U}))}function V(){b.destroy(`burgsOverview`);let e=`<div id="burgsOverview" class="dialog stable editorDialog">
      <div id="burgsBody" class="table">${v({dialogId:P,columns:R})}</div>
      <div id="burgsFilters" data-tip="${N(`Apply a filter`)}" class="editorFilters">
        <label for="burgsSearch" data-tip="${N(`Filter by name, province, state, culture, group, or tag`)}"
          >${N(`Search`)}: <input id="burgsSearch" type="search"
        /></label>
        <label for="burgsFilterState"
          >${N(`State`)}:
          <select id="burgsFilterState"></select
        ></label>
        <label for="burgsFilterCulture"
          >${N(`Culture`)}:
          <select id="burgsFilterCulture"></select
        ></label>
      </div>
      <div id="burgsFooter" class="totalLine">
        <div data-tip="${N(`Burgs displayed`)}" style="margin-left: 5px">
          ${N(`Burgs`)}:&nbsp;<span id="burgsFooterBurgs">${N(`{{shown}} of {{total}}`,{shown:0,total:0})}</span>
        </div>
        <div data-tip="${N(`Average population`)}" style="margin-left: 12px" data-col="population">
          ${N(`Avg population`)}:&nbsp;<span id="burgsFooterPopulation" style="line-height: 1.4em">0</span>
        </div>
        <div data-tip="${w.prosperity()}" style="margin-left: 12px" data-col="prosperity">
          ${N(`Avg prosperity`)}:&nbsp;<span id="burgsFooterProsperity">0</span>
        </div>
        <div data-tip="${w.product()}" style="margin-left: 12px" data-col="grossproduct">
          ${N(`Avg product`)}:&nbsp;<span id="burgsFooterGrossProduct">0</span> 🟡
        </div>
        <div data-tip="${w.wealth()}" style="margin-left: 12px" data-col="productpercapita">
          ${N(`Avg wealth`)}:&nbsp;<span id="burgsFooterProductPerCapita">0</span> 🟡
        </div>
        <div data-tip="${w.treasury()}" style="margin-left: 12px" data-col="treasury">
          ${N(`Avg balance`)}:&nbsp;<span id="burgsFooterTreasury">0</span> 🟡
        </div>
      </div>
      <div id="burgsBottom" class="editorToolbar">
        <button id="burgsOverviewRefresh" data-tip="${N(`Refresh`)}" class="icon-cw"></button>
        <button id="burgsGroupsEditorButton" data-tip="${N(`Edit burg groups`)}" class="icon-cog"></button>
        <button id="burgsChart" data-tip="${N(`Burgs bubble chart`)}" class="icon-chart-area"></button>
        <button
          id="regenerateBurgNames"
          data-tip="${N(`Regenerate burg names based on assigned culture`)}"
          class="icon-retweet"
        ></button>
        <button id="addNewBurg" data-tip="${M(N(`Add`),N(`Hold Shift to add multiple`))}" class="icon-plus"></button>
        <button
          id="burgsExport"
          data-tip="${N(`Save data as a CSV file`)}"
          class="icon-download"
        ></button>
        <button id="burgsImport" data-tip="${N(`Upload data from a CSV file`)}" class="icon-upload"></button>
        <button id="burgsLockAll" data-tip="${N(`Lock or unlock all burgs`)}" class="icon-lock"></button>
        <button
          id="burgsRemoveAll"
          data-tip="${N(`Remove all unlocked burgs except for capitals. To remove a capital remove its state first`)}"
          class="icon-trash"
        ></button>
      </div>
    </div>`;n(`dialogs`).insertAdjacentHTML(`beforeend`,e),n(`burgsSearch`).value=L.search,ne(P,z.reset),ie(P,({target:e,cellId:t})=>{let n=pack.cells.burg[t];if(n)return n;let r=e.closest(`[data-layer=labels] [data-label-type='burg'][data-id], [data-layer=burgIcons] [data-id]`);return r?Number(r.dataset.id):void 0}),te({dialogId:P,columns:R,onUpdate:()=>b.update(P,{width:`fit-content`,position:I})}),n(`burgsOverviewRefresh`).addEventListener(`click`,U),n(`burgsGroupsEditorButton`).addEventListener(`click`,()=>r.BurgGroupEditor.open()),n(`burgsChart`).addEventListener(`click`,Q),n(`burgsFilterState`).addEventListener(`change`,G),n(`burgsFilterCulture`).addEventListener(`change`,G),n(`burgsSearch`).addEventListener(`input`,G),n(`regenerateBurgNames`).addEventListener(`click`,X),n(`addNewBurg`).addEventListener(`click`,()=>void r.BurgCreator.toggle()),n(`burgsExport`).addEventListener(`click`,$),n(`burgsImport`).addEventListener(`click`,()=>g.pick(xe)),n(`burgsLockAll`).addEventListener(`click`,ve),n(`burgsRemoveAll`).addEventListener(`click`,_e)}function H(){t(`addBurgTool`)?.classList.contains(`pressed`)&&r.BurgCreator.stop(),b.destroy(`burgsOverview`)}function U(){W(),z.reset()}function W(){let e=n(`burgsFilterState`);new Set(pack.states.filter(e=>!e.removed).map(e=>e.i)).has(L.stateId)||(L.stateId=-1),e.options.length=0,e.options.add(new Option(N(`All`),`-1`,!1,L.stateId===-1)),e.options.add(new Option(pack.states[0].name,`0`,!1,L.stateId===0)),pack.states.filter(e=>e.i&&!e.removed).sort((e,t)=>e.name>t.name?1:-1).forEach(t=>void e.options.add(new Option(t.name,String(t.i),!1,t.i===L.stateId)));let t=n(`burgsFilterCulture`);new Set(pack.cultures.filter(e=>!e.removed).map(e=>e.i)).has(L.cultureId)||(L.cultureId=-1),t.options.length=0,t.options.add(new Option(N(`All`),`-1`,!1,L.cultureId===-1)),t.options.add(new Option(pack.cultures[0].name,`0`,!1,L.cultureId===0)),pack.cultures.filter(e=>e.i&&!e.removed).sort((e,t)=>e.name>t.name?1:-1).forEach(e=>void t.options.add(new Option(e.name,String(e.i),!1,e.i===L.cultureId))),S.set(P,`filters`,L)}function G(){L.search=n(`burgsSearch`).value,L.stateId=+n(`burgsFilterState`).value,L.cultureId=+n(`burgsFilterCulture`).value,S.set(P,`filters`,L),z.reset()}function K(){let e=L.search.toLowerCase().trim(),t=pack.burgs.filter(e=>e.i&&!e.removed);return e&&(t=t.filter(t=>{let n=pack.states[t.state]?.name||``,r=pack.cells.province[t.cell],i=r&&pack.provinces[r]?.name||``,o=pack.cultures[t.culture]?.name||``;return a.matches(e,t.name,t.tags,[n,i,o,t.group])})),L.stateId!==-1&&(t=t.filter(e=>e.state===L.stateId)),L.cultureId!==-1&&(t=t.filter(e=>e.culture===L.cultureId)),t}function de(e){let t=n(`burgsBody`),i=pack.burgs.filter(e=>e.i&&!e.removed).length;t.querySelectorAll(`:scope > .states`).forEach(e=>{e.remove()});let s=``,l=0,u=0,d=0,f=0,p=0,m=0;for(let t of e.all){let e=t.population*options.map.units.population.scale*options.map.units.population.urbanization.rate,n=A(t.product||0,2),r=A(t.population>0?(t.product||0)/t.population:0,2),i=A(t.treasury||0,2);l+=e,u+=n,d+=r,f+=i;let a=c.getBurg(t.i);a&&(p+=a.prosperity,m++)}let h=w.treasury(),g=w.open();for(let t of e.rows){let e=t.population*options.map.units.population.scale*options.map.units.population.urbanization.rate,n=A(t.product||0,2),r=A(t.population>0?(t.product||0)/t.population:0,2),i=A(t.treasury||0,2),l=c.getBurg(t.i),u=q(t),d=pack.states[t.state].name,f=pack.cells.province[t.cell],p=f?pack.provinces[f].name:``,m=pack.cultures[t.culture].name;s+=`<div
        class="states"
        data-id=${t.i}
        data-name="${t.name}"
        data-state="${d}"
        data-province="${p}"
        data-culture="${m}"
        data-group="${t.group}"
        data-population=${e}
        data-grossproduct=${n}
        data-productpercapita=${r}
        data-prosperity="${l?A(l.prosperity*100):``}"
        data-treasury=${i}
      >
        <span data-tip="${N(`Click to zoom`)}" class="icon-dot-circled pointer" data-col="locate"></span>
        <input data-tip="${N(`Name`)}" class="burgName" value="${t.name}" data-col="name" disabled />
        <input data-tip="${N(`Burg province`)}" value="${p}" data-col="province" disabled />
        <input data-tip="${N(`Burg state`)}" value="${d}" data-col="state" disabled />
        <input data-tip="${N(`Dominant culture`)}" value="${m}" data-col="culture" disabled />
        <input data-tip="${N(`Burg group`)}" value="${t.group}" data-col="group" disabled />
        <div data-col="population">
          <span data-tip="${N(`Burg population`)}" class="icon-male"></span>
          <input data-tip="${N(`Burg population`)}" value=${j(e)} disabled />
        </div>
        <div data-col="grossproduct" class="burgEconomy pointer" data-tip="${M(w.product(),g)}">
          <span>🟡</span>
          <input class="pointer" value=${n} readonly />
        </div>
        <div data-col="prosperity" class="burgEconomy pointer" data-tip="${l?M(ae(l.prosperity),g):w.noData()}">
          ${l?C(l.prosperity):`—`}
        </div>
        ${pack.cells.development?`<div data-tip="${_(pack.cells.development[t.cell])}" data-col="development">${pack.cells.development[t.cell]}</div>`:`<div class="placeholder" data-col="development"></div>`}
        <div data-col="productpercapita" class="burgEconomy pointer" data-tip="${M(w.wealth(),g)}">
          <span>🟡</span>
          <input class="pointer" value=${r} readonly />
        </div>
        <div data-col="treasury" class="burgEconomy pointer" data-tip="${M(h,g)}">
          <span>🟡</span>
          <input class="pointer" value=${i} readonly />
        </div>
        <span data-col="capital"
          data-tip="${t.capital?N(`This burg is a state capital`):N(`This burg is NOT a state capital`)}"
          class="icon-star-empty${t.capital?``:` inactive`}"></span>
        <span data-col="port" data-tip="${t.port?N(`This burg is a port`):N(`This burg is NOT a port`)}"
          class="icon-anchor${t.port?``:` inactive`}"></span>
        <span data-col="market"
          data-tip="${u?N(`Center of the {{market}} market. Click to open`,{market:o.getName(u)}):N(`This burg is NOT a market center`)}"
          class="icon-store${u?` pointer`:` inactive`}" data-market="${u?.i??``}"></span>
        <div data-col="tags">
          <input
            data-tip="${N(`Tags (comma-separated)`)}"
            class="burgTags"
            value="${a.format(t.tags)}"
            placeholder="${N(`Tags`)}"
            autocorrect="off"
            spellcheck="false"
          />
        </div>
        <span data-col="edit" data-tip="${N(`Edit Burg`)}" class="icon-pencil"></span>
        <span data-col="lock" class="locks pointer ${t.lock?`icon-lock`:`icon-lock-open inactive`}" data-lock-tip></span>
        <span data-col="remove" data-tip="${N(`Remove`)}" class="icon-trash-empty"></span>
      </div>`}t.insertAdjacentHTML(`beforeend`,s),n(`burgsFooterBurgs`).innerHTML=N(`{{shown}} of {{total}}`,{shown:e.all.length,total:i}),n(`burgsFooterPopulation`).innerHTML=e.all.length?j(l/e.all.length):`0`,n(`burgsFooterGrossProduct`).innerHTML=e.all.length?String(A(u/e.all.length,2)):`0`,n(`burgsFooterProductPerCapita`).innerHTML=e.all.length?String(A(d/e.all.length,2)):`0`,n(`burgsFooterTreasury`).innerHTML=e.all.length?String(A(f/e.all.length,2)):`0`,n(`burgsFooterProsperity`).innerHTML=m?C(p/m):`—`,ee(n(`burgsFooter`),e,z.goto),t.querySelectorAll(`div.states`).forEach(e=>void e.addEventListener(`mouseenter`,e=>J(e))),t.querySelectorAll(`div.states`).forEach(e=>void e.addEventListener(`mouseleave`,()=>Y())),t.querySelectorAll(`div > span.icon-dot-circled`).forEach(e=>void e.addEventListener(`click`,pe)),t.querySelectorAll(`div > span.locks`).forEach(e=>void e.addEventListener(`click`,me)),t.querySelectorAll(`div > span.icon-pencil`).forEach(e=>void e.addEventListener(`click`,he)),t.querySelectorAll(`.burgEconomy`).forEach(e=>{e.addEventListener(`click`,()=>r.BurgEconomyOverview.open(+e.closest(`.states`).dataset.id))}),t.querySelectorAll(`span.icon-store[data-market]`).forEach(e=>{e.dataset.market&&e.addEventListener(`click`,()=>r.MarketOverview.open(+e.dataset.market))}),t.querySelectorAll(`div > input.burgTags`).forEach(e=>void e.addEventListener(`change`,fe)),t.querySelectorAll(`div > span.icon-trash-empty`).forEach(e=>void e.addEventListener(`click`,ge))}function q(e){return pack.markets.find(t=>t.centerBurgId===e.i)}function fe(){let e=this.closest(`.states`),t=Number(e.dataset.id),n=pack.burgs[t];n&&(a.set(n,this.value),this.value=a.format(n.tags),L.search&&z.refresh())}function J(t){let n=+t.target.dataset.id,r=e(p.get(`labels`).find()).select(`[data-label-type='burg'][data-id='${n}']`);r.size()&&r.classed(`drag`,!0)}function Y(){e(p.get(`labels`).find()).selectAll(`text[data-label-type='burg'].drag`).classed(`drag`,!1)}function pe(){let e=+this.closest(`.states`).dataset.id,{x:t,y:n}=pack.burgs[e];O(t,n,8,2e3)}function me(){let e=+this.closest(`.states`).dataset.id;s.setLocked(e,!pack.burgs[e].lock),this.classList.contains(`icon-lock`)?(this.classList.remove(`icon-lock`),this.classList.add(`icon-lock-open`),this.classList.add(`inactive`)):(this.classList.remove(`icon-lock-open`),this.classList.add(`icon-lock`),this.classList.remove(`inactive`))}function he(){let e=+this.closest(`.states`).dataset.id;r.BurgEditor.open(e)}function ge(){let e=+this.closest(`.states`).dataset.id;pack.burgs[e].capital?k(M(N(`You cannot remove the capital`),N(`You must change the state capital first`)),`error`):pack.markets?.some(t=>t.centerBurgId===e)?k(N(`You cannot remove a market center burg. Please remove the market first`),`error`):b.confirm({title:N(`Remove`),message:`${N(`Are you sure you want to remove the burg?`)}<br>${N(`This action cannot be reverted`)}`,confirm:N(`Remove`),onConfirm:()=>{s.remove(e),x(),f(`burg`,e),z.refresh(),p.draw(`burgIcons`,`labels`,`goods`,`trade`)}})}function X(){s.regenerateNames(K().filter(({lock:e})=>!e)),z.refresh(),p.draw(`labels`)}var Z=(e,t)=>m().id(e=>String(e.id)).parentId(e=>{let n=t(e);return n==null?n:String(n)})(e).sum(e=>e.population??0).sort((e,t)=>t.value-e.value);function Q(){let t=pack.states.map(e=>{let t=e.color?e.color:`#ccc`,n=e.fullName?e.fullName:e.name;return{id:e.i,state:e.i?0:null,color:t,name:n}}),r=pack.burgs.filter(e=>e.i&&!e.removed).map(e=>{let n=e.i+t.length-1,r=e.population,i=e.capital,a=pack.cells.province[e.cell],o=a?a+t.length-1:e.state;return{id:n,i:e.i,state:e.state,culture:e.culture,province:a,parent:o,name:e.name,population:r,capital:i,x:e.x,y:e.y}}),i=[...t,...r];if(i.length<2){k(N(`No burgs to show`),`error`);return}let a=Z(i,e=>e.state),o=n(`uiSize`).valueAsNumber,s=150+200*o,c=150+200*o,l={top:0,right:-50,bottom:-10,left:-50},u=s-l.left-l.right,d=c-l.top-l.bottom,f=h().size([u,d]).padding(3),p=document.createElement(`div`);p.innerHTML=`<select id="burgsTreeType" style="display:block; margin-left:13px; font-size:11px">
      <option value="states" selected>${N(`Group by state`)}</option>
      <option value="cultures">${N(`Group by culture`)}</option>
      <option value="parent">${N(`Group by province and state`)}</option>
      <option value="provinces">${N(`Group by province`)}</option>
    </select><div id='burgsInfo' style='text-align: center; font-family: var(--sans-serif); font-style: italic; font-size: 12px'>&#8205;</div>`;let m=e(p).insert(`svg`,`#burgsInfo`).attr(`id`,`burgsTree`).attr(`width`,s).attr(`height`,c-10).attr(`stroke-width`,2).append(`g`).attr(`transform`,`translate(-50, -10)`);p.querySelector(`#burgsTreeType`).addEventListener(`change`,y);let g=m.selectAll(`circle`).data(f(a).leaves()).join(`circle`).attr(`data-id`,e=>e.data.i??null).attr(`r`,e=>e.r).attr(`fill`,e=>e.parent.data.color).attr(`cx`,e=>e.x).attr(`cy`,e=>e.y).on(`mouseenter`,(e,t)=>_(e,t)).on(`mouseleave`,e=>v(e)).on(`click`,(e,t)=>O(t.data.x,t.data.y,8,2e3));function _(t,r){e(t.target).transition().duration(1500).attr(`stroke`,`#c13119`);let i=r.data.name,a=r.parent.data.name,o=j(r.value*options.map.units.population.scale*options.map.units.population.urbanization.rate);n(`burgsInfo`).innerHTML=`${i}. ${a}. ${`${N(`Population`)}: ${o}`}`,J(t),D.show(N(`Click to zoom`),t.target)}function v(t){Y(),n(`burgsInfo`)&&(n(`burgsInfo`).innerHTML=`&#8205;`,e(t.target).transition().attr(`stroke`,null),D.hide(t.target))}function y(){let e=()=>pack.states.map(e=>{let t=e.color?e.color:`#ccc`,n=e.fullName?e.fullName:e.name;return{id:e.i,state:e.i?0:null,color:t,name:n}}),t=()=>pack.cultures.map(e=>{let t=e.color?e.color:`#ccc`;return{id:e.i,culture:e.i?0:null,color:t,name:e.name}}),n=()=>{let e=pack.states.map(e=>{let t=e.color?e.color:`#ccc`,n=e.fullName?e.fullName:e.name;return{id:e.i,parent:e.i?0:null,color:t,name:n}}),t=pack.provinces.filter(e=>e.i&&!e.removed).map(t=>({id:t.i+e.length-1,parent:t.state,color:t.color,name:t.fullName}));return[...e,...t]},i=()=>pack.provinces.map(e=>{let t=e.color?e.color:`#ccc`,n=e.fullName?e.fullName:e.name;return{id:e.i?e.i:0,province:e.i?0:null,color:t,name:n}}),a=e=>{if(this.value===`states`)return e.state;if(this.value===`cultures`)return e.culture;if(this.value===`parent`)return e.parent;if(this.value===`provinces`)return e.province},o={states:e,cultures:t,parent:n,provinces:i}[this.value]();r.forEach(e=>{e.id=e.i+o.length-1});let s=Z([...o,...r],a);g.data(f(s).leaves()).transition().duration(2e3).attr(`data-id`,e=>e.data.i??null).attr(`fill`,e=>e.parent.data.color).attr(`cx`,e=>e.x).attr(`cy`,e=>e.y).attr(`r`,e=>e.r)}b.message({message:p,title:N(`Burgs bubble chart`),width:`fit-content`,position:{my:`left bottom`,at:`left+10 bottom-10`,of:`svg`},buttons:[]})}function $(){let{coordinates:e}=options.map.geography,{scale:t,urbanization:n}=options.map.units.population,r=ce(),f=[...F,...E].map(e=>e===`Elevation`?`Elevation (${options.map.units.height.unit})`:e),p=pack.burgs.filter(e=>e.i&&!e.removed).map(f=>{let p=pack.provinces[pack.cells.province[f.cell]],m=grid.cells.temp[pack.cells.g[f.cell]],h=o.ofBurg(f);return[f.i,f.name,f.meaning?i.write(f.meaning):``,p?.i?p.name:``,p?.i?p.fullName:``,pack.states[f.state].name,pack.states[f.state].fullName,pack.cultures[f.culture].name,pack.religions[pack.cells.religion[f.cell]].name,f.group,f.type,A(f.population*t*n.rate),h?o.getName(h):``,A(f.product||0,2),A(f.population>0?(f.product||0)/f.population:0,2),c.getBurg(f.i)?A(c.getBurg(f.i).prosperity*100):``,A(f.treasury||0,2),T(f.adjustments),f.x,f.y,le(f.y,e,options.map.graph.height,2),ue(f.x,e,options.map.graph.width,2),parseInt(l(pack.cells.h[f.cell]),10),u(m),d(m),f.capital?`capital`:``,f.port?`port`:``,f.citadel?`citadel`:``,f.walls?`walls`:``,f.plaza?`plaza`:``,f.temple?`temple`:``,f.shanty?`shanty town`:``,f.coa?JSON.stringify(f.coa).replace(/"/g,``).replace(/,/g,`;`):``,s.getPreview(f).link,a.format(f.tags),...oe(f,r)]});g.download(`Burgs`,f,p)}function _e(){let e=()=>pack.burgs.filter(e=>e.i&&!e.removed&&!(e.capital||e.lock)&&!pack.markets?.some(t=>t.centerBurgId===e.i));b.confirm({title:N(`Remove burgs ({{burgs}})`,{burgs:e().length}),message:`${N(`Are you sure you want to remove all unlocked burgs except for capitals and market centers?`)}<br><i>${N(`To remove a capital you have to remove its state first`)}</i>`,confirm:N(`Remove`),onConfirm:()=>{for(let t of e())s.remove(t.i),f(`burg`,t.i);x(),z.refresh(),p.draw(`burgIcons`,`labels`,`goods`,`trade`)}})}function ve(){let e=pack.burgs.filter(e=>e.i&&!e.removed),t=e.every(e=>e.lock);for(let n of e)s.setLocked(n.i,!t);z.refresh(),n(`burgsLockAll`).className=t?`icon-lock`:`icon-lock-open`}function ye(){let e=pack.burgs.every(({lock:e,i:t,removed:n})=>e||!t||n);n(`burgsLockAll`).className=e?`icon-lock-open`:`icon-lock`}var be=[[`Citadel`,`citadel`],[`Walls`,`walls`],[`Plaza`,`plaza`],[`Temple`,`temple`],[`Shanty Town`,`shanty`]];async function xe(e){let{scale:t,urbanization:n}=options.map.units.population,i=e=>e&&pack.burgs[e]&&!pack.burgs[e].removed?pack.burgs[e]:void 0,o=pack.burgs.filter(e=>e?.i&&!e.removed),c=new Set(o.filter(e=>e.capital).map(e=>e.i)),l=new Map(o.map(e=>[e.i,s.getPreview(e).link]));await r.CsvUpload.update(e,[...F,...E],{find:i,units:[`Elevation`],text:[`Burg`,`Meaning`,`Tags`]},(e,r)=>{let o=i(e);r.apply(`Culture`,t=>s.setCulture(e,g.byName(pack.cultures,t).i),pack.cultures[o.culture]?.name),r.named(`Burg`,`burg`,o),r.apply(`Group`,t=>s.setGroup(e,t),o.group),r.apply(`Type`,t=>s.setType(e,t),o.type),r.apply(`Population`,t=>s.setPopulation(e,+t),A(o.population*t*n.rate)),r.assign(`Adjustments`,t=>s.setAdjustments(e,se(t)),T(o.adjustments)),r.apply(`Capital`,()=>s.setCapital(e),c.has(e)?`capital`:``),r.assign(`Port`,t=>s.setPort(e,!!t),o.port?`port`:``);for(let[t,n]of be)r.assign(t,t=>s.setBuilding(e,n,!!t),o[n]?t.toLowerCase():``);r.apply(`Preview link`,t=>s.setLink(e,t),l.get(e)),r.assign(`Tags`,e=>a.set(o,e),a.format(o.tags))})&&(p.draw(`burgIcons`,`labels`,`emblems`,`population`),U())}var Se={open:B,showChart:Q,exportCsv:$};export{Se as BurgsOverview};
