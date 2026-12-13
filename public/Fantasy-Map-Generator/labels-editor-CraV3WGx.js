import{B as e,i as t,o as n}from"./node-utils-DZOQ1SIg.js";import{t as r}from"./controllers-giRj72ER.js";import{t as i}from"./added-labels-DFQoQcKo.js";import{Kr as a,Tt as o,b as ee,et as s,k as c}from"./options-model-7_SKwtv2.js";import{s as l}from"./draw-heightmap-BbVK6Zle.js";import{d as u,t as d}from"./pack-generator-_h43_zbv.js";import{t as f}from"./drag-DBsoJCzI.js";import{d as te,l as p,m as ne,p as m,t as h}from"./layers-BieeO5oI.js";import{t as g}from"./dialog-wfmHf93L.js";import{b as _,f as v,y}from"./app-hGBC1d86.js";import{t as b}from"./hover-tooltip-DuCBsLxE.js";import{n as x}from"./control-points-xKpADVnB.js";import{t as S}from"./status-line-BXymBlDz.js";import{t as C}from"./toasts-DsaQWZkL.js";import{D as w,g as T,n as E,r as D}from"./index-COZyPlgz.js";var O=``,k;function A(t,n){if(options.app.mode)return;g.closeAll(`.stable`),h.show(`labels`);let r=h.get(`labels`).find()?.querySelector(`text[data-label-type='${t}'][data-id='${n}']`);if(!r)return;let i=p(t,n);i&&(k={...i},$(r.id),e(`#viewbox`).on(`touchmove mousemove`,L),re(),g.open(`labelEditor`,{title:D(`Edit Label`),width:`fit-content`,position:{my:`center top+10`,at:`bottom`,of:r},onClose:xe}),R(),j(k.group),P(),M())}function re(){g.destroy(`labelEditor`);let e=`<div id="labelEditor" class="dialog">
      <button id="labelGroupShow" data-tip="${D(`Show`)}" class="icon-tags"></button>
      <div id="labelGroupSection" style="display: none">
        <button id="labelGroupHide" data-tip="${D(`Hide`)}" class="icon-tags"></button>
        <select id="labelGroupSelect" data-tip="${D(`Select a group for this label`)}" style="width: 10em"></select>
        <button
          id="labelGroupsConfigure"
          data-tip="${D(`Open the Label Groups Configurator to create, edit and reorder groups`)}"
          class="icon-cog"
        ></button>
      </div>
      <button id="labelTextShow" data-tip="${D(`Show`)}" class="icon-pencil"></button>
      <div id="labelTextSection" style="display: none">
        <button id="labelTextHide" data-tip="${D(`Hide`)}" class="icon-pencil"></button>
        <input
          id="labelText"
          data-tip="${D(`Type to change the label. Enter “|” to move to a new line`)}"
          style="width: 12em"
        />
        ${y(`labelTextEdit`)}
      </div>
      <button id="labelEditStyle" data-tip="${D(`Edit style in Style Editor`)}" class="icon-brush"></button>
      <button id="labelPathToggle"></button>
      <button id="labelSizeShow" data-tip="${D(`Show`)}" class="icon-text-height"></button>
      <div id="labelSizeSection" style="display: none">
        <button id="labelSizeHide" data-tip="${D(`Hide`)}" class="icon-text-height"></button>
        <span data-tip="${D(`Set relative size for the particular label (% of group default)`)}">${D(`Size`)}:</span>
        <input
          id="labelRelativeSize"
          data-tip="${D(`Set relative size for the particular label (% of group default)`)}"
          type="number"
          min="30"
          max="300"
          step="1"
          style="width: 4.5em"
        />
      </div>
      <button id="labelOffsetShow" data-tip="${D(`Show`)}" class="icon-sliders"></button>
      <div id="labelOffsetSection" style="display: none">
        <button id="labelOffsetHide" data-tip="${D(`Hide`)}" class="icon-sliders"></button>
        <span data-tip="${D(`Set starting offset for the particular label (% along the path)`)}">${D(`Offset`)}:</span>
        <input
          id="labelStartOffset"
          data-tip="${D(`Set starting offset for the particular label (% along the path)`)}"
          type="range"
          min="20"
          max="80"
          style="width: 8em"
        />
        <input
          id="labelStartOffsetValue"
          type="number"
          min="20"
          max="80"
          step="1"
          style="width: 3.5em"
          data-tip="${D(`Set starting offset numerically`)}"
        />
      </div>
      <button id="labelLetterSpacingShow" data-tip="${D(`Show`)}" class="icon-text-width"></button>
      <div id="labelLetterSpacingSection" style="display: none">
        <button
          id="labelLetterSpacingHide"
          data-tip="${D(`Hide`)}"
          class="icon-text-width"
        ></button>
        <slider-input
          id="labelLetterSpacingSize"
          style="display: inline-block"
          data-tip="${D(`Set the letter spacing size for this label`)}"
          min="0"
          max="20"
          step=".01"
          value="0"
        ></slider-input>
      </div>
      <button id="labelVisibility"></button>
      ${_(`labelLegend`,D(`Edit free text notes (legend)`))}
      <button id="labelReset" data-tip="${D(`Reset to default`)}" class="icon-arrows-cw"></button>
      <button
        id="labelRemoveSingle"
        data-tip="${D(`Remove`)}"
        data-shortcut="Delete"
        class="icon-trash fastDelete"
      ></button>
    </div>`;t(`dialogs`).insertAdjacentHTML(`beforeend`,e),t(`labelGroupShow`).addEventListener(`click`,G),t(`labelGroupHide`).addEventListener(`click`,K),t(`labelGroupSelect`).addEventListener(`change`,q),t(`labelGroupsConfigure`).addEventListener(`click`,()=>void r.LabelGroupsConfigurator.open()),t(`labelTextShow`).addEventListener(`click`,J),t(`labelTextHide`).addEventListener(`click`,Y),t(`labelText`).addEventListener(`input`,X),t(`labelTextEdit`).addEventListener(`click`,ae),t(`labelEditStyle`).addEventListener(`click`,oe),t(`labelSizeShow`).addEventListener(`click`,se),t(`labelSizeHide`).addEventListener(`click`,ce),t(`labelOffsetShow`).addEventListener(`click`,le),t(`labelOffsetHide`).addEventListener(`click`,ue),t(`labelStartOffset`).addEventListener(`input`,Z),t(`labelStartOffsetValue`).addEventListener(`input`,pe),t(`labelRelativeSize`).addEventListener(`input`,me),t(`labelLetterSpacingShow`).addEventListener(`click`,de),t(`labelLetterSpacingHide`).addEventListener(`click`,fe),t(`labelLetterSpacingSize`).addEventListener(`input`,he),t(`labelPathToggle`).addEventListener(`click`,ge),t(`labelVisibility`).addEventListener(`click`,_e),t(`labelLegend`).addEventListener(`click`,ve),t(`labelReset`).addEventListener(`click`,be),t(`labelRemoveSingle`).addEventListener(`click`,ye)}function j(e){O=e,K();let n=t(`labelGroupSelect`);n.options.length=0;for(let t of options.map.labels.groups)n.options.add(new Option(t.name,t.name,!1,t.name===e))}function M(){let e=N(),n=!t(`labelEditor`).classList.contains(`section-open`);t(`labelOffsetShow`).style.display=n&&e?`inline-block`:`none`,t(`labelRemoveSingle`).style.display=n&&k.type===`added`?`inline-block`:`none`,t(`labelReset`).style.display=n&&a.hasOverride(k.type,k.entityId)?`inline-block`:`none`;let r=t(`labelPathToggle`);r.className=e?`icon-resize-horizontal`:`icon-bezier-curve`,r.dataset.tip=D(e?`Remove the label path, render the label as a straight text`:`Curve the label along a path`);let i=t(`labelVisibility`);i.className=k.hidden?`icon-eye-off`:`icon-eye`,i.dataset.tip=k.hidden?D(`Show`):E(D(`Hide`),D(`You can toggle it on later in Labels Overview`))}function N(){return!!k.pathPoints?.length}function P(){let e=k.startOffset||50;t(`labelText`).value=k.text||``,t(`labelStartOffset`).value=String(e),t(`labelStartOffsetValue`).value=String(e),t(`labelRelativeSize`).value=String(k.fontSize??100),t(`labelLetterSpacingSize`).value=String(k.letterSpacing??0)}function F(){t(`labelEditor`).classList.add(`section-open`),document.querySelectorAll(`#labelEditor > button`).forEach(e=>{e.style.display=`none`})}function I(){t(`labelEditor`).classList.remove(`section-open`),document.querySelectorAll(`#labelEditor > button`).forEach(e=>{e.style.display=`inline-block`}),M()}function L(e){let t=e.target,n=t.parentNode?.id===`controlPoints`;t.closest(`#${k.id}`)?S.readout(D(`Drag to move the label`)):n&&t.tagName===`circle`?S.readout(D(`Drag to move, click to delete the control point`)):n&&t.tagName===`path`?S.readout(D(`Click to add a control point`)):S.readout(``)}function R(){if(e(h.get(`debug`).find()).select(`#controlPoints`).remove(),!N())return;let t=k.dx||k.dy?`translate(${k.dx||0}, ${k.dy||0})`:null;x().attr(`transform`,t).append(`path`).attr(`d`,m(k)).on(`click`,U),k.pathPoints?.forEach(z)}function z(t){e(h.get(`debug`).find()).select(`#controlPoints`).append(`circle`).attr(`cx`,t[0]).attr(`cy`,t[1]).call(f().on(`drag`,B)).on(`click`,H)}function B(e){this.setAttribute(`cx`,String(e.x)),this.setAttribute(`cy`,String(e.y)),V()}function V(){let t=[];e(h.get(`debug`).find()).select(`:scope > #controlPoints`).selectAll(`circle`).each(function(){let e=w(+this.getAttribute(`cx`),2),n=w(+this.getAttribute(`cy`),2);t.push([e,n])});let n=u().curve(l),r=T(n(t)||``);e(h.get(`debug`).find()).select(`#controlPoints > path`).attr(`d`,r),k.pathPoints=t,Q(),t.length||R()}function H(){this.remove(),V()}function U(t){let r=n(t,this),i=[];e(h.get(`debug`).find()).select(`#controlPoints`).selectAll(`circle`).each(function(){let e=+this.getAttribute(`cx`),t=+this.getAttribute(`cy`);i.push((r[0]-e)**2+(r[1]-t)**2)});let a=i.length;if(i.length>1){let e=i.slice(0).sort((e,t)=>e-t),t=i.indexOf(e[0]),n=i.indexOf(e[1]);a=t<=n?t+1:n+1}let o=`:nth-child(${a+2})`;e(h.get(`debug`).find()).select(`#controlPoints`).insert(`circle`,o).attr(`cx`,r[0]).attr(`cy`,r[1]).call(f().on(`drag`,B)).on(`click`,H),V()}function W(t){let n=(k.dx||0)-t.x,r=(k.dy||0)-t.y;t.on(`drag`,t=>{k.dx=w(n+t.x,2),k.dy=w(r+t.y,2);let i=`translate(${k.dx}, ${k.dy})`;this.setAttribute(`transform`,i),e(h.get(`debug`).find()).select(`#controlPoints`).attr(`transform`,i)}),t.on(`end`,()=>Q())}function G(){F(),t(`labelGroupSection`).style.display=`inline-block`}function K(){I(),t(`labelGroupSection`).style.display=`none`}function q(){let e=this.value,t=options.map.labels.groups.find(t=>t.name===e)?.type,n=()=>{O=e,k.group=e,Q()};if(t===k.type)return void n();g.confirm({title:D(`Assign cross-type Label Group`),message:E(D(`Assign this {{type}} label to the {{targetType}} group “{{group}}”?`,{type:k.type,targetType:t,group:e}),D(`It's better to avoid such cross-type assignment`)),confirm:D(`Assign`),onConfirm:n,onCancel:()=>{this.value=k.group}})}function J(){F(),t(`labelTextSection`).style.display=`inline-block`}function Y(){I(),t(`labelTextSection`).style.display=`none`}function X(){let e=t(`labelText`).value;k.text=e,Q(),k.type===`state`&&C(D(`Open Edit State to change the actual state name, not just a label`),`warn`),k.type===`province`&&C(D(`Use Provinces Editor to change the actual province name, not just a label`),`warn`)}var ie={burg:({entityId:e},t)=>c.properFor(`burg`,e,t),state:({entityId:e},t)=>c.properFor(`state`,e,t),province:({entityId:e},t)=>c.properFor(`province`,e,t),river:({entityId:e},t)=>c.properFor(`river`,e,t),added:(e,t)=>s.getBase(t),route:e=>{let t=pack.routes.find(t=>t.i===e.entityId)?.points??[];return ee.generateName({group:e.group,points:t})||`Unnamed route segment`}};function ae(){let e=d.findCell(...k.anchor);r.NameEditor.open({owner:`labelEditor`,name:k.text||``,baseId:pack.cultures[e?pack.cells.culture[e]:0]?.base,proper:e=>ie[k.type](k,e),onApply:({name:e})=>{t(`labelText`).value=e,X()}})}function oe(){r.StyleEditor.open(`labels`,k.group)}function se(){F(),t(`labelSizeSection`).style.display=`inline-block`}function ce(){I(),t(`labelSizeSection`).style.display=`none`}function le(){F(),t(`labelOffsetSection`).style.display=`inline-block`}function ue(){I(),t(`labelOffsetSection`).style.display=`none`}function de(){F(),t(`labelLetterSpacingSection`).style.display=`inline-block`}function fe(){I(),t(`labelLetterSpacingSection`).style.display=`none`}function Z(){if(!N())return;let e=this.value;t(`labelStartOffsetValue`).value=e,k.startOffset=+e,Q(),b.show(D(`Label offset: {{value}}%`,{value:e}),this)}function pe(){if(!N())return;let e=Math.min(80,Math.max(20,+this.value));t(`labelStartOffset`).value=String(e),this.value=String(e),k.startOffset=e,Q(),b.show(D(`Label offset: {{value}}%`,{value:e}),this)}function me(){k.fontSize=+this.value,Q(),b.show(D(`Label relative size: {{value}}%`,{value:this.value}),this)}function he(){k.letterSpacing=+this.value,Q(),b.show(D(`Label letter-spacing size: {{value}}px`,{value:this.value}),this)}function ge(){k.pathPoints=N()?[]:ne(k),Q(),R()}function _e(){k.hidden?delete k.hidden:k.hidden=!0,Q()}function ve(){let e=o.resolveElement(k.id);e&&r.NotesEditor.open(e)}function ye(){g.confirm({title:D(`Remove`),message:D(`Are you sure you want to remove the label?`),confirm:D(`Remove`),onConfirm:()=>{k.type===`added`&&(i.remove(k.entityId),h.draw(`labels`),g.close(`labelEditor`))}})}function Q(){let e=a.getEntity(k.type,k.entityId);e&&(e.label=Se(),te(k),$(k.id),M())}function $(t){e(`#${t}`).call(f().on(`start`,W)).classed(`draggable`,!0)}function be(){let{type:e,entityId:t}=k;a.reset(e,t),h.draw(`labels`),k={...p(e,t)??k},$(k.id),j(k.group),P(),M(),R()}function xe(){e(h.get(`debug`).find()).select(`#controlPoints`).remove(),e(`#${k.id}`).on(`.drag`,null).classed(`draggable`,!1),v(),k=null,g.destroy(`labelEditor`)}function Se(){return{text:k.text,group:k.group,dx:k.dx,dy:k.dy,fontSize:k.fontSize,letterSpacing:k.letterSpacing,pathPoints:k.pathPoints??[],startOffset:k.startOffset,hidden:k.hidden}}var Ce={open:A,getLastSelectedGroup:()=>O};export{Ce as LabelsEditor};
