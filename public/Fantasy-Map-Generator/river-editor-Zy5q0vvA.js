import{B as e,a as t,i as n,o as r}from"./node-utils-DZOQ1SIg.js";import{t as i}from"./controllers-giRj72ER.js";import{t as a}from"./pack-generator-_h43_zbv.js";import{C as o,Ft as s}from"./options-model-7_SKwtv2.js";import{D as c,O as l,t as u}from"./layers-BieeO5oI.js";import{t as d}from"./dialog-wfmHf93L.js";import{t as f}from"./drag-DBsoJCzI.js";import{b as p,y as m}from"./app-hGBC1d86.js";import{n as h,t as g}from"./control-points-xKpADVnB.js";import{t as _}from"./status-line-BXymBlDz.js";import{t as v}from"./toasts-DsaQWZkL.js";import{s as y}from"./common-utils-WLCLjkSy.js";import{D as b,f as x,n as S,r as C}from"./index-COZyPlgz.js";var w,T=!1;function E(r){if(options.app.mode||t(`riverEditor`)&&r===w.attr(`id`))return;d.closeAll(`.stable`),u.show(`rivers`),T=!u.isOn(`cells`),u.show(`cells`),l(Number(r.slice(5))),w=e(`#${r}`).on(`click`,B),_.pin(`riverEditor`,S(C(`Drag control points to change the river course`),C(`Click on point to remove it`),C(`Click on river to add additional control point`),C(`For major changes please create a new river instead`))),g(),h(),D(),n(`riverEditor`).dataset.entity=`river:${Number(r.slice(5))}`,j();let{cells:i,points:a}=A();I(o.getRiverPoints(i,a??null)),L(i),d.open(`riverEditor`,{title:C(`Edit River`),position:{my:`left top`,at:`left+10 top+10`,of:`#map`},onClose:Q})}function D(){d.destroy(`riverEditor`);let e=`<div id="riverEditor" class="dialog">
    <style>
      #riverBody > div { padding: 0.1em; }
      #riverBody div.label,
      #riverBody input,
      #riverBody select { display: inline-block; width: 7em; }
      #riverBody div.label { line-height: 1.65em; }
    </style>
    <div id="riverBody" style="padding-bottom: 0.3em">
      <div>
        <div class="label">${C(`Name`)}:</div>
        <span id="riverName"></span>
        ${m(`riverNameEdit`)}
      </div>
      <div data-tip="${C(`Type to change river type (e.g. fork, creek, river, brook, stream)`)}">
        <div class="label">${C(`Type`)}:</div>
        <input id="riverType" autocorrect="off" spellcheck="false" />
      </div>
      <div data-tip="${S(C(`Rendering group: the svg group the river is drawn in`),C(`Does not affect generation`))}">
        <div class="label">${C(`Group`)}:</div>
        <select id="riverGroup"></select>
        <span id="riverGroupEdit" data-tip="${C(`Edit river groups`)}" class="icon-pencil pointer"></span>
      </div>
      <div data-tip="${C(`River tags (comma-separated)`)}">
        <div class="label">${C(`Tags`)}:</div>
        <input
          id="riverTags"
          placeholder="${C(`Tags`)}"
          autocorrect="off"
          spellcheck="false"
        />
      </div>
      <div data-tip="${C(`Select parent river`)}">
        <div class="label">${C(`Mainstem`)}:</div>
        <select id="riverMainstem"></select>
      </div>
      <div data-tip="${C(`River drainage basin (watershed)`)}">
        <div class="label">${C(`Basin`)}:</div>
        <span id="riverBasin"></span>
      </div>
      <div data-tip="${C(`River discharge (flux power)`)}">
        <div class="label">${C(`Discharge`)}:</div>
        <span id="riverDischarge"></span>
      </div>
      <div data-tip="${C(`River length in selected units`)}">
        <div class="label">${C(`Length`)}:</div>
        <span id="riverLength"></span>
      </div>
      <div data-tip="${C(`River mouth width in selected units`)}">
        <div class="label">${C(`Mouth width`)}:</div>
        <span id="riverWidth"></span>
      </div>
      <div data-tip="${C(`River source additional width. Default value is 0`)}">
        <div class="label">${C(`Source width`)}:</div>
        <input id="riverSourceWidth" type="number" min="0" max="3" step=".01" />
      </div>
      <div data-tip="${C(`River width multiplier. Default value is 1`)}">
        <div class="label">${C(`Width modifier`)}:</div>
        <input id="riverWidthFactor" type="number" min=".1" max="4" step=".1" />
      </div>
    </div>
    <div id="riverBottom">
      <button id="riverCreateSelectingCells" data-tip="${C(`Create a new river selecting river cells`)}" class="icon-map-pin"></button>
      <button id="riverEditStyle" data-tip="${C(`Edit style in Style Editor`)}" class="icon-brush"></button>
      <button id="riverElevationProfile" data-tip="${C(`Elevation profile`)}" class="icon-chart-area"></button>
      ${p(`riverLegend`,C(`Edit free text notes (legend)`))}
      <button id="riverLock" class="icon-lock-open" data-lock-tip></button>
      <button id="riverRemove" data-tip="${C(`Remove`)}" data-shortcut="Delete" class="icon-trash fastDelete"></button>
    </div>
  </div>`;n(`dialogs`).insertAdjacentHTML(`beforeend`,e),n(`riverCreateSelectingCells`).addEventListener(`click`,O),n(`riverEditStyle`).addEventListener(`click`,k),n(`riverElevationProfile`).addEventListener(`click`,Y),n(`riverLegend`).addEventListener(`click`,X),n(`riverLock`).addEventListener(`click`,M),n(`riverRemove`).addEventListener(`click`,Z),n(`riverNameEdit`).addEventListener(`click`,G),n(`riverType`).addEventListener(`input`,H),n(`riverGroup`).addEventListener(`change`,U),n(`riverGroupEdit`).addEventListener(`click`,()=>void i.RiverGroupsEditor.open()),n(`riverTags`).addEventListener(`change`,W),n(`riverMainstem`).addEventListener(`change`,K),n(`riverSourceWidth`).addEventListener(`input`,q),n(`riverWidthFactor`).addEventListener(`input`,J)}function O(){i.RiverCreator.open()}function k(){i.StyleEditor.open(`rivers`,A().group)}function A(){let e=+w.attr(`id`).slice(5);return pack.rivers.find(t=>t.i===e)}function j(){let e=A();n(`riverName`).textContent=e.name,n(`riverType`).value=e.type;let t=n(`riverGroup`);t.options.length=0;for(let n of Object.keys(styles.rivers.groups))t.options.add(new Option(n,n,!1,n===e.group));n(`riverTags`).value=s.format(e.tags),N(e);let r=n(`riverMainstem`);r.options.length=0;let i=e.parent||e.i;pack.rivers.slice().sort((e,t)=>e.name>t.name?1:-1).forEach(e=>{let t=new Option(e.name,String(e.i),!1,e.i===i);r.options.add(t)}),n(`riverBasin`).textContent=pack.rivers.find(t=>t.i===e.basin).name,n(`riverDischarge`).textContent=`${e.discharge} m³/s`,n(`riverSourceWidth`).value=String(e.sourceWidth),n(`riverWidthFactor`).value=String(e.widthFactor),P(e),o.updateWidth(e),F(e)}function M(){let e=A();o.setLocked(e.i,!e.lock),N(e)}function N(e){n(`riverLock`).className=e.lock?`icon-lock`:`icon-lock-open`}function P(e){e.length=b(w.node().getTotalLength()/2,2);let t=`${b(e.length*options.map.units.distance.scale)} ${options.map.units.distance.unit}`;n(`riverLength`).textContent=t}function F(e){let t=`${b(e.width*options.map.units.distance.scale,3)} ${options.map.units.distance.unit}`;n(`riverWidth`).textContent=t}function I(t){e(`#controlPoints`).selectAll(`circle`).data(t).join(`circle`).attr(`cx`,e=>e[0]).attr(`cy`,e=>e[1]).call(f().on(`start`,R)).on(`click`,V)}function L(t){let n=[...new Set(t)].filter(e=>pack.cells.i[e]);e(`#controlCells`).selectAll(`polygon`).data(n).join(`polygon`).attr(`points`,e=>String(a.getPolygon(e)))}function R(t){let{r:n,fl:r}=pack.cells,i=A(),{x:o,y:s}=t,c=a.findCell(o,s),l=null;t.on(`drag`,function(t){let{x:n,y:r}=t,o=a.findCell(n,r);l=c===o?null:o,this.setAttribute(`cx`,String(n)),this.setAttribute(`cy`,String(r)),e(this).datum([b(n,1),b(r,1)]),z(),L(i.cells)}),t.on(`end`,()=>{if(l&&!n[l]){n[c]=0,n[l]=i.i;let e=r[c];r[c]=r[l],r[l]=e,z()}})}function z(){let n=A();n.points=e(`#controlPoints`).selectAll(`circle`).data(),n.cells=n.points.map(([e,t])=>a.findCell(e,t)),c(n),P(n),u.draw(`labels`),t(`elevationProfile`)&&Y()}function B(t){let[n,i]=r(t,this),a=[b(n,1),b(i,1)],o=A();o.points||=e(`#controlPoints`).selectAll(`circle`).data();let s=y(o.points,a,2);o.points.splice(s,0,a),I(o.points),z()}function V(){if(A().cells.length<=2)return void v(C(`A path needs at least two points.`),`error`);this.remove(),z();let{cells:e}=A();L(e)}function H(){this.value.trim()&&(o.setType(A().i,this.value),u.draw(`labels`))}function U(){let e=A();o.setGroup(e.i,this.value),c(e)}function W(){let e=A();e&&(s.set(e,this.value),this.value=s.format(e.tags))}function G(){let e=A();i.NameEditor.openPlace(`river`,e.i,{owner:`riverEditor`,onApply:e=>{n(`riverName`).textContent=e,u.draw(`labels`)}})}function K(){let e=A();try{o.setParent(e.i,+this.value)}catch(t){v(x(t),`error`),this.value=String(e.parent||e.i);return}n(`riverBasin`).textContent=pack.rivers.find(t=>t.i===e.basin).name}function q(){let e=A();o.setWidth(e.i,Math.max(0,+this.value||0),e.widthFactor),F(e),z()}function J(){let e=A();o.setWidth(e.i,e.sourceWidth??0,Math.max(0,+this.value||0)),F(e),z()}function Y(){let t=e(`#controlPoints`).selectAll(`circle`).data().map(([e,t])=>a.findCell(e,t)),n=A(),r=b(n.length*options.map.units.distance.scale);i.ElevationProfile.open(t,r,!0)}function X(){i.NotesEditor.open({type:`river`,id:A().i})}function Z(){d.confirm({title:C(`Remove`),message:C(`Are you sure you want to remove the river? All tributaries will be auto-removed`),confirm:C(`Remove`),width:`22em`,onConfirm:()=>{let e=+w.attr(`id`).slice(5);o.remove(e),d.close(`riverEditor`),u.draw(`rivers`,`labels`)}})}function Q(){e(`#controlPoints`).remove(),e(`#controlCells`).remove(),w.on(`click`,null),l(null),_.unpin(`riverEditor`),T&&u.hide(`cells`),T=!1,d.destroy(`riverEditor`),w=null}var $={open:E};export{$ as RiverEditor};
