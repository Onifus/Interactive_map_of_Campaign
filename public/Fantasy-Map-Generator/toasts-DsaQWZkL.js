import{t as e}from"./tip-markup-D8Ur4SvI.js";import{t}from"./node-utils-DZOQ1SIg.js";import{n}from"./notices-D9Mlby4i.js";var r=6e3,i=4;t(`toasts`,`
  #toasts {
    position: fixed;
    left: 50%;
    bottom: calc(2.2em + 1vw);
    transform: translateX(-50%);
    z-index: 100001;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.4em;
    width: max-content;
    max-width: min(36em, 90vw);
    font-family: var(--sans-serif);
    font-size: var(--tooltip-size, 14px);
    pointer-events: none;
  }

  #toasts > div {
    padding: 0.4em 0.8em;
    border: 1px solid #5e4fa2;
    border-left: 4px solid var(--toast-color);
    background: var(--bg-dialogs, #fafafa);
    box-shadow: 1px 1px 4px #0005;
    color: #333333;
    white-space: pre-line;
    overflow-wrap: break-word;
    cursor: pointer;
    pointer-events: auto;
    animation: toastIn 0.15s ease-out;
  }

  #toasts > .info { --toast-color: #5e5c5c; }
  #toasts > .success { --toast-color: #127912; }
  #toasts > .warn { --toast-color: #be5d08; }
  #toasts > .error { --toast-color: #e11d1d; }

  @keyframes toastIn {
    from { opacity: 0; transform: translateY(0.5em); }
  }
`);var a=[];function o(t,n=`info`){if(!t)return;for(let e of a.filter(e=>!e.element.isConnected))l(e);let o=a.find(e=>e.message===t&&e.element.classList.contains(n));if(o){o.element.parentElement?.append(o.element),a.push(...a.splice(a.indexOf(o),1)),s(o,r);return}let d=document.createElement(`div`);d.className=n,d.setAttribute(`role`,n===`warn`||n===`error`?`alert`:`status`),e(d,t);let f={element:d,message:t,endsAt:0,sticky:n===`error`};d.addEventListener(`mouseenter`,()=>c(f)),d.addEventListener(`mouseleave`,()=>s(f,Math.max(f.endsAt,1e3))),d.addEventListener(`click`,()=>l(f)),u().append(d),a.push(f),a.length>i&&l(a[0]),s(f,r)}function s(e,t){clearTimeout(e.timer),e.sticky||(e.endsAt=Date.now()+t,e.timer=window.setTimeout(()=>l(e),t))}function c(e){clearTimeout(e.timer),e.endsAt=Math.max(0,e.endsAt-Date.now())}function l(e){clearTimeout(e.timer),e.element.remove();let t=a.indexOf(e);t!==-1&&a.splice(t,1)}function u(){let e=document.getElementById(`toasts`);if(e)return e;let t=document.createElement(`div`);return t.id=`toasts`,document.body.append(t),t}n(o);export{o as t};
