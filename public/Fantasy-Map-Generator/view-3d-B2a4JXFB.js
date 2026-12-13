const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["view-3d-renderer-CTEtLM-T.js","units-ZBYdi_vD.js","rolldown-runtime-COiEfhsA.js","pack-generator-_h43_zbv.js","logger-mqc6L8RD.js","index-COZyPlgz.js","index-DzK-m6QN.css","array-utils-CTckpNfk.js","node-utils-DZOQ1SIg.js","options-model-7_SKwtv2.js","common-utils-WLCLjkSy.js","linear-asdZ4baB.js","color-utils-BSTuseue.js","name-concepts-B6wqJbI6.js","name-patterns-DkQyZUMm.js","notices-D9Mlby4i.js","charges-XaoNl-VI.js","line-weights-DMXPYRDE.js","divisions-yddbEqou.js","ordinaries-DXI0TOB4.js","shields-QQIBRbRT.js","tinctures-CsgIeV6I.js","local-db-TeeI9UQv.js","layers-BieeO5oI.js","draw-heightmap-BbVK6Zle.js","military-generator-L7GL5ScH.js","prosperity-CxcqafeQ.js","viewport-CfsP9UXS.js","production-generator-ByoegoiA.js","state-B2hBYDzv.js","app-hGBC1d86.js","controllers-giRj72ER.js","status-line-BXymBlDz.js","tip-markup-D8Ur4SvI.js","registry-CwrTqJ86.js","map-history-K5qw7kQV.js","dialog-wfmHf93L.js","environment-BDBII_BV.js","toasts-DsaQWZkL.js","services-DkUlPbJf.js","graph-override-CQ1W0SH5.js","notes-fCRnOtG9.js","fonts-BW36LASU.js","file-name-B95gRTjS.js","platform-ls4eQdil.js","zoom-DssEiR_K.js","drag-DBsoJCzI.js","canvas-CTFBAvNV.js","added-labels-DFQoQcKo.js","measurers-generator-DazKvylb.js","biomes-generator-BVVCRnRE.js","heightmap-generator-Brj6C9kr.js","ice-generator-ChVkAZEL.js","temperature-generator-BY6MPmmm.js","stability-CZwJuXmQ.js","journeys-generator-PY7zKXRx.js","style-presets-B4o71fPH.js","styles-3xeVitlP.js","style-writer-BdR0bwVD.js","development-overlay-D6BpAUHw.js","development-view-ie9IT3uG.js","hover-tooltip-DuCBsLxE.js","highlight-BwdUrd2f.js","map-restoration-Bm0j564Q.js"])))=>i.map(i=>d[i]);
import{t as e}from"./controllers-giRj72ER.js";import{Qr as t,ei as n,n as r,ti as ee}from"./options-model-7_SKwtv2.js";import{M as i,U as a}from"./app-hGBC1d86.js";import{i as o}from"./viewport-CfsP9UXS.js";import{t as te}from"./services-DkUlPbJf.js";import{n as s}from"./file-name-B95gRTjS.js";import{n as ne}from"./platform-ls4eQdil.js";import{t as c}from"./dialog-wfmHf93L.js";import{t as l}from"./status-line-BXymBlDz.js";import{t as u}from"./toasts-DsaQWZkL.js";import{r as re}from"./local-db-TeeI9UQv.js";import{i as ie,n as d,r as f}from"./index-COZyPlgz.js";import{a as p,i as m}from"./node-utils-DZOQ1SIg.js";import{t as ae}from"./notices-D9Mlby4i.js";var h=null,g=()=>h?Promise.resolve(h):ie(()=>import(`./view-3d-renderer-CTEtLM-T.js`).then(e=>(e.setMapImageSource((e,t)=>te.ExportMap.getMapURL(e,t)),e.setBuildListener(e=>e?_():v()),h=e,e)),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63])),oe=(e,t=`viewMesh`)=>g().then(n=>n.create(e,t),()=>(v(),ae(f(`Cannot load 3d library`),`error`),!1)),_=()=>l.pin(`view3dLoading`,`${f(`Loading`)}…`),v=()=>l.unpin(`view3dLoading`),y=()=>g().then(e=>e.redraw()),b=()=>g().then(e=>e.update()),se=()=>g().then(e=>e.stop()),ce=e=>g().then(t=>t.setSunColor(e)),le=e=>g().then(t=>t.setScale(e)),ue=e=>g().then(t=>t.setResolutionScale(e)),de=e=>g().then(t=>t.setLightness(e)),fe=(e,t,n)=>g().then(r=>r.setSun(e,t,n)),pe=e=>g().then(t=>t.setRotation(e)),me=()=>g().then(e=>e.toggleLabels()),x=()=>g().then(e=>e.toggle3dSubdivision()),S=()=>g().then(e=>e.toggleErosion()),C=e=>g().then(t=>t.setErosionStrength(e)),w=e=>g().then(t=>t.setErosionRiverDepth(e)),T=e=>g().then(t=>t.setErosionDetail(e)),E=e=>g().then(t=>t.setErosionOctaves(e)),D=()=>g().then(e=>e.toggleSatellite()),O=()=>g().then(e=>e.toggleWireframe()),k=()=>g().then(e=>e.toggleSky()),A=e=>g().then(t=>t.setResolution(e)),j=(e,t)=>g().then(n=>n.setColors(e,t)),M=e=>g().then(t=>t.setTimeOfDay(e)),N=async()=>{let e=(await g()).screenshotUrl(),t=document.createElement(`a`);t.download=`${s()}.jpeg`,t.href=e,t.click(),u(ne(f(`Screenshot`)),`success`)},P=async()=>re(await(await g()).exportOBJ(),`${s()}.obj`,`text/plain;charset=UTF-8`),F=()=>i(),I=e=>g().then(t=>t.isCached(e)),L=(e,t,n)=>g().then(r=>r.heightAt(e,t,n));function R(){p(`canvas3d`)&&(se(),p(`canvas3d`)?.remove(),p(`options3d`)&&c.close(`options3d`),p(`preview3d`)&&c.close(`preview3d`))}function z(){m(`viewMode`).querySelectorAll(`.pressed`).forEach(e=>{e.classList.remove(`pressed`)}),m(`heightmap3DView`).classList.remove(`pressed`),m(`viewStandard`).classList.add(`pressed`),R()}async function B(e){z(),m(`viewStandard`).classList.remove(`pressed`),m(e).classList.add(`pressed`);let t=document.createElement(`canvas`);if(t.id=`canvas3d`,t.dataset.type=e,e===`heightmap3DView`?(t.width=parseFloat(p(`preview3d`)?.style.width??``)||options.map.graph.width/3,t.height=t.width/(options.map.graph.width/options.map.graph.height),t.style.display=`block`):(t.width=o.width,t.height=o.height,t.style.position=`absolute`,t.style.display=`none`),_(),!await oe(t,e))return z();t.style.display=`block`,t.dataset.tip=[f(`Drag to pan`),f(`Scroll to zoom`),f(`Right-click drag to rotate`),f(`O to toggle options`)].join(` • `),t.onmouseleave=()=>{t.dataset.hovered=String((t.dataset.hovered|0)+1),+t.dataset.hovered>2&&delete t.dataset.tip},e===`heightmap3DView`?(he(),m(`preview3d`).appendChild(t),c.open(`preview3d`,{title:f(`3D Preview`),resizable:!0,position:{my:`left bottom`,at:`left+10 bottom-20`,of:`svg`},onResize:_e,onClose:ge})):document.body.insertBefore(t,m(`optionsContainer`)),V()}function he(){p(`preview3d`)?.remove(),m(`dialogs`).insertAdjacentHTML(`beforeend`,`<div id="preview3d" class="dialog stable" style="padding: 0px"></div>`)}function ge(){c.destroy(`preview3d`),z()}function _e(){let e=p(`canvas3d`);if(!e)return;let t=m(`preview3d`);e.width=parseFloat(t.style.width),e.height=parseFloat(t.style.height)-2,y()}function V(){p(`options3d`)?c.close(`options3d`):(ve(),c.open(`options3d`,{title:f(`3D mode settings`),width:`fit-content`,position:{my:`right top`,at:`right-30 top+10`,of:`svg`},onClose:be}),W())}function ve(){p(`options3d`)?.remove();let t=`<div id="options3d" class="dialog stable">
      <div id="options3dMesh" style="display: none">
        <div data-tip="${d(f(`Set map rotation speed`),f(`Set to 0 is you want to toggle off the rotation`))}">
          <div>${f(`Rotation`)}:</div>
          <input id="options3dMeshRotationRange" type="range" min="0" max="10" step=".1" />
          <input id="options3dMeshRotationNumber" type="number" min="0" max="10" step=".1" style="width: 4em" />
        </div>
        <div data-tip="${f(`Set height scale`)}">
          <div>${f(`Height scale`)}:</div>
          <input id="options3dScaleRange" type="range" min="0" max="100" />
          <input id="options3dScaleNumber" type="number" min="0" max="1000" style="width: 4em" />
        </div>
        <div data-tip="${f(`Set scene lightness`)}">
          <div>${f(`Lightness`)}:</div>
          <input id="options3dLightnessRange" type="range" min="0" max="100" />
          <input id="options3dLightnessNumber" type="number" min="0" max="500" style="width: 4em" />
        </div>
        <div data-tip="${f(`Set mesh texture resolution`)}">
          <div>${f(`Texture resolution`)}:</div>
          <select id="options3dMeshSkinResolution" style="width: 10em">
            <option value="512">512x512px</option>
            <option value="1024">1024x1024px</option>
            <option value="2048">2048x2048px</option>
            <option value="4096" selected>4096x4096px</option>
            <option value="8192">8192x8192px</option>
          </select>
        </div>
        <div data-tip="${f(`Quick preset lighting for different times of day`)}" style="margin-top: 0.4em">
          <label>${f(`Time of day`)}:</label>
          <select id="options3dTimeOfDay" style="width: 10em; margin-bottom: 0.3em">
            <option value="custom">${f(`Custom`)}</option>
            <option value="dawn">${f(`Dawn`)}</option>
            <option value="noon" selected>${f(`Noon`)}</option>
            <option value="evening">${f(`Evening`)}</option>
            <option value="night">${f(`Night`)}</option>
          </select>
        </div>
        <div data-tip="${f(`Set sun position (x, y) and color`)}" style="margin-top: 0.4em">
          <label>${f(`Sun position and color`)}:</label>
          <div style="display: flex; gap: 0.2em">
            <input id="options3dSunX" type="number" min="-2500" max="2500" step="100" style="width: 4.7em" />
            <input id="options3dSunY" type="number" min="0" max="5000" step="100" style="width: 4.7em" />
            <input id="options3dSunColor" type="color" style="padding: 0; height: 1.5em; border: none" />
          </div>
        </div>
        <div data-tip="${f(`Toggle 3d labels`)}" style="margin: 0.6em 0 0.3em -0.2em">
          ${a(`options3dMeshLabels3d`,`<i>${f(`Show labels as sprites`)}</i>`)}
        </div>
        <div data-tip="${f(`Toggle sky mode`)}" style="margin: 0.6em 0 0.3em -0.2em">
          ${a(`options3dMeshSkyMode`,`<i>${f(`Show sky and extend water`)}</i>`)}
        </div>
        <div
          data-tip="${f(`Increases the polygon count to smooth the sharp points. Please note that it can take some time to calculate`)}"
          style="margin: 0.6em 0 0.3em -0.2em"
        >
          ${a(`options3dSubdivide`,`<i>${f(`Smooth geometry`)} <small style="color: darkred">[${f(`slow`)}]</small></i>`)}
        </div>

        <div
          data-tip="${f(`Texture the terrain as a satellite image. Replaces the standard map texture`)}"
          style="margin: 0.6em 0 0.3em -0.2em"
        >
          ${a(`options3dSatellite`,`<i>${f(`Satellite texture`)}</i>`)}
        </div>

        <div
          data-tip="${f(`Bake procedural erosion detail into the 3D terrain. Visual only, the map data is not changed`)}"
          style="margin: 0.6em 0 0.3em -0.2em"
        >
          ${a(`options3dErosion`,`<i>${f(`Erode terrain`)}</i>`)}
        </div>

        <div id="options3dErosionSection" style="display: none">
          <div data-tip="${f(`Set eroded mesh detail level (vertices on the long side)`)}">
            <div>${f(`Mesh detail`)}:</div>
            <select id="options3dErosionDetail" style="width: 10em">
              <option value="256">256</option>
              <option value="512">512</option>
              <option value="1024" selected>1024</option>
              <option value="2048">2048 [${f(`slow`)}]</option>
            </select>
          </div>

          <div data-tip="${f(`Set the strength of erosion gullies and ridges`)}">
            <div>${f(`Gully strength`)}:</div>
            <input id="options3dErosionStrengthRange" type="range" min="0" max="100" />
            <input id="options3dErosionStrengthNumber" type="number" min="0" max="100" style="width: 4em" />
          </div>

          <div data-tip="${f(`Set how deep the valleys are carved along the rivers`)}">
            <div>${f(`River valleys`)}:</div>
            <input id="options3dErosionRiverDepthRange" type="range" min="0" max="100" />
            <input id="options3dErosionRiverDepthNumber" type="number" min="0" max="100" style="width: 4em" />
          </div>

          <div data-tip="${f(`Set the number of erosion detail layers. More octaves add finer gullies`)}">
            <div>${f(`Detail octaves`)}:</div>
            <select id="options3dErosionOctaves" style="width: 6em">
              <option value="1">1</option>
              <option value="2" selected>2</option>
              <option value="3">3</option>
              <option value="4">4</option>
            </select>
          </div>
        </div>

        <div data-tip="${f(`Toggle wireframe mode`)}" style="margin: 0.6em 0 0.3em -0.2em">
          ${a(`options3dMeshWireframeMode`,`<i>${f(`Show wireframe`)}</i>`)}
        </div>
        <div data-tip="${f(`Set sky and water color`)}" id="options3dColorSection" style="display: none">
          <span>${f(`Sky`)}:</span
          ><input
            id="options3dMeshSky"
            type="color"
            style="width: 4.4em; height: 1em; border: 0; padding: 0; margin: 0 0.2em"
          />
          <span>${f(`Water`)}:</span
          ><input
            id="options3dMeshWater"
            type="color"
            style="width: 4.4em; height: 1em; border: 0; padding: 0; margin: 0 0.2em"
          />
        </div>
      </div>
      <div id="options3dGlobe" style="display: none">
        <div data-tip="${d(f(`Set globe rotation speed`),f(`Set to 0 is you want to toggle off the rotation`))}">
          <div>${f(`Rotation`)}:</div>
          <input id="options3dGlobeRotationRange" type="range" min="0" max="10" step=".1" />
          <input id="options3dGlobeRotationNumber" type="number" min="0" max="10" step=".1" style="width: 4em" />
        </div>
        <div data-tip="${f(`Set globe texture resolution`)}">
          <div>${f(`Texture resolution`)}:</div>
          <select id="options3dGlobeResolution" style="width: 5em">
            <option value="0.5">0.5x</option>
            <option value="1">1x</option>
            <option value="2">2x</option>
            <option value="4">4x</option>
            <option value="8">8x</option>
          </select>
        </div>
        <div
          data-tip="${f(`Equirectangular projection is used: distortion is maximum on poles. Use map with aspect ratio 2:1 for best result`)}"
          style="font-style: italic; margin: 0.2em 0"
        >
          ${f(`Equirectangular projection is used`)}
        </div>
      </div>
      <div id="options3dBottom" style="margin-top: 0.2em">
        <button id="options3dUpdate" data-tip="${f(`Update the scene`)}" class="icon-cw"></button>
        <button
          id="options3dConfigureWorld"
          data-tip="${f(`Configure world and map size and climate settings`)}"
          class="icon-globe"
        ></button>
        <button id="options3dSave" data-tip="${f(`Save screenshot of the 3d scene`)}" class="icon-button-screenshot"></button>
        <button id="options3dOBJSave" data-tip="${f(`Save OBJ file of the 3d scene`)}" class="icon-download"></button>
        <button id="options3dReset" data-tip="${f(`Reset to default`)}" class="icon-ccw"></button>
      </div>
    </div>`;m(`dialogs`).insertAdjacentHTML(`beforeend`,t),m(`options3dUpdate`).addEventListener(`click`,()=>void b()),m(`options3dConfigureWorld`).addEventListener(`click`,()=>e.WorldConfigurator.open()),m(`options3dSave`).addEventListener(`click`,()=>void N()),m(`options3dOBJSave`).addEventListener(`click`,()=>void P()),m(`options3dReset`).addEventListener(`click`,ye),m(`options3dScaleRange`).addEventListener(`input`,K),m(`options3dScaleNumber`).addEventListener(`change`,K),m(`options3dLightnessRange`).addEventListener(`input`,q),m(`options3dLightnessNumber`).addEventListener(`change`,q),m(`options3dSunX`).addEventListener(`change`,J),m(`options3dSunY`).addEventListener(`change`,J),m(`options3dMeshSkinResolution`).addEventListener(`change`,Ce),m(`options3dMeshRotationRange`).addEventListener(`input`,Y),m(`options3dMeshRotationNumber`).addEventListener(`change`,Y),m(`options3dGlobeRotationRange`).addEventListener(`input`,Y),m(`options3dGlobeRotationNumber`).addEventListener(`change`,Y),m(`options3dMeshLabels3d`).addEventListener(`change`,()=>void me()),m(`options3dMeshSkyMode`).addEventListener(`change`,Q),m(`options3dMeshSky`).addEventListener(`input`,$),m(`options3dMeshWater`).addEventListener(`input`,$),m(`options3dGlobeResolution`).addEventListener(`change`,ke),m(`options3dMeshWireframeMode`).addEventListener(`change`,()=>void O()),m(`options3dSunColor`).addEventListener(`input`,we),m(`options3dSubdivide`).addEventListener(`change`,()=>void x()),m(`options3dTimeOfDay`).addEventListener(`change`,Se),m(`options3dErosion`).addEventListener(`change`,Te),m(`options3dErosionDetail`).addEventListener(`change`,Ee),m(`options3dErosionStrengthRange`).addEventListener(`change`,X),m(`options3dErosionStrengthNumber`).addEventListener(`change`,X),m(`options3dErosionRiverDepthRange`).addEventListener(`change`,Z),m(`options3dErosionRiverDepthNumber`).addEventListener(`change`,Z),m(`options3dErosionOctaves`).addEventListener(`change`,Oe),m(`options3dSatellite`).addEventListener(`change`,De)}function ye(e){c.confirm({event:e,confirm:f(`Reset`),onConfirm:()=>{let e=p(`canvas3d`)?.dataset.type??`viewMesh`;r.set(e=>e.app.threeD=structuredClone(t)),B(e)}})}function be(){c.destroy(`options3d`)}function H(e,t){m(e).value=String(t)}function U(e,t){m(e).checked=t}function W(){let e=options.app.threeD,t=p(`canvas3d`)?.dataset.type===`viewGlobe`;m(`options3dMesh`).style.display=t?`none`:`block`,m(`options3dGlobe`).style.display=t?`block`:`none`,m(`options3dOBJSave`).style.display=t?`none`:`inline-block`,H(`options3dScaleRange`,e.scale),H(`options3dScaleNumber`,e.scale),H(`options3dLightnessRange`,e.lightness*100),H(`options3dLightnessNumber`,e.lightness*100),H(`options3dSunX`,e.sun.x),H(`options3dSunY`,e.sun.y),H(`options3dMeshRotationRange`,e.rotateMesh),H(`options3dMeshRotationNumber`,e.rotateMesh),H(`options3dMeshSkinResolution`,e.resolutionScale),H(`options3dGlobeRotationRange`,e.rotateGlobe),H(`options3dGlobeRotationNumber`,e.rotateGlobe),U(`options3dMeshLabels3d`,!!e.labels3d),U(`options3dMeshSkyMode`,!!e.extendedWater),m(`options3dColorSection`).style.display=e.extendedWater?`block`:`none`,H(`options3dMeshSky`,e.skyColor),H(`options3dMeshWater`,e.waterColor),H(`options3dGlobeResolution`,n(e.resolutionScale)),H(`options3dSunColor`,e.sunColor),U(`options3dSubdivide`,!!e.subdivide),m(`options3dSubdivide`).disabled=!!e.erosion,U(`options3dErosion`,!!e.erosion),m(`options3dErosionSection`).style.display=e.erosion?`block`:`none`,H(`options3dErosionDetail`,e.erosionDetail),H(`options3dErosionStrengthRange`,e.erosionStrength),H(`options3dErosionStrengthNumber`,e.erosionStrength),H(`options3dErosionRiverDepthRange`,e.erosionRiverDepth),H(`options3dErosionRiverDepthNumber`,e.erosionRiverDepth),H(`options3dErosionOctaves`,e.erosionOctaves),U(`options3dSatellite`,!!e.satellite),U(`options3dMeshWireframeMode`,!!e.wireframe),xe()}function xe(){let e=m(`options3dTimeOfDay`),t=options.app.threeD,n=`custom`;for(let[e,r]of Object.entries(ee))if(r.sun.x===t.sun.x&&r.sun.y===t.sun.y&&r.sun.z===t.sun.z&&r.sunColor===t.sunColor&&Math.abs(r.lightness-t.lightness)<.05){n=e;break}e.value=n}function G(){let e=m(`options3dTimeOfDay`);e.value!==`custom`&&(e.value=`custom`)}function Se(){this.value!==`custom`&&(M(this.value),W())}function K(){H(`options3dScaleRange`,this.value),H(`options3dScaleNumber`,this.value),le(+this.value)}function Ce(){H(`options3dMeshSkinResolution`,this.value),ue(+this.value)}function q(){H(`options3dLightnessRange`,this.value),H(`options3dLightnessNumber`,this.value),de(this.value/100),G()}function we(){ce(m(`options3dSunColor`).value),G()}function J(){fe(+m(`options3dSunX`).value,+m(`options3dSunY`).value),G()}function Y(){let e=this.nextElementSibling||this.previousElementSibling;e&&(e.value=this.value),pe(+this.value)}function Te(){let e=!options.app.threeD.erosion;m(`options3dErosionSection`).style.display=e?`block`:`none`,m(`options3dSubdivide`).disabled=e,e&&u(f(`Baking eroded terrain...`),`warn`),S()}function Ee(){T(+this.value)}function X(){H(`options3dErosionStrengthRange`,this.value),H(`options3dErosionStrengthNumber`,this.value),C(+this.value)}function Z(){H(`options3dErosionRiverDepthRange`,this.value),H(`options3dErosionRiverDepthNumber`,this.value),w(+this.value)}function De(){options.app.threeD.satellite||u(f(`Baking satellite texture...`),`warn`),D()}function Oe(){E(+this.value)}function Q(){let e=options.app.threeD.extendedWater;m(`options3dColorSection`).style.display=e?`none`:`block`,k()}function $(){j(m(`options3dMeshSky`).value,m(`options3dMeshWater`).value)}function ke(){A(+this.value)}var Ae={open:B,enterStandard:z,toggleOptions:V,redraw:y,update:b,isOn:F,isCached:I,heightAt:L};export{Ae as View3d};
