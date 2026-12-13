import{Br as e,Gt as t,Ir as n,Lr as r,Mr as i,Nr as a,Pr as o,Rr as s,Vr as c,jr as l}from"./options-model-7_SKwtv2.js";import{t as u}from"./dialog-wfmHf93L.js";import{t as d}from"./toasts-DsaQWZkL.js";import{_ as f,n as p,p as m,r as h}from"./index-COZyPlgz.js";import{n as g}from"./logger-mqc6L8RD.js";var _=n().int().min(0).optional(),v=n().min(0).max(1).optional(),y=c([n(),n()]),b=i(r({match:e(),replace:e()})).optional(),x=r({names:i(e()),mode:l([`chain`,`pick`]).optional(),length:y.optional()}),S=r({form:e().min(1),weight:_,position:l([`first`,`last`,`word`,`stem`]).optional(),short:e().optional(),class:e().optional(),hyphen:a().optional()}),C=r({match:e(),replace:e(),at:o(`join`).optional(),when:l([`long`,`foreign`]).optional(),chance:v,as:e().optional()}),w=r({classes:s(e(),e()).optional(),endings:s(e(),s(e(),e())).optional(),derive:r({stem:b,first:b}).optional()}),T=r({parts:e(),weight:_}),E=r({weight:_,female:v,templates:i(T).optional()}),D=r({id:e().regex(/^[\p{L}\p{N}-]+$/u),name:e().min(1),description:e().optional(),length:y,extends:e().optional(),places:x,waters:x.optional(),people:r({male:x.optional(),female:x.optional()}).optional(),rules:i(C).optional(),joining:i(e()).optional(),grammar:w.optional(),settled:v,caps:a().optional(),lexicon:s(e(),i(S)).optional(),patterns:s(e(),E).optional()});function O(e){return`[\n${e.map(e=>JSON.stringify(e)).join(`,
`)}\n]`}function k(e){let t=[],n=/^\s*[[{]/.test(e)?N(e):P(e,t);return t.length?F(t,n.length):n.length||d(p(h(`Cannot load a namesbase`),h(`Please check the data format`)),`error`),n}function A(e,n){let r=[...n];return e.map(e=>{let n=r.includes(e.id)?t.uniqueId(e.name,r):e.id;return r.push(n),{...e,id:n}})}function j(e,n){let r=n?options.map.nameBases.filter(e=>t.isChanged(e)):options.map.nameBases,i=t.ids().filter(e=>!n||t.isBuiltIn(e));return[...r,...A(e,i)]}async function M(e){let n=e=>JSON.stringify(D.parse(e)),r=await Promise.all(e.map(({id:e})=>t.asShipped(e)));return e.filter((e,t)=>!r[t]||n(r[t])!==n(e))}function N(e){let t=f(e),{data:n=[]}=i(D).safeParse(Array.isArray(t)?t:[t]);return A(n,[])}function P(e,n){let r=[];return e.replace(/\r\n|\r/g,`
`).split(`
`).filter(Boolean).flatMap((e,i)=>{try{let[n,i,a,o,,s]=e.split(`|`);if(!n)throw Error(h(`Name is missing`));if(!s)throw Error(h(`Names are missing`));let c=t.uniqueId(n,r);return r.push(c),t.compose(c,n,[+i,+a],s.split(`,`),o)}catch(t){return n.push({id:i+1,line:e,error:t.message}),g.error(t),[]}})}function F(e,t){g.error(`Namesbase upload errors`,e);let n=e.map(({id:e,line:t,error:n})=>`<li style="padding:0.6em 0;border-top:1px solid #ddd;">
            <div>
              ${h(`Line {{number}}`,{number:e})}:
              <span style="color:#8b0000">${m(n)}.</span> ${h(`Data`)}:
            </div>
            <div style="margin-top:0.35em;font-family:var(--font-monospace,monospace);line-height:1.4;word-break:break-word;color:#333;">
              ${m(t)||`<i>${h(`empty line`)}</i>`}
            </div>
          </li>`).join(``);u.message({message:`<div>
        <p style="margin:0.75em;">
          <strong>${h(`File parsing error. Only {{added}} out of {{total}} namebases added.`,{added:t,total:t+e.length})}</strong>
          ${h(`Each namebase should be on its own line and follow the format: name|min|max|duplication|m|names. Parameters should be separated with the | character, and this character should not be used within the parameters. Another prohibited character is /. The most common issue is names and other parameters being on two separate lines.`)}
          <ul style="margin:0.5em;">
            <li><code>name</code>: ${h(`name of the base.`)}</li>
            <li><code>min</code>: ${h(`minimal recommended length of generated names. It should be a number.`)}</li>
            <li><code>max</code>: ${h(`maximal recommended length of generated names. It should be a number greater than minimal length.`)}</li>
            <li><code>duplication</code>: ${h(`characters that can be duplicated in generated names. For example lkd means names like “Kalla”, “Mikkor”, “Dalddur” are possible. This parameter can be empty.`)}</li>
            <li><code>m</code>: ${h(`unused parameter, populate with 0.`)}</li>
            <li><code>names</code>: ${h(`names data, separated with commas. It should contain at least 3 names to be valid.`)}</li>
          </ul>
        </p>
        <div>
          <ul style="margin:0;padding-left:1.5em;">
            ${n}
          </ul>
        </div>
      </div>`,title:h(`Parsing error`),width:`min(72vw, 68em)`,position:{my:`center center-4em`,at:`center`,of:`svg`},buttons:[{label:h(`Continue`)}]})}var I={format:O,parse:k,merge:j,withoutShipped:M};export{I as t};
