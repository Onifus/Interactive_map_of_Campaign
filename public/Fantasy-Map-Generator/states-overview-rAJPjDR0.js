import{B as e,a as t,i as n,o as r}from"./node-utils-DZOQ1SIg.js";import{t as i}from"./controllers-giRj72ER.js";import{$ as a,A as o,F as s,Ft as c,_n as l,bn as u,mr as d,v as f,vt as p}from"./options-model-7_SKwtv2.js";import{n as m}from"./military-generator-L7GL5ScH.js";import{c as h}from"./prosperity-CxcqafeQ.js";import{o as g,t as _}from"./pack-generator-_h43_zbv.js";import{n as v}from"./stability-CZwJuXmQ.js";import{o as y,s as b}from"./units-ZBYdi_vD.js";import{at as x,c as S,dt as ee,n as C,s as te,st as ne,t as w}from"./layers-BieeO5oI.js";import{t as re}from"./stratify-CGdiYggi.js";import{t as ie}from"./pack-CyBKcrr4.js";import{t as T}from"./csv-D2AA6S8c.js";import{t as ae}from"./development-view-ie9IT3uG.js";import{a as oe,i as se,o as ce,r as le,t as E}from"./dialog-wfmHf93L.js";import{C as ue,U as D,f as de,o as fe,s as pe,v as me,x as he}from"./app-hGBC1d86.js";import{t as O}from"./highlighting-CnXPPlFs.js";import{t as k}from"./state-B2hBYDzv.js";import{F as A,M as ge,c as _e,i as j,l as M,s as N,x as ve}from"./economy-view-CeCa-jq5.js";import{t as ye}from"./annex-mode-BiGNq-TF.js";import{i as P,n as be}from"./highlight-BwdUrd2f.js";import{m as xe}from"./zoom-DssEiR_K.js";import{t as F}from"./status-line-BXymBlDz.js";import{t as I}from"./toasts-DsaQWZkL.js";import{r as Se}from"./array-utils-CTckpNfk.js";import{D as L,O as R,f as Ce,n as z,p as we,r as B}from"./index-COZyPlgz.js";var V=`statesOverview`,H={my:`right top`,at:`right-10 top+10`,of:`svg`},U,W=[],G=[{key:`color`,width:`1.2em`,permanent:!0},{key:`name`,label:B(`State`),width:`7em`,permanent:!0,sortBy:e=>e.name||``,sortType:`alpha`},{key:`emblem`,width:`1.4em`},{key:`form`,label:B(`Form`),width:`8em`,mobileHidden:!0,sortBy:e=>e.i&&e.formName||``,sortType:`alpha`},{key:`capital`,label:B(`Capital`),width:`10em`,sortBy:e=>e.i&&pack.burgs[e.capital]?.name||``,sortType:`alpha`},{key:`culture`,label:B(`Culture`),width:`6em`,mobileHidden:!0,sortBy:e=>e.i&&pack.cultures[e.culture]?.name||``,sortType:`alpha`},{key:`burgs`,label:B(`Burgs`),width:`5em`,mobileHidden:!0,sortBy:e=>e.burgs||0},{key:`cells`,label:B(`Cells`),width:`5em`,hidden:!0,mobileHidden:!0,sortBy:e=>e.cells||0},{key:`area`,label:B(`Area`),width:`7em`,mobileHidden:!0,defaultSort:`desc`,sortBy:e=>y(e.area||0)},{key:`population`,label:B(`Population`),width:`6em`,sortBy:e=>L((e.rural||0)*options.map.units.population.scale+(e.urban||0)*options.map.units.population.scale*options.map.units.population.urbanization.rate)},{key:`treasury`,label:B(`Balance`),width:`6em`,hidden:!0,mobileHidden:!0,tip:z(j.stateTreasury(),j.openValue()),sortBy:e=>e.economy.treasury||0},{key:`burden`,label:B(`Tax burden`),width:`6em`,hidden:!0,mobileHidden:!0,tip:z(B(`Tax burden: the taxes' share of the product`),j.openValue()),sortBy:e=>{let t=e.i?m.ofState(e.i):null;return t?.product?t.taxes/t.product*100:-1}},{key:`corruption`,label:B(`Corruption`),width:`6em`,hidden:!0,mobileHidden:!0,tip:z(j.corruption(),j.openValue()),sortBy:e=>e.i?h.ofState(e,e.economy.collected):0},...p.map(e=>({key:e,label:u[e],width:`6em`,hidden:!0,mobileHidden:!0,tip:z(j.expenseTip(e),j.openValue()),sortBy:t=>t.i?t.economy.budget[e]:-1})),{key:`prosperity`,label:B(`Prosperity`),width:`6em`,mobileHidden:!0,tip:z(j.prosperity(),j.openValue()),sortBy:e=>m.ofState(e.i)?.prosperity??-1},{key:`stability`,label:B(`Stability`),width:`6em`,mobileHidden:!0,tip:z(j.stability(),B(`Click a value to open the stability overview`)),sortBy:e=>v.get(e.i)?.stability??-1},{key:`product`,label:B(`Product`),width:`6em`,hidden:!0,mobileHidden:!0,tip:z(j.stateProduct(),j.openValue()),sortBy:e=>m.ofState(e.i)?.product??0},{key:`wealth`,label:B(`Wealth`),width:`6em`,hidden:!0,mobileHidden:!0,tip:z(j.wealth(),j.openValue()),sortBy:e=>m.ofState(e.i)?.wealth??0},{key:`development`,label:B(`Development`),width:`7.5em`,hidden:!0,mobileHidden:!0,tip:B(`Development: the people's average technology, 0–100, and its era`),sortBy:e=>W[e.i]??-1},{key:`type`,label:B(`Type`),width:`5em`,hidden:!0,sortBy:e=>e.i&&e.type||``,sortType:`alpha`},{key:`expansionism`,label:B(`Expansion`),width:`5em`,hidden:!0,sortBy:e=>e.i&&e.expansionism||0},{key:`tags`,label:B(`Tags`),width:`10em`,hidden:!0,sortBy:e=>c.format(e.tags),sortType:`alpha`},{key:`note`,width:`1.1em`},{key:`locate`,width:`1.1em`},{key:`focus`,width:`1.1em`},{key:`lock`,width:`1.1em`},{key:`remove`,width:`1.4em`,permanent:!0}],Te=`Id.State.Meaning.Full Name.Form.Color.Capital.Culture.Type.Expansionism.Cells.Burgs.Area.Total Population.Rural Population.Urban Population.Provinces.Neighbors.Sales Tax.Poll Tax.Market License.Adjustments.Court.Administration.Infrastructure.Military.Corruption.Treasury.Tags`.split(`.`);function Ee(){let e=U?.search,t=pack.states.filter(e=>!e.removed);return e?t.filter(t=>t.i?c.matches(e,t.name,t.tags,[t.fullName]):c.matches(e,t.name)):t}var K=se({dialogId:V,getData:()=>(W=a.getAverages(pack.cells.state),pe(V,Ee(),G)),onUpdate:Me});function De(){options.app.mode||(U=k.get(V,`filters`,()=>({search:``})),E.closeAll(`#${V}, .stable`),w.show(`states`,`borders`),w.hide(`cultures`,`biomes`,`religions`),Oe(),s.collectStatistics(),K.reset(),E.open(V,{title:B(`States Overview`),resizable:!1,position:H,onClose:je,onRefresh:q}))}function Oe(){E.destroy(V);let t=`<div id="${V}" class="dialog stable editorDialog">
    <div id="statesBodySection" class="table" data-type="absolute">
      ${oe({dialogId:V,columns:G})}
    </div>

    <div id="statesFilters" class="editorFilters">
      <label for="statesSearch" data-tip="${B(`Filter by name or tag`)}">${B(`Search`)}: <input id="statesSearch" type="search" autocomplete="off" /></label>
    </div>

    <div id="statesFooter" class="totalLine">
      <div data-tip="${B(`States number`)}" style="margin-left: 5px">${B(`States`)}:&nbsp;<span id="statesFooterStates">0</span></div>
      <div data-tip="${B(`Number of burgs`)}" style="margin-left: 12px" data-col="burgs">${B(`Burgs`)}:&nbsp;<span id="statesFooterBurgs">0</span></div>
      <div data-tip="${B(`Total land area`)}" style="margin-left: 12px" data-col="area">${B(`Land area`)}:&nbsp;<span id="statesFooterArea">0</span></div>
      <div data-tip="${B(`Total population`)}" style="margin-left: 12px" data-col="population">${B(`Population`)}:&nbsp;<span id="statesFooterPopulation">0</span></div>
      <div data-tip="${j.stateTreasury()}" style="margin-left: 12px" data-col="treasury">${B(`Avg balance`)}:&nbsp;<span id="statesFooterTreasury">0</span></div>
      <div data-tip="${j.prosperity()}" style="margin-left: 12px" data-col="prosperity">${B(`Avg prosperity`)}:&nbsp;<span id="statesFooterProsperity">—</span></div>
    </div>

    <div id="statesBottom" class="editorToolbar">
      <button id="statesOverviewRefresh" data-tip="${B(`Refresh`)}" class="icon-cw"></button>
      <button id="statesEditStyle" data-tip="${B(`Edit style in Style Editor`)}" class="icon-adjust"></button>
      <button id="statesLegend" data-tip="${B(`Toggle Legend box`)}" class="icon-list-bullet"></button>
      <button id="statesPercentage" data-tip="${B(`Toggle percentage / absolute values views`)}" class="icon-percent"></button>
      <button id="statesChart" data-tip="${B(`States bubble chart`)}" class="icon-chart-area"></button>

      <button id="statesRegenerate" data-tip="${B(`Show`)}" class="icon-cog-alt"></button>
      <div id="statesRegenerateButtons" style="display: none">
        <button id="statesRegenerateBack" data-tip="${B(`Hide`)}" class="icon-cog-alt"></button>
        <button id="statesRandomize" data-tip="${B(`Randomize states Expansion value and re-calculate states and provinces`)}" class="icon-shuffle"></button>
        <button id="statesRecalculate" data-tip="${B(`Recalculate states based on current values of growth-related attributes`)}" class="icon-retweet"></button>
        <div data-tip="${B(`Allow states neutral distance, expansion and type changes to take an immediate effect`)}" style="display: inline-block">
          ${D(`statesAutoChange`,`<i>${B(`auto-apply changes`)}</i>`)}
        </div>
        <div data-tip="${B(`Allow system to change state labels when states data is change`)}" style="display: inline-block">
          ${D(`adjustLabels`,`<i>${B(`auto-change labels`)}</i>`)}
        </div>
      </div>

      <button id="statesManually" data-tip="${B(`Manually re-assign states`)}" class="icon-brush"></button>

      <button id="statesAdd" data-tip="${z(B(`Add`),B(`Hold Shift to add multiple`))}" class="icon-plus"></button>
      <button id="statesMerge" data-tip="${B(`Merge several states into one`)}" class="icon-layer-group"></button>
      <button id="statesAnnex" data-tip="${z(B(`Annex states: click the annexing state, then the states it absorbs`),B(`Hold Shift to keep annexing`))}" class="icon-crown"></button>
      <button id="statesExport" data-tip="${B(`Save data as a CSV file`)}" class="icon-download"></button>
      <button id="statesImport" data-tip="${B(`Upload data from a CSV file`)}" class="icon-upload"></button>
    </div>
  </div>`;n(`dialogs`).insertAdjacentHTML(`beforeend`,t),n(`statesSearch`).value=U.search,fe(V,K.reset),O(V,({cellId:e})=>pack.cells.h[e]<20?void 0:pack.cells.state[e]),le({dialogId:V,columns:G,onUpdate:()=>E.update(V,{width:`fit-content`,position:H})}),n(`statesSearch`).addEventListener(`input`,ke),n(`statesOverviewRefresh`).addEventListener(`click`,q),n(`statesEditStyle`).addEventListener(`click`,()=>void i.StyleEditor.open(`states`)),n(`statesLegend`).addEventListener(`click`,Ve),n(`statesPercentage`).addEventListener(`click`,He),n(`statesChart`).addEventListener(`click`,Ue),n(`statesRegenerate`).addEventListener(`click`,We),n(`statesRegenerateBack`).addEventListener(`click`,Ke),n(`statesRecalculate`).addEventListener(`click`,()=>Y(!0)),n(`statesRandomize`).addEventListener(`click`,Ge),n(`statesManually`).addEventListener(`click`,qe),n(`statesAdd`).addEventListener(`click`,Ye),n(`statesMerge`).addEventListener(`click`,Ze),n(`statesAnnex`).addEventListener(`click`,Q.toggle),n(`statesExport`).addEventListener(`click`,et),n(`statesImport`).addEventListener(`click`,()=>T.pick(tt)),n(`statesBodySection`).addEventListener(`click`,t=>{let n=t.target,r=n.classList,a=n.closest(`.states`);if(!a)return;let o=Number(a.dataset.id);n.tagName===`FILL-BOX`?Fe(n):r.contains(`name`)&&!o?Ie():r.contains(`coaIcon`)?i.EmblemsEditor.open(`state`,`stateCOA${o}`,pack.states[o]):r.contains(`icon-star-empty`)?Le(o):r.contains(`icon-dot-circled`)?i.BurgsOverview.open({stateId:o}):n.closest(`.stateEconomy`)?i.EconomyOverview.open(`state`,o):n.closest(`.stateStability`)?i.StabilityOverview.open(o):r.contains(`icon-book`)?i.NotesEditor.open({type:`state`,id:o}):r.contains(`icon-pin`)?Be(o,r):r.contains(`icon-target`)?be(e(w.get(`states`).find()).select(`#state${o}`).node(),4):r.contains(`icon-trash-empty`)?i.StateEditor.remove(o):r.contains(`icon-lock`)||r.contains(`icon-lock-open`)?nt(o,r):o&&!n.closest(`input:not([readonly]), select, [data-col='tags']`)&&i.StateEditor.open(o)}),n(`statesBodySection`).addEventListener(`change`,e=>{let t=e.target,n=t.classList,r=t.closest(`.states`);if(!r)return;let i=+r.dataset.id;n.contains(`cultureType`)?Re(i,r,t.value):n.contains(`statePower`)?ze(i,r,t.value):n.contains(`stateTags`)&&Ae(i,r,t)})}function ke(e){U.search=e.target.value,k.set(V,`filters`,U),K.reset()}function Ae(e,t,n){let r=pack.states[e];r&&(c.set(r,n.value),n.value=c.format(r.tags),t.dataset.tags=c.format(r.tags),U.search&&K.refresh(),$())}function je(){options.app.mode===`addState`&&X(),Q.exit(),i.ColorPicker.close(),e(w.get(`debug`).find()).selectAll(`.highlight`).remove(),W=[]}function q(){s.collectStatistics(),E.isOpen(V)&&K.refresh()}function Me(t){let r=b(),i=0,a=0,o=0;for(let e of t.all){i+=y(e.area||0);let t=(e.rural||0)*options.map.units.population.scale,n=(e.urban||0)*options.map.units.population.scale*options.map.units.population.urbanization.rate;a+=L(t+n),o+=e.burgs||0}let s=``;for(let n of t.rows){let t=y(n.area||0),i=(n.rural||0)*options.map.units.population.scale,a=(n.urban||0)*options.map.units.population.scale*options.map.units.population.urbanization.rate,o=L(i+a),l=z(`${B(`Total population`)}: ${R(o)}`,`${B(`Rural population`)}: ${R(i)}`,`${B(`Urban population`)}: ${R(a)}`),u=e(`#deftemp`).select(`#fog #focusState${n.i}`).size(),d=z(j.stateTreasury(),B(`Sales tax: {{rate}}%`,{rate:L((n.economy.salesTax||0)*100,1)}),B(`Poll tax: {{rate}} a head`,{rate:L(n.economy.pollTax||0,2)}),B(`Market license: {{fee}}`,{fee:L(n.economy.marketFee||0,2)}),B(`Corruption: {{rate}}%`,{rate:L(h.ofState(n,n.economy.collected))}),j.open()),f=n.i?m.ofState(n.i):null,g=v.get(n.i),_=n.economy.budget,b=n.i?null:m.ofState(0);if(!n.i){s+=`<div
        class="states"
        data-id=${n.i}
        data-name="${n.name}"
        data-cells=${n.cells}
        data-area=${t}
        data-population=${o}
        data-burgs=${n.burgs}
        data-treasury="0"
        data-prosperity="${b?.prosperity??``}"
        data-product="${b?.product??``}"
        data-wealth="${b?.wealth??``}"
        data-color=""
        data-form=""
        data-capital=""
        data-culture=""
        data-type=""
        data-expansionism=""
        data-tags=""
      >
        <svg width="1em" height="1em" class="placeholder" data-col="color"></svg>
        <input data-tip="${z(B(`Neutral lands name`),B(`Click to change`))}" class="stateName name pointer italic" value="${n.name}" readonly data-col="name" />
        <svg class="coaIcon placeholder" viewBox="0 0 200 200" data-col="emblem"></svg>
        <input class="stateForm placeholder" value="none" data-col="form" />
        <div data-col="capital">
          <span class="icon-star-empty placeholder"></span>
          <div class="stateCapital placeholder"></div>
        </div>
        <div class="placeholder" data-col="culture"></div>
        <div data-col="burgs">
          <span data-tip="${B(`Click to overview neutral burgs`)}" class="icon-dot-circled pointer" style="padding-right: 1px"></span>
          <div data-tip="${B(`Number of burgs`)}" class="stateBurgs">${n.burgs}</div>
        </div>
        <div data-col="cells">
          <span data-tip="${B(`Number of cells`)}" class="icon-check-empty"></span>
          <div data-tip="${B(`Number of cells`)}" class="stateCells">${n.cells}</div>
        </div>
        <div data-col="area">
          <span data-tip="${B(`Neutral lands area`)}" style="padding-right: 4px" class="icon-map-o"></span>
          <div data-tip="${B(`Neutral lands area`)}" class="stateArea">${R(t)} ${r}</div>
        </div>
        <div data-col="population">
          <span data-tip="${l}" class="icon-male"></span>
          <div data-tip="${l}" class="statePopulation">${R(o)}</div>
        </div>
        <div data-tip="${B(`Neutrals collect no taxes`)}" class="stateTreasury placeholder" data-col="treasury"></div>
        <div data-tip="${B(`Neutrals collect no taxes`)}" class="placeholder" data-col="burden"></div>
        <div data-tip="${B(`Neutrals collect no taxes`)}" class="placeholder" data-col="corruption"></div>
        ${p.map(e=>`<div data-tip="${B(`Neutrals collect no taxes`)}" class="placeholder" data-col="${e}"></div>`).join(``)}
        ${n.cells||n.burgs?`<div data-tip="${z(j.prosperity(),j.open())}" class="stateEconomy stateProsperity pointer" data-col="prosperity">${b?.prosperity==null?`—`:A(b.prosperity)}</div>
        <div data-tip="${B(`Neutral lands have no government`)}" class="placeholder" data-col="stability"></div>
        <div data-tip="${z(j.stateProduct(),j.open())}" class="stateEconomy stateProduct pointer" data-col="product">🟡 ${R(b?.product??0)}</div>
        <div data-tip="${z(j.wealth(),j.open())}" class="stateEconomy stateWealth pointer" data-col="wealth">🟡 ${L(b?.wealth??0,2)}</div>`:`<div class="stateProsperity placeholder" data-col="prosperity"></div>
        <div class="placeholder" data-col="stability"></div>
        <div class="stateProduct placeholder" data-col="product"></div>
        <div class="stateWealth placeholder" data-col="wealth"></div>`}
        <div class=${W[0]?``:`placeholder`} data-tip="${ae(W[0])}" data-col="development">${W[0]?L(W[0]):``}</div>
        <select class="cultureType placeholder" data-col="type">${Ne(0)}</select>
        <div data-col="expansionism">
          <span class="icon-resize-full placeholder"></span>
          <input class="statePower placeholder" type="number" value="0" />
        </div>
        <div data-col="tags" class="placeholder"></div>
        <div data-col="note"></div>
        <div data-col="locate"></div>
        <div data-col="focus"></div>
        <div data-col="lock"></div>
        <div data-col="remove"></div>
      </div>`;continue}let x=pack.burgs[n.capital].name;ee.trigger(`stateCOA${n.i}`,n.coa);let S=f?.product?f.taxes/f.product*100:null,C=W[n.i];s+=`<div
      class="states"
      data-id=${n.i}
      data-name="${n.name}"
      data-form="${n.formName||``}"
      data-capital="${x}"
      data-color="${n.color}"
      data-cells=${n.cells}
      data-area=${t}
      data-population=${o}
      data-burgs=${n.burgs}
      data-treasury="${n.economy.treasury}"
      data-prosperity="${f?.prosperity??``}"
      data-product="${f?.product??``}"
      data-wealth="${f?.wealth??``}"
      data-culture=${pack.cultures[n.culture].name}
      data-type=${n.type}
      data-expansionism=${n.expansionism}
      data-tags="${c.format(n.tags)}"
    >
      <fill-box fill="${n.color}" data-col="color"></fill-box>
      <input data-tip="${z(B(`Name`),B(`Click to edit`))}" class="stateName name pointer" value="${n.name}" readonly data-col="name" />
      <svg data-tip="${B(`Edit Emblem`)}" class="coaIcon pointer" viewBox="0 0 200 200" data-col="emblem"><use href="#stateCOA${n.i}"></use></svg>
      <input data-tip="${z(B(`Form name`),B(`Click to edit`))}" class="stateForm name pointer" value="${n.formName||``}" readonly data-col="form" />
      <div data-col="capital">
        <span data-tip="${z(B(`State capital`),B(`Click to zoom`))}" class="icon-star-empty pointer"></span>
        <div data-tip="${B(`Capital name`)}" class="stateCapital">${we(x??``)}</div>
      </div>
      <div data-tip="${B(`Dominant culture`)}" class="stateCulture" data-col="culture">${we(pack.cultures[n.culture].name)}</div>
      <div data-col="burgs">
        <span data-tip="${B(`Click to overview state burgs`)}" style="padding-right: 1px" class="icon-dot-circled pointer"></span>
        <div data-tip="${B(`Number of burgs`)}" class="stateBurgs">${n.burgs}</div>
      </div>
      <div data-col="cells">
        <span data-tip="${B(`Number of cells`)}" class="icon-check-empty"></span>
        <div data-tip="${B(`Number of cells`)}" class="stateCells">${n.cells}</div>
      </div>
      <div data-col="area">
        <span data-tip="${B(`State area`)}" style="padding-right: 4px" class="icon-map-o"></span>
        <div data-tip="${B(`State area`)}" class="stateArea">${R(t)} ${r}</div>
      </div>
      <div data-col="population">
        <span data-tip="${l}" class="icon-male"></span>
        <div data-tip="${l}" class="statePopulation">${R(o)}</div>
      </div>
      <div data-tip="${d}" class="stateTreasury stateEconomy pointer" data-col="treasury">🟡 ${R(n.economy.treasury)}</div>
      <div data-tip="${z(B(`Tax burden: the taxes' share of the product`),j.open())}" class="stateEconomy pointer" data-col="burden">${S===null?`—`:`${L(S,1)}%`}</div>
      <div data-tip="${z(j.corruption(),B(`Before administration: {{rate}}%`,{rate:L(h.getStateTendency(n))}),j.open())}" class="stateEconomy pointer" data-col="corruption">${L(h.ofState(n,n.economy.collected))}%</div>
      ${p.map(e=>`<div data-tip="${z(j.expenseTip(e),j.open())}" class="stateEconomy pointer" data-col="${e}">${_[e]}%</div>`).join(``)}
      <div data-tip="${f?.prosperity==null?j.noData():z(ge(f.prosperity),j.open())}" class="stateEconomy stateProsperity pointer" data-col="prosperity">${f?.prosperity==null?`—`:A(f.prosperity)}</div>
      <div data-tip="${g?z(j.stability(),B(`Click to open the stability overview`)):j.noData()}" class="stateStability pointer" data-col="stability">${g?`${L(g.stability*100)}%`:`—`}</div>
      <div data-tip="${z(j.stateProduct(),j.open())}" class="stateEconomy stateProduct pointer" data-col="product">🟡 ${R(f?.product??0)}</div>
      <div data-tip="${z(j.wealth(),j.open())}" class="stateEconomy stateWealth pointer" data-col="wealth">🟡 ${L(f?.wealth??0,2)}</div>
      <div class=${C?``:`placeholder`} data-tip="${ae(C??0)}" data-col="development">${C?L(C):``}</div>
      <select data-tip="${z(B(`State type`),B(`Defines growth model`),B(`Click to change`))}" class="cultureType" data-col="type">${Ne(n.type)}</select>
      <div data-col="expansionism">
        <span data-tip="${B(`State expansionism`)}" class="icon-resize-full"></span>
        <input data-tip="${B(`Expansionism (defines competitive size). Change to re-calculate states based on new value`)}"
          class="statePower" type="number" min="0" max="99" step=".1" value=${n.expansionism} />
      </div>
      <div data-col="tags">
        <input data-tip="${z(B(`State tags`),B(`Comma-separated list of tags`))}" class="stateTags" placeholder="${B(`none`)}" value="${c.format(n.tags)}" />
      </div>
      ${he(B(`Edit free text notes (legend)`))}
      <span data-col="locate" data-tip="${B(`Locate on map`)}" class="icon-target"></span>
      <span data-col="focus" data-tip="${B(`Toggle state focus`)}" class="icon-pin ${u?``:` inactive`}"></span>
      <span data-col="lock" data-tip="${B(`Lock`)}" class="icon-lock${n.lock?``:`-open`}"></span>
      <span data-col="remove" data-tip="${B(`Remove`)}" class="icon-trash-empty"></span>
    </div>`}let l=n(`statesBodySection`);l.querySelectorAll(`:scope > .states`).forEach(e=>{e.remove()}),l.insertAdjacentHTML(`beforeend`,s);let u=pack.states.filter(e=>e.i&&!e.removed).length,d=t.all.filter(e=>e.i&&!e.removed).length;n(`statesFooterStates`).innerHTML=d===u?String(u):B(`{{shown}} of {{total}}`,{shown:d,total:u}),n(`statesFooterBurgs`).innerHTML=String(o),n(`statesFooterArea`).innerHTML=R(i)+r,n(`statesFooterArea`).dataset.area=String(i),n(`statesFooterPopulation`).innerHTML=R(a),n(`statesFooterPopulation`).dataset.population=String(a);let f=t.all.filter(e=>e.i&&!e.removed),g=f.reduce((e,t)=>e+(t.economy.treasury||0),0);n(`statesFooterTreasury`).innerHTML=`🟡 ${R(f.length?g/f.length:0)}`;let _=f.flatMap(e=>{let t=m.ofState(e.i);return t?.prosperity==null?[]:[{people:t.people,prosperity:t.prosperity}]}),x=_.reduce((e,t)=>e+t.people,0);n(`statesFooterProsperity`).innerHTML=x?A(_.reduce((e,t)=>e+t.people*t.prosperity,0)/x):`—`,ce(n(`statesFooter`),t,K.goto),n(`statesBodySection`).querySelectorAll(`:scope > .states`).forEach(e=>{e.addEventListener(`mouseenter`,Pe),e.addEventListener(`mouseleave`,J)}),n(`statesBodySection`).dataset.type===`percentage`&&(n(`statesBodySection`).dataset.type=`absolute`,He()),E.update(V,{width:`fit-content`,position:H})}function Ne(e){let t=``;return[`Generic`,`River`,`Lake`,`Naval`,`Nomadic`,`Hunting`,`Highland`].forEach(n=>{t+=`<option ${e===n?`selected`:``} value="${n}">${l[n]??n}</option>`}),t}function Pe(t){if(!w.isOn(`states`)||e(`#deftemp`).select(`#fog path`).size())return;let n=Number(t.target.dataset.id);!options.app.mode&&n&&P(e(w.get(`states`).find()).select(`#state${n}`).attr(`d`))}function J(){e(w.get(`debug`).find()).selectAll(`.highlight`).each(function(){e(this).transition().duration(1e3).attr(`opacity`,0).remove()})}function Fe(e){let t=e.getAttribute(`fill`)||`#ffffff`,n=+e.closest(`.states`).dataset.id;i.ColorPicker.open(t,t=>{e.fill=t,pack.states[n].color=t,w.draw(`states`),w.draw(`military`),$()})}function Ie(){i.NameEditor.openPlace(`state`,0,{owner:V,onApply:q})}function Le(e){let t=pack.states[e].capital,{x:n,y:r}=pack.burgs[t];xe(n,r,8,2e3)}function Re(e,t,n){s.setType(e,n),t.dataset.type=n,Y()}function ze(e,t,n){let r=Number(n);r>=0&&r<=99&&(s.setExpansionism(e,r),t.dataset.expansionism=n,Y())}function Be(t,n){if(options.app.mode)return;let r=e(w.get(`states`).find(document,`statesBody`)).select(`#state${t}`).attr(`d`),i=`focusState${t}`;n.contains(`inactive`)?te(i,r):S(i),n.toggle(`inactive`),$()}function Ve(){C.toggle(`States`,()=>pack.states.filter(e=>e.i&&!e.removed&&e.cells).sort((e,t)=>(t.area??0)-(e.area??0)).map(e=>[e.i,e.color??``,e.name]),B(`No states to show`))}function He(){if(n(`statesBodySection`).dataset.type===`absolute`){n(`statesBodySection`).dataset.type=`percentage`;let e=+n(`statesFooterBurgs`).textContent,t=+n(`statesFooterArea`).dataset.area,r=+n(`statesFooterPopulation`).dataset.population,i=pack.states.reduce((e,t)=>e+(t.i&&!t.removed?Math.abs(t.economy.treasury||0):0),0),a=m.getWorld(),o=pack.states.reduce((e,t)=>e+(t.i&&!t.removed&&t.cells||0),0);n(`statesBodySection`).querySelectorAll(`:scope > .states`).forEach(n=>{let{burgs:s,area:c,population:l,treasury:u,cells:d}=n.dataset;n.querySelector(`.stateBurgs`).textContent=`${L(+s/e*100)}%`,n.querySelector(`.stateCells`).textContent=`${L(+d/o*100)}%`,n.querySelector(`.stateArea`).textContent=`${L(+c/t*100)}%`,n.querySelector(`.statePopulation`).textContent=`${L(+l/r*100)}%`,n.querySelector(`.stateTreasury`).textContent=`${L(+u/(i||1)*100,2)}%`;let{prosperity:f,product:p,wealth:m}=n.dataset,h=(e,t)=>e&&t?`${L(+e/t*100,1)}%`:`—`,g=e=>n.querySelector(e);g(`.stateProduct`)&&(g(`.stateProduct`).textContent=h(p,a?.product)),g(`.stateWealth`)&&(g(`.stateWealth`).textContent=h(m,a?.wealth)),g(`.stateProsperity`)&&(g(`.stateProsperity`).textContent=h(f,a?.prosperity))})}else n(`statesBodySection`).dataset.type=`absolute`,K.refresh()}function Ue(){let r=pack.states.filter(e=>!e.removed);if(r.length<2){I(B(`No states to show`),`error`);return}let i=re().id(e=>String(e.i)).parentId(e=>e.i?`0`:null)(r).sum(e=>e.area??0).sort((e,t)=>t.value-e.value),a=150+200*n(`uiSize`).valueAsNumber,o={top:0,right:-50,bottom:0,left:-50},s=a-o.left-o.right,c=a-o.top-o.bottom,l=ie().size([s,c]).padding(3),u=document.createElement(`div`);u.innerHTML=`<style>
    #statesTree { font-family: "Almendra SC" }
    #statesTree text { pointer-events: none; user-select: none; stroke: none }
    #statesTree circle { filter: url(#dropShadow05); stroke: #666666; stroke-width: 1 }
    #statesTree circle.selected { stroke: #c13119; stroke-width: 2 }
  </style>
  <select id="statesTreeType" style="display:block; margin-left:13px; font-size:11px">
    <option value="area" selected>${B(`Area`)}</option>
    <option value="population">${B(`Total population`)}</option>
    <option value="rural">${B(`Rural population`)}</option>
    <option value="urban">${B(`Urban population`)}</option>
    <option value="burgs">${B(`Number of burgs`)}</option>
  </select><div id='statesInfo' style="text-align: center; font-family: var(--sans-serif); font-style: italic; font-size: 12px">&#8205;</div>`;let f=e(u).insert(`svg`,`#statesInfo`).attr(`id`,`statesTree`).attr(`width`,a).attr(`height`,a).attr(`text-anchor`,`middle`).attr(`dominant-baseline`,`central`).append(`g`).attr(`transform`,`translate(-50, 0)`);u.querySelector(`#statesTreeType`).addEventListener(`change`,v);let p=f.selectAll(`g`).data(l(i).leaves()).enter().append(`g`).attr(`transform`,e=>`translate(${e.x},${e.y})`).attr(`data-id`,e=>e.data.i).on(`mouseenter`,(e,t)=>g(e,t)).on(`mouseleave`,e=>_(e));p.append(`circle`).attr(`fill`,e=>e.data.color??null).attr(`r`,e=>e.r);let m=/(?=[A-Z][^A-Z])/g,h=e=>(d(e.split(m).map(e=>e.length))??0)+1;p.append(`text`).attr(`text-rendering`,`optimizeSpeed`).style(`font-size`,e=>`${L(e.r**.97*4/h(e.data.name),2)}px`).selectAll(`tspan`).data(e=>e.data.name.split(m)).join(`tspan`).attr(`x`,0).text(e=>e).attr(`dy`,(e,t,n)=>`${t?1:(n.length-1)/-2}em`);function g(t,r){e(t.target).select(`circle`).classed(`selected`,!0);let i=r.data.fullName,a=`${y(r.data.area)} ${b()}`,o=L(r.data.rural*options.map.units.population.scale),s=L(r.data.urban*options.map.units.population.scale*options.map.units.population.urbanization.rate),c=n(`statesTreeType`).value,l=c===`area`?`${B(`Area`)}: ${a}`:c===`rural`?`${B(`Rural population`)}: ${R(o)}`:c===`urban`?`${B(`Urban population`)}: ${R(s)}`:c===`burgs`?B(`Burgs number: {{burgs}}`,{burgs:r.data.burgs}):`${B(`Population`)}: ${R(o+s)}`;n(`statesInfo`).innerHTML=`${i}. ${l}`,Pe(t)}function _(r){J(),t(`statesInfo`)&&(n(`statesInfo`).innerHTML=`&#8205;`,e(r.target).select(`circle`).classed(`selected`,!1))}function v(){let e=this.value===`area`?e=>e.area??0:this.value===`rural`?e=>e.rural??0:this.value===`urban`?e=>e.urban??0:this.value===`burgs`?e=>e.burgs??0:e=>(e.rural??0)+(e.urban??0);i.sum(e),p.data(l(i).leaves()),p.transition().duration(1500).attr(`transform`,e=>`translate(${e.x},${e.y})`),p.select(`circle`).transition().duration(1500).attr(`r`,e=>e.r),p.select(`text`).transition().duration(1500).style(`font-size`,e=>`${L(e.r**.97*4/h(e.data.name),2)}px`)}E.message({message:u,title:B(`States bubble chart`),width:`fit-content`,position:{my:`left bottom`,at:`left+10 bottom-10`,of:`svg`},buttons:[]})}function We(){n(`statesBottom`).querySelectorAll(`:scope > button`).forEach(e=>{e.style.display=`none`}),n(`statesRegenerateButtons`).style.display=`block`}function Y(e){if(!e&&!n(`statesAutoChange`).checked)return void $();if(s.recalculate(),w.draw(`states`,`borders`,`provinces`,`goods`,`emblems`),n(`adjustLabels`).checked){for(let e of pack.states)e.label&&(e.label.pathPoints=void 0);w.draw(`labels`)}q(),$()}function Ge(){pack.states.forEach(e=>{if(!e.i||e.removed)return;let t=L(Math.random()*4+1,1);e.expansionism=t;let r=n(`statesBodySection`).querySelector(`div.states[data-id='${e.i}'] input.statePower`);r&&(r.value=String(t))}),Y(!0)}function Ke(){n(`statesBottom`).querySelectorAll(`:scope > button`).forEach(e=>{e.style.display=`inline-block`}),n(`statesRegenerateButtons`).style.display=`none`}function qe(){w.show(`states`);let e=n(`adjustLabels`).checked;i.PaintEditor.open({title:B(`Paint States`),parentDialogId:V,onClose:De,items:pack.states.filter(e=>!e.removed).map(e=>({id:e.i,name:e.name,color:e.color||`#ffffff`,lock:!!e.lock})),dontOverrideControl:!0,getValue:e=>pack.cells.state[e],filterCell:(e,t)=>g(e,pack)&&e!==pack.states[t].center,onApply:t=>Je(t,e)})}function Je(e,n){if(!e.size)return;let r=new Set;for(let[t,n]of Se(e)){for(let e of n)r.add(pack.cells.state[e]).add(t);s.setCells(t,n)}if(w.draw(`states`,`borders`,`provinces`,`emblems`),n){for(let e of r)delete pack.states[e].label;w.draw(`labels`)}t(V)&&q()}function Ye(){this.classList.contains(`pressed`)?X():(options.app.mode=`addState`,this.classList.add(`pressed`),F.pin(`stateAdd`,B(`Click on the map to create a new capital or promote an existing burg`)),e(`#viewbox`).style(`cursor`,`crosshair`).on(`click`,Xe),n(`statesBodySection`).querySelectorAll(`div > input, select, span, svg`).forEach(e=>{e.style.pointerEvents=`none`}))}function Xe(e){let[t,n]=r(e,this),i=pack.cells.burg[_.findCell(t,n)],a;try{a=s.add(t,n)}catch(e){I(Ce(e),`error`);return}e.shiftKey===!1&&X(),i||x(`burg`,pack.states[a].capital),x(`state`,a),w.hide(`provinces`),w.draw(`burgIcons`,`labels`,`routes`,`states`,`borders`),K.refresh()}function X(){options.app.mode=null,de(),F.unpin(`stateAdd`),n(`statesBodySection`).querySelectorAll(`div > input, select, span, svg`).forEach(e=>{e.style.removeProperty(`pointer-events`)});let e=n(`statesAdd`);e.classList.contains(`pressed`)&&e.classList.remove(`pressed`)}var Z=e=>`<svg class="coaIcon" viewBox="0 0 200 200"><use href="#stateCOA${e}"></use></svg>`;function Ze(){let t=pack.states.filter(e=>e.i&&!e.removed).map(e=>`
      <div data-id="${e.i}" style="cursor:default">
        <input type="radio" name="rulingState" value="${e.i}" />
        ${D(`selectState${e.i}`,`<fill-box fill="${e.color}" disabled></fill-box>${Z(e.i)}${e.fullName}`,`name="statesToMerge" value="${e.i}"`)}
      </div>
    `).join(``);E.message({id:`mergeStates`,message:`
    <form id='mergeStatesForm' style="overflow: hidden; display: flex; flex-direction: column; gap: 1em;">
      <style>
        #mergeStatesForm div[data-id].hovered { background-image: linear-gradient(to right, #dedede 100%, #f2f2f2 50%, #fcfcfc 0%) }
      </style>
      <p style="margin:0">
        ${B(`Check the checkbox next to each state you want to merge. Use the radio button to pick the ruling state that will absorb all others (its name, color, and capital will be kept). Hover over a row to highlight the state on the map.`)}
      </p>
      <main style='display: grid; grid-template-columns: 1fr 1fr; gap: .3em;'>
        ${t}
      </main>
    </form>
  `,width:600,title:B(`Merge states`),onClose:J,buttons:[{label:B(`Merge`),onClick:()=>{let e=new FormData(n(`mergeStatesForm`)),t=Number(e.get(`rulingState`));if(!t)return I(B(`Please select a state to merge into`),`error`),!1;let r=e.getAll(`statesToMerge`).map(Number).filter(e=>e!==t);return r.length?(Qe(r,t,()=>E.close(`mergeStates`)),!1):(I(B(`Please select several states to merge`),`error`),!1)}},{label:B(`Cancel`)}]}),n(`mergeStatesForm`).querySelectorAll(`div[data-id]`).forEach(e=>{e.addEventListener(`mouseenter`,r),e.addEventListener(`mouseleave`,J)}),O(`mergeStates`,({cellId:e})=>pack.cells.state[e]);function r(t){if(!w.isOn(`states`))return;let n=Number(t.currentTarget.dataset.id);if(!n)return;let r=e(w.get(`states`).find()).select(`#state${n}`).attr(`d`);r&&(J(),P(r))}}function Qe(e,t,r){let i=pack.states[t],a=`${Z(i.i)}${i.name}`;E.confirm({title:B(`Merge states`),message:`
      <p>${B(`The following states will be removed`)}: ${e.map(e=>`${Z(e)}${pack.states[e].name}`).join(`, `)}.</p>
      <p>${B(`Removed states data (burgs, provinces, regiments) will be assigned to {{- ruler}}.`,{ruler:a})}</p>
      <label style="display: flex; align-items: center"><input id="mergeStatesAsProvinces" class="checkbox native" type="checkbox"> ${B(`Keep each removed state as a province of {{- ruler}}, replacing its own provinces`,{ruler:a})}</label>
      <p>${z(B(`Are you sure you want to merge states?`),B(`This action cannot be reverted`))}</p>`,confirm:B(`Merge`),onConfirm:()=>{$e(e,t,n(`mergeStatesAsProvinces`).checked),r?.()}})}var Q=ye({buttonId:`statesAnnex`,bodySectionId:`statesBodySection`,tips:{start:z(B(`Click the state that annexes, then the states it absorbs`),B(`Hold Shift to keep annexing`)),pickLand:B(`Click on a land cell to pick a state`),nothingHere:B(`There is no state here`),annexing:e=>z(B(`Annexing into {{state}}`,{state:e}),B(`Click the states to annex`),B(`Hold Shift to keep annexing`)),isParent:e=>B(`{{state}} is the annexing state`,{state:e})},ownerOf:e=>pack.cells.state[e],colorOf:e=>pack.states[e].color??`#999999`,nameOf:e=>pack.states[e].name,commit:(e,t)=>Qe(t,e)});function $e(t,n,r=!1){for(let e of t)ne(`state`,e);s.merge(n,t,r),me(),S(),e(w.get(`debug`).find()).selectAll(`.highlight`).remove(),w.draw(`states`,`borders`,`burgIcons`,`labels`,`provinces`,`military`,`emblems`),r&&w.show(`provinces`),ue()}function et(){let{scale:e,urbanization:t}=options.map.units.population,n=[...Te,...N].map(e=>e===`Area`?`Area ${b(`2`)}`:e),r=K.view().all.map(n=>{let r=Math.round((n.rural||0)*e),i=Math.round((n.urban||0)*e*t.rate),a=(n.neighbors||[]).filter(e=>e&&!pack.states[e]?.removed);return[n.i,n.name,n.i&&n.meaning?o.write(n.meaning):``,n.i&&n.fullName||``,n.i&&n.formName||``,n.i&&n.color||``,n.i&&pack.burgs[n.capital].name||``,n.i?pack.cultures[n.culture].name:``,n.i?n.type:``,n.i?n.expansionism:``,n.cells||0,n.burgs||0,y(n.area||0),r+i,r,i,n.i?(n.provinces||[]).filter(e=>!pack.provinces[e]?.removed).length:``,n.i?a.map(e=>pack.states[e].name).join(`;`):``,n.i?n.economy.salesTax||0:``,n.i?n.economy.pollTax||0:``,n.i?n.economy.marketFee||0:``,n.i?M(n.economy.adjustments):``,...p.map(e=>n.i?n.economy.budget[e]:``),n.i?n.economy.budget.corruption||0:``,n.i?n.economy.treasury||0:``,n.i?(n.tags||[]).join(`;`):``,...ve(n.i)]});T.download(`States`,n,r)}async function tt(e){let{scale:t,urbanization:n}=options.map.units.population,r=e=>pack.states[e]?.removed?void 0:pack.states[e];await i.CsvUpload.update(e,[...Te,...N],{find:r,units:[`Area`],text:[`State`,`Meaning`,`Full Name`,`Form`,`Tags`]},(e,i)=>{let a=r(e),o=a.fullName;if(e){i.apply(`Culture`,t=>s.setCulture(e,T.byName(pack.cultures,t).i),pack.cultures[a.culture]?.name),i.named(`State`,`state`,a),i.apply(`Form`,t=>s.setForm(e,t),a.formName),i.apply(`Full Name`,t=>s.setFullName(e,t),o),i.apply(`Color`,t=>s.recolor(e,t),a.color),i.apply(`Capital`,t=>f.setCapital(T.byName(pack.burgs,t,t=>t.state===e).i),pack.burgs[a.capital]?.name),i.apply(`Type`,t=>s.setType(e,t),a.type),i.apply(`Expansionism`,t=>s.setExpansionism(e,+t),a.expansionism),i.apply(`Sales Tax`,t=>s.setTaxes(e,+t,a.economy.pollTax||0),a.economy.salesTax||0),i.apply(`Poll Tax`,t=>s.setTaxes(e,a.economy.salesTax||0,+t),a.economy.pollTax||0),i.apply(`Market License`,t=>s.setMarketFee(e,+t),a.economy.marketFee||0);let t=a.economy.budget,n={court:`Court`,administration:`Administration`,infrastructure:`Infrastructure`,military:`Military`};for(let r of p)i.apply(n[r],t=>s.setBudget(e,{[r]:+t}),t[r]);i.apply(`Corruption`,t=>s.setCorruption(e,+t),a.economy.budget.corruption||0),i.assign(`Adjustments`,t=>s.setAdjustments(e,_e(t)),M(a.economy.adjustments)),i.assign(`Tags`,t=>s.setTags(e,t),(a.tags??[]).join(`;`))}else{i.apply(`State`,t=>s.rename(e,t),a.name);for(let e of[`Meaning`,`Full Name`,`Form`,`Color`,`Capital`,`Culture`,`Type`,`Expansionism`,`Sales Tax`,`Poll Tax`,`Market License`,`Adjustments`,`Court`,`Administration`,`Infrastructure`,`Military`,`Corruption`,`Tags`])i.apply(e,()=>{throw Error(B(`Neutral lands have no government`))})}i.population([Math.round((a.rural||0)*t),Math.round((a.urban||0)*t*n.rate)],(t,n)=>s.setPopulation(e,t,n))})&&(w.draw(`states`,`borders`,`burgIcons`,`labels`,`provinces`,`military`,`emblems`,`population`),q(),$())}function nt(e,t){s.setLocked(e,!pack.states[e].lock),t.toggle(`icon-lock-open`),t.toggle(`icon-lock`),$()}var $=()=>E.refresh(`stateEditor`),rt={open:De,showChart:Ue,refresh:q};export{rt as StatesOverview};
