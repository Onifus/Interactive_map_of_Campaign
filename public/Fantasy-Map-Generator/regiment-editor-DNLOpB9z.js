import{B as e,a as t,f as n,i as r,o as i}from"./node-utils-DZOQ1SIg.js";import{t as a}from"./controllers-giRj72ER.js";import{t as o}from"./pack-generator-_h43_zbv.js";import{Ft as s,g as c}from"./options-model-7_SKwtv2.js";import{t as ee}from"./battle-site-B2Ky6vJ1.js";import{t as l}from"./military-generator-L7GL5ScH.js";import{t as u}from"./drag-DBsoJCzI.js";import{B as d,F as f,I as p,L as m,Mt as h,R as g,V as te,t as _,z as ne}from"./layers-BieeO5oI.js";import{C as v,T as y,b,f as x,t as S}from"./app-hGBC1d86.js";import{t as C}from"./dialog-wfmHf93L.js";import{t as w}from"./status-line-BXymBlDz.js";import{t as T}from"./toasts-DsaQWZkL.js";import{D as E,O as re,n as D,r as O,u as k}from"./index-COZyPlgz.js";var A=null;function j(e){if(options.app.mode||(C.closeAll(`.stable`),_.show(`military`),M(),A=document.querySelector(e),!A)||!pack.states[+A.dataset.state])return;let t=P();t&&(N(),F(t),R(),z(),C.open(`regimentEditor`,{title:O(`Edit Regiment`),onClose:fe,position:{my:`left top`,at:`left+10 top+10`,of:`#map`}}))}function M(){let t=e(_.get(`military`).find());t.selectAll(`:scope > g`).classed(`draggable`,!0),t.selectAll(`:scope > g > g`).call(u().subject(function(){let e=Q(this);return{x:e?.x??0,y:e?.y??0}}).on(`drag`,ue))}function N(){C.destroy(`regimentEditor`);let e=`<div id="regimentEditor" class="dialog">
    <style>
      #regimentEditor div.label {
        display: inline-block;
        width: 5.5em;
        padding: 0.3em 0;
      }

      #regimentEditor input[type="number"] {
        width: 5em;
      }
    </style>
    <div id="regimentBody" style="padding-bottom: 0.3em">
      <div style="padding-bottom: 0.2em">
        <button id="regimentType" data-tip="${D(O(`Regiment type (land or naval)`),O(`Click to change`))}"></button>
        <input
          id="regimentName"
          data-tip="${O(`Type to rename`)}"
          autocorrect="off"
          spellcheck="false"
          style="width: 13em"
        />
        ${y(`regimentNameSpeak`)}
        <i id="regimentNameRestore" data-tip="${O(`Reset to default`)}" class="icon-ccw pointer"></i>
      </div>
      <div data-tip="${O(`Regiment icon`)}" style="display: flex; align-items: center">
        <div class="label">${O(`Icon`)}:</div>
        <div id="regimentIcon" translate="no" style="font-size: 1.5em; width: 3.7em; display: flex"></div>
        <button id="regimentIconChange" style="padding: 0; width: 4.5em">${O(`Change`)}</button>
      </div>
      <div data-tip="${O(`Regiment tags (comma-separated)`)}">
        <div class="label">${O(`Tags`)}:</div>
        <input
          id="regimentTags"
          placeholder="${O(`Tags`)}"
          autocorrect="off"
          spellcheck="false"
          style="width: 13em"
        />
      </div>
      <div id="regimentComposition" class="table"></div>
    </div>
    <div id="regimentBottom">
      <button id="regimentAttack" data-tip="${O(`Attack foreign regiment`)}" class="icon-button-melee"></button>
      <button id="regimentAdd" data-tip="${O(`Create a new regiment or fleet`)}" class="icon-user-plus"></button>
      <button id="regimentSplit" data-tip="${O(`Split regiment into 2 separate ones`)}" class="icon-half"></button>
      <button
        id="regimentAttach"
        data-tip="${O(`Attach regiment to another one (include this regiment to another one)`)}"
        class="icon-attach"
      ></button>
      <button id="regimentToggleVisibility" data-tip="${O(`Toggle regiment visibility on the map`)}" class="icon-eye"></button>
      <button id="regimentRegenerateLegend" data-tip="${O(`Regenerate legend for this regiment`)}" class="icon-retweet"></button>
      ${b(`regimentLegend`,O(`Edit free text notes (legend)`))}
      <button
        id="regimentRemove"
        data-tip="${O(`Remove`)}"
        data-shortcut="Delete"
        class="icon-trash fastDelete"
      ></button>
    </div>
  </div>`;r(`dialogs`).insertAdjacentHTML(`beforeend`,e),r(`regimentNameRestore`).addEventListener(`click`,G),r(`regimentNameSpeak`).addEventListener(`click`,()=>S(r(`regimentName`).value)),r(`regimentType`).addEventListener(`click`,H),r(`regimentName`).addEventListener(`change`,U),r(`regimentIconChange`).addEventListener(`click`,K),r(`regimentTags`).addEventListener(`change`,W),r(`regimentAttack`).addEventListener(`click`,X),r(`regimentToggleVisibility`).addEventListener(`click`,L),r(`regimentRegenerateLegend`).addEventListener(`click`,ce),r(`regimentLegend`).addEventListener(`click`,le),r(`regimentSplit`).addEventListener(`click`,ie),r(`regimentAdd`).addEventListener(`click`,J),r(`regimentAttach`).addEventListener(`click`,oe),r(`regimentRemove`).addEventListener(`click`,Z)}function P(){if(A)return pack.states[+A.dataset.state]?.military?.find(e=>e.i===+A.dataset.id)}function F(e){r(`regimentType`).className=e.n?`icon-anchor`:`icon-users`,r(`regimentName`).value=e.name,r(`regimentIcon`).innerHTML=c.html(e.icon??``),r(`regimentTags`).value=s.format(e.tags),r(`regimentToggleVisibility`).className=e.hidden?`icon-eye-off`:`icon-eye`;let t=r(`regimentComposition`);t.innerHTML=options.map.military.units.map(t=>`<div data-tip="${O(`{{unit}} number. Input to change`,{unit:k(t.name)})}">
        <div class="label">${k(t.name)}:</div>
        <input data-u="${t.name}" type="number" min=0 step=1 value="${l.getTroops(e.u[t.name])}">
        <i>${t.type}</i></div>`).join(``),t.insertAdjacentHTML(`beforeend`,`<div data-tip="${O(`Military power as the forces fight: units number multiplied by unit power and by upkeep`)}">
      <div class="label">${O(`Power`)}:</div>
      <span id="regimentPower"></span></div>`),t.querySelectorAll(`input`).forEach(e=>{e.addEventListener(`change`,q)}),I(e)}function I(e){let t=E(l.getUpkeep(e.state)*100);r(`regimentPower`).textContent=`${re(l.getTroops(l.getRegimentPower(e)))} (${t}% ${O(`upkeep`)})`}function L(){let e=P();e&&(e.hidden=!e.hidden,r(`regimentToggleVisibility`).className=e.hidden?`icon-eye-off`:`icon-eye`,_.draw(`military`),M(),A=t(A.id)??A,z(),v())}function R(){let t=P();if(!t||!A)return;let n=pack.states[+A.dataset.state].color,r=e(`#viewbox`).insert(`g`,()=>_.get(`military`).getEl()).attr(`id`,`regimentBase`).attr(`stroke`,`#000`).attr(`cursor`,`move`).html(`<style>
    #regimentBase {
      stroke-width: var(--px);
    }

    #regimentBase circle {
      r: calc(5 * var(--px));
    }

    #regimentBase .regimentDragLine {
      marker-end: url(#end-arrow);
      stroke: #333333;
      stroke-dasharray: calc(5 * var(--px));
      stroke-dashoffset: calc(1000 * var(--px));
      animation: regimentDragDash 80s linear backwards;
    }

    #rotationControl {
      r: calc(4 * var(--px));
      stroke-width: var(--px);
      pointer-events: all;
    }

    @keyframes regimentDragDash {
      to {
        stroke-dashoffset: 0;
      }
    }
    </style>`).attr(`data-tip`,O(`Regiment base. Drag to re-base the regiment`));r.append(`line`).attr(`x1`,t.bx).attr(`y1`,t.by).attr(`x2`,t.x).attr(`y2`,t.y).attr(`class`,`regimentDragLine`),r.append(`circle`).attr(`cx`,t.bx).attr(`cy`,t.by).attr(`fill`,n??null).call(u().on(`drag`,de))}function z(){let t=P();t&&A&&(e(`#rotationControl`).remove(),e(A).append(`circle`).attr(`id`,`rotationControl`).attr(`cx`,`${m(t)/200}em`).attr(`fill`,`yellow`).attr(`stroke`,`black`).attr(`cursor`,`alias`).attr(`data-tip`,O(`Drag to rotate the regiment`)).call(u().container(()=>_.get(`military`).getEl()).subject(e=>({x:e.x,y:e.y})).on(`drag`,B)))}function B(e){let t=P();if(!t||!A)return;let n=E(Math.atan2(e.y-t.y,e.x-t.x)*(180/Math.PI),2);l.rotate(t.state,t.i,n),A.setAttribute(`transform`,d(t))}function V(e,t){t.innerHTML=ne(e),t===A&&z()}function H(){let e=P();e&&A&&(l.setNaval(e.state,e.i,!e.n),r(`regimentType`).className=e.n?`icon-anchor`:`icon-users`,V(e,A))}function U(){let e=P();e&&A&&this.value.trim()&&(l.rename(e.state,e.i,this.value),A.dataset.name=e.name,V(e,A))}function W(){let e=P();e&&(s.set(e,this.value),this.value=s.format(e.tags))}function G(){let e=P();if(!e||!A)return;let t=pack.states[+A.dataset.state].military;l.rename(e.state,e.i,l.getName(e,t)),A.dataset.name=r(`regimentName`).value=e.name,V(e,A)}function K(){let e=P();e&&A&&a.IconPicker.open({current:e.icon??``,live:!0,onPick:t=>{t?l.setIcon(e.state,e.i,t):e.icon=t,r(`regimentIcon`).innerHTML=c.html(t),te(A.querySelector(`.regimentIcon`),e)}})}function q(){let e=this.dataset.u,t=P();if(!t||!A)return;let n=Object.fromEntries(Object.entries(t.u).map(([e,t])=>[e,l.getTroops(t)]));l.setUnits(t.state,t.i,{...n,[e]:Math.max(0,Math.round(+this.value||0))}),V(t,A),I(t),v()}function ie(){let e=P();if(!e||!A)return;let t=+A.dataset.state,n;try{n=l.split(t,e.i,p())}catch{T(O(`Not enough forces to split`),`error`);return}r(`regimentComposition`).querySelectorAll(`input`).forEach(t=>{t.value=String(l.getTroops(e.u[t.dataset.u]))}),V(e,A),I(e),f(pack.states[t].military.find(e=>e.i===n),t),v()}function J(){let t=r(`regimentAdd`);t.classList.toggle(`pressed`),t.classList.contains(`pressed`)?(e(`#viewbox`).style(`cursor`,`crosshair`).on(`click`,Y),w.pin(`regimentAdd`,O(`Click on map to create new regiment or fleet`))):(w.unpin(`regimentAdd`),x())}function Y(e){if(!A)return;let[t,n]=i(e,this);if(o.findCell(t,n)===void 0)return;let r=+A.dataset.state,a=l.add(r,t,n);f(pack.states[r].military.find(e=>e.i===a),r),v(),J()}function X(){let t=r(`regimentAttack`);t.classList.toggle(`pressed`),t.classList.contains(`pressed`)?(e(`#viewbox`).style(`cursor`,`crosshair`).on(`click`,ae),w.pin(`regimentAttack`,O(`Click on another regiment to initiate battle`)),e(_.get(`military`).find()).selectAll(`:scope > g`).classed(`draggable`,!1)):(w.unpin(`regimentAttack`),e(_.get(`military`).find()).selectAll(`:scope > g`).classed(`draggable`,!0),x())}async function ae(t){if(!A)return;let r=t.target.closest(`[data-layer=military] > g > g`);if(!r){T(O(`Please click on a regiment to attack`),`error`);return}let i=+A.dataset.state,s=+r.dataset.state;if(r===A){T(O(`Regiment cannot attack itself`),`error`);return}if(i===s){T(O(`Cannot attack fraternal regiment`),`error`);return}let c=P(),u=pack.states[+r.dataset.state].military.find(e=>e.i===+r.dataset.id);if(!c||!u||!c.a||!u.a){T(O(`Regiment has no troops to battle`),`error`);return}let d=(pack.cells.h[o.findCell(u.x,u.y)??-1]??20)<20,f=l.getUnitTypes(c).some(e=>e===`naval`||e===`aviation`);if(d&&!c.n&&!f){T(O(`Land troops cannot reach a fleet on the open sea`),`error`);return}if(c.n&&!u.n&&!ee.getShore([u.x,u.y])){T(O(`A fleet cannot reach troops away from the shore`),`error`);return}c.px=c.x,c.py=c.y,u.px=u.x,u.py=u.y,g(c,u.x,E(u.y-p(),2));let m=n().delay(300).duration(700).ease(h);e(`#map`).append(`text`).attr(`text-rendering`,`optimizeSpeed`).attr(`x`,window.innerWidth/2).attr(`y`,window.innerHeight/2).text(`⚔️`).attr(`font-size`,0).attr(`opacity`,1).attr(`dominant-baseline`,`central`).attr(`text-anchor`,`middle`).transition(m).attr(`font-size`,1e3).attr(`opacity`,.2).on(`end`,()=>a.BattleScreen.open(c,u)).remove(),w.unpin(`regimentAttack`),C.close(`regimentEditor`)}function oe(){let t=r(`regimentAttach`);t.classList.toggle(`pressed`),t.classList.contains(`pressed`)?(e(`#viewbox`).style(`cursor`,`crosshair`).on(`click`,se),w.pin(`regimentMerge`,O(`Click on another regiment to unite both regiments. The current regiment will be removed`)),e(_.get(`military`).find()).selectAll(`:scope > g`).classed(`draggable`,!1)):(w.unpin(`regimentMerge`),e(_.get(`military`).find()).selectAll(`:scope > g`).classed(`draggable`,!0),x())}function se(e){if(!A)return;let t=e.target.closest(`[data-layer=military] > g > g`);if(!t){T(O(`Please click on a regiment`),`error`);return}let n=+t.dataset.state;if(t===A){T(O(`Cannot attach regiment to itself. Please click on another regiment`),`error`);return}let r=P();if(!r)return;let i=pack.states[n].military.find(e=>e.i===+t.dataset.id);i&&(l.attach(+A.dataset.state,r.i,n,i.i),t.querySelector(`text.regimentTotal`).textContent=String(l.getTotal(i)),A.remove(),v(),C.close(`regimentEditor`),a.RegimentEditor.open(`#${t.id}`))}function ce(){if(!A)return;let e=pack.states[+A.dataset.state],t=P();t&&l.generateNote(t,e)}function le(){let e=P();e&&A&&a.NotesEditor.open({type:`regiment`,id:e.state,sub:e.i})}function Z(){C.confirm({title:O(`Remove`),message:O(`Are you sure you want to remove the regiment?`),confirm:O(`Remove`),onConfirm:()=>{if(!A)return;let e=P();e&&(l.remove(+A.dataset.state,e.i),A.remove(),v(),C.close(`regimentEditor`))}})}function ue(t){e(this).raise(),e(this.parentNode).raise();let n=Q(this);if(!n)return;let r=A===this?e(`#viewbox`).select(`g#regimentBase > line`):null;t.on(`drag`,function(e){let{x:t,y:i}=e;$(t,i)&&(l.move(n.state,n.i,t,i),this.setAttribute(`transform`,d(n)),r?.attr(`x2`,t).attr(`y2`,i))})}function de(t){let n=e(`#viewbox`).select(`g#regimentBase > line`),r=P();r&&(t.on(`drag`,function(e){this.setAttribute(`cx`,String(e.x)),this.setAttribute(`cy`,String(e.y)),n.attr(`x1`,String(e.x)).attr(`y1`,String(e.y))}),t.on(`end`,e=>{$(e.x,e.y)&&l.setBase(r.state,r.i,e.x,e.y)}))}var Q=e=>pack.states[+e.dataset.state]?.military?.find(t=>t.i===+e.dataset.id),$=(e,t)=>e>=0&&t>=0&&e<=options.map.graph.width&&t<=options.map.graph.height;function fe(){e(_.get(`debug`).find()).selectAll(`*`).remove(),e(`#rotationControl`).remove(),e(`#viewbox`).selectAll(`g#regimentBase`).remove();let t=e(_.get(`military`).find());t.selectAll(`:scope > g`).classed(`draggable`,!1),t.selectAll(`g>g`).call(u().on(`drag`,null)),r(`regimentAdd`).classList.remove(`pressed`),r(`regimentAttack`).classList.remove(`pressed`),r(`regimentAttach`).classList.remove(`pressed`);for(let e of[`regimentAdd`,`regimentAttack`,`regimentMerge`])w.unpin(e);x(),A=null,C.destroy(`regimentEditor`)}function pe(e){j(e),A&&X()}var me={open:j,attack:pe};export{me as RegimentEditor};
