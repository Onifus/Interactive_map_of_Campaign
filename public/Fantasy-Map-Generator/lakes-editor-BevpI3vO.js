import{B as e,i as t}from"./node-utils-DZOQ1SIg.js";import{t as n}from"./controllers-giRj72ER.js";import{E as r,Ft as i,fr as a,pr as o,w as s,xn as c}from"./options-model-7_SKwtv2.js";import{t as l}from"./styles-3xeVitlP.js";import{h as u,o as d,s as f}from"./units-ZBYdi_vD.js";import{t as p}from"./layers-BieeO5oI.js";import{t as m}from"./dialog-wfmHf93L.js";import{b as h,y as g}from"./app-hGBC1d86.js";import{t as _}from"./toasts-DsaQWZkL.js";import{O as v,n as y,r as b}from"./index-COZyPlgz.js";function x(e){for(var t=-1,n=e.length,r=e[n-1],i,a,o=r[0],s=r[1],c=0;++t<n;)i=o,a=s,r=e[t],o=r[0],s=r[1],i-=o,a-=s,c+=Math.hypot(i,a);return c}var S;function C(t){options.app.mode||(m.closeAll(`.stable`),p.hide(`cells`),w(),S=e(t),E(),j(),m.open(`lakeEditor`,{title:b(`Edit Lake`),position:{my:`center top+20`,at:`top`,of:`svg`},onClose:z}))}function w(){m.destroy(`lakeEditor`);let e=`<div id="lakeEditor" class="dialog">
    <style>
      #lakeBody > div { padding: 0.1em; }
      #lakeBody div.label { display: inline-block; width: 7em; line-height: 1.65em; }
      #lakeBody input { display: inline-block; width: 7em; }
      #lakeBody select { min-width: 7em; }
    </style>
    <div id="lakeBody" style="padding-bottom: 0.3em">
      <div>
        <div class="label">${b(`Name`)}:</div>
        <span id="lakeName"></span>
        ${g(`lakeNameEdit`)}
      </div>
      <div data-tip="${b(`Lake subtype. Generators read it: burgs cannot port on dry, frozen or lava lakes`)}">
        <div class="label">${b(`Subtype`)}:</div>
        <select id="lakeSubtype" data-tip="${b(`Select lake subtype`)}">
          ${r.map(e=>`<option value="${e}">${c[e]??e}</option>`).join(``)}
        </select>
      </div>
      <div data-tip="${y(b(`Rendering group: the svg group the lake is drawn in`),b(`Does not affect generation`))}">
        <div class="label" style="width: 4.8em">${b(`Group`)}:</div>
        <span id="lakeGroupRemove" data-tip="${b(`Remove`)}" class="icon-trash-empty pointer"></span>
        <span id="lakeGroupAdd" data-tip="${b(`Create a new group for the lake`)}" class="icon-plus pointer"></span>
        <select id="lakeGroup" data-tip="${b(`Select lake rendering group`)}"></select>
        <input id="lakeGroupName" placeholder="${b(`Group name`)}" data-tip="${b(`Provide a name for the new group`)}" style="display: none" />
        <span id="lakeEditStyle" data-tip="${b(`Edit style in Style Editor`)}" class="icon-brush pointer"></span>
      </div>
      <div data-tip="${b(`Lake tags (comma-separated)`)}">
        <div class="label" style="width: 4.8em">${b(`Tags`)}:</div>
        <input
          id="lakeTags"
          placeholder="${b(`Tags`)}"
          autocorrect="off"
          spellcheck="false"
        />
      </div>
      <div data-tip="${b(`Lake area in selected units`)}">
        <div class="label">${b(`Area`)}:</div>
        <span id="lakeArea"></span>
      </div>
      <div data-tip="${b(`Lake shore length in selected units`)}">
        <div class="label">${b(`Shore length`)}:</div>
        <span id="lakeShoreLength"></span>
      </div>
      <div data-tip="${b(`Lake elevation in selected units`)}">
        <div class="label">${b(`Elevation`)}:</div>
        <span id="lakeElevation"></span>
      </div>
      <div data-tip="${b(`Lake average depth in selected units`)}">
        <div class="label">${b(`Average depth`)}:</div>
        <span id="lakeAverageDepth"></span>
      </div>
      <div data-tip="${b(`Lake maximum depth in selected units`)}">
        <div class="label">${b(`Max depth`)}:</div>
        <span id="lakeMaxDepth"></span>
      </div>
      <div data-tip="${b(`Lake water supply. If supply > evaporation and there is an outlet, the lake water is fresh. If supply is very low, the lake becomes dry`)}">
        <div class="label">${b(`Supply`)}:</div>
        <span id="lakeFlux"></span>
      </div>
      <div data-tip="${b(`Evaporation from lake surface. If evaporation > supply, the lake water is saline. If difference is high, the lake becomes dry`)}">
        <div class="label">${b(`Evaporation`)}:</div>
        <span id="lakeEvaporation"></span>
      </div>
      <div data-tip="${b(`Number of lake inlet rivers`)}">
        <div class="label">${b(`Inlets`)}:</div>
        <span id="lakeInlets"></span>
      </div>
      <div data-tip="${b(`Lake outlet river`)}">
        <div class="label">${b(`Outlet`)}:</div>
        <span id="lakeOutlet"></span>
      </div>
    </div>
    <div id="lakeBottom">
      ${h(`lakeLegend`,b(`Edit free text notes (legend)`))}
    </div>
  </div>`;t(`dialogs`).insertAdjacentHTML(`beforeend`,e),t(`lakeNameEdit`).addEventListener(`click`,D),t(`lakeSubtype`).addEventListener(`change`,O),t(`lakeGroup`).addEventListener(`change`,M),t(`lakeGroupAdd`).addEventListener(`click`,N),t(`lakeGroupName`).addEventListener(`change`,P),t(`lakeGroupRemove`).addEventListener(`click`,F),t(`lakeEditStyle`).addEventListener(`click`,I),t(`lakeTags`).addEventListener(`change`,L),t(`lakeLegend`).addEventListener(`click`,R)}function T(){let e=+S.attr(`data-f`);return pack.features.find(t=>t.i===e)}function E(){let{cells:e,vertices:n,rivers:r}=pack,s=T();t(`lakeName`).textContent=s.name,t(`lakeSubtype`).value=s.subtype||`freshwater`,t(`lakeTags`).value=i.format(s.tags),t(`lakeArea`).textContent=`${v(d(s.area))} ${f()}`;let c=x(s.vertices.map(e=>n.p[e]));t(`lakeShoreLength`).textContent=`${v(c*options.map.units.distance.scale)} ${options.map.units.distance.unit}`;let l=Array.from(e.i.filter(t=>e.f[t]===s.i)).map(t=>e.h[t]);t(`lakeElevation`).textContent=u(s.height),t(`lakeAverageDepth`).textContent=u(a(l)??0,!0),t(`lakeMaxDepth`).textContent=u(o(l)??0,!0),t(`lakeFlux`).textContent=String(s.flux),t(`lakeEvaporation`).textContent=String(s.evaporation);let p=s.inlets?.map(e=>r.find(t=>t.i===e)?.name),m=s.outlet?r.find(e=>e.i===s.outlet)?.name:`no`,h=t(`lakeInlets`);h.textContent=p?String(p.length):`no`,h.title=p?p.join(`, `):``,t(`lakeOutlet`).textContent=m??`no`}function D(){n.NameEditor.openPlace(`feature`,T().i,{owner:`lakeEditor`,onApply:e=>{t(`lakeName`).textContent=e}})}function O(){s.setSubtype(T().i,this.value)}var k=e=>e in l.defaults.lakes.groups,A=e=>pack.features.filter(t=>t?.type===`lake`&&t.group===e);function j(){let e=T().group,n=t(`lakeGroup`);n.options.length=0;for(let t of Object.keys(styles.lakes.groups))n.options.add(new Option(t,t,!1,t===e))}function M(){T().group=this.value,p.draw(`lakes`)}function N(){let e=t(`lakeGroupName`),n=t(`lakeGroup`);e.style.display===`none`?(e.style.display=`inline-block`,e.focus(),n.style.display=`none`):(e.style.display=`none`,n.style.display=`inline-block`)}function P(){if(!this.value){_(b(`Invalid group name`),`error`);return}let e=this.value.toLowerCase().replace(/ /g,`_`).replace(/[^\w\s]/gi,``);if(Object.hasOwn(styles.lakes.groups,e)){_(b(`Element with this name already exists. Provide a unique name`),`error`);return}if(Number.isFinite(+e.charAt(0))){_(b(`Group name should start with a letter`),`error`);return}let n=T(),r=n.group,i=styles.lakes.groups,a=t(`lakeGroup`);if(!k(r)&&A(r).length===1){let t=Object.entries(i);for(let[e]of t)delete i[e];for(let[n,a]of t)i[n===r?e:n]=a;a.selectedOptions[0].remove()}else i[e]=structuredClone(i[r]||i.freshwater);a.options.add(new Option(e,e,!1,!0)),n.group=e,p.draw(`lakes`),N(),t(`lakeGroupName`).value=``}function F(){let e=T().group;if(k(e)){_(b(`This is one of the default groups, it cannot be removed`),`error`);return}let n=A(e).length;m.confirm({title:b(`Remove`),message:y(b(`Are you sure you want to remove the group?`),b(`All lakes of the group ({{lakes}}) will be turned into Freshwater`,{lakes:n})),confirm:b(`Remove`),onConfirm:()=>{for(let t of A(e))t.group=`freshwater`;delete styles.lakes.groups[e],p.draw(`lakes`),t(`lakeGroup`).selectedOptions[0].remove(),t(`lakeGroup`).value=`freshwater`}})}function I(){n.StyleEditor.open(`lakes`,T().group)}function L(){let e=T();e&&(i.set(e,this.value),this.value=i.format(e.tags))}function R(){n.NotesEditor.open({type:`feature`,id:T().i})}function z(){m.destroy(`lakeEditor`),S=null}var B={open:C};export{B as LakesEditor};
