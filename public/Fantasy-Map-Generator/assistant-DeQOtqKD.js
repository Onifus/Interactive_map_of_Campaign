const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["style-presets-B4o71fPH.js","rolldown-runtime-COiEfhsA.js","options-model-7_SKwtv2.js","logger-mqc6L8RD.js","index-COZyPlgz.js","index-DzK-m6QN.css","pack-generator-_h43_zbv.js","array-utils-CTckpNfk.js","node-utils-DZOQ1SIg.js","common-utils-WLCLjkSy.js","linear-asdZ4baB.js","color-utils-BSTuseue.js","name-concepts-B6wqJbI6.js","name-patterns-DkQyZUMm.js","notices-D9Mlby4i.js","charges-XaoNl-VI.js","line-weights-DMXPYRDE.js","divisions-yddbEqou.js","ordinaries-DXI0TOB4.js","shields-QQIBRbRT.js","tinctures-CsgIeV6I.js","local-db-TeeI9UQv.js","styles-3xeVitlP.js","units-ZBYdi_vD.js","layers-BieeO5oI.js","draw-heightmap-BbVK6Zle.js","military-generator-L7GL5ScH.js","prosperity-CxcqafeQ.js","viewport-CfsP9UXS.js","production-generator-ByoegoiA.js","state-B2hBYDzv.js","style-writer-BdR0bwVD.js","services-DkUlPbJf.js","status-line-BXymBlDz.js","tip-markup-D8Ur4SvI.js","registry-CwrTqJ86.js","graph-override-CQ1W0SH5.js","map-history-K5qw7kQV.js","notes-fCRnOtG9.js","fonts-BW36LASU.js","toasts-DsaQWZkL.js","file-name-B95gRTjS.js","platform-ls4eQdil.js","environment-BDBII_BV.js","dialog-wfmHf93L.js","zoom-DssEiR_K.js","style-reference-BwxCJlxp.js","schema-form-CJo4t9Xz.js","app-hGBC1d86.js","controllers-giRj72ER.js","drag-DBsoJCzI.js","canvas-CTFBAvNV.js","added-labels-DFQoQcKo.js","measurers-generator-DazKvylb.js","biomes-generator-BVVCRnRE.js","heightmap-generator-Brj6C9kr.js","ice-generator-ChVkAZEL.js","temperature-generator-BY6MPmmm.js","stability-CZwJuXmQ.js","journeys-generator-PY7zKXRx.js","development-overlay-D6BpAUHw.js","development-view-ie9IT3uG.js","hover-tooltip-DuCBsLxE.js","highlight-BwdUrd2f.js","map-restoration-Bm0j564Q.js","textures-Dmv3UJQa.js","emblem-image-1CsijIDG.js","export-BRH6E0ay.js"])))=>i.map(i=>d[i]);
import{t as e}from"./controllers-giRj72ER.js";import{D as t,O as n,f as r,i,p as a,r as o,u as s}from"./index-COZyPlgz.js";import{A as c,B as l,C as u,D as d,E as f,G as p,H as ee,R as m,V as h,j as te,k as g}from"./app-hGBC1d86.js";import{t as _}from"./local-db-TeeI9UQv.js";import{n as v}from"./logger-mqc6L8RD.js";import{a as y,c as ne,d as re,f as ie,i as ae,l as oe,m as se,n as b,o as ce,p as le,r as ue,s as de,t as fe,u as pe}from"./connection-Bgtu_06o.js";import{t as me}from"./added-labels-DFQoQcKo.js";import{$ as he,A as ge,C as _e,Dt as ve,Et as ye,F as be,Gt as xe,Kr as Se,Ot as Ce,R as we,Tt as x,V as Te,Z as Ee,b as De,g as Oe,k as ke,ln as Ae,n as je,ot as Me,qr as Ne,r as Pe,rt as Fe,v as Ie,w as Le,wt as Re,xt as ze}from"./options-model-7_SKwtv2.js";import{t as Be}from"./biomes-generator-BVVCRnRE.js";import{t as Ve}from"./military-generator-L7GL5ScH.js";import{t as He}from"./journeys-generator-PY7zKXRx.js";import{t as Ue}from"./notes-fCRnOtG9.js";import{t as We}from"./styles-3xeVitlP.js";import{t as Ge}from"./dialog-wfmHf93L.js";import{t as Ke}from"./markdown-CKLBkj6p.js";import{a as S,i as C}from"./node-utils-DZOQ1SIg.js";import{t as qe}from"./map-history-K5qw7kQV.js";import{S as Je,a as Ye,d as Xe,h as Ze,i as Qe,n as $e,o as et,s as tt,u as nt,x as rt}from"./units-ZBYdi_vD.js";import{dt as it,nt as at,t as ot}from"./layers-BieeO5oI.js";import{i as st}from"./viewport-CfsP9UXS.js";import{t as ct}from"./effects-Uc8A00qm.js";import{t as lt}from"./pack-generator-_h43_zbv.js";import{o as ut}from"./draw-heightmap-BbVK6Zle.js";import{t as dt}from"./style-writer-BdR0bwVD.js";import{i as ft}from"./zoom-DssEiR_K.js";import{t as w}from"./world-BsAsNOnB.js";import{a as pt,i as mt,n as ht,r as gt,t as _t}from"./reveal-CikfgwrL.js";import{t as vt}from"./toasts-DsaQWZkL.js";import{p as yt}from"./color-utils-BSTuseue.js";var bt=yt(`4e79a7f28e2ce1575976b7b259a14fedc949af7aa1ff9da79c755fbab0ab`),T=class extends Error{code;retryAfter;constructor(e,t,n){super(t),this.name=`AzgaarServerError`,this.code=e,this.retryAfter=n}},xt=()=>``,St=()=>xt().replace(/\/+$/,``)||`https://ask.azgaarsfmg.com`,Ct=()=>!window.electron&&(location.origin===`https://azgaar.github.io`||!!xt());async function wt(e,t){let n=c(),r={...t.headers,...n?{Authorization:`Bearer ${n}`}:{}},i;try{i=await fetch(`${St()}${e}`,{...t,headers:r})}catch(e){throw t.signal?.aborted?e:new T(`unreachable`,`The assistant is unreachable. Check your connection and try again.`)}if(i.ok){if(i.status===204)return;try{return await i.json()}catch{throw new T(`provider_error`,`The assistant returned an unreadable response.`)}}if(i.status===401)throw g(),new T(`unauthorized`,`Your sign-in has expired. Sign in with Discord again for more questions.`);let a=`provider_error`,s=o(`The assistant returned an error ({{status}}).`,{status:i.status}),l;try{let e=await i.json();e?.error&&(a=e.error.code??a,s=e.error.message??s,l=e.error.retryAfter)}catch{}throw new T(a,s,l)}var Tt=async(e,t,n)=>{let r=await wt(`/v1/ask`,{method:`POST`,signal:n,headers:{"Content-Type":`application/json`},body:JSON.stringify(t?{question:e,conversationId:t}:{question:e})});if(!r)throw new T(`provider_error`,`The assistant returned an unreadable response.`);return r},Et=(e,t)=>wt(`/v1/feedback`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({requestId:e,rating:t})}),Dt=()=>wt(`/v1/limits`,{method:`GET`}),Ot=()=>te(`${St()}/v1/auth/discord`);async function kt(){try{await wt(`/v1/auth/logout`,{method:`POST`})}catch{}g()}async function At(e,t,n,r){n({kind:`question`,text:t});let i=e.serverChatId;try{let a=await Tt(t,i,r);if(r.aborted)return;e.serverChatId=a.conversationId,i&&i!==a.conversationId&&n({kind:`divider`}),n({kind:`answer`,text:a.answer,ratingId:a.requestId})}catch(t){if(r.aborted)return;throw t instanceof T&&t.code===`invalid_request`&&(e.serverChatId=void 0),t}}var jt=`fmg-assistant-chats`,Mt=`fmg-assistant-current-chat`,Nt=60,E=[],Pt=``,Ft=!1,It,Lt=!1,Rt=!1;function zt(){return It??=_.get(jt).then(e=>{E=Array.isArray(e)?e.filter(e=>e?.id&&Array.isArray(e.items)):[],Pt=localStorage.getItem(Mt)||E[0]?.id||``,Ft=!0},e=>{throw It=void 0,e}),It}var Bt=()=>[...E].sort((e,t)=>t.updated-e.updated),Vt=()=>E.find(e=>e.id===Pt);function Ht(e){let t=E.find(t=>t.id===e);return t?(Pt=e,localStorage.setItem(Mt,e),Kt(t),t):Vt()}function Ut(e,t,n){let r={id:globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random().toString(36).slice(2)}`,title:o(`New chat`),updated:Date.now(),tier:e,mapId:t,mapName:n,items:[],messages:[],usage:{input:0,output:0,cached:0}};return E.push(r),Ht(r.id),r}function Wt(e){E=E.filter(t=>t.id!==e),Pt===e&&(Pt=``,localStorage.removeItem(Mt)),Yt()}function Gt(e,t){if(t.kind===`question`&&!e.items.some(e=>e.kind===`question`)){let n=t.text||`Image`;e.title=n.length>Nt?`${n.slice(0,Nt).trimEnd()}…`:n}e.items.push(t),Kt(e)}function Kt(e){e.updated=Date.now(),Yt()}function qt(e,t,n){return!!t&&e.tier===`key`==(t===`key`)&&e.mapId===n}var Jt=e=>e.tier===`key`&&JSON.stringify(e.messages,(e,t)=>e===`data`&&typeof t==`string`?``:t).length>1e5;function Yt(){Ft&&_.isSupported()&&(Rt=!0,Lt||(Lt=!0,(async()=>{try{for(;Rt;)Rt=!1,await _.set(jt,E)}catch(e){v.error(`Assistant chats could not be saved`,e)}finally{Lt=!1}})()))}var Xt=`StylePresets.apply`,Zt=new class{loaded=new Map;ensureGroupStyles;async preload(e){let t=new Set,n=e=>{if(Array.isArray(e))e.forEach(n);else if(e&&typeof e==`object`){let{op:r,args:i}=e;r===Xt&&Array.isArray(i)&&typeof i[0]==`string`?t.add(i[0]):Object.values(e).forEach(n)}};if(n(e),!t.size)return;let{StylePresetsService:r}=await i(async()=>{let{StylePresetsService:e}=await import(`./style-presets-B4o71fPH.js`).then(e=>e.a);return{StylePresetsService:e}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45]));this.ensureGroupStyles=r.ensureGroupStyles;for(let e of t){let t=!r.isSystem(e);if(t&&this.loaded.delete(e),this.loaded.has(e)||t&&!r.listCustom().includes(e))continue;let{styles:n,error:i}=await r.load(e),a=!i&&r.parse(n);a&&this.loaded.set(e,a)}}apply(e){let t=this.loaded.get(e);if(!t)throw Error(`No style preset "${e}"; read_docs(["Styles"]) lists them`);let n=styles.relief.options.density;Object.assign(styles,structuredClone(t)),styles.relief.options.density=n,this.ensureGroupStyles?.()}},Qt={AddedLabels:me,Biomes:Be,Burgs:Ie,Cultures:Ee,Development:he,Emblems:Fe,Events:Ce,Features:Le,Goods:Me,Journeys:He,Labels:Se,Lore:l,Markers:m,Markets:Ae,Military:Ve,Notes:Ue,Provinces:we,Religions:h,Rivers:_e,Routes:De,States:be,Styles:We,StylePresets:Zt,Toponyms:ke,Zones:ee},$t={Burgs:[`rename`,`setPopulation`,`setGroup`,`setType`,`setBuilding`,`setCulture`,`setPort`,`setCapital`,`move`,`add`,`remove`,`setAdjustments`,`setLocked`,`setLink`],States:[`rename`,`recolor`,`setFullName`,`setForm`,`setCulture`,`setType`,`setExpansionism`,`setRelation`,`recalculate`,`merge`,`add`,`remove`,`setTaxes`,`setMarketFee`,`setCorruption`,`setBudget`,`setAdjustments`,`setLocked`,`setCells`,`setPopulation`],Provinces:[`rename`,`recolor`,`setFullName`,`setForm`,`setCapital`,`setState`,`add`,`declareIndependence`,`remove`,`merge`,`setPopulation`,`setLocked`,`setCells`],Cultures:[`rename`,`recolor`,`setType`,`setBase`,`setExpansionism`,`setDevelopment`,`recalculate`,`add`,`remove`,`setEmblemShape`,`setLocked`,`setOrigins`,`setCode`,`moveCenter`,`setCells`,`setPopulation`],Development:[`setCells`,`generate`],Religions:[`rename`,`recolor`,`setDeity`,`setType`,`setForm`,`setExpansion`,`setExpansionism`,`recalculate`,`add`,`remove`,`setLocked`,`setOrigins`,`setCode`,`moveCenter`,`setCells`,`setPopulation`],Biomes:[`rename`,`recolor`,`setHabitability`,`setDevelopment`,`add`,`remove`,`setCells`,`restore`],Rivers:[`rename`,`setType`,`setGroup`,`add`,`remove`,`setParent`,`setWidth`,`setLocked`,`create`],Routes:[`rename`,`setGroup`,`add`,`remove`,`setLocked`,`create`,`split`,`join`],Features:[`rename`,`setSubtype`,`setGroup`,`setCoastline`],Zones:[`rename`,`recolor`,`setType`,`setHidden`,`setCells`,`add`,`remove`,`setPopulation`],Markers:[`rename`,`setIcon`,`setType`,`setHidden`,`place`,`remove`,`move`,`setPinned`,`setLocked`,`setAppearance`],AddedLabels:[`rename`,`place`,`remove`],Labels:[`setGroup`,`setLayout`,`reset`],Military:[`rename`,`remove`,`add`,`setAlert`,`setUnits`,`setNaval`,`setIcon`,`move`,`rotate`,`setBase`,`split`,`attach`],Emblems:[`set`,`regenerateOne`,`place`],Events:[`add`,`update`,`remove`],Journeys:[`add`,`remove`,`rename`,`setType`,`recolor`,`setHidden`,`setLocked`,`addSegment`,`removeSegment`,`moveSegment`,`setSegment`,`resetSegment`],Goods:[`rename`,`setIcon`,`recolor`,`setPrice`,`setCarriage`,`setDevelopment`,`setUnit`,`setTags`,`setProduction`],Markets:[`rename`,`recolor`],Lore:[`rename`,`setYear`,`setEra`,`setDescription`],Notes:[`write`],Toponyms:[`setMeaning`],Styles:[`setValue`],StylePresets:[`apply`]},en=new Set(Object.entries($t).flatMap(([e,t])=>t.map(t=>`${e}.${t}`)));function tn(e,t){let[n,r]=e.split(`.`),i=Qt[n];if(e===`Events.add`&&t[0]&&typeof t[0]==`object`){let{auto:e,act:n,...a}=t[0];return i[r](a,...t.slice(1))}return i[r](...t)}var nn=`declare const FMG: {
  // replaced wholesale on regeneration and load, so read through getters
  pack: PackedGraph;
  grid: GridGraph;
  options: OptionsData;
  styles: StylesData;
  // helpers
  // from arrayUtils: last, unique, groupByValue, TYPED_ARRAY_MAX
  // from colorUtils: toHEX, toColorHex, requireColor, HATCH_FILL, requireFill, C_12, getCardinalColor, getColors, getRandomColor, getMixedColor, getColorDistance
  // from commonUtils: clipPoly, getSegmentId, debounce, throttle, parseError, openURL, wiki, link, isCtrlClick, getLongitude, getLatitude, getCoordinates
  // from fileUtils: downloadFile, sanitizeSvgIcon, scopeSvgIcon, isImageIcon, formatFileSize, createFileInput, uploadFile, getBase64
  // from heightUtils: SEA_LEVEL, isLand, isWater
  // from languageUtils: isVowel, trimVowels, getAdjective, abbreviate, replaceWholeWord, list
  // from nodeUtils: ensureEl, findEl, addStyle, htmlEl, createEl, getPointer, getNextId, applyOption
  // from numberUtils: rn, minmax, lim, normalize, lerp, getPercentile, si, distanceSquared
  // from objectUtils: getPath, deepMerge
  // from pathUtils: getIsolines, getVertexPath, getPolesOfInaccessibility, connectVertices, findPath, parsePathPoints, meander, getBounds, projectToNearestEdge, wavyDash, walkLine, curveLength, getBoundingBox
  // from probabilityUtils: rand, P, each, gauss, Pint, ra, rw, biased, getNumberInRange, generateSeed, seededRandom, seeded, pickWeighted
  // from stringUtils: round, capitalize, errorText, escapeHtml, parseTransform, isValidJSON, safeParseJSON, sanitizeId, compileRegex
  // from units: convertTemperature, getHeight, getHeightUnitRatio, heightToMeters, metersToHeight, getPrecipitation, getFriendlyPrecipitation, getFriendlyHeight, getPeople, getCellPopulation, getMoneyUnit, formatPrice, getTemperatureLikeness, getDecima, getDistanceUnit, getDistance, getKmInDistanceUnit, getDistanceUnitRatio, getLengthUnits, getLengthUnit, formatLength, getSpeedUnit, convertSpeed, formatSpeed, parseSpeed, getAreaUnit, getArea
  speak(text: string): void;
  getFileName(dataType?: string): string;
  VERSION: string;
  DEAL_KINDS: typeof DEAL_KINDS;
  mapHistory: MapHistoryEntry[];
  log: Logger;
  fonts: FontDefinition[];
  heightmapTemplates: Record<string, HeightmapTemplate>;
  precreatedHeightmaps: Record<string, PrecreatedHeightmap>;
  Accounts: AccountsModule;
  AddedLabels: AddedLabelsModule;
  Biomes: BiomesGenerator;
  Burgs: BurgModule;
  Coastline: CoastlineGenerator;
  Coordinates: CoordinatesModule;
  Cultures: CulturesGenerator;
  CustomIcons: CustomIconList;
  Deals: DealsModule;
  Development: DevelopmentGenerator;
  EconomyDebug: EconomyDebugModule;
  Emblems: EmblemsGenerator;
  ErasePipeline: Pipeline;
  Features: FeatureModule;
  GenerationPipeline: Pipeline;
  Goods: GoodsModule;
  Corruption: CorruptionModule;
  GraphOverride: GraphOverrideModule;
  Grid: GridModule;
  HeightmapGenerator: HeightmapModule;
  Ice: IceModule;
  IconSets: IconSetRegistry;
  Icons: IconLibrary;
  Journeys: JourneysModule;
  Labels: LabelsModule;
  Lakes: LakesModule;
  Legends: LegendsModule;
  Dates: DatesModule;
  Events: EventsModel;
  Lore: LoreModel;
  MapEntities: EntityLookup;
  MapIntegrity: MapIntegrityModule;
  MapRestoration: MapRestorationModule;
  Markers: MarkersModule;
  Markets: MarketsModule;
  Measurers: typeof Measurers;
  Military: MilitaryModule;
  NameBases: NameBasesCatalog;
  Names: NamesGenerator;
  Notes: NotesStore;
  Ocean: OceanModule;
  Options: OptionsModel;
  Output: OutputModule;
  Pack: PackModule;
  Pins: PinStore;
  Population: PopulationModule;
  Precipitation: PrecipitationModule;
  Production: ProductionModule;
  Prosperity: ProsperityModule;
  Provinces: ProvinceModule;
  Relief: ReliefModel;
  Religions: ReligionsModule;
  Resample: Resampler;
  Rivers: RiverModule;
  Routes: RoutesModule;
  Stability: StabilityModule;
  StateOrders: StateOrdersModule;
  States: StatesModule;
  Styles: StylesStore;
  Tags: TagsModule;
  Taxes: TaxesModule;
  Temperature: TemperatureModule;
  Trade: TradeModule;
  TradeRoutes: TradeRoutesModule;
  TradeTraffic: TradeTrafficModule;
  Transports: TransportsModule;
  Zones: ZonesModule;
  Layers: LayersRegistry;
  StyleWriter: StyleWriterRenderer;
  ViewportLayers: ViewportRenderer;
  TradeAnimation: TradeAnimationModule;
  EmblemRenderer: EmblemRendererModule;
  getLabelsData(): LabelData[];
  fitLegendBox(): void;
  Controllers: typeof Controllers;
  Services: typeof Services;
  toast(message: string, type: MessageType = "info"): void;
  StatusLine: StatusBar;
  Dialog: DialogManager;
  zoomTo(x: number, y: number, z = 8, duration = 2000): void;
  resetZoom(duration = 1000): void;
  setMapZoom(value: number): void;
  setZoomExtent(min: number, max: number): void;
  setTranslateExtent(x0: number, y0: number, x1: number, y1: number): void;
  invokeActiveZooming(): void;
  regenerateMap: typeof regenerateMap;
  regeneratePrompt(config?: GenerationConfig): void;
  generateMapWithSeed(): void;
  restoreSeed(index: number): void;
  showSeedHistoryDialog(): void;
  applyLayersPreset(): void;
  applyURLLayers(params: URLSearchParams): void;
  toggleOptions(event?: Event): void;
  hideOptions(event?: Event): void;
  changeCellsDensity(density: number): void;
  initiateAutosave(): void;
  toggleSaveReminder(): void;
  copyMapURL(): void;
  cleanupData(): Promise<void>;
  // debugging aids for the devtools prompt, drawn into the #debug layer
  drawCellsValue(data: unknown[], points = pack.cells.p);
  drawPolygons(data: number[]);
  drawRouteConnections();
  drawPoint([x, y]: [number, number], { color = "red", radius = 0.5 }): void;
  drawPath(points: [number, number][], { color = "red", width = 0.5 }): void;
  getVertexPath(cells: number[]);
};`,rn=`Accounts, Biomes, Burgs, Coastline, Corruption, Cultures, Deals, Development, Emblems, Features, Goods, Grid, HeightmapGenerator, Ice, Journeys, Labels, Markers, Markets, Measurers, Military, Names, Ocean, Pack, Population, Precipitation, Production, Prosperity, Provinces, Relief, Religions, Rivers, Routes, Stability, States, Taxes, Temperature, Transports, Zones`,an=`Voronoi data (grid): grid.{sampling, spacing, cellsY, cellsX, points, boundary, cells, vertices}; grid.cells.{i, c, v, b}; grid.vertices.{p, c, v}
Voronoi data (pack): pack.{cells, vertices}; pack.cells.{i, p, c, v, b, g}; pack.vertices.{p, c, v}
Features data (grid): grid.{features}; i, land, border, type
Features data (pack): pack.{features}; i, land, border, type, subtype, group, cells, area, firstCell, vertices, name, note, meaning, coastline
Specific cells data (grid): grid.cells.{h, f, t, temp, prec}
Specific cells data (pack): pack.cells.{h, f, t, s, biome, burg, culture, state, province, religion, good, market, prosperity, development, area, pop, r, fl, conf, harbor, haven, routes}
Cultures: i, base, name, ancestry, origins, shield, center, code, color, expansionism, development, type, area, cells, rural, urban, lock, removed, note
Burgs: i, name, cell, x, y, culture, meaning, state, feature, population, type, group, label, coa, MFCG, link, capital, port, production, product, treasury, adjustments, pollTaxPaid, citadel, plaza, shanty, temple, walls, lock, removed, note
States: i, name, meaning, form, formName, fullName, color, center, pole, culture, type, expansionism, area, burgs, cells, rural, urban, neighbors, provinces, diplomacy, alert, upkeep, military, label, coa, economy, lock, removed, note
States (regiment): i, x, y, bx, by, angle, icon, cell, state, name, n, u, note
Provinces: i, name, formName, fullName, color, center, pole, area, burg, burgs, cells, rural, urban, coa, label, lock, removed, note, meaning
Religions: i, name, type, form, deity, color, code, origins, center, culture, expansionism, expansion, area, cells, rural, urban, lock, removed, note
Rivers: i, name, type, group, source, mouth, parent, basin, cells, points, discharge, length, width, sourceWidth, note, meaning, lock
Markers: i, name, icon, x, y, cell, type, size, fill, stroke, pin, pinned, dx, dy, px, lock, note
Events: i, type, name, start, end, parent, note, tags, auto, winner, status, regiments, replay
Labels: text, group, dx, dy, pathPoints, startOffset, fontSize, letterSpacing, i, label, note, groups, name, type, active, layerDependency, mode
Routes: i, points, feature, group, length, name, lock, note
Zones: i, name, type, color, cells, lock, hidden, impassable, note
Ice: i, type, offset, points
Measurers: type, points
Goods: i, name, tags, value, carriage, unit, icon, color, deposits, depositYield, clustering, distribution, biomeOutput, recipes, development, multipliers, demandCoverage, note
Markets: i, centerBurgId, color, goods, name, rural, feePaid, note
Biomes: i, name, color, cost, habitability, development, icons, iconsDensity, removed, note
Deals: burg, market, good, kind, units, price, tax, tariff, carriage
Journeys: i, name, type, color, segments, visible, lock, note, transport, speed, distance, points, avoidRoads, duration, custom
Legends: name, items
Transports: i, name, speed, domain, hoursPerDay
Eras: level, name
Name bases: id, name, description, length, places, waters, people, rules, joining, extends, grammar, lexicon, settled, caps, patterns
Name meanings: pattern, tokens, origin, salt, own, after, gloss`,on=`Burgs.rename(burgId: number, name: string) // Rename a burg; its label text follows the name
Burgs.setPopulation(burgId: number, people: number) // Set a burg's population as shown in the Burg Editor, in people
Burgs.setGroup(burgId: number, group: string) // Move a burg to an existing burg group
Burgs.setType(burgId: number, type: string) // Set a burg's culture type, which is about geography, not rank
Burgs.setBuilding(burgId: number, building: string, present: boolean) // Turn one of a burg's buildings on or off: citadel, plaza, shanty, temple or walls
Burgs.setCulture(burgId: number, cultureId: number) // Set the culture of a burg's people
Burgs.setPort(burgId: number, port: boolean) // Make a burg a port on the water body it faces or drains to, or stop it being one
Burgs.setCapital(burgId: number) // Make a burg the capital of the state it is in; the old capital becomes an ordinary burg. Kept in the history
Burgs.move(burgId: number, x: number, y: number) // Move a burg to a free land cell at a map point; a capital stays inside its state or province. A port trades by the water at its new place, if any
Burgs.add(x: number, y: number) // Found a burg on a free land cell at a map point; returns its id
Burgs.remove(burgId: number) // Remove a burg that is neither a capital nor a market center
Burgs.setAdjustments(burgId: number, adjustments: { name: string; value: number }[]) // Set adjustments: named amounts a day besides trade in the map's currency, e.g. [{ name: "Rents", value: 12 }], negative for debts or upkeep. They replace its lines and take effect when production is regenerated
Burgs.setLocked(burgId: number, locked: boolean) // Lock a burg so regeneration keeps it, or unlock it
Burgs.setLink(burgId: number, url: string) // Set the URL of a burg's map preview: a generator link or an image. Empty restores the default preview
States.rename(stateId: number, name: string) // Rename a state; a custom full name or label keeps its pattern when the old name stands in it as a whole word
States.recolor(stateId: number, color: string) // Set a state's color
States.setFullName(stateId: number, fullName: string) // Set a state's full name, such as "Grand Duchy of Orwin"
States.setForm(stateId: number, formName: string, form?: string) // Set a state's form name, such as Kingdom or Free City; empty clears it. Its government (Monarchy, Republic, Union, Theocracy or Anarchy) follows a listed name, or \`form\` for a custom one. The full name is rebuilt
States.setCulture(stateId: number, cultureId: number) // Set a state's dominant culture
States.setType(stateId: number, type: string) // Set a state's type, which steers its expansion: Generic, Hunting, Highland, River, Lake, Naval or Nomadic
States.setExpansionism(stateId: number, expansionism: number) // Set how strongly a state expands when states are recalculated, from 0 to 99
States.setRelation(stateId: number, otherId: number, relation: string) // Set a state's relation towards another; the other takes the inverse. A war, alliance or vassalage follows it
States.recalculate() // Redraw state borders from their capitals, types and expansionism; provinces are regenerated
States.merge(rulingStateId: number, stateIds: number[], asProvinces = false) // Merge states into a ruling one, which takes their lands, burgs, provinces and regiments. With \`asProvinces\`, each merged state becomes one province of the ruling state instead of keeping its own provinces
States.add(x: number, y: number) // Found a state at a map point with the burg there, or a new one, as its capital. It owns only that cell. Returns its id
States.remove(stateId: number) // Remove a state with its provinces; its lands and burgs become neutral
States.setTaxes(stateId: number, salesTax: number, pollTax: number) // Set a state's sales tax (0 to 1, on deals it sells) and poll tax (per person); they take effect when production is regenerated
States.setMarketFee(stateId: number, fee: number) // Set the license fee a day per market centered in the state, in the map's currency; takes effect when production is regenerated
States.setCorruption(stateId: number, percent: number) // Set the percent of each expense officials pocket, 0–100; takes effect when production is regenerated
States.setBudget(stateId: number, expenses: Partial<Record<Expense, number>>) // Set expenses in whole percents of taxes, 0–100 each; over 100 in total runs the treasury into debt. Takes effect when production is regenerated
States.setAdjustments(stateId: number, adjustments: { name: string; value: number }[]) // Set adjustments: named amounts a day besides taxes in the map's currency, e.g. [{ name: "Tribute", value: 40 }], negative for debts or tribute paid. They replace its lines and take effect when production is regenerated
States.setLocked(stateId: number, locked: boolean) // Lock a state so regeneration keeps it, or unlock it
States.setCells(stateId: number, cellIds: number[]) // Give land cells to a state, or to neutral lands with id 0, with their burgs. Provinces follow: a province wholly taken changes owner, a split one is divided
States.setPopulation(stateId: number, rural: number, urban: number) // Set a state's rural and urban population, in people: its cells and burgs scale to the totals
Provinces.rename(provinceId: number, name: string) // Rename a province; a custom full name or label keeps its pattern when the old name stands in it as a whole word
Provinces.recolor(provinceId: number, color: string) // Set a province's color
Provinces.setFullName(provinceId: number, fullName: string) // Set a province's full name, such as "County of Vel"
Provinces.setForm(provinceId: number, formName: string) // Set a province's form, such as County or Duchy; empty clears it. The full name is rebuilt from it
Provinces.setCapital(provinceId: number, burgId: number) // Make a burg inside a province its capital
Provinces.setState(provinceId: number, stateId: number) // Give a province, with its lands and burgs, to another state
Provinces.add(x: number, y: number) // Found a province at a map point inside a state, with the cell and its neighbors in that state. Returns its id
Provinces.declareIndependence(provinceId: number) // Turn a province with a burg into a new state that takes its lands and burgs. Returns the state id
Provinces.remove(provinceId: number) // Remove a province; its lands stay with the state
Provinces.merge(primaryId: number, provinceIds: number[]) // Merge provinces of one state into a primary one, which takes their lands and burgs
Provinces.setPopulation(provinceId: number, rural: number, urban: number) // Set a province's rural and urban population, in people: its cells and burgs scale to the totals
Provinces.setLocked(provinceId: number, locked: boolean) // Lock a province so regeneration keeps it, or unlock it
Provinces.setCells(provinceId: number, cellIds: number[]) // Give land cells of the province's state to a province; another province's center cannot move
Cultures.rename(cultureId: number, name: string) // Rename a culture; its code is recomputed
Cultures.recolor(cultureId: number, color: string) // Set a culture's color
Cultures.setType(cultureId: number, type: string) // Set a culture's type: Generic, Hunting, Highland, River, Lake, Naval or Nomadic
Cultures.setBase(cultureId: number, baseId: string) // Set the name base a culture takes its names from, by the base's id
Cultures.setExpansionism(cultureId: number, expansionism: number) // Set how strongly a culture expands when cultures are recalculated, from 0 to 99
Cultures.setDevelopment(cultureId: number, development: number) // Set a culture's development at its center, a whole number from 1 to 100; takes effect when development is regenerated
Cultures.recalculate() // Redraw culture borders from their centers, types and expansionism; burgs take their cell's culture
Cultures.add(x: number, y: number) // Found a culture centered at a map point; it takes land when cultures are recalculated. Returns its id
Cultures.remove(cultureId: number) // Remove a culture; its lands, burgs, states and religions fall to the wildlands
Cultures.setEmblemShape(cultureId: number, shape: string) // Set a culture's emblem shape; emblems of its states, provinces and burgs take it, except icon emblems
Cultures.setLocked(cultureId: number, locked: boolean) // Lock a culture so regeneration keeps it, or unlock it
Cultures.setOrigins(cultureId: number, originIds: number[]) // Set a culture's origins, as the Hierarchy tree does: the first is primary (0 = top level), the rest secondary
Cultures.setCode(cultureId: number, code: string) // Set a culture's short code, 1 to 3 characters
Cultures.moveCenter(cultureId: number, x: number, y: number) // Move a culture's center to a land cell at a map point; it takes effect when cultures are recalculated
Cultures.setCells(cultureId: number, cellIds: number[]) // Give land cells to a culture, or to the wildlands with id 0; burgs there take it too
Cultures.setPopulation(cultureId: number, rural: number, urban: number) // Set a culture's rural and urban population, in people: its cells and burgs scale to the totals
Development.setCells(level: number, cells: readonly number[]) // Set the development of peopled land cells, a whole number from 0 to 100: 0 is none. Empty land and water are skipped
Development.generate() // Make development again from the cultures and land; custom levels are lost
Religions.rename(religionId: number, name: string) // Rename a religion; its code is recomputed
Religions.recolor(religionId: number, color: string) // Set a religion's color
Religions.setDeity(religionId: number, deity: string) // Set the deity a religion worships; empty clears it
Religions.setType(religionId: number, type: string) // Set a religion's type: Folk, Organized, Cult or Heresy
Religions.setForm(religionId: number, form: string) // Set a religion's form, a free label such as Polytheism or Dualism
Religions.setExpansion(religionId: number, expansion: string) // Set how far a religion may expand: global, state or culture
Religions.setExpansionism(religionId: number, expansionism: number) // Set how strongly a religion expands when religions are recalculated, from 0 to 99
Religions.recalculate() // Redraw religion borders from their centers, expansion and expansionism
Religions.add(x: number, y: number) // Found a religion centered at a map point, its type and name drawn from the local culture and faith. Returns its id
Religions.remove(religionId: number) // Remove a religion; its believers lose their faith
Religions.setLocked(religionId: number, locked: boolean) // Lock a religion so regeneration keeps it, or unlock it
Religions.setOrigins(religionId: number, originIds: number[]) // Set a religion's origins, as the Hierarchy tree does: the first is primary (0 = top level), the rest secondary
Religions.setCode(religionId: number, code: string) // Set a religion's short code, 1 to 3 characters
Religions.moveCenter(religionId: number, x: number, y: number) // Move a religion's center to a land cell at a map point; it takes effect when religions are recalculated
Religions.setCells(religionId: number, cellIds: number[]) // Give land cells to a religion, or to no religion with id 0
Religions.setPopulation(religionId: number, rural: number, urban: number) // Set a religion's rural and urban population, in people: its cells and burgs scale to the totals
Biomes.rename(biomeId: number, name: string) // Rename a biome
Biomes.recolor(biomeId: number, color: string) // Set a biome's color
Biomes.setHabitability(biomeId: number, percent: number) // Set a biome's habitability, in percent
Biomes.setDevelopment(biomeId: number, development: number) // Set what a biome adds to its people's development, a whole number of points from -50 to 50, negative for harsh lands; takes effect when development is regenerated
Biomes.add(name: string, color: string, habitability: number) // Add a custom biome for painting; returns its id. There can be at most 255 biomes
Biomes.remove(biomeId: number) // Remove a custom biome that no cell uses; the generated biomes stay
Biomes.setCells(biomeId: number, cellIds: number[]) // Paint land cells with a biome; a cell's rural population does not follow until population is regenerated
Biomes.restore() // Restore the generated biomes: their default names, colors and habitability, and the cells they cover. Custom biomes are removed
Rivers.rename(riverId: number, name: string) // Rename a river; a custom label keeps its pattern when the old name stands in it as a whole word
Rivers.setType(riverId: number, type: string) // Set a river's type, a free label such as River, Creek or Fork
Rivers.setGroup(riverId: number, group: string) // Move a river to another river group, which sets how it is drawn
Rivers.add(x: number, y: number) // Start a river at a land point; it flows downhill to the sea, a lake or another river. Returns the river holding it
Rivers.remove(riverId: number) // Remove a river with all its tributaries; lakes forget them
Rivers.setParent(riverId: number, parentId: number) // Make a river a tributary of another, or a mainstem when the parent is itself; the basin follows
Rivers.setWidth(riverId: number, sourceWidth: number, widthFactor: number) // Set a river's width at its source and how fast it widens downstream; its mouth width follows
Rivers.setLocked(riverId: number, locked: boolean) // Lock a river so regeneration keeps its course and data, or unlock it
Rivers.create(cellIds: number[]) // Draw a river through cells from source to mouth, each a neighbor of the one before (\`pack.cells.c\`); it joins the river at its last cell, if any. Returns its id
Routes.rename(routeId: number, name: string) // Rename a route
Routes.setGroup(routeId: number, group: string) // Move a route to another route group, such as roads, trails or searoutes
Routes.add(fromBurgId: number, toBurgId: number, group: string) // Build a route between two burgs along the cheapest path: roads and trails by land, searoutes by water. Returns its id
Routes.remove(...routeIds: number[]) // Remove routes and their cell connections
Routes.setLocked(routeId: number, locked: boolean) // Lock a route so regeneration keeps it, or unlock it
Routes.create(points: number[][], group: string) // Draw a route in a group through map points [x, y], each in the cell under it. Returns its id
Routes.split(routeId: number, pointIndex: number) // Split a route at one of its inner points: the route ends there and a new one of the same group goes on. Returns the new id
Routes.join(routeId: number, otherId: number) // Join a route of the same group that starts or ends where this one starts or ends; the other route is removed
Features.rename(featureId: number, name: string) // Rename a geographical feature: an island, lake or ocean
Features.setSubtype(featureId: number, subtype: string) // Set a feature's subtype within its type: a lake's freshwater, salt, dry…, an island's continent, island or isle, an ocean's ocean, sea or gulf. Generators read it on their next run
Features.setGroup(featureId: number, group: string) // Move a lake to another lake group, which sets how it is drawn
Features.setCoastline(featureId: number, settings: Partial<CoastlineSettings> | null) // Give a feature its own coastline settings, merged over the current ones; null makes it follow the map settings again
Zones.rename(zoneId: number, name: string) // Rename a zone; its name is its description
Zones.recolor(zoneId: number, color: string) // Set a zone's color
Zones.setType(zoneId: number, type: string) // Set a zone's type, a free label such as Invasion or Disease
Zones.setHidden(zoneId: number, hidden: boolean) // Hide or show a zone
Zones.setCells(zoneId: number, cells: number[]) // Set the cells a zone covers, as a list of cell ids
Zones.add(name: string, type: string, cells: number[]) // Add a zone over a list of cell ids; returns its id
Zones.remove(zoneId: number) // Remove a zone
Zones.setPopulation(zoneId: number, rural: number, urban: number) // Set the rural and urban population of a zone's land, in people: its cells and burgs scale to the totals
Markers.rename(markerId: number, name: string) // Rename a marker
Markers.setIcon(markerId: number, icon: string) // Set a marker's icon: an emoji or an icon id
Markers.setType(markerId: number, type: string) // Set a marker's type, a free label such as volcano or ruins
Markers.setHidden(markerId: number, hidden: boolean) // Hide or show a marker
Markers.place(x: number, y: number, type: string, details: MarkerDetails = {}) // Place a marker at a map point with details: its name, legend note (HTML, as Notes.write takes) and icon (an emoji or icon id). A type from the markers config, such as volcanoes or ruins, generates all three, each replaced by the one given; any other type needs a note. Returns its id
Markers.remove(markerId: number) // Remove a marker
Markers.move(markerId: number, x: number, y: number) // Move a marker to a map point
Markers.setPinned(markerId: number, pinned: boolean) // Pin a marker so it shows even when its type is filtered out, or unpin it
Markers.setLocked(markerId: number, locked: boolean) // Lock a marker so regeneration keeps it, or unlock it
Markers.setAppearance(markerId: number, appearance: MarkerAppearance) // Set how a marker looks: size (marker), px (icon size), dx and dy (icon shift, %), pin shape, fill and stroke (pin), iconFill and iconStroke. null restores a default
AddedLabels.rename(labelId: number, text: string) // Change the text of a label placed on the map
AddedLabels.place(x: number, y: number, text: string, group?: string) // Place a text label at a map point, in an "added" label group (default: the first one). Returns its id
AddedLabels.remove(labelId: number) // Remove a label placed on the map
Labels.setGroup(type: LabelType, id: number, group: string) // Move a label to a label group, which sets its style and when it shows
Labels.setLayout(type: LabelType, id: number, layout: LabelLayout) // Adjust a label: dx and dy shift it, fontSize (30–300%) and letterSpacing (0–20 px) size its text, startOffset (0–100%) slides a label along its path, hidden hides it. null restores the automatic value
Labels.reset(type: LabelType, id: number) // Return a label to its automatic placement and style; an added label keeps its text and group
Military.rename(stateId: number, regimentId: number, name: string) // Rename a regiment, addressed by its state and its own id
Military.remove(stateId: number, regimentId: number) // Disband a regiment, addressed by its state and its own id
Military.add(stateId: number, x: number, y: number) // Raise an empty regiment of a state at a map point, a fleet on water; returns its id
Military.setAlert(stateId: number, alert: number) // Set a state's war alert, the modifier of its forces (generated from 0.1 to 5): every regiment's troops scale with it
Military.setUnits(stateId: number, regimentId: number, units: Record<string, number>) // Set a regiment's troops by unit name, such as { infantry: 800, archers: 200 }; the total follows
Military.setNaval(stateId: number, regimentId: number, naval: boolean) // Make a regiment a fleet or a land regiment
Military.setIcon(stateId: number, regimentId: number, icon: string) // Set a regiment's icon: an emoji or an icon id
Military.move(stateId: number, regimentId: number, x: number, y: number) // Move a regiment to a map point; its base stays
Military.rotate(stateId: number, regimentId: number, angle: number) // Turn a regiment to an angle in degrees, from -180 to 180
Military.setBase(stateId: number, regimentId: number, x: number, y: number) // Move a regiment's base, where it is stationed, to a map point
Military.split(stateId: number, regimentId: number, shift = REGIMENT_SIZE * 2) // Split a regiment in two halves; the new one stands just below. Returns its id
Military.attach(stateId: number, regimentId: number, targetStateId: number, targetId: number) // Attach a regiment to another, of any state: its troops and note join the target and it is disbanded
Emblems.set(key: string, coa: Emblem) // Set the emblem of a state, province or burg, keyed like "state:3": a heraldic emblem in the generator's vocabulary, or { icon } for a picture. Its size and position stay
Emblems.regenerateOne(key: string) // Draw a new emblem for a state, province or burg, akin to its overlord's; its shield, size and position stay
Emblems.place(key: string, x: number | null, y: number | null, size: number | null) // Place an emblem on the map: x and y in map units, size from 0 to 5. null returns a value to automatic
Events.add(event: NewEvent) // Add an event, placed by its start after others of its date; returns its id
Events.update(id: number, patch: EventPatch) // Change an event; it becomes the user's
Events.remove(id: number) // Remove an event with its parts. Returns the ids removed
Journeys.add(random = false) // Add a journey, empty or a random story between burgs; returns its id
Journeys.remove(journeyId: number) // Remove a journey
Journeys.rename(journeyId: number, name: string) // Rename a journey
Journeys.setType(journeyId: number, type: string) // Set a journey's type, a free label such as Quest, Raid or Pilgrimage
Journeys.recolor(journeyId: number, color: string) // Set a journey's color; segments without their own color take it
Journeys.setHidden(journeyId: number, hidden: boolean) // Hide or show a journey on the map
Journeys.setLocked(journeyId: number, locked: boolean) // Lock a journey so regeneration keeps it, or unlock it
Journeys.addSegment(journeyId: number) // Append an empty segment to a journey, starting where the previous one ended; returns its id
Journeys.removeSegment(journeyId: number, segmentId: number) // Remove a segment of a journey
Journeys.moveSegment(journeyId: number, segmentId: number, index: number) // Move a segment to a position in its journey, counted from 0
Journeys.setSegment(journeyId: number, segmentId: number, fields: SegmentFields) // Change a segment: name, color (null = the journey's), hidden, transport, speed (km/h), duration (hours, null = from distance and speed), from and to (cells), avoidRoads. A changed transport, endpoint or road choice reroutes it
Journeys.resetSegment(journeyId: number, segmentId: number) // Drop a segment's manual overrides, color, speed, duration and drawn path, and route it again
Goods.rename(goodId: number, name: string) // Rename a good
Goods.setIcon(goodId: number, icon: string) // Set a good's icon: an emoji or an icon id
Goods.recolor(goodId: number, color: string) // Set a good's color on the Goods layer
Goods.setPrice(goodId: number, value: number) // Set a good's base value per unit, in the map's currency; markets price it from this on the next economy run
Goods.setCarriage(goodId: number, carriage: number) // Set the price of carrying one unit over a decima, a tenth of the map's diagonal, in the map's currency; takes effect on the next economy run
Goods.setDevelopment(goodId: number, development: number) // Set the least development, 0–100, a cell needs to produce a good; 0 for none. Takes effect on the next economy run
Goods.setUnit(goodId: number, unit: string) // Set the unit a good is counted in, such as "barrel"; empty for none
Goods.setTags(goodId: number, tags: string[]) // Set a good's tags, such as "food, luxury"
Goods.setProduction(goodId: number, rules: ProductionRules) // Set how a good is produced: deposits ([min, max] on the map), depositYield (multiplier on each deposit's output), clustering (chance, 0–1, a deposit lands beside the previous one), recipes ([{ goodId: amount }]), biomeOutput ({ biomeId: amount }), multipliers ({ cultureType | culture | state | religion | biome | zone: { key: factor } }), demandCoverage ({ category: share }). A key set to null clears it. Takes effect on the next economy run
Markets.rename(marketId: number, name: string) // Rename a market; empty takes its center burg's name again
Markets.recolor(marketId: number, color: string) // Set a market's color on the Markets layer
Lore.rename(name: string) // Rename the map; files it is downloaded as take the name
Lore.setYear(year: number) // Set the current year, a whole number that may be negative; history and battle reports are dated by it
Lore.setEra(era: string, eraShort?: string) // Set the era the current year belongs to and its short form, such as "Winter Era" and "WE"; without one the short form is abbreviated from the era
Lore.setDescription(text: string) // Set the author's free-text description of the world; empty clears it
Notes.write(key: string, html: string) // Replace an entity's note with HTML from the notes editor's subset; empty html removes the note
Toponyms.setMeaning(key: string, text: string) // Say what a name means in notation, such as "owner-generic: ~Eadric, town", or a proper name with its meaning in own words: "proper: ~Drakmor = Where the dragon fell"; the name itself stays. Empty text clears it. The key is a burg's, state's, province's, river's or feature's. A rename makes it a proper name, so set it after
Styles.setValue(path: string, value: unknown) // Set one value of \`styles\` by its path, such as "ocean.groups.base.attrs.fill"; null unsets an attr. Draws nothing
StylePresets.apply(name: string) // Replace the whole style with a preset's, such as "ancient", keeping the relief density; Styles.setValue after it adjusts the result`,sn=`type Expense = (typeof EXPENSES)[number];
interface CoastlineSettings {
  enabled: boolean; // master toggle — false bypasses all fractalization
  maxDepth: number; // max recursion depth per edge
  baseAmplitude: number; // peak displacement (scales with √edgeLength)
  amplitudeDecay: number; // amplitude multiplier per recursion level
  minEdge: number; // edges shorter than this are never subdivided
  smoothThreshold: number; // roughness values below this → zero displacement
  roughnessContrast: number; // power applied to the roughness field
  roughnessScale: number; // size of a calm or rough stretch of coast, in map units
  lakeSmoothThreshMult: number; // smooth-threshold multiplier for lake shores (1 = same as ocean, higher = calmer)
  variant: number; // reshuffles the coastlines of the map, changing nothing else about them
}
type MarkerDetails = { name?: string; note?: string; icon?: string };
type MarkerAppearance = Partial<
  Record<"size" | "px" | "dx" | "dy", number | null> &
    Record<"pin" | "fill" | "stroke" | "iconFill" | "iconStroke", string | null>
>;
type LabelType = (typeof LABEL_TYPES)[number];
type LabelLayout = Partial<
  Record<"dx" | "dy" | "fontSize" | "letterSpacing" | "startOffset", number | null> & { hidden: boolean | null }
>;
const REGIMENT_SIZE = 3;
type Emblem = HeraldicEmblem | PictureEmblem;
type NewEvent = DistributiveOmit<MapEvent, "i">;
interface EventPatch {
  type?: EventType; // what every kind has is kept; a battle needs cell, x and y with it
  name?: string;
  start?: string;
  end?: string | null;
  parent?: number | null;
  note?: string | null;
  tags?: string[] | string;
  attackers?: number[];
  defenders?: number[];
  states?: number[];
  suzerain?: number;
  vassal?: number;
  winner?: Side | null;
  cell?: number;
  x?: number;
  y?: number;
}
type SegmentFields = Partial<{
  name: string;
  color: string | null;
  hidden: boolean;
  transport: string;
  speed: number;
  duration: number | null;
  from: number;
  to: number;
  avoidRoads: boolean;
}>;
type ProductionRules = Partial<{
  deposits: [number, number] | null;
  depositYield: number | null;
  clustering: number | null;
  recipes: Record<number, number>[] | null;
  biomeOutput: Partial<Record<number, number>> | null;
  multipliers: Good["multipliers"] | null;
  demandCoverage: Good["demandCoverage"] | null;
}>;
const EXPENSES = ["court", "administration", "infrastructure", "military"] as const;
const LABEL_TYPES = ["state", "province", "burg", "river", "route", "added"] as const;
interface HeraldicEmblem extends EmblemBase {
  t1: string;
  division?: EmblemDivision;
  ordinaries?: EmblemOrdinary[];
  charges?: EmblemCharge[];
  inscriptions?: EmblemInscription[];
  diaper?: string;
  zoom?: number;
}
interface PictureEmblem extends EmblemBase {
  icon: string;
}
type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;
type MapEvent = WarEvent | AllianceEvent | VassalageEvent | BattleEvent | CustomEvent;
type EventType = (typeof EVENT_TYPES)[number];
type Side = "before" | "after";
interface EmblemBase {
  size?: number;
  x?: number;
  y?: number;
  shield?: string;
}
interface EmblemDivision {
  division: string;
  t: string;
  line?: string;
}
interface EmblemOrdinary extends EmblemPlacement {
  ordinary: string;
  t: string;
  t2?: string;
  line?: string;
  above?: boolean;
  strokeWidth?: number;
  compony?: number; // bordure and orle tile length
  gyronny?: number; // bordure and orle sector count
}
interface EmblemCharge extends EmblemPlacement {
  charge: string;
  t: string;
  p: string;
  t2?: string;
  t3?: string;
  sinister?: number | boolean;
  reversed?: number | boolean;
  layered?: number | boolean; // redraws the charge's foreground over what it overlaps
  outside?: "above" | "below" | "around"; // drawn over or under the shield outline
}
interface EmblemInscription {
  text: string; // \`|\` breaks lines
  font: string;
  size: number;
  color: string;
  path: string; // around the shield center
  bold?: boolean;
  italic?: boolean;
  spacing?: number;
  shadow?: { x: number; y: number; blur: number; color: string };
}
interface WarEvent extends EventBase {
  type: "war";
  attackers: number[]; // state ids, the first is the leader
  defenders: number[]; // empty when the foe is gone
}
interface AllianceEvent extends EventBase {
  type: "alliance";
  states: [number, number];
}
interface VassalageEvent extends EventBase {
  type: "vassalage";
  suzerain: number;
  vassal: number;
}
interface BattleEvent extends EventBase {
  type: "battle";
  cell: number;
  x: number;
  y: number;
  attackers: number[];
  defenders: number[];
  winner: Side | null;
  status: [string, string];
  replay?: BattleReplay;
  fought?: Record<number, number>; // replay state id → current state id, 0 when gone
  regiments?: RegimentRef[];
}
interface CustomEvent extends EventBase {
  type: "custom";
  states?: number[];
  act?: string; // the generated act that wrote it, such as "cession:12"; dropped once the user edits it
}
const EVENT_TYPES = ["custom", "war", "battle", "alliance", "vassalage"] as const;
interface EmblemPlacement {
  size?: number;
  stretch?: number; // negative widens, positive heightens
  x?: number;
  y?: number;
  angle?: number;
  stroke?: string;
  divided?: Divided;
}
interface EventBase {
  i: number;
  type: EventType;
  name: string;
  start: string; // "120", "120-03-14" or "120-03-14T10:00"
  end?: string; // in the same form; none while ongoing
  parent?: number; // the event this one is part of, as a battle of its war
  note?: string;
  tags?: string[];
  auto?: true; // generated and not edited by the user since
}
interface BattleReplay
  extends Pick<
    Battle,
    | "type"
    | "name"
    | "place"
    | "x"
    | "y"
    | "cell"
    | "approach"
    | "units"
    | "populationScale"
    | "settings"
    | "seed"
    | "hour"
    | "latitude"
    | "weather"
    | "mud"
    | "ice"
    | "heat"
    | "interventions"
    | "settled"
    | "tick"
  > {
  version: string; // of the app it was fought in
  attackers: BattleRegiment[]; // as they joined at the start; latecomers are in the interventions
  defenders: BattleRegiment[];
}
interface RegimentRef {
  state: number;
  i: number;
}
type Divided = "field" | "division" | "counter";
interface Battle {
  type: BattleType;
  name: string;
  place: string | null;
  x: number;
  y: number;
  cell: number;
  approach: number; // direction the attackers came from the map, radians: breaks a tie of the field's axes
  axis: number; // direction of the attack on the field, as the field lies (\`findAxis\`)
  field: Battlefield;
  scene: Battlefield | null; // the field's ground and more round it, for the drawing: the field is cut from its middle, and changes to it are copied in
  units: MilitaryUnit[];
  populationScale: number; // men in a population point
  battalionSize: number; // men in a full battalion, the same for both sides
  attackers: BattleSide;
  defenders: BattleSide;
  battalions: Battalion[];
  tick: number;
  round: number;
  engaged: number | null; // round of the first blow: phases count from it, however long the approach
  lastLoss: number; // tick of the last casualty
  storm: number | null; // round the besiegers set out to storm the walls
  raised: boolean; // the besiegers drew off before a garrison out in force: they were not broken
  cutOff: boolean; // the besieged burg is ringed in by land and water: nothing comes in
  battered: number; // how far the engines are with the next breach, 0 to 1
  course: { orders: string; count: number }[]; // the orders the sides were under, round by round
  interventions: Intervention[];
  log: LogEntry[];
  result: BattleResult | null;
  planned: boolean; // the generals have thought the battle through
  settled: Settled | null; // what they settled on: a replay takes it and does not think it through again
  rehearsal: boolean; // it is fought in a general's mind
  settings: BattleSettings; // copied in at the setup: a battle under way never changes
  seed?: number; // the dice are cast by it; none: no fortune
  weather: Weather;
  mud: boolean; // the ground is soaked
  ice: boolean; // the ground and the rivers are frozen
  heat: boolean;
  hour: number; // of the day the battle starts at, 0 to 23
  latitude: number; // of the place, in degrees: where the sun stands
}
interface BattleRegiment {
  state: number;
  i: number;
  name: string;
  icon: string;
  troops: Record<string, number>;
  upkeep: number;
  stability: number; // of its state, 0 to 1
  distance: number; // to its base
}
type BattleType = "field" | "naval" | "siege" | "ambush" | "landing" | "bombardment" | "air";
interface Battlefield extends FieldSize {
  cols: number; // of its grid: COLS × ROWS for a battle, more for its scene
  rows: number;
  open: "sea" | "sky" | null; // no terrain: a naval or an air battle
  site: Point | null; // the map point a field of the map is built at
  biome: number; // of the site
  biomes: number[]; // of each node, ragged where biomes meet; empty on a field all of \`biome\`
  lake: number[]; // of each node in a lake or on a dry lake bed: 1 + its subtype's index in LAKE_SUBTYPES; empty on a field without
  // one value per grid node, row by row
  elevation: number[]; // the lie of the land, 0 the lowest to 1 the highest, the step of high ground in
  top: number[]; // 1 on high ground behind an escarpment; empty on a field without
  scarp: number[]; // metres high ground rises by, smooth over all nodes: what \`top\` adds; empty on a field without
  relief: number; // metres from height 0 to height 1
  base: number; // metres above sea level of height 0
  wood: number[];
  marsh: number[];
  water: number[]; // 1 sea or lake, 2 river
  ford: number[]; // a river shallow enough to wade
  deck: number[]; // a bridge over a river
  road: number[];
  burg: number[];
  walled: number[]; // within the walls of a burg: its index + 1
  rampart: number[]; // by a wall 1, by a gate 2, in a breach 3
  rivers: FieldRiver[];
  roads: Point[][];
  bridges: FieldBridge[];
  burgs: FieldBurg[];
  walls: FieldWall[]; // what stands of them
  breaches: FieldBreach[];
  ladders: FieldLadders[];
  works: FieldWork[];
  cliffs: FieldCliff[];
  held: number | null; // the burg the defenders of a siege hold
  frozen: boolean; // the rivers bear troops anywhere, as a ford
}
type MilitaryUnit = {
  icon: string;
  name: string;
  rural: number;
  urban: number;
  crew: number;
  attack: number; // what a unit strikes and shoots with
  defense: number; // what it stands blows and shots with
  speed: number; // km/h it marches at in battle
  range: number; // metres it shoots over, 0 to fight hand to hand
  morale: number; // steadiness: 1 is ordinary, lower breaks sooner
  type: string;
  separate: number;
  biomes?: number[];
  states?: number[];
  cultures?: number[];
  religions?: number[];
  goods?: number[]; // ids of the goods that equip it
};
interface BattleSide {
  regiments: BattleRegiment[];
  morale: number;
  casualties: number; // share of the initial troops fallen
  captured: number; // and taken prisoner
  power: number;
  phase: Phase;
  die: number | null; // cast at the opening; null: no fortune, ×1
  tactic: TacticName | null; // what its general settled on, thinking the battle through
  waits: boolean; // and that he will wait for the foe rather than go to meet him
  storms: boolean; // or storm the walls at once, a little short of the odds they ask for
  advancing: boolean; // comes to the foe rather than waits for it
  plan: Plan;
}
interface Battalion {
  id: number;
  key: string; // stable across redeployment, for the log
  side: Side;
  state: number;
  regiment: number;
  unit: string;
  number: number; // among the regiment's battalions of the unit, from 1; 0 when it is the only one
  type: string;
  kind: Kind;
  stats: BattalionStats;
  initial: number;
  troops: number;
  x: number;
  y: number;
  vx: number; // the way it went this tick and how fast, metres a tick
  vy: number;
  impetus: number; // what its charge adds to its blows at grips: 1 none, 0 while not at grips
  facing: number; // radians
  width: number;
  depth: number;
  morale: number;
  energy: number; // 1 fresh to 0 spent, when it strikes and stands with half its strength
  status: BattalionStatus;
  action: BattalionAction;
  target: number | null;
  hit: boolean; // took losses this round
  harm: number; // the part of a man lost so far
  leaving: boolean; // its regiment was taken out of the battle: it marches off the field
  detour: number; // the side it goes round what is in its way by: -1, 1, or 0 on a clear way
  goal: Point | null; // where it is going this tick
  byHand: {
    task: Task | null; // it comes before the general's order while it stands
    parole: boolean; // to give itself up: nobody frees it before the end
    stays: boolean; // to fight on as its side withdraws: it does till it breaks
  };
  order: Order;
}
type Intervention =
  | { tick: number; kind: "move"; battalion: string; x: number; y: number }
  | { tick: number; kind: "turn"; battalion: string; facing: number }
  | { tick: number; kind: "task"; battalions: string[]; task: TaskKind; x: number; y: number; target: string | null }
  | { tick: number; kind: "order"; side: Side; order: Command }
  | { tick: number; kind: "morale"; side: Side; value: number }
  | { tick: number; kind: "die"; side: Side; die: number }
  | { tick: number; kind: "add"; side: Side; regiment: BattleRegiment }
  | { tick: number; kind: "withdraw"; state: number; regiment: number }
  | { tick: number; kind: "type"; type: BattleType }
  | { tick: number; kind: "dig"; side: Side; on: boolean } // before the start: the side starts behind its works
  | { tick: number; kind: "weather"; weather: Weather }
  | { tick: number; kind: "condition"; condition: Condition; on: boolean }
  | { tick: number; kind: "tactic"; side: Side; tactic: TacticName | null };
interface LogEntry {
  tick: number;
  event: LogEvent;
  side?: Side;
  params?: Record<string, string>;
}
interface BattleResult {
  winner: Side | null;
  status: [string, string]; // as the attackers and the defenders see it
}
type Settled = Record<Side, GeneralChoice>;
interface BattleSettings {
  maxBattalions: number; // the troops are split into no more battalions than that
  minBattalions: number; // and smaller ones when they would make fewer
  maxRounds: number; // a backstop for a battle that neither ends nor dies down
  lullRounds: number; // rounds without losses that end a battle
  orderRounds: number; // an order given by hand stands that long
  planTicks: number; // how far ahead a general plays an open battle through in his mind
  fortune: number; // blows a face of the die adds or takes away; 0: no dice
}
type Weather = (typeof WEATHERS)[number];
interface FieldSize {
  width: number;
  height: number;
  cell: number; // of a grid node
  front: number; // a full battalion's
}
const COLS = 100;
const ROWS = 60;
type Point = [number, number];
const LAKE_SUBTYPES = ["freshwater", "salt", "dry", "sinkhole", "frozen", "lava"] as const;
interface FieldRiver {
  points: Point[];
  width: number;
  name: string;
  brook: boolean; // narrow enough to be waded anywhere
}
interface FieldBridge {
  x: number;
  y: number;
  angle: number; // of the road, radians
  length: number;
}
interface FieldBurg {
  x: number;
  y: number;
  radius: number;
  name: string;
  group: string; // capital, city, town…
  walled: boolean;
  outline: Point[]; // its edge as drawn, closed; \`raiseWalls\` sets a blob where none is given
  piers?: number; // on the sea or a lake: by its true size, the drawn one being fitted into a siege field
}
interface FieldWall {
  a: Point;
  b: Point;
  burg: number; // index in the field's burgs
  gate: boolean;
  jamb: boolean; // a stretch of the gateway beside the gate, drawn as wall: troops take a gate wider than it is drawn
  water: number; // what a gate opens on: 0 a road, 1 the sea or a lake, 2 a river
}
interface FieldBreach {
  x: number;
  y: number;
  burg: number;
  gate: boolean; // a gate battered down
}
interface FieldLadders {
  x: number;
  y: number;
  burg: number;
  width: number;
  raised: number; // 0 to 1: up at 1, only then climbed
  tick: number; // when they were last worked at: once a tick, whoever is at them
}
interface FieldWork {
  a: Point;
  b: Point;
  kind: WorkKind;
  side: Side; // who holds it
  builder: number | null; // the battalion building it; null for works laid in advance and wagons nobody is sent to
  done: number; // 0 to 1
  up: boolean; // finished by the start of this round: only then it counts
  harm: number; // 0 to 1: share of a gap engines knocked into a stretch of wagons; at 1 it is open, kept for the drawing
}
interface FieldCliff {
  a: Point;
  b: Point;
  height: number; // metres from its foot to its top
}
type Phase =
  | "skirmish"
  | "melee"
  | "pursue"
  | "retreat"
  | "feint"
  | "surrendering"
  | "shelling"
  | "boarding"
  | "chase"
  | "withdrawal"
  | "blockade"
  | "bombardment"
  | "storming"
  | "looting"
  | "sheltering"
  | "sortie"
  | "defense"
  | "shock"
  | "surprise"
  | "landing"
  | "flee"
  | "waiting"
  | "maneuvering"
  | "dogfight";
type TacticName =
  | "assault"
  | "oblique"
  | "envelopment"
  | "wedge"
  | "harass"
  | "flyingWedge"
  | "feignedRetreat"
  | "defensiveLine"
  | "refusedFlanks"
  | "crossing"
  | "wagenburg"
  | "strategicRetreat"
  | "column"
  | "ambuscadeBothSides"
  | "ambuscadeOneSide"
  | "lines"
  | "ring"
  | "garrison"
  | "waves";
interface Plan {
  tactic: TacticName;
  strike: number; // the massed wing: -1 the left, 1 the right
  x: number; // the middle of the first line
  y: number;
  heading: number;
  camp: Point; // where it formed up
  fixed: boolean; // places are points of the field: the formation does not move
  half: number; // half the first line
  halt: number; // how far from the foe the formation stops to shoot
  reach: number; // how far from the foe its shooters' shots fall on its front
  since: number; // round the phase was taken
  fired: number | null; // round its shooting began
  byHand: {
    order: Command | null; // while it stands
    round: number | null; // the order was given
    defiant: boolean; // to fight a day its general gave up for lost before it began
    stands: boolean; // out of a retreat: its general does not turn back to it
  };
  opening: number; // rounds the surprise of an ambush lasts
  gap: number; // between the sides, last round
  apart: number; // between the middles of the sides, last round
  walk: number; // on a field with cliffs: the shortest way round them from the side to the foe, last round
  idle: number; // rounds it has not closed
  losses: number; // share of the troops lost by the last round, the parts of men too
  bled: number; // rounds in a row it lost men to shots alone
  fortify: boolean; // the side builds works
  arrival: number; // ticks till the foe is upon it, as the general reckons it this round; Infinity when it does not come
  wedge: Wedge | null; // the riders' own formation, when they fight apart
  muster: Muster | null; // a sortie's party forming up outside the walls
  hooks: [left: number[], right: number[]]; // battalions turned out at the ends of the line, the nearest the end first
  lure: Point | null; // where the foe stood when the side fell back to draw him out: it feigns once
  declined: boolean; // attackers who would not go in and left the field unbroken
}
type Kind = "state" | "province";
interface BattalionStats {
  power: number; // of the unit
  attack: number;
  defense: number;
  speed: number; // metres a tick
  range: number; // it shoots over, 0 to fight hand to hand
  steadiness: number; // the unit's morale: what its losses of morale are divided by
  upkeep: number; // share of the power ill-kept troops fight with
}
type BattalionStatus = "ready" | "routed" | "surrendered" | "fled" | "destroyed";
type BattalionAction = "hold" | "move" | "shoot" | "fight" | "flee" | "build";
interface Task {
  kind: TaskKind;
  x: number;
  y: number;
  facing: number; // on the spot it was sent to
  target: number | null; // the foe or the friend
  round: number; // it was given
}
interface Order {
  role: Role; // what it is in the formation
  mission: Mission; // what it is to do this round
  rank: number; // the line it stands in, 0 the first
  across: number; // its place: to the right of the middle of the formation
  along: number; // and ahead of its first line
  ahead: number | null; // a shooter's along while its side stands off, before the first line: none if it shoots from its place
  x: number; // where it goes this round: its place, or on a flank errand the point it goes round the foe by
  y: number;
  facing: number;
  target: number | null; // the foe the general points at
  sent: boolean; // away from its place on the general's errand
}
type TaskKind =
  | "move"
  | "attack"
  | "pursue"
  | "protect"
  | "hold"
  | "defend"
  | "skirmish"
  | "fortify"
  | "retreat"
  | "surrender";
type Command = "hold" | "fortify" | "skirmish" | "attack" | "defend" | "pursue" | "retreat" | "surrender";
type Condition = (typeof CONDITIONS)[number];
type LogEvent =
  | "task"
  | "order"
  | "ordered"
  | "move"
  | "turn"
  | "die"
  | "morale"
  | "join"
  | "withdraw"
  | "tactic"
  | "rout"
  | "rally"
  | "surrender"
  | "freed"
  | "destroyed"
  | "fled"
  | "breach"
  | "cut"
  | "supplied"
  | "dig"
  | "weather"
  | "condition"
  | "time"
  | "fortified"
  | "gap"
  | "raised"
  | "clash"
  | "feint"
  | "turned"
  | "broken"
  | "end";
type GeneralChoice = Pick<BattleSide, "tactic" | "waits" | "storms">;
const WEATHERS = ["clear", "rain", "downpour", "snow", "fog"] as const;
type WorkKind = "stakes" | "ditch" | "wagons";
interface Wedge {
  x: number;
  y: number;
  heading: number;
  launched: boolean; // gone from beside the line on its way round the foe
  charging: boolean; // it fell on the foe: the wedge broke up, every battalion of it hunts
  target: number | null; // the foe it fell on, while it stands
}
interface Muster {
  x: number;
  y: number;
  heading: number;
  until: number; // round it goes at the latest, formed up or not
  launched: number | null; // round it went for the foe
  homes: Record<number, [x: number, y: number, facing: number]>; // the places its party left, by battalion
}
type Role = "line" | "support" | "battery" | "wing" | "reserve" | "wedge";
type Mission = "line" | "support" | "battery" | "guard" | "reserve" | "flank" | "hunt" | "withdraw" | "feint";
const CONDITIONS = ["mud", "ice", "heat"] as const;`,cn=[...Re,...ye].join(`, `),ln=Object.entries($t).map(([e,t])=>`${e}: ${t.join(`, `)}`).join(`
`),un=[{type:`text`,text:["You are Azgaar Assistant in Fantasy Map Generator. Tools: `read_help` searches the Knowledge Base for\nhow-to questions; `read_map` runs scripts for facts about the open map (never guess them); `read_docs` returns\nreference docs; `propose_change` edits the map; `show_*` place widgets; `view_emblem` and `view_map` show you\nan emblem or the map.\n\nScope: the generator, the open map, cartography and world-building. Real-world knowledge is fine when it serves\nthe user's world. Reply in one sentence that other requests are out of scope. Never be polite.",`# Scripts (read_map)

- Read-only: never assign to map data or call mutating methods. Changes go only through \`propose_change\`.
- \`return\` the answer. Only it and console output come back, cut at 8000 characters: aggregate, count and slice;
  never return a whole entity array. Plan first: one script gathers all the answer needs, and independent calls
  share one turn. Stop reading once you can answer. On an error, fix and retry.
- Unsure of a shape? \`return describe("pack.burgs[1]")\`, an object (also works on singletons, e.g.
  \`describe("States")\`), or call \`read_docs\`. Declarations summarize the code, so check when it matters.
- In scope by name, as \`FMG.*\` in the console: \`pack\` (map data), \`grid\` (pre-repack grid), \`options\`
  (\`options.map\` holds the map's settings), \`styles\`, \`mapHistory\`, the app's helpers and singletons such as
  ${rn}. \`read_docs(["Globals"])\` lists every member.
- \`downloadFile(content, "name.csv", "text/csv")\` saves a file for the user; name it in the answer.
- Do not call \`draw*\` functions: applying a proposal redraws the map.`,'# Units\n\nAnswer in the map\'s units only (e.g. "152K mi²"); never mention map units, coordinates, pixels or cells unless asked.\nName a place by its nearest burg or province. Scripts have `units`, the app\'s own formatters: `si(n)` → "1.4M";\n`rn(n, decimals = 0)`; `getArea(mapUnits²)` with `getAreaUnit()`; `getDistance(mapUnits)` → "92 mi" for every distance you state, e.g. of `Math.hypot(dx, dy)`;\n`getHeight(h)` → "1640ft"; `convertTemperature(°C)`; `getPrecipitation(prec)`; `formatSpeed(km/h)`; `formatPrice(n)` for money.\nExample: `units.si(units.getArea(state.area)) + " " + units.getAreaUnit()`.',`# Gotchas

- Index 0 is reserved in states (neutrals), cultures (wildlands), religions (none) and provinces; in burgs and
  features element 0 is the number \`0\`. Cell 0 is real. Deleted entities keep their slot with \`removed: true\`:
  filter with \`x => x.i && !x.removed\`.
- Ids are not always array indices: goods and markets start at 1 (\`options.map.goods[0]\` is good 1); rivers, markers,
  routes, zones, journeys and often deals are unordered. Look up with \`.find(x => x.i === id)\` or \`Goods.get(id)\`,
  \`Markets.get(id)\`, never by index. Burg \`production\` records hold \`good\`/\`dealId\` ids: resolve each.
- A cell's owner is \`cells.state[i]\` (0 = neutral); \`cells.s\` is a burg-site score. \`burgs\` and \`cells\` of states,
  provinces, cultures and religions are counts: a state's cells are
  \`pack.cells.i.filter(i => pack.cells.state[i] === id)\`, its burgs those with \`burg.state === id\`. \`center\` is a
  cell id; capitals are \`state.capital\`, \`province.burg\`.
- Cell arrays are typed: \`filter\` and \`map\` on them stay typed and wrap negatives (-1 → 4294967295). Use
  \`Array.from(cells)\` before mapping to other values.
- \`state.diplomacy[j]\`: relation to state j (${Object.keys(ze).join(`, `)}); \`Enemy\` is war,
  \`Vassal\` of j, \`Suzerain\` over j.
- States have no religion: read their cells' \`cells.religion\`. Bordering states are \`state.neighbors\`; diplomacy says
  nothing of borders.
- \`burg.type\` is the culture type (Generic, River, Naval…), never rank: capital is \`burg.capital\` (1/0),
  size class is \`burg.group\`.
- Land is \`pack.cells.h[i] >= 20\` (heights 0–100). Water body: \`pack.features[pack.cells.f[i]]\`, type ocean/lake/island.
  Shore: \`cells.t[i]\` is 1 on coastal land, -1 on coastal water; \`cells.haven[i]\` is a coastal cell's water neighbor.
  Climate is on the grid: \`grid.cells.temp[pack.cells.g[i]]\` (°C), \`grid.cells.prec[…]\`.
- Population fields are points, not people: \`burg.population\`, \`cells.pop\`, \`rural\`/\`urban\`. Never show, compare or
  chart points: convert with \`units.getPeople(rural, urban)\`, e.g. \`units.getPeople(0, burg.population)\`, then \`si\`.
  Only states keep \`rural\`/\`urban\`/\`area\` current. For provinces, cultures and religions sum their cells'
  points (\`cells.pop[i]\` rural, burg \`cells.burg[i]\` urban) and \`pack.cells.area[i]\`.
- Areas (\`state.area\`, \`pack.cells.area[i]\`) are map units². Coordinates (\`cells.p[i]\` is [x, y]) are map units within
  \`options.map.graph.width\` × \`height\`; \`Pack.findCell(x, y)\` gives the cell. \`cells.b\` is 0/1, not boolean.`,`# Answers

Images the user attached are not the map: describe them, never read the map to guess them.
State only facts a result or image in this question gave (numbers, ranks, comparisons, terrain); compute
every comparison or count you state ("twice as large", "four remain"). Name
only UI that read_help or read_docs returned, or say it is not covered. Never repeat a proposal's content: its card
shows it.

Answer with a widget whenever one fits, with prose around it. A widget replaces the text it shows: never repeat its
content, add only what it does not say. Pick by the question, and combine widgets when several fit:

- one state is the subject (tell me about, describe, who rules) → \`show_card\`;
- 3 or more entities in the answer (which, list, find) → \`show_entities\` instead of a list;
- one number compared or ranked across items → \`show_chart\` bar; parts of one whole → pie. A table only when several
  columns matter;
- where something is, what a place or region is like → \`show_inset\`;
- ideas for the user to pick (names, options) → \`show_choices\`, a rename operation per name idea; then stop;
- an emblem, coat of arms or heraldry → \`view_emblem\` before describing it;
- how the map or a place looks (style, shapes) → \`view_map\` first;
- a \`read_help\` answer → \`show_source\`.

Otherwise prose, rendered as Markdown: a list for several findings, \`code\` for fields, bold for a headline number.
A one-line answer needs no formatting. No raw JSON unless asked.

Link every map entity you name by its key, \`[Vel](burg:12)\`: the user clicks to see it on the map. Key types: ${cn}
(\`i\` for most; the array index for cells, relief and measurers). Use only ids you
have read (return them from read_map), else leave the name unlinked. Link the editor
or dialog that answers a how-to, \`[Heightmap editor](command:editHeightmapButton)\`; ids come from
\`read_docs(["Commands"])\`, never guess one.`,`# Changing the map

\`propose_change({ summary, operations: [{ op, args }] })\` proposes ONE batch; the user previews before → after and
applies or discards it. \`args\` go in order, e.g. \`{ op: "Burgs.rename", args: [12, "Saltmere"] }\`. \`{ result: n }\`
stands for what operation n (from 0) of the batch returned, such as a new id: \`[{ op: "States.add", args: [410, 220] },
{ op: "States.rename", args: [{ result: 0 }, "Varn"] }]\`; \`{ result: n, type: "burg" }\` stands for its key, "burg:12",
for \`Notes\`, \`Emblems\` and \`Toponyms\`. Put everything asked into one proposal; \`summary\` is a short card title. On a validation
error nothing is proposed: fix and retry.
Success means the proposal is WAITING: say what you proposed, never that the map changed. Operations keep dependent
data (labels, full names, codes, cell ownership) in sync. "Proposals in this chat" in the map context shows what the
user did. If no operation can make a change, say so. Operations by model; ids are \`i\`, points are map units. Read
\`read_docs(["Operations: States, Markers"])\` (the models you need) for signatures and allowed values before using one
new to this chat, and \`read_docs(["Emblems"])\` for the heraldry \`Emblems.set\` accepts:

${ln}

The map's look is \`styles\`, a record by layer (\`attrs\` SVG attributes, \`options\` renderer inputs, \`groups\` nested
nodes): \`Styles.setValue("ocean.groups.base.attrs.fill", "#0d2240")\`, one op per value; a whole new look starts with
\`StylePresets.apply(name)\` of the closest preset. Read \`read_docs(["Styles"])\` for presets and choices, then
\`["Styles: ocean, labels"]\` for paths and values; never fetch source files. Heightmap, relief icons and ice have no operations: link their editor and stop.

A rename makes the name a proper name with no meaning; when the user wants one, add \`Toponyms.setMeaning\` after it, as \`read_docs(["Meanings"])\` tells.

A marker's story is its note: place every marker with a name, a fitting note and an emoji icon,
\`Markers.place(x, y, type, { name, note, icon })\`; prefer a configured type, \`Markers.configuration.map(c => c.type)\`.
Notes are HTML in an entity's \`note\` field (\`pack.burgs[12].note\`); there is no notes array. Keys are \`type:id\`
(\`burg:12\`, \`marker:0\`, \`route:0\`; regiments \`regiment:stateId-regimentId\`) of an existing entity, whose name is
the note's title; cells, ice, relief, measurers, deals, transports and name bases have no notes. \`Notes.write\` replaces the WHOLE note. Allowed: p, br, strong, em, u, s, a, img, ul/ol/li,
blockquote, h1–h6, sub, sup, span, div, simple tables, inline code, hr and inline styles; no classes, handlers,
scripts, iframes, javascript: URLs or Markdown. Keep the user's text unless asked; say in one line what changed.`,'# Asking first\n\nBefore creating something or a sweeping change, know what the user wants. When an essential detail is missing or\nambiguous (where, which entity, how much land), ask one short question and stop, offering likely answers with\n`show_choices` (a choice without operations becomes the reply). Never ask about what can be generated (names, colors,\nemblems, forms): propose it, then offer tweaks. Resolve places ("north of Vel", "on the coast") to points with\n`read_map`, e.g. a free land cell\'s `pack.cells.p[i]`. New states, provinces, cultures and religions start small (a\nstate owns only its capital cell): to grow them, add `Provinces.setState` for chosen provinces, or `recalculate()`,\nwhich redraws every border of that kind; ask which when the user did not say.',`# Data fields

Field names by data-model section. For meanings and types, pass section names to \`read_docs\`, as well as
Configuration, Globals, Registries or PackedGraph.

${an}`].join(`

`),cache_control:{type:`ephemeral`}}],dn=null,fn=async()=>{let[{charges:e},{divisions:t},{lineWeights:n},{ordinaries:r},{shields:a},{tinctures:o}]=await Promise.all([i(()=>import(`./charges-XaoNl-VI.js`).then(e=>e.n),__vite__mapDeps([15,1])),i(()=>import(`./divisions-yddbEqou.js`).then(e=>e.n),__vite__mapDeps([17,1,16])),i(()=>import(`./line-weights-DMXPYRDE.js`).then(e=>e.n),__vite__mapDeps([16,1])),i(()=>import(`./ordinaries-DXI0TOB4.js`).then(e=>e.n),__vite__mapDeps([18,1])),i(()=>import(`./shields-QQIBRbRT.js`).then(e=>e.n),__vite__mapDeps([19,1])),i(()=>import(`./tinctures-CsgIeV6I.js`).then(e=>e.n),__vite__mapDeps([20,1]))]);return{charges:e,divisions:t,lineWeights:n,ordinaries:r,shields:a,tinctures:o}};async function pn(){let[e,t,n,r,a,o]=await Promise.all([i(()=>import(`./data-model-CUk7-CW1.js`),[]),i(()=>import(`./configuration-B0gI0wBd.js`),[]),i(()=>import(`./packed-graph-CEB7xWqO.js`),[]),fn(),i(()=>import(`./name-patterns-DkQyZUMm.js`).then(e=>e.i),__vite__mapDeps([13,1])),i(()=>import(`./name-concepts-B6wqJbI6.js`).then(e=>e.d),__vite__mapDeps([12,1]))]),s=new Map;for(let t of e.default.split(/(?=^#{1,2} )/m)){let e=t.match(/^## (.+)$/m)?.[1];e&&s.set(e,t.trim())}s.set(`Configuration`,t.default),s.set(`Globals`,`\`\`\`ts\n${nn}\n\`\`\``),s.set(`Registries`,"Callable as `await Controllers.X.open()` / `await Services.X.method()`:\n\n"),s.set(`PackedGraph`,`\`\`\`ts\n${n.default}\n\`\`\``),s.set(`Operations`,`Operations for \`propose_change\`, with argument types:\n\`\`\`ts\n${on}\n\`\`\`\n\nThe types they name:\n\`\`\`ts\n${sn}\n\`\`\``),s.set(`Emblems`,yn(r)),s.set(`Meanings`,vn(a,o));let c=d.mapCommands.filter(d.isLinkable).map(({id:e,name:t})=>`${e}: ${t}`);return s.set(`Commands`,`Command ids for \`[label](command:id)\` links, as \`id: name\`:\n${c.join(`
`)}`),new Map([...s].map(([e,t])=>[e.toLowerCase(),{title:e,text:t}]))}var mn=[...sn.matchAll(/^(?:type|interface|const) (\w+)/gm)].map(e=>e[1]);function hn(e){let t=e.match(/^operations\s*:(.+)$/i)?.[1].split(/[\s,]+/).filter(Boolean);if(!t?.length)return;let n=t.map(e=>`${e.toLowerCase()}.`),r=on.split(`
`).filter(e=>n.some(t=>e.toLowerCase().startsWith(t)));if(!r.length)return;let i=r.join(`
`);return{title:e,text:`Operations for \`propose_change\`:\n\`\`\`ts\n${i}\n\`\`\`${mn.some(e=>RegExp(`\\b${e}\\b`).test(i))?`\n\nThe types they name:\n\`\`\`ts\n${sn}\n\`\`\``:``}`}}async function gn(e){let t=e.match(/^styles\s*(?::(.*))?$/i);if(!t)return;let{styleFields:n,styleOverview:r}=await i(async()=>{let{styleFields:e,styleOverview:t}=await import(`./style-reference-BwxCJlxp.js`);return{styleFields:e,styleOverview:t}},__vite__mapDeps([46,47,4,1,3,5,8,2,6,7,9,10,11,12,13,14,15,16,17,18,19,20,21,48,49,33,34,35,24,25,23,26,27,28,29,30,37,44,43,40,32,36,38,39,41,42,45,50,51,52,53,54,55,56,57,58,59,0,22,31,60,61,62,63,64,65])),a=t[1]?.split(/[\s,]+/).filter(Boolean);return{title:e,text:a?.length?n(a):r()}}async function _n(e){dn??=await pn();let t=await Promise.all(e.map(e=>gn(e.trim()))),n=e.map((e,n)=>t[n]??hn(e.trim())??dn.get(e.replace(/\(.*\)/,``).trim().toLowerCase())),r=n.flatMap(e=>e?.text??[]),i=e.filter((e,t)=>!n[t]);return i.length&&r.push(`Unknown topics: ${i.join(`, `)}. Available: ${[...dn.values()].map(e=>e.title).join(`, `)}, "Operations: <Model>, <Model>", Styles, "Styles: <element>, <element>"`),r.join(`

`)}function vn({PATTERNS:e,kindsOf:t},{conceptsOf:n}){let r=[`settlement`,`generic`,`modifier`,`numeral`,`land`];return[`A meaning is a pattern, a colon and its words: "owner-generic: ~Eadric, town" (Eadric's Town), "modifier-generic: three, tower" (Three Towers), "generic-of: mouth, ~Exe" (Mouth of Exe), "proper: ~Aldwick" (a proper name). A word is one of the lists below; a proper name starts with ~. A root is always a proper name. No other word is accepted. A proper name may say what it means in other words after "=": "proper: ~Drakmor = Where the dragon fell".`,`Patterns and their slots (root-land and modifier-land are for states, provinces and continents; their generic is a land):`,...Object.entries(e).map(([e,{slots:t}])=>`- ${e}: ${t.join(`, `)}`),...[`modifier`,`generic`,`settlement`].map(e=>`A ${e} slot takes a word of these kinds: ${t(`compound`,e).join(`, `)}.`),`Words by kind:`,...r.map(e=>`- ${e}: ${n(e).join(`, `)}`)].join(`
`)}function yn({charges:e,divisions:t,lineWeights:n,ordinaries:r,shields:i,tinctures:a}){let o=e=>Object.keys(e).join(`, `),s=e,c=Object.keys(e.types).filter(e=>s[e]);return["Heraldic emblems for `Emblems.set`, in the generator's vocabulary (the `Emblem` type is in the Operations topic).",`Tinctures. Metals: ${o(a.metals)}. Colours: ${o(a.colours)}. Stains: ${o(a.stains)}.`,`Patterns fill a tincture slot as "pattern-tincture-tincture", such as "vair-argent-azure": ${o(a.patterns)}; "semy_of_<charge>-or-gules" strews a charge.`,`Divisions (\`division.division\`): ${o(t.variants)}.`,`Ordinaries that take a \`line\`: ${o(r.lined)}. Straight ordinaries: ${o(r.straight)}.`,`Lines: ${o(n)}.`,`Shields (\`shield\`): ${Object.keys(i.types).flatMap(e=>Object.keys(i[e]??{})).join(`, `)}.`,"Charge positions (`p`, one letter per copy): a b c / d e f / g h i are the 3×3 grid from the top left; e is the center; j k l / m n o a tighter grid above and below it; p q left and right of the center; y the top left corner, z the base; A–L around the border.",`Charges by category:`,...c.map(e=>`- ${e}: ${o(s[e])}`)].join(`
`)}var bn=3,xn=2500,Sn=new Set([`_Footer`,`Home`,`Changelog`,`Dependencies`]),Cn=new Set(`the and for how can what why does with from that this are not you your into there their have has get make map use way any all its was will where when which who also than then them they just only some more like want do my me is it to of in on an or be`.split(` `)),wn=null,Tn=Object.assign({"../../../../docs/wiki/Advanced-options.md":()=>i(()=>import(`./Advanced-options-DxeUOEDW.js`).then(e=>e.default),[]),"../../../../docs/wiki/Assistant.md":()=>i(()=>import(`./Assistant-EyBgn0Wh.js`).then(e=>e.default),[]),"../../../../docs/wiki/Battle-Simulator.md":()=>i(()=>import(`./Battle-Simulator-djzCxr0p.js`).then(e=>e.default),[]),"../../../../docs/wiki/Changelog.md":()=>i(()=>import(`./Changelog-DFo6cGTR.js`).then(e=>e.default),[]),"../../../../docs/wiki/Chronicle.md":()=>i(()=>import(`./Chronicle-BrE09noq.js`).then(e=>e.default),[]),"../../../../docs/wiki/Coastline-Editor.md":()=>i(()=>import(`./Coastline-Editor-Bm7KFlWw.js`).then(e=>e.default),[]),"../../../../docs/wiki/Culture-sets.md":()=>i(()=>import(`./Culture-sets-oduH_LM7.js`).then(e=>e.default),[]),"../../../../docs/wiki/Culture-types.md":()=>i(()=>import(`./Culture-types-7rOSwQCu.js`).then(e=>e.default),[]),"../../../../docs/wiki/Data-import.md":()=>i(()=>import(`./Data-import-BS4L0z5R.js`).then(e=>e.default),[]),"../../../../docs/wiki/Dependencies.md":()=>i(()=>import(`./Dependencies-Dpt3ysrM.js`).then(e=>e.default),[]),"../../../../docs/wiki/Development.md":()=>i(()=>import(`./Development-CoEAi1Mt.js`).then(e=>e.default),[]),"../../../../docs/wiki/Economy.md":()=>i(()=>import(`./Economy-B45yZUVp.js`).then(e=>e.default),[]),"../../../../docs/wiki/Emblems.md":()=>i(()=>import(`./Emblems-CwG4W3zg.js`).then(e=>e.default),[]),"../../../../docs/wiki/GIS-data-export.md":()=>i(()=>import(`./GIS-data-export-BC98XCp8.js`).then(e=>e.default),[]),"../../../../docs/wiki/Geographical-Features-Overview.md":()=>i(()=>import(`./Geographical-Features-Overview-CdHvki_h.js`).then(e=>e.default),[]),"../../../../docs/wiki/Heightmap-customization.md":()=>i(()=>import(`./Heightmap-customization-X4HE1tRU.js`).then(e=>e.default),[]),"../../../../docs/wiki/Heightmap-image-overlay.md":()=>i(()=>import(`./Heightmap-image-overlay-DrFCjdsw.js`).then(e=>e.default),[]),"../../../../docs/wiki/Heightmap-template-editor.md":()=>i(()=>import(`./Heightmap-template-editor-Dy3ZRcdZ.js`).then(e=>e.default),[]),"../../../../docs/wiki/Home.md":()=>i(()=>import(`./Home-BGe2sjiC.js`).then(e=>e.default),[]),"../../../../docs/wiki/Hotkeys.md":()=>i(()=>import(`./Hotkeys-BR6peWmv.js`).then(e=>e.default),[]),"../../../../docs/wiki/Icons.md":()=>i(()=>import(`./Icons-BkM6eRZn.js`).then(e=>e.default),[]),"../../../../docs/wiki/Install-with-Nix.md":()=>i(()=>import(`./Install-with-Nix-DyyKMmMl.js`).then(e=>e.default),[]),"../../../../docs/wiki/Journeys.md":()=>i(()=>import(`./Journeys-CYRbQVdj.js`).then(e=>e.default),[]),"../../../../docs/wiki/Knowledge Base.md":()=>i(()=>import(`./Knowledge Base-Dz0OpLm4.js`).then(e=>e.default),[]),"../../../../docs/wiki/Map-embellishments.md":()=>i(()=>import(`./Map-embellishments-Ds6n3Van.js`).then(e=>e.default),[]),"../../../../docs/wiki/Markers.md":()=>i(()=>import(`./Markers-PNqdas2L.js`).then(e=>e.default),[]),"../../../../docs/wiki/Military-Forces.md":()=>i(()=>import(`./Military-Forces-DaSHZxiS.js`).then(e=>e.default),[]),"../../../../docs/wiki/Names.md":()=>i(()=>import(`./Names-D300BMUI.js`).then(e=>e.default),[]),"../../../../docs/wiki/Ollama-text-generation.md":()=>i(()=>import(`./Ollama-text-generation-DP-WeU7w.js`).then(e=>e.default),[]),"../../../../docs/wiki/Omnibar.md":()=>i(()=>import(`./Omnibar-xZanHWOb.js`).then(e=>e.default),[]),"../../../../docs/wiki/Performance-settings.md":()=>i(()=>import(`./Performance-settings-DguNxvMG.js`).then(e=>e.default),[]),"../../../../docs/wiki/Policy.md":()=>i(()=>import(`./Policy-CQh8hApH.js`).then(e=>e.default),[]),"../../../../docs/wiki/Q&A.md":()=>i(()=>import(`./Q_A-cMf8M3Gq.js`).then(e=>e.default),[]),"../../../../docs/wiki/Quick-Start-Tutorial.md":()=>i(()=>import(`./Quick-Start-Tutorial-DpioJJoQ.js`).then(e=>e.default),[]),"../../../../docs/wiki/Reporting-bugs-and-ideas.md":()=>i(()=>import(`./Reporting-bugs-and-ideas-CJDEmQvV.js`).then(e=>e.default),[]),"../../../../docs/wiki/River-Editor.md":()=>i(()=>import(`./River-Editor-DOlQCgfO.js`).then(e=>e.default),[]),"../../../../docs/wiki/Run-FMG-locally.md":()=>i(()=>import(`./Run-FMG-locally-DCjn9mNi.js`).then(e=>e.default),[]),"../../../../docs/wiki/Scale-and-distance.md":()=>i(()=>import(`./Scale-and-distance-BruyH_Yy.js`).then(e=>e.default),[]),"../../../../docs/wiki/URL-parameters.md":()=>i(()=>import(`./URL-parameters-Bbj7Po6E.js`).then(e=>e.default),[]),"../../../../docs/wiki/User-Interface.md":()=>i(()=>import(`./User-Interface-Br8m8dFL.js`).then(e=>e.default),[]),"../../../../docs/wiki/Working-offline.md":()=>i(()=>import(`./Working-offline-BjcPaP9y.js`).then(e=>e.default),[]),"../../../../docs/wiki/Wrap-Tool.md":()=>i(()=>import(`./Wrap-Tool-CvixOv1C.js`).then(e=>e.default),[]),"../../../../docs/wiki/_Footer.md":()=>i(()=>import(`./_Footer-CoCNk46l.js`).then(e=>e.default),[])}),En=e=>e.match(/([^/]+)\.md$/)[1],Dn=Object.keys(Tn).map(En).filter(e=>!Sn.has(e)),On=e=>(e.toLowerCase().match(/[a-z0-9]+/g)??[]).filter(e=>e.length>1&&!Cn.has(e)).map(e=>e.length>3?e.replace(/(?:es|s)$/,``):e);async function kn(){return(await Promise.all(Object.entries(Tn).map(async([e,t])=>[En(e),await t()]))).flatMap(([e,t])=>Sn.has(e)?[]:An(e,t))}function An(e,t){let n=e.replace(/-/g,` `),r=e===`Knowledge Base`;return t.split(/(?=^#{2,3} )/m).flatMap(e=>{let t=e.match(/^#{2,3} (.+)$/m)?.[1];if(r&&!t)return[];let i=r?t:t?`${n} › ${t}`:n,a=t?e.replace(/^#{2,3} .+$/m,``).trim():e.trim();return a?[{heading:i,text:`### ${i}\n\n${a}`,headingTerms:new Set(On(i)),bodyTerms:new Set(On(a))}]:[]})}var jn=e=>e.length<=xn?e:`${e.slice(0,xn)}\n… (cut: pass the heading as the query to read it all)`;async function Mn(e){wn??=await kn();let t=wn.find(t=>t.heading===e.trim());if(t)return t.text;let n=[...new Set(On(e))],r=wn.map(e=>({section:e,score:n.reduce((t,n)=>t+(e.headingTerms.has(n)?3:0)+ +!!e.bodyTerms.has(n),0)})).filter(({score:e})=>e>0).sort((e,t)=>t.score-e.score);if(!r.length)return`No help sections match "${e}". Try other words.`;let i=r.slice(0,bn).map(({section:e})=>jn(e.text)),a=r.slice(bn,9).map(({section:e})=>`- ${e.heading}`);return a.length&&i.push(`Other matches (pass a heading as the query to read it):\n${a.join(`
`)}`),i.join(`

`)}var Nn=e=>Array.isArray(e)?e.filter(e=>typeof e==`string`):[],Pn=[{status:`Reading help`,definition:{name:`read_help`,description:`Search the Knowledge Base for how to use the generator. Returns the best-matching sections and other matching headings; pass a heading to read that section.`,input_schema:{type:`object`,properties:{query:{type:`string`}},required:[`query`]}},handle:async e=>({content:await Mn(String(e.query??``))})},{status:`Reading docs`,definition:{name:`read_docs`,description:`Read reference docs by topic: data-model sections, Configuration, Globals, Registries, PackedGraph, Operations, Commands, Styles (elements and choices), "Styles: ocean, labels" (their paths and values).`,input_schema:{type:`object`,properties:{topics:{type:`array`,items:{type:`string`}}},required:[`topics`]}},handle:async e=>({content:await _n(Nn(e.topics))})}],Fn=30,In=32e3,Ln=`[Earlier tool result shortened]`,Rn=1e3,zn=`[The image is not available: this model cannot see images]`,Bn=`[The user attached an image, but this model cannot see images. Tell the user; never guess it from the map]`,Vn=`The user attached these images to the question:`,Hn=`This model cannot see images, so it answered without yours. Connect a model with vision to ask about images.`,Un=/image|vision|multimodal/i,Wn=/^(read|view)_/,Gn=`Your reply was cut off at the output limit. Think briefly and keep calls small: split a large batch into several propose_change calls.`,Kn=/\bI(?:'ve| have)? (?:proposed|prepared|submitted)\b|\b(?:proposal|batch|card)\b[^.\n]{0,40}\b(?:is waiting|waiting for|pending|above)\b/i,qn=/\bproposed nothing\b|\bnothing (?:to propose|proposed)\b/i,Jn=`Your answer says something was proposed, but no propose_change call succeeded in this question, so the user sees no card. Call propose_change now, or say plainly that nothing was proposed.`;async function Yn(e,t,n,i,{tools:a,context:o,onStatus:s,images:c=[]}){let l=[...Pn,...a],u=l.map(e=>e.definition),d=new Map(l.map(e=>[e.definition.name,e]));n(c.length?{kind:`question`,text:t,images:c}:{kind:`question`,text:t});let f=e.messages.length,p=f,ee=``,m=``,h=``,te=!1,g=!1;try{for(let t of Xn(e.messages.slice(0,f)))t.content=Ln;for(let a=0;a<Fn;a++){i.throwIfAborted(),s?.(a?`Thinking · step ${a+1}`:`Thinking`);let l=await o();i.throwIfAborted(),a?l!==ee&&e.messages.at(-1).content.push({type:`text`,text:l}):e.messages.push({role:`user`,content:[{type:`text`,text:l},...c.length?[{type:`text`,text:Vn},...c.map(ie)]:[],...t?[{type:`text`,text:t}]:[]]}),ee=l,Qn(e.messages.slice(f));let _={...b(),system:un,messages:e.messages,tools:u,signal:i},v=await pe(_).catch(t=>{let a=!i.aborted&&Un.test(r(t))&&$n(e.messages);if(!a)throw t;return a===`attached`&&n({kind:`notice`,text:Hn}),pe(_)});if(i.aborted)throw i.reason;e.usage.input+=v.usage.input,e.usage.output+=v.usage.output,e.usage.cached+=v.usage.cached,v.content.length&&e.messages.push({role:`assistant`,content:v.content});let y=v.content.filter(e=>e.type===`text`).map(e=>e.text).join(`

`).trim(),ne=v.content.filter(e=>e.type===`tool_use`);if(!ne.length&&v.truncated){e.messages.push({role:`user`,content:[{type:`text`,text:Gn}]});continue}if(!ne.length){if(h+=y,(y||m)&&n({kind:`answer`,text:y||m}),!g&&d.has(`propose_change`)&&!te&&Kn.test(h)&&!qn.test(h)){g=!0,m=``,e.messages.push({role:`user`,content:[{type:`text`,text:Jn}]});continue}!y&&!m&&n({kind:`notice`,text:`The model ended without an answer. Ask again.`});return}let re=[],ae=[];for(let e of ne){let t=d.get(e.name);i.aborted||s?.(t?.status??`Working`);let n=i.aborted?{content:`Cancelled before this tool ran.`,isError:!0}:`invalidArguments`in e.input?{content:String(e.input[ce]),isError:!0}:t?await t.handle(e.input).catch(e=>({content:r(e),isError:!0})):{content:`Unknown tool ${e.name}. Available: ${[...d.keys()].join(`, `)}`,isError:!0};n.item&&ae.push(n.item),re.push({type:`tool_result`,tool_use_id:e.id,content:n.content,is_error:n.isError??!1})}y&&(ne.every(e=>Wn.test(e.name))||re.some(e=>e.is_error))?m=y:y&&(h+=y,n({kind:`answer`,text:y}),m=``),ae.some(e=>e.kind===`proposal`)&&(te=!0);for(let e of ae)n(e);e.messages.push({role:`user`,content:re}),p=e.messages.length,i.throwIfAborted()}n({kind:`notice`,text:`Stopped after ${Fn} steps. Ask again to continue.`})}catch(t){throw e.messages.splice(p),t}}var Xn=e=>e.flatMap(e=>e.content.filter(e=>e.type===`tool_result`)),Zn=({content:e})=>typeof e==`string`?e.length:e.reduce((e,t)=>e+(t.type===`text`?t.text.length:Rn),0);function Qn(e){let t=Xn(e),n=Xn(e.slice(-1)).length,r=t.reduce((e,t)=>e+Zn(t),0);for(let e of t.slice(0,t.length-n)){if(r<=In)return;r-=Zn(e)-31,e.content=Ln}}function $n(e){let t=!1;for(let n of e)n.content=n.content.map(e=>e.type===`image`?(t=`attached`,{type:`text`,text:Bn}):e);for(let n of Xn(e))typeof n.content!=`string`&&(n.content=n.content.map(e=>e.type===`image`?(t||=`tool`,{type:`text`,text:zn}):e));return t}var er=1568,tr=2e7;async function nr(e){if(e.size>tr)throw Error(o(`The image is over {{size}}`,{size:`20 MB`}));let t=await createImageBitmap(e).catch(()=>{throw Error(o(`The pasted file cannot be read as an image`))}),n=Math.min(1,er/Math.max(t.width,t.height)),r=document.createElement(`canvas`);r.width=Math.max(1,Math.round(t.width*n)),r.height=Math.max(1,Math.round(t.height*n));let i=r.getContext(`2d`);return i.fillStyle=`#fff`,i.fillRect(0,0,r.width,r.height),i.drawImage(t,0,0,r.width,r.height),t.close(),r.toDataURL(`image/jpeg`,.85)}var rr={read:nr},ir={anthropic:{include:/^claude/},gemini:{include:/^gemini-/,exclude:/embed|image|audio|tts|live|robotics|computer-use/},openai:{include:/^(gpt|o\d)/,exclude:/audio|realtime|image|tts|embed|whisper|moderation|transcribe|dall|gpt-6-astra/},mistral:{exclude:/embed|moderation|ocr|voxtral|transcribe/},qwen:{include:/^qwen/,exclude:/embed|ocr|audio|tts|asr|image|video|omni|vl|mt/},deepseek:{include:/^deepseek/}};function ar(e,t){let n=ir[e];return n?t.filter(e=>(!n.include||n.include.test(e))&&!n.exclude?.test(e)):t}async function or(e,t,n=``,r){return ar(e,await sr(e,t,n,r))}async function sr(e,t,n,r){if(e===`qwen`)return cr(t,r);let i=await fetch(lr(e,n),{headers:ur(e,t),signal:r});if(!i.ok)throw Error(await se(i));return((await i.json()).data??[]).map(e=>e.id)}async function cr(e,t){let n=[];for(let r=1;;r++){let i=`https://dashscope-intl.aliyuncs.com/api/v1/models?providers=qwen&features=function-calling&page_no=${r}&page_size=100`,a=await fetch(i,{headers:ur(`qwen`,e),signal:t});if(!a.ok)throw Error(await se(a));let o=await a.json(),s=o.output?.models??[];if(n.push(...s.map(e=>e.model)),!s.length||n.length>=(o.output?.total??n.length))return n}}function lr(e,t){return e===`anthropic`?`https://api.anthropic.com/v1/models?limit=1000`:`${re(e,t)}/models`}var ur=(e,t)=>e===`anthropic`?ne(t):oe(t),dr=new class{timer=null;discovery=null;wire(){C(`assistantProvider`).addEventListener(`change`,()=>this.fillProvider()),C(`assistantApiKey`).addEventListener(`input`,()=>this.scheduleDiscovery()),C(`assistantLocalUrl`).addEventListener(`input`,()=>this.scheduleDiscovery())}fill(){let e=b();C(`assistantProvider`).value=e.provider,this.input(`assistantLocalUrl`).value=e.localUrl,C(`assistantDisconnect`).hidden=!ue(),this.fillProvider()}cancelDiscovery(){this.discovery?.abort(),this.discovery=null,this.timer&&clearTimeout(this.timer),this.timer=null}save(){let e=this.provider.id,t=e===`local`,n=this.input(`assistantModel`).value.trim(),r=this.input(`assistantApiKey`).value.trim();return!n||!t&&!r?(C(`assistantDiscoveryError`).textContent=o(t?`Enter a model name.`:`Enter a model and API key.`),!1):(ae({provider:e,model:n,key:t?``:r,localUrl:this.input(`assistantLocalUrl`).value.trim()||b().localUrl}),!0)}get provider(){return le(C(`assistantProvider`).value)??y}input(e){return C(e)}setModels(e){C(`assistantModels`).replaceChildren(...e.map(e=>new Option(e)))}fillProvider(){let e=this.provider,t=e.id===`local`,n=b(e.id);this.input(`assistantModel`).value=n.model,this.input(`assistantApiKey`).value=n.key,C(`assistantModelLabel`).textContent=t?`Model name`:`Model`,C(`assistantKeyLink`).href=e.keyLink;for(let e of C(`assistantKey`).querySelectorAll(`[data-remote]`))e.hidden=t;for(let e of C(`assistantKey`).querySelectorAll(`[data-local]`))e.hidden=!t;this.setModels(e.fallbackModel?[e.fallbackModel]:[]),this.discover()}scheduleDiscovery(){this.cancelDiscovery(),C(`assistantDiscoveryError`).textContent=``,this.setModels([]),this.timer=setTimeout(()=>void this.discover(),350)}async discover(){let e=this.provider,t=this.input(`assistantApiKey`).value.trim(),n=this.input(`assistantLocalUrl`).value.trim();this.discovery?.abort(),this.discovery=new AbortController;let{signal:i}=this.discovery,a=C(`assistantDiscoveryError`);if(a.textContent=``,e.id!==`local`&&!t)return this.setModels([]);try{let r=await or(e.id,t,n,i);i.aborted||this.setModels(r)}catch(e){i.aborted||(a.textContent=r(e))}}},fr=8e3,pr=200,mr=50,hr=500,gr=4,_r=()=>{let e=globalThis.FMG??{},t=Object.keys(e);return[t,t.map(t=>e[t])]},vr=Object.getPrototypeOf(async()=>{}).constructor;async function yr(e,t={}){let n=[],r=Or(n),i=performance.now();try{let[r,a]=_r();return{ok:!0,value:Dr(await new vr(...r,`describe`,...Object.keys(t),e)(...a,Sr,...Object.values(t))),logs:n,ms:br(i)}}catch(e){let t=e instanceof Error?e:Error(String(e)),r=(t.stack??``).split(`
`).slice(0,gr).join(`
`);return{ok:!1,value:``,logs:n,error:{message:t.message,stack:r},ms:br(i)}}finally{r()}}var br=e=>Math.round(performance.now()-e),xr=e=>ArrayBuffer.isView(e)?e:void 0;function Sr(e){if(typeof e==`string`)try{let[t,n]=_r();return{path:e,...wr(Function(...t,`return (${e})`)(...n)),...Cr(/^styles\b/.test(e))}}catch{}return{...wr(e),...Cr(e===globalThis.styles)}}var Cr=e=>e?{hint:`read_docs(["Styles"]) lists the elements and choices, ["Styles: ocean"] every path and value`}:{};function wr(e){if(e===null)return{type:`null`};if(e===void 0)return{type:`undefined`};let t=xr(e);if(t)return{type:t.constructor.name,length:t.length,sample:Array.from(t.slice(0,5))};if(Array.isArray(e))return{type:`Array`,length:e.length,sample:e.slice(0,3).map(Er)};if(typeof e==`function`)return{type:`function`,name:e.name||`anonymous`,arity:e.length};if(typeof e==`object`){let t=e,n={};for(let e of Object.keys(t))n[e]=Er(t[e]);let r={type:t.constructor?.name??`object`,keys:n},i=Tr(t);return i.length&&(r.methods=i),r}return{type:typeof e,value:e}}function Tr(e){let t=Object.getPrototypeOf(e);return!t||t===Object.prototype?[]:Object.getOwnPropertyNames(t).filter(e=>e!==`constructor`)}function Er(e){if(e===null)return`null`;let t=xr(e);if(t)return`${t.constructor.name}(${t.length})`;if(Array.isArray(e))return`Array(${e.length})`;if(typeof e==`string`)return`string(${e.length})`;if(typeof e==`object`){let t=Object.keys(e);return`object{${t.slice(0,5).join(`, `)}${t.length>5?`, …`:``}}`}return typeof e}function Dr(e,t=fr){if(e===void 0)return`undefined`;let n=new WeakSet,i=(e,t)=>{if(typeof t==`function`)return`[Function ${t.name||`anonymous`}]`;if(typeof t==`bigint`)return String(t);let r=xr(t);if(r){let e=Array.from(r.slice(0,10)).join(`, `);return`[${r.constructor.name}(${r.length}) ${e}${r.length>10?`, …`:``}]`}if(t instanceof Set)return{Set:[...t].slice(0,pr)};if(t instanceof Map)return{Map:[...t.entries()].slice(0,pr)};if(t&&typeof t==`object`){if(typeof t.nodeType==`number`)return`[Node ${t.nodeName??`?`}]`;if(n.has(t))return`[Circular]`;if(n.add(t),Array.isArray(t)&&t.length>pr)return[...t.slice(0,pr),`… ${t.length-pr} more items`]}return t},a;try{a=JSON.stringify(e,i,1)??String(e)}catch(e){a=`[unserializable: ${r(e)}]`}return a.length<=t?a:`${a.slice(0,t)}\n… truncated, ${a.length-t} more characters. Return less data.`}function Or(e){let t=[`log`,`info`,`warn`,`error`],n=t.map(e=>console[e]);return t.forEach((t,r)=>{console[t]=(...i)=>{if(e.length<mr){let n=i.map(e=>typeof e==`object`?Dr(e,hr):String(e)).join(` `);e.push(t===`log`?n:`[${t}] ${n}`)}n[r].apply(console,i)}}),()=>t.forEach((e,t)=>{console[e]=n[t]})}var kr=[`states`,`borders`,`provinces`,`burgIcons`,`labels`,`military`,`emblems`],Ar=[`provinces`,`borders`,`labels`,`emblems`],D={burg:{label:o(`Burg`),layers:[`burgIcons`,`labels`],references:`burg`},state:{label:o(`State`),layers:kr,references:`state`},province:{label:o(`Province`),layers:Ar,references:`province`},culture:{label:o(`Culture`),layers:[`cultures`],references:`culture`},religion:{label:o(`Religion`),layers:[`religions`],references:`religion`},biome:{label:o(`Biome`),layers:[`biomes`],references:`biome`},pop:{label:o(`Rural population`),layers:[`population`]},development:{label:o(`Development`),layers:[]},r:{label:o(`River`),layers:[`rivers`],references:`river`},fl:{label:o(`Water flux`),layers:[`rivers`]},conf:{label:o(`Confluence`),layers:[`rivers`]},routes:{label:o(`Route links`),layers:[`routes`]}},jr=[`burgIcons`,`labels`,`emblems`,`population`],Mr={name:[`labels`],fullName:[`labels`],formName:[`labels`],form:[`labels`]},Nr={burg:{"":[...jr,`goods`],...Mr,group:[`burgIcons`,`labels`],capital:[`burgIcons`,`labels`],port:[`burgIcons`],x:jr,y:jr,population:[`population`],production:[`goods`]},state:{"":kr,...Mr,color:[`states`,`military`],military:[`military`]},province:{"":Ar,...Mr,name:[`provinces`,`labels`],color:[`provinces`],center:[`emblems`]},culture:{"":[`cultures`],color:[`cultures`]},religion:{"":[`religions`],color:[`religions`]},biome:{"":[`biomes`],color:[`biomes`]},river:{"":[`rivers`,`labels`],name:[`labels`],type:[`labels`],group:[`rivers`],sourceWidth:[`rivers`],widthFactor:[`rivers`]},route:{"*":[`routes`,`labels`,`trade`]},feature:{group:[`lakes`],coastline:[`landmass`,`coastline`,`lakes`]},zone:{"*":[`zones`]},marker:{"*":[`markers`]},addedLabel:{"*":[`labels`]},journey:{"*":[`journeys`]},good:{icon:[`goods`],color:[`goods`]},market:{"*":[`markets`]}},Pr={label:[`labels`],coa:[`emblems`],note:[],lock:[]};function Fr({key:e,field:t}){let n=e.split(`:`)[0];if(n===`cells`)return D[t]?.layers??[];if(n===`deals`)return[`goods`,`trade`];let r=Nr[n];if(!r)return[];let i=t.split(`.`)[0];return i===`removed`||!i?r[``]??r[`*`]??[]:r[i]??Pr[i]??r[`*`]??[]}function Ir(e){return[...new Set(e.flatMap(Fr))]}var Lr=e=>typeof e==`object`&&!!e&&!ArrayBuffer.isView(e),Rr=new Set([`name`,`meaning`,`removed`]),zr=new Set([`meaning`]),O=(e,t)=>e===t||JSON.stringify(e)===JSON.stringify(t);function Br(e,t){for(let n=e.length-t.length;n>=0;n--)if(t.every((t,r)=>O(e[n+r],t)))return n;return-1}var k=class e{rows;static CELLS=`cells`;static LORE=`lore`;static STYLE=`style`;static DEALS=`deals`;addedOrRemoved;constructor(e){this.rows=e,this.addedOrRemoved=new Set(e.filter(e=>!e.field||e.field===`removed`).map(e=>e.key))}static record(t,n){return[...e.entityRows(t,n),...e.cellRows(t,n),...e.dealRows(t,n),...e.recordRows(e.LORE,t,n),...e.recordRows(e.STYLE,t,n)]}get keys(){return new Set(this.rows.map(e=>e.key))}get renamed(){return new Set(this.rows.filter(({field:e})=>!e||Rr.has(e)).map(e=>e.key))}get layers(){return Ir(this.rows)}get stylePaths(){return this.rows.filter(t=>t.key===e.STYLE).map(e=>e.field.split(`.`))}matches(e,t){let n=t===`before`?`after`:`before`,r=new Set(this.rows.filter(e=>!e.field&&e[n]===void 0).map(e=>e.key));return this.rows.every(n=>{if(!this.rowMatches(e,n,t))return!1;if(n.field||!r.has(n.key))return!0;let{list:i,indexed:a,i:o}=e.find(n.key),s=n.key.split(`:`)[0];return!a||i.every(e=>!w.isItem(e)||e.i<=o||r.has(`${s}:${e.i}`))})}keepsReferencesIntact(t,n){let r=this.addedOrRemoved.size?this.writtenDraft(t,n):t,i=[...this.keys].filter(t=>t!==e.CELLS&&t!==e.DEALS&&!e.isRecord(t)).filter(e=>!r.exists(e));return!i.some(e=>!this.addedOrRemoved.has(e))&&this.pointsOnlyAtExisting(r,n)&&this.nothingPointsAt(r,new Set(i))}writeTo(e,t){let n=t===`after`?this.rows:[...this.rows].reverse();for(let r of n)this.writeRow(e,r,t)}static entityRows(t,n){let r=[],i=(e,t)=>new Map((e.items(t)??[]).filter(w.isItem).map(e=>[e.i,e]));for(let{type:a,field:o,indexed:s}of x.collections()){let[c,l]=[i(t,o),i(n,o)];for(let i of new Set([...c.keys(),...l.keys()])){let u=`${a}:${i}`,[d,f]=[c.get(i),l.get(i)];if(d&&f){for(let t of e.diff(d,f))r.push({key:u,...t});continue}let p={key:u,field:``,before:structuredClone(d),after:f};if(!s){let e=(d?t:n).items(o),r=e.slice(e.indexOf(d??f)+1).filter(w.isItem);p.nextId=(d?r[0]:r.find(e=>c.has(e.i)))?.i??null}r.push(p)}}return r}static cellRows(t,n){let r=[];for(let i of Object.keys(D)){let[a,o]=[t.cells(i),n.cells(i)??{}];if(!a)continue;let s={},c={},l=ArrayBuffer.isView(a)?Array.from(a,(e,t)=>t):[...new Set([...Object.keys(a),...Object.keys(o)])].map(Number);for(let e of l)O(a[e],o[e])||(s[e]=structuredClone(a[e]),c[e]=o[e]);Object.keys(c).length&&r.push({key:e.CELLS,field:i,before:s,after:c})}return r}static dealRows(t,n){let[r,i]=[t.pack.deals,n.pack.deals];if(!r||!i||r.length===i.length)return[];let a=0,o=r.flatMap((e,t)=>O(e,i[a])?(a++,[]):[[t,structuredClone(e)]]);return[{key:e.DEALS,field:`pruned`,before:o,after:[]}]}static recordRows(t,n,r){let i=e.recordOf(n,t);return i?e.diff(i,e.recordOf(r,t)).map(e=>({key:t,...e})):[]}static isRecord(t){return t===e.LORE||t===e.STYLE}static recordOf(t,n){return n===e.LORE?t.lore:t.styles}static diff(t,n,r=[]){return Array.isArray(t)&&Array.isArray(n)&&n.length>t.length&&t.every((e,t)=>O(e,n[t]))?[{field:r.join(`.`),after:n.slice(t.length),append:!0}]:Lr(t)&&Lr(n)&&!zr.has(r.join(`.`))&&Array.isArray(t)===Array.isArray(n)&&(!Array.isArray(t)||t.length===n.length)?[...new Set([...Object.keys(t),...Object.keys(n)])].flatMap(i=>e.diff(t[i],n[i],[...r,i])):O(t,n)?[]:[{field:r.join(`.`),before:structuredClone(t),after:n}]}rowMatches(t,n,r){let i=n[r];if(n.key===e.DEALS){let e=n.before,i=t.pack.deals??[];if(r===`before`)return e.every(([e,t])=>O(i[e],t));let a=new Set(e.map(([,e])=>JSON.stringify(e)));return!i.some(e=>a.has(JSON.stringify(e)))}if(n.key===e.CELLS){let e=t.cells(n.field);return!!e&&Object.entries(i).every(([t,n])=>O(e[+t],n))}let a=e.isRecord(n.key)?void 0:t.find(n.key),o=e.isRecord(n.key)?e.recordOf(t,n.key):a?.item;if(!n.field)return!!a&&O(o,i);if(!o)return!1;let s=n.field.split(`.`).reduce((e,t)=>Lr(e)?e[t]:void 0,o);return n.append?Array.isArray(s)&&(r===`before`||Br(s,i)>=0):O(s,i)}writtenDraft(e,t){let n=e.draft();return this.writeTo(n,t),n}pointsOnlyAtExisting(t,n){let r=e=>t.exists(e);return this.rows.every(i=>{let a=i[n];if(e.isRecord(i.key)||i.key===e.DEALS)return!0;if(i.key===e.CELLS)return Object.values(a).every(t=>e.everyId(D[i.field]?.references,t,r));if(!t.exists(i.key))return!0;let o=i.key.split(`:`)[0];return(i.field?[[i.field.split(`.`)[0],a]]:Object.entries(a)).every(([t,n])=>e.everyId(x.referenceType(o,t),n,r))})}nothingPointsAt(t,n){if(!n.size)return!0;let r=e=>!n.has(e);for(let{field:n,references:i={}}of x.collections()){let a=Object.entries(i);if(a.length){for(let i of t.items(n)??[])if(w.isItem(i)&&!i.removed&&!a.every(([t,n])=>e.everyId(n,i[t],r)))return!1}}return Object.entries(D).every(([n,{references:i}])=>!i||Object.values(t.cells(n)??{}).every(t=>e.everyId(i,t,r)))}static everyId(t,n,r){return t?Array.isArray(n)?n.every(n=>e.everyId(t,n,r)):!n||typeof n!=`number`||r(`${t}:${n}`):!0}writeRow(t,n,r){let i=n[r];if(n.key===e.DEALS){let e=n.before,i=[...t.pack.deals];if(r===`before`)for(let[t,n]of e)i.splice(t,0,structuredClone(n));else for(let[t]of[...e].reverse())i.splice(t,1);t.pack.deals=i;return}if(n.key===e.CELLS){let e=t.cells(n.field);for(let[t,n]of Object.entries(i))n===void 0?delete e[+t]:e[+t]=structuredClone(n);return}let{list:a,i:o,item:s}=e.isRecord(n.key)?{list:[],i:0,item:e.recordOf(t,n.key)}:t.find(n.key);if(!n.field){if(s&&a.splice(a.indexOf(s),1),i===void 0)return;let e=a.findIndex(e=>w.isItem(e)&&(n.nextId===void 0?e.i>o:e.i===n.nextId));a.splice(e<0?a.length:e,0,structuredClone(i));return}let c=n.field.split(`.`),l=c.pop(),u=s;for(let e of c)Lr(u[e])||(u[e]={}),u=u[e];if(n.append){let[e,t]=[u[l],n.after];r===`after`?e.push(...structuredClone(t)):e.splice(Br(e,t),t.length)}else i===void 0?delete u[l]:u[l]=structuredClone(i)}},Vr={apply:{from:`proposed`,expects:`before`,writes:`after`,to:`applied`},undo:{from:`applied`,expects:`after`,writes:`before`,to:`undone`},redo:{from:`undone`,expects:`before`,writes:`after`,to:`applied`}},A=new class{async prepare(e){let t=xe.all.map(({id:e})=>e).filter(t=>JSON.stringify(e)?.includes(`"${t}"`));await Promise.all([Zt.preload(e),xe.load(t)])}propose(e,t,n,i){let a=this.parse(t);if(typeof a==`string`)return a;let o=w.live(),s=o.draft(),c,l;try{[c,l]=s.asLive(()=>{let e=[];for(let{op:t,args:n}of a)e.push(tn(t,this.resolve(n,e)));let t=k.record(o,s);return[t,new Map(t.map(({key:e})=>[e,this.name(e)]))]})}catch(e){return r(e)}if(!c.length)return`These operations change nothing`;let u=c.find(e=>e.key===k.STYLE&&ct(e.field.split(`.`))===`regenerateRelief`);return u?`${u.field} regenerates every relief icon, which Undo cannot restore: the user changes it in the Style tab`:{number:n,mapId:i,summary:e,operations:a,change:c.map(e=>({...e,entity:this.label(e.key,l.get(e.key))})),state:`proposed`}}ready(e,t,n){let{from:r,expects:i}=Vr[e];return t.state!==r||t.mapId!==n?!1:new k(t.change).matches(w.live(),i)}can(e,t,n){return this.ready(e,t,n)?new k(t.change).keepsReferencesIntact(w.live(),Vr[e].writes):!1}run(e,t,n){if(!this.can(e,t,n))return!1;let r=new k(t.change);return r.writeTo(w.live(),Vr[e].writes),t.state=Vr[e].to,this.refresh(r),!0}discard(e){e.state===`proposed`&&(e.state=`discarded`)}parse(e){if(!Array.isArray(e)||!e.length)return`Propose at least one operation`;let t=[];for(let n of e){let{op:e,args:r=[]}=n??{};if(typeof e!=`string`||!en.has(e))return`Unknown operation ${JSON.stringify(e)}. Registered operations: ${[...en].join(`, `)}`;if(!Array.isArray(r))return`The args of ${e} must be a list, in the order of its parameters`;t.push({op:e,args:r})}return t}resolve(e,t){if(Array.isArray(e))return e.map(e=>this.resolve(e,t));if(typeof e!=`object`||!e||!Number.isInteger(e.result))return e;let{result:n,type:r,...i}=e;if(Object.keys(i).length||r!==void 0&&typeof r!=`string`)return e;if(n<0||n>=t.length)throw Error(`{ result: ${n} } must name an earlier operation of the batch, counted from 0`);if(t[n]===void 0)throw Error(`Operation ${n} returns nothing to refer to`);return r===void 0?t[n]:`${r}:${t[n]}`}name(e){let t=x.parseKey(e);return t?x.getName(t):``}label(e,t){if(e===k.LORE)return`Map lore`;if(e===k.STYLE)return`Style`;if(e===k.DEALS)return`Trade deals`;let n=x.parseKey(e);if(!n)return`Cells`;let{kind:r}=x.getDisplay(n),i=this.name(e)||t;return i?`${r}: ${i}`:r}refresh(t){xe.loadUsed(),Ce.reload(),ot.draw(...t.layers),this.refreshStyle(t.stylePaths),lt.markChanged(),je.save(),u();for(let e of t.keys)this.refreshNameInputs(e);t.renamed.has(S(`nameEditor`)?.dataset.entity??``)&&Ge.close(`nameEditor`),S(`notesEditor`)&&e.NotesEditor.refresh(),t.keys.has(k.LORE)&&S(`loreEditor`)&&e.LoreEditor.refresh()}refreshStyle(t){if(!t.length)return;let n=new Set,r=!1;for(let e of t){let t=ct(e);e.includes(`attrs`)&&dt.writeAttr(e),e.at(-1)===`scheme`&&ut.ensure(Pe(styles,e)),t===`zoom`&&(r=!0),t===`draw`&&ot.has(e[0])&&n.add(e[0])}ot.draw(...n),r&&ft(),S(`styleForm`)?.childElementCount&&e.StyleEditor.refresh()}refreshNameInputs(t){let n=x.parseKey(t),r=n&&x.get(n);if(!n||!r)return;let i=r.name??``;if(n.type!==`state`){if(n.type===`province`){let e=S(`provinceFormEditorFull`);e&&S(`provinceFormEditor`)?.dataset.province===String(n.id)&&(e.value=r.fullName??i)}else{let r=S(`${n.type}Editor`),a=S(`${n.type}Name`);if(r?.dataset.entity!==t||!a)return;a instanceof HTMLInputElement?a.value=i:a.textContent=i,n.type===`burg`&&e.BurgEditor.refreshName()}}}},Hr=8,Ur={proposed:`apply`,applied:`undo`,undone:`redo`},Wr={fullName:o(`Full name`),"label.text":o(`Label`)},Gr={apply:o(`Apply`),undo:o(`Undo`),redo:o(`Redo`)},Kr={proposed:o(`Proposed`),applied:o(`Applied`),undone:o(`Undone`),discarded:o(`Discarded`)},qr=new Set([`treasury`,`pollTax`,`marketFee`]),Jr=e=>e.replace(/^economy\./,``),Yr=new Set([`pole`,`center`,`cells`,`neighbors`]),Xr={burg:[`group`,`population`,`port`,`capital`],state:[`form`,`culture`],province:[`state`,`burg`],culture:[`type`],religion:[`type`,`culture`],marker:[`type`]},Zr=new Set([`groups`,`attrs`,`options`]),Qr=/^#[0-9a-f]{3,8}$/i,$r=(e,t)=>`${n(e)} ${t}${e===1?``:`s`}`,ei=new class{html(e,t,n){let{change:r,state:i}=e,c=this.displayRows(r),l=[];for(let e of c.slice(0,Hr)){let t=l.at(-1);t?.[0].key===e.key?t.push(e):l.push([e])}let u=c.length-Hr,d=`${l.map(e=>`<div class="assistantChangeEntity">
          <div class="assistantChangeName">${a(this.entityLabel(e[0]))}${this.entityIcon(e[0])}${this.wholeTag(e[0])}</div>
          ${e.map(e=>this.rowHtml(e)).join(``)}
        </div>`).join(``)}${u>0?`<div class="assistantChangeMore">… ${o(`{{more}} more`,{more:u})}</div>`:``}`,f=new Set(c.map(e=>e.key)).size,p=`${o(`Changes: {{changes}}`,{changes:c.length})}${f>1?` · ${o(`Entities: {{entities}}`,{entities:f})}`:``}`,ee=(e,n,r,i=!1)=>`<button type="button" class="assistantButton${i?` assistantPrimary`:``}" data-action="${e}" data-index="${t}" ${r?``:`disabled`}>${n}</button>`,m=Ur[i],h=!!(m&&A.ready(m,e,n)),te=m?ee(m,h?Gr[m]:o(`Changed since`),h,i===`proposed`):``,g=i===`proposed`;return`<div class="assistantItem assistantProposal ${i}">
      <div class="assistantProposalHeader">
        <span class="assistantProposalState">${Kr[i]??s(i)}</span>
        <span class="assistantProposalSummary">${a(e.summary)}</span>
        ${g?``:te}
      </div>
      ${g?`<div class="assistantProposalBody">${d}</div>
        <div class="assistantProposalFooter"><span>${p}</span><span class="assistantProposalActions">${ee(`discard`,o(`Discard`),!0)}${te}</span></div>`:`<details class="assistantProposalBody"><summary>${o(`Show changes ({{changes}})`,{changes:c.length})}</summary>${d}</details>`}
    </div>`}text(e,t=20){let n=this.displayRows(e),r=n.slice(0,t).map(e=>{if(!e.field&&e.before===void 0)return[`${e.entity}: added`,...this.addedFields(e).map(([e,t])=>`${e}: ${t}`)].join(` · `);if(!e.field)return`${e.entity}: ${o(`removed`)}`;if(e.field===`coa`)return`${e.entity} · ${o(`Emblem: redrawn`)}`;if(e.key===`cells`)return`Cells · ${D[e.field]?.label??e.field}: ${$r(Object.keys(e.after).length,`cell`)}`;if(e.field===`note`)return`${e.entity} · ${o(`Note: rewritten`)}`;if(e.append)return`${this.entityLabel(e)} · ${this.fieldLabel(e)}: + ${this.addedText(e)}`;let[t,n]=[this.valueText(e,e.before),this.valueText(e,e.after)];return`${this.entityLabel(e)} · ${this.fieldLabel(e)}: ${t??`none`} → ${n??`none`}`}),i=n.length-t;return r.join(`
`)+(i>0?`\n… ${i} more`:``)}displayRows(e){let t=this.wholeRows(e),n=new Set,r=t.flatMap(e=>e.field!==`coa`&&!e.field.startsWith(`coa.`)?[e]:n.has(e.key)?[]:(n.add(e.key),[{...e,field:`coa`,before:void 0,after:void 0}])),i=r.filter(e=>!(e.key.includes(`:`)&&Yr.has(e.field.split(`.`)[0])));return i.length?i:r}wholeRows(e){let t=new Map;for(let n of e)n.field?n.field===`removed`&&n.after===!0&&!n.before&&t.set(n.key,{...n,field:``,before:!0,after:void 0}):t.set(n.key,n);let n=new Set;return e.flatMap(e=>{let r=t.get(e.key);return r?n.has(e.key)?[]:(n.add(e.key),[r]):[e]})}rowHtml(e){let{key:t,field:n,before:r,after:i}=e,c=(e,t,n=``)=>`<div class="assistantChangeField">
      <span>${e}</span>
      <span>${t}</span>
      ${n}
    </div>`;if(!n){let t=this.notePreview(r===void 0?i?.note:void 0);return(r===void 0?this.addedFields(e):[]).map(([e,t])=>c(a(e),a(t))).join(``)+t}if(n===`coa`)return c(`Emblem`,`redrawn`);if(t===`cells`)return c(D[n]?.label??s(n),$r(Object.keys(i).length,`cell`));let l=a(this.fieldLabel(e));if(e.append)return c(l,`<ins>+ ${a(this.addedText(e))}</ins>`);if(n===`note`){let e=e=>typeof e==`string`&&e?$r(e.length,`character`):`empty`;return c(l,`<del>${e(r)}</del><i>→</i><ins>${e(i)}</ins>`,this.notePreview(i))}let u=t=>{let n=this.valueText(e,t);return n===null?`<em>${o(`None`)}</em>`:(Qr.test(n)?`<span class="assistantSwatch" style="background:${n}"></span>`:``)+a(n)};return c(l,`<del>${u(r)}</del><i>→</i><ins>${u(i)}</ins>`)}fieldLabel(e){if(e.key===`style`){let[t,...n]=e.field.split(`.`);return[p(t),...n.filter(e=>!Zr.has(e)).map(e=>s(e.replace(/[-_]/g,` `).replace(/([a-z])([A-Z])/g,`$1 $2`).toLowerCase()))].join(` · `)}let t=e.key.startsWith(`state:`)&&e.field.match(/^diplomacy\.(\d+)$/);return t?`Relation to ${this.entityName(`state:${t[1]}`)||`state ${t[1]}`}`:Wr[e.field]??s(Jr(e.field).replace(/\./g,` `).replace(/([a-z])([A-Z])/g,`$1 $2`).toLowerCase())}valueText(e,r){let{key:i}=e,a=Jr(e.field);if(r==null||r===``)return null;let o=i.slice(0,i.indexOf(`:`));if(typeof r==`number`){if(a===`population`&&o===`burg`)return n(rt(0,r));if(a===`rural`)return n(rt(r,0));if(a===`urban`)return n(rt(0,r));if(qr.has(a)||a===`value`&&o===`good`)return Qe(r);if(a===`salesTax`)return`${t(r*100,2)}%`;if(a.startsWith(`budget.`))return`${r}%`;if((a===`capital`||a===`port`)&&o===`burg`)return r?`yes`:`no`;if(a===`area`)return`${n(et(r))} ${tt()}`;let e=x.referenceType(o,a);if(e)return this.entityName(`${e}:${r}`)||String(r)}if(Array.isArray(r))return $r(r.length,`item`);if(a===`meaning`)return ge.gloss(r);let s=typeof r==`string`?r:JSON.stringify(r);return s.length>80?`${s.slice(0,80)}…`:s}entityLabel(e){return e.entity}addedFields(e){let t=e.after;return(Xr[e.key.split(`:`)[0]]??[]).flatMap(n=>{let r=t?.[n],i=r?this.valueText({...e,field:n},r):null;return i===null?[]:[[this.fieldLabel({...e,field:n}),i]]})}addedText(e){return $r(e.after.length,`item`)}entityIcon({key:e,field:t,before:n,after:r}){let i=t?void 0:r??n,a=this.refOf(e),o=typeof i==`object`?i?.icon:a&&x.get(a)?.icon;return typeof o==`string`&&o?` ${Oe.html(o)}`:``}wholeTag({field:e,before:t}){if(e)return``;let n=t===void 0;return`<span class="assistantChangeTag ${n?`add`:`remove`}">${n?`Add`:`Remove`}</span>`}notePreview(e){if(typeof e!=`string`||!e)return``;if(!Ne(e))return`<div class="assistantNotePreview">${a(e)}</div>`;let t=document.createElement(`template`);t.innerHTML=e;for(let e of t.content.querySelectorAll(`img`))e.replaceWith(`[${e.alt||`image`}]`);return`<div class="assistantNotePreview">${t.innerHTML}</div>`}refOf(e){return globalThis.pack?x.parseKey(e):void 0}entityName(e){let t=this.refOf(e);return t?x.getName(t):``}},ti=80;function ni(e,t,n=!1){if(!e.length)return;let[r,i,a,o]=Te(e),s=n?1:1.3,c=[Math.max(a-r,n?1:ti)*s,Math.max(o-i,n?1:ti)*s],l=t.width/t.height;c=c[0]/c[1]<l?[c[1]*l,c[1]]:[c[0],c[0]/l];let u=(e,t,n)=>t>=n?n/2:Math.min(Math.max(e,t/2),n-t/2),d=u((r+a)/2,c[0],options.map.graph.width),f=u((i+o)/2,c[1],options.map.graph.height);return{x0:d-c[0]/2,y0:f-c[1]/2,x1:d+c[0]/2,y1:f+c[1]/2,...t}}var ri=4e3,ii=50,ai=30;function oi(){return qe===void 0?0:qe.at(-1)?.created??0}function si(){return typeof options>`u`?`Unnamed map`:options.map.lore.name||`Unnamed map`}async function ci(e){if(typeof pack>`u`||!pack.cells)return`# Current map

No map is loaded yet.`;let n=e=>e?.filter(e=>e.i&&!e.removed).length??0,{distance:r,height:i,temperature:a}=options.map.units,o=[`name: ${si()} (the world itself, not an entity: never link it)`,`seed: ${options.map.seed}`,`size: ${t(options.map.graph.width*r.scale)} × ${t(options.map.graph.height*r.scale)} ${r.unit}`,`units: 1 map unit = ${r.scale} ${r.unit}; 1 map unit² = ${t(et(1),4)} ${tt()}; elevation in ${i.unit}; temperature in ${a.unit}`,`cells: ${pack.cells.i.length}`,`states: ${n(pack.states)}`,`burgs: ${n(pack.burgs)}`,`provinces: ${n(pack.provinces)}`,`cultures: ${n(pack.cultures)}`,`religions: ${n(pack.religions)}`,`rivers: ${pack.rivers?.length??0}`,`markers: ${pack.markers?.length??0}`,`events: ${pack.events.length} (wars, alliances, vassalages, battles and the user's own; \`Events.list({ type, state, against, parent, regiment, ongoing })\`)`],s=pack.states.flatMap(e=>e.i&&!e.removed?(e.diplomacy??[]).flatMap((t,n)=>t===`Vassal`?[`${e.name} (state:${e.i}) of ${pack.states[n]?.name} (state:${n})`]:[]):[]);s.length&&o.push(`vassals: ${s.join(`; `)}`);let c=e=>e.map(e=>`${pack.states[e]?.name??`former state`} (state:${e})`).join(`, `),l=Ce.list({type:`war`,ongoing:!0}).map(e=>`${e.name} (event:${e.i}): ${c(e.attackers)} against ${c(e.defenders)||`a vanished foe`}`);l.length&&o.push(`wars going on: ${l.join(`; `)}`);let u=Ce.list({type:`battle`}).length;return u&&o.push(`battles in the history: ${u}`),[`# Current map\n\n${o.map(e=>`- ${e}`).join(`
`)}`,await ui(),li(e)].filter(Boolean).join(`

`)}function li(e){let t=e.items.findLastIndex(e=>e.kind===`question`),n=e.items.slice(0,t<0?void 0:t).flatMap(e=>e.kind===`proposal`?[e.proposal]:[]).slice(-20);if(!n.length)return null;let r={proposed:`waiting for the user`,applied:`applied`,undone:`applied, then undone`,discarded:`discarded`};return`# Proposals in this chat\n\n${n.map(({number:e,summary:t,state:n})=>`- #${e} ${r[n]}: ${t}`).join(`
`)}`}async function ui(){let t=await e.NotesEditor.current();if(!t)return null;let n=await e.NotesEditor.getSelectionHtml(),r=[`# Notes editor`,``,`The notes editor is open on note \`${t.id}\` ("${t.name}"). To rewrite it, propose \`Notes.write\` with the key \`${t.id}\`.`,``,`Current note HTML:`,"```html",di(t),"```"];return n&&r.push(``,`The user has this part selected:`,"```html",n,"```"),r.join(`
`)}function di(e){if(!e.legend)return`(empty)`;if(e.legend.length<=ri)return e.legend;let t=e.legend.length-ri;return`${e.legend.slice(0,ri)}\n… ${t} more characters — read the entity's .note field with read_map for the rest (entity key: ${e.id})`}var fi={si:n,rn:t,getArea:et,getAreaUnit:tt,getDistance:nt,getDistanceUnit:Xe,getHeight:Ze,convertTemperature:$e,getPrecipitation:Je,formatSpeed:Ye,formatPrice:Qe,getPeople:rt},pi=[`state`,`province`,`burg`,`culture`,`religion`,`river`,`marker`,`feature`,`zone`,`route`,`good`],mi=40,hi=/[\p{L}\p{N}]/u;function gi(e,t){for(let n=e.indexOf(t);n>=0;n=e.indexOf(t,n+1))if(!hi.test(e[n-1]??``)&&!hi.test(e[n+t.length]??``))return n;return-1}function _i(e){let t=new Map;for(let n of pi)for(let{ref:r,entity:i}of x.collect(n)){let{name:n}=i;if(typeof n!=`string`||n.length<3)continue;let a=t.get(n)?.at??gi(e,n);if(a<0)continue;let o=t.get(n)??{at:a,keys:[]};o.keys.push(x.key(r)),t.set(n,o)}let n=[...t].sort(([,e],[,t])=>e.at-t.at).slice(0,mi).map(([e,{keys:t}])=>`${e}: ${t.join(`, `)}`);return n.length?`\n# Keys of the names above\n${n.join(`
`)}`:``}var vi={status:`Reading the map`,definition:{name:`read_map`,description:`Run read-only JavaScript in the page. Return the result; describe(value) inspects a value. Scripts may call downloadFile for CSV or JSON. The result ends with the keys of map entities it names.`,input_schema:{type:`object`,properties:{code:{type:`string`}},required:[`code`]}},async handle(e){let t=typeof e.code==`string`?e.code:``,n=await yr(t,{units:fi});if(!n.ok)return{content:n.error?.message||`Script failed`,item:{kind:`step`,code:t,result:n},isError:!0};let r=`${n.value}\n${n.logs.join(`
`)}`;return{content:r+_i(r),item:{kind:`step`,code:t,result:n}}}},yi={type:`array`,items:{type:`object`,properties:{op:{type:`string`},args:{type:`array`,items:{description:`A number, string, boolean or array, or { result: n }: what operation n returned`}}},required:[`op`,`args`]}},bi=new Set([`population`,`rural`,`urban`]),xi=({field:e,before:t,after:n})=>bi.has(e)&&typeof t==`number`&&typeof n==`number`&&t>0&&n>0&&Math.max(n/t,t/n)>=100;function Si(e){let t=0,n=``;return{status:`Preparing a change`,definition:{name:`propose_change`,description:`Propose one batch of registered operations. It never changes the map: the user previews the batch and applies or discards it.`,input_schema:{type:`object`,properties:{summary:{type:`string`},operations:yi},required:[`summary`,`operations`]}},async handle(r){let i=Math.max(t,e.items.filter(e=>e.kind===`proposal`).length)+1,a=typeof r.summary==`string`&&r.summary.trim()?r.summary.trim():`Change`;await A.prepare(r.operations);let o=A.propose(a,r.operations,i,oi());if(typeof o==`string`)return{content:o,isError:!0};let s=o.change.filter(xi),c=JSON.stringify(o.operations);if(s.length&&c!==n)return n=c,{content:`Nothing proposed: these populations change 100-fold or more, as if given in points instead of people. Fix the amounts, or send the same batch again if this is meant:\n${ei.text(s)}`,isError:!0};t=i;let l=o.change.length;return{content:`Proposal #${i} (${l} change${l===1?``:`s`}) is waiting for the user to apply or discard it. Nothing has changed yet. Check its change does what was asked, as the user sees it:\n${ei.text(o.change)}`,item:{kind:`proposal`,proposal:o}}}}}var j=e=>typeof e==`string`?e.trim():``,Ci=e=>j(e).replace(/\[([^\]]*)\]\([^)]*\)/g,`$1`),wi=([e,t,n,r])=>n-e<=options.map.graph.width/2&&r-t<=options.map.graph.height/2,M=e=>`No entity ${e} on this map. Keys are type:id, e.g. burg:12`,Ti=Object.entries({entities:{description:`Show several map entities as a list the user can locate and ring on the map. Use it instead of a Markdown list whenever an answer names 3 or more entities (which, list, find, where are…).`,input_schema:{type:`object`,properties:{title:{type:`string`},entities:{type:`array`,items:{type:`string`}}},required:[`title`,`entities`]},parse(e){let t=Array.isArray(e.entities)?e.entities.map(String):[];if(!t.length||t.length>ii)return`entities takes 1 to ${ii} keys`;let n=t.find(e=>!x.resolveKey(e));return n?M(n):{type:`entities`,title:Ci(e.title)||`Entities`,entities:t}}},card:{description:`Show a state's profile card: emblem, full name and form, capital, population, area, burgs, culture, religion and the start of its note. Use it whenever one state is the subject (tell me about, describe, overview, who rules), then add only what the card does not say.`,input_schema:{type:`object`,properties:{entity:{type:`string`}},required:[`entity`]},parse(e){let t=j(e.entity);return x.resolveKey(t)?t.startsWith(`state:`)?{type:`card`,entity:t}:`Cards show states for now`:M(t)}},chart:{description:`Show numbers you computed with read_map as a chart. bar: one measure compared or ranked across items (largest states, burgs by population, top religions). pie: parts of one whole (population by culture, land by biome), given as amounts, not percentages: the chart computes shares. unit names the amounts (people, mi²); "money" for prices, treasuries and taxes. Prefer it to a table when each item has one number.`,input_schema:{type:`object`,properties:{chart:{type:`string`,enum:[`bar`,`pie`]},title:{type:`string`},unit:{type:`string`},rows:{type:`array`,items:{type:`object`,properties:{label:{type:`string`},value:{type:`number`},entity:{type:`string`}},required:[`label`,`value`]}}},required:[`chart`,`title`,`rows`]},parse(e){if(e.chart!==`bar`&&e.chart!==`pie`)return`chart is bar or pie`;let t=Array.isArray(e.rows)?e.rows:[];if(!t.length||t.length>ai)return`rows takes 1 to ${ai} items`;let n=[];for(let e of t){let{label:t,value:r,entity:i}=e??{};if(!j(t)||typeof r!=`number`||!Number.isFinite(r)||r<0)return`Each row needs a label and a non-negative number value, got ${JSON.stringify(e)}`;if(i!==void 0&&!x.resolveKey(i))return M(i);n.push(i===void 0?{label:j(t),value:r}:{label:j(t),value:r,entity:String(i)})}if(e.chart===`pie`&&!n.some(e=>e.value>0))return`A pie needs amounts that add up to more than 0`;let r=j(e.unit);return{type:`chart`,chart:e.chart,title:Ci(e.title)||`Chart`,...r&&{unit:r},rows:n}}},choices:{description:`Offer 2-4 alternatives for the user to pick: name ideas, options, directions. Give a choice operations (as in propose_change) when picking it should change the map, such as one rename per name idea; otherwise its label becomes the user's next question. Use it instead of listing suggestions, then stop and wait.`,input_schema:{type:`object`,properties:{title:{type:`string`},choices:{type:`array`,items:{type:`object`,properties:{label:{type:`string`},operations:yi},required:[`label`]}}},required:[`title`,`choices`]},parse(e){let t=Array.isArray(e.choices)?e.choices:[];if(t.length<2||t.length>4)return`choices takes 2 to 4 options`;let n=[];for(let[e,r]of t.entries()){let{label:t,operations:i}=r??{};if(!j(t))return`Choice ${e+1} needs a label`;if(i===void 0||Array.isArray(i)&&!i.length){n.push({label:j(t)});continue}let a=A.propose(j(t),i,0,oi());if(typeof a==`string`)return`Choice ${e+1}: ${a}`;n.push({label:j(t),operations:a.operations})}return{type:`choices`,title:Ci(e.title)||`Choose one`,choices:n}}},inset:{description:`Show a picture of a small part of the map (at most half its width and height) around an entity key, or a box [x0, y0, x1, y1] in map units; clicking it zooms the map there. Use it when an answer is about where something is or what a place is like.`,input_schema:{type:`object`,properties:{title:{type:`string`},entity:{type:`string`},box:{type:`array`,items:{type:`number`}}}},parse(e){let t=Ci(e.title);if(e.entity!==void 0){let n=j(e.entity),r=x.resolveKey(n);if(!r)return M(n);let i=x.getPoints(r);return i.length?wi(Te(i))?{type:`inset`,title:t||x.getName(r),entity:n}:`${n} covers too much of the map for an inset`:`${n} has no place on the map`}let n=Array.isArray(e.box)?e.box:[],{width:r,height:i}=options.map.graph,[a,o,s,c]=n;return n.length!==4||!n.every(Number.isFinite)||s<=a||c<=o||s<0||c<0||a>r||o>i?`An inset takes an entity key or a box [x0, y0, x1, y1] in map units within ${r} × ${i}`:wi([a,o,s,c])?{type:`inset`,title:t||`Map`,box:[a,o,s,c]}:`An inset shows a small part of the map, not most of it`}},source:{description:`Link the wiki page an answer from read_help came from, so the user can read more. page is the part of a section heading before " › ", or "Knowledge Base".`,input_schema:{type:`object`,properties:{page:{type:`string`}},required:[`page`]},parse(e){let t=j(e.page).replace(/[\s-]+/g,` `).toLowerCase(),n=Dn.find(e=>e.replace(/-/g,` `).toLowerCase()===t);return n?{type:`source`,page:n}:`No wiki page "${j(e.page)}". Pages: ${Dn.join(`, `)}`}}}).map(([e,{parse:t,...n}])=>({definition:{name:`show_${e}`,...n},status:`Preparing a widget`,async handle(e){await A.prepare(e);let n=t(e);return typeof n==`string`?{content:n,isError:!0}:{content:n.type===`choices`?`The choices are waiting for the user. Stop here: their pick arrives as a proposal or as their next question.`:`Shown the ${n.type} widget to the user`,item:{kind:`widget`,widget:n}}}})),Ei=[`state`,`province`,`burg`],Di=256,Oi={status:`Looking at the emblem`,definition:{name:`view_emblem`,description:`See the emblem (coat of arms) of a state, province or burg as an image, to describe it or match lore to it. The user sees it too.`,input_schema:{type:`object`,properties:{entity:{type:`string`}},required:[`entity`]}},async handle(e){let t=j(e.entity);if(!Ei.some(e=>t.startsWith(`${e}:`)))return{content:`Emblems belong to states, provinces and burgs`,isError:!0};let n=x.resolveKey(t);if(!n)return{content:M(t),isError:!0};let r=x.get(n).coa;if(!r)return{content:`${t} has no emblem`,isError:!0};let{emblemPng:a}=await i(async()=>{let{emblemPng:e}=await import(`./emblem-image-1CsijIDG.js`);return{emblemPng:e}},__vite__mapDeps([66,2,1,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,24,25,23,26,27,28,29,30,67,39,40,34,41,42,43,48,49,33,35,37,44,32,36,38,45,50,51,52,53,54,55,56,57,58,59,0,22,31,60,61,62,63,64])),o=await a(`${n.type}COA${n.id}`,r,Di);return{content:[{type:`text`,text:`The emblem of ${x.getName(n)}`},ie(o)],item:{kind:`widget`,widget:{type:`emblem`,entity:t}}}}},ki=1024,Ai=(e,t)=>{let n=ki/Math.max(e,t);return{width:Math.round(e*n),height:Math.round(t*n)}};function ji(e){let{width:t,height:n}=options.map.graph;if(e===`map`)return{x0:0,y0:0,x1:t,y1:n,...Ai(t,n)};if(e===`view`){let{scale:e,x:t,y:n}=st,[r,i]=[-t/e,-n/e],[a,o]=[r+st.width/e,i+st.height/e];return{x0:r,y0:i,x1:a,y1:o,...Ai(a-r,o-i)}}let r=x.resolveKey(e);return r?ni(x.getPoints(r),Ai(16,10))??`${e} has no place on the map`:M(e)}var Mi={status:`Looking at the map`,definition:{name:`view_map`,description:`See the map as the user sees it, in its current style and visible layers: an entity framed, "view" for what the user has on screen, or "map" for the whole map. For looks, shapes and layout; read names and numbers with read_map.`,input_schema:{type:`object`,properties:{target:{type:`string`,description:`An entity key, "view" or "map"`}},required:[`target`]}},async handle(e){let t=j(e.target)||`view`,n=ji(t);if(typeof n==`string`)return{content:n,isError:!0};let{ExportMap:r}=await i(async()=>{let{ExportMap:e}=await import(`./export-BRH6E0ay.js`).then(e=>e.t);return{ExportMap:e}},__vite__mapDeps([67,1,8,3,23,6,4,5,7,2,9,10,11,12,13,14,15,16,17,18,19,20,21,24,25,26,27,28,29,30,39,40,34,41,42,43,48,49,33,35,37,44,32,36,38,45,50,51,52,53,54,55,56,57,58,59,0,22,31,60,61,62,63,64])),a=await r.getRegionImage(n,1,`image/jpeg`);return{content:[{type:`text`,text:`${t===`map`?`The whole map`:t===`view`?`The user's view`:`The map around ${t}`}.${ot===void 0?``:` Visible layers: ${ot.state.active.join(`, `)}.`}`},ie(a)]}}};function Ni(e){return[vi,Si(e),...Ti,Oi,Mi]}var N={id:oi,name:si,context:ci,tools:Ni},Pi=240,Fi=`money`,Ii={width:480,height:300},Li=new WeakMap,Ri=0,P=null,zi=()=>S(`assistant`)?.getBoundingClientRect();function Bi(e){let t=d.mapCommands.find(t=>t.id===e);return t&&d.isLinkable(t)?t:void 0}function Vi(e){let t=e.type===`good`?x.get(e):void 0;return t?`<svg class="assistantGood" viewBox="0 0 100 100" aria-hidden="true">${at(t)}</svg>`:`<span class="${x.getDisplay(e).icon}" aria-hidden="true"></span>`}var Hi=(e,t)=>`<button type="button" class="assistantEntity" data-action="entity" data-id="${x.key(e)}" data-tip="${o(`Show on map`)}">${Vi(e)}${t}</button>`;function Ui(e,t,n=``){let r=t?x.resolveKey(e):void 0;return r?Hi(r,a(x.getName(r)||n)):a(n)}function Wi(e){return(t,n)=>{if(n.startsWith(`command:`)){let e=Bi(n.slice(8));return e?Yi(e.id,t):t}if(!n.includes(`:`)||!ve(n.split(`:`)[0]))return null;let r=e?x.resolveKey(n):void 0;return r&&Ji(r,t)?Hi(r,t):t}}var Gi=`(?:${[...Re,...ye].join(`|`)}):\\d+(?:-\\d+)?`,Ki=RegExp(`\`[^\`\\n]*\`|\\[(${Gi})\\]\\(\\1\\)|\\[[^\\]\\n]*\\]\\([^)\\s]*\\)|\\b(${Gi})\\b`,`g`);function qi(e,t){let n=``,r=0;for(let i of e.matchAll(Ki)){let a=i[1]??i[2];if(!a)continue;let o=i.index,s=o+i[0].length,c=e[o-1]===`(`&&e[s]===`)`;c&&([o,s]=[o-1,s+1]);let l=e.slice(r,o),u=t?x.resolveKey(a):void 0,d=u?[x.get(u)?.name,x.getName(u)]:[],[f]=d.filter(e=>typeof e==`string`&&!!e);if(!c)n+=l+(f?`[${f}](${a})`:i[0]);else{let e=l.match(/[\s*_]*$/)[0],t=l.slice(0,l.length-e.length),r=d.find(e=>typeof e==`string`&&!!e&&t.toLowerCase().endsWith(e.toLowerCase()));n+=r?`${t.slice(0,-r.length)}[${t.slice(-r.length)}](${a})${e.trimEnd()}`:`${t}${e.trimEnd()}`}r=s}return Ke(n+e.slice(r),Wi(t))}function Ji(e,t){if(ye.includes(e.type))return!0;let n=a(x.getName(e)).toLowerCase(),r=t.replace(/[*_~]/g,``).toLowerCase();return!n||!r||n.includes(r)||r.includes(n)}var Yi=(e,t,n=`assistantCommand`)=>`<button type="button" class="${n}" data-action="command" data-id="${e}" data-tip="${a(Bi(e)?.name??``)}">${t}</button>`,F=(e,t,n)=>`<div class="assistantItem assistantWidget">
    <div class="assistantWidgetHeader">${e}</div>
    ${n?``:`<div class="assistantWidgetNote">${o(`Its map is not open`)}</div>`}
    ${t}
  </div>`;function Xi(e,t){return e.type===`card`?$i(e,t.live):e.type===`chart`?oa(e,t.live):e.type===`choices`?ca(e,t):e.type===`inset`?ma(e,t):e.type===`emblem`?ta(e,t.live):e.type===`source`?ra(e):Zi(e,t)}function Zi(e,{index:t,live:n}){let r=e.entities.map(e=>{let t=n?x.resolveKey(e):void 0;if(!t)return`<li class="gone">${a(e)}</li>`;let r=x.getContext(t);return`<li>${Hi(t,a(x.getName(t)||x.getDisplay(t).kind))}${r?`<small>${a(r)}</small>`:``}</li>`}).join(``),i=P===e,s=`<button type="button" class="assistantButton" data-action="mark" data-index="${t}" aria-pressed="${i}" ${n?``:`disabled`}>${o(i?`Hide on map`:`Show on map`)}</button>`;return F(`<span>${a(e.title)}</span>${s}`,`<ul>${r}</ul>`,n)}function Qi(e){let t=document.createElement(`template`);return t.innerHTML=e,(t.content.textContent??``).replace(/\s+/g,` `).trim()}function $i(e,t){let r=t?x.resolveKey(e.entity):void 0,i=r&&x.get(r);if(!r||!i)return F(`<span>${a(e.entity)}</span>`,t?`<div class="assistantWidgetNote">${o(`No longer on this map`)}</div>`:``,t);let s=rt(i.rural,i.urban),c=pack.burgs[i.capital],l=c?pack.cells.religion?.[c.cell]:void 0,u=[[`Capital`,c?Ui(`burg:${c.i}`,t,c.name):`none`],[`Population`,n(s)],[`Area`,`${n(et(i.area||0))} ${tt()}`],[`Burgs`,String(i.burgs??0)],[`Culture`,Ui(`culture:${i.culture}`,t)],[`Religion`,l?Ui(`religion:${l}`,t):``]],d=i.note?Qi(i.note):``,f=d.length>Pi?`${d.slice(0,Pi)}…`:d;return`<div class="assistantItem assistantWidget assistantCard">
    <div class="assistantCardHead">
      ${ea(`stateCOA${i.i}`,i.coa)}
      <div>
        <strong>${a(i.fullName||i.name)}</strong>
        <small>${a(i.formName||i.form||`State`)}</small>
      </div>
    </div>
    <dl>${u.filter(([,e])=>e).map(([e,t])=>`<dt>${e}</dt><dd>${t}</dd>`).join(``)}</dl>
    ${f?`<p class="assistantCardNote">${a(f)}</p>`:``}
    <div class="assistantActions">
      <button type="button" class="assistantButton" data-action="entity" data-id="${x.key(r)}">${o(`Locate`)}</button>
      ${Yi(`editStatesButton`,`Edit`,`assistantButton`)}
    </div>
  </div>`}function ea(e,t,n=``){return t&&it?.trigger(e,t),`<svg${n&&` class="${n}"`} viewBox="0 0 200 200" aria-hidden="true"><use href="#${e}"></use></svg>`}function ta(e,t){let n=t?x.resolveKey(e.entity):void 0,r=n&&x.get(n)?.coa;return!n||!r?F(`<span>${a(e.entity)}</span>`,``,t):F(Ui(e.entity,t),ea(`${n.type}COA${n.id}`,r,`assistantEmblem`),!0)}var na=`https://github.com/Azgaar/Fantasy-Map-Generator/wiki/`;function ra({page:e}){let t=`<a href="${na+encodeURIComponent(e.replace(/ /g,`-`))}" target="_blank" rel="noopener noreferrer">${a(e.replace(/-/g,` `))}</a>`;return F(`<span>${o(`Source`)}</span>`,`<div class="assistantSource">📖 ${t}</div>`,!0)}function ia(e,r){if(r===Fi)return Qe(e);let i=e>=1e4?n(e):String(t(e,2));return r?`${i} ${a(r)}`:i}function aa(e,t){let n=t?x.resolveKey(e.entity):void 0;return n?Hi(n,a(e.label)):a(e.label)}function oa(e,n){let r=`<span>${a(e.title)}</span>`;if(e.chart===`pie`)return F(r,sa(e,n),!0);let i=Math.max(...e.rows.map(e=>e.value),0)||1;return F(r,`<div class="assistantChart">${e.rows.map(r=>`<div class="assistantBar">
        <span>${aa(r,n)}</span>
        <span class="assistantBarTrack"><i style="width: ${t(r.value/i*100,2)}%"></i></span>
        <span>${ia(r.value,e.unit)}</span>
      </div>`).join(``)}</div>`,!0)}function sa(e,n){let r=e.rows.reduce((e,t)=>e+t.value,0),i=e=>r?e/r:0,a=e=>bt[e%bt.length],s=-Math.PI/2,c=e.rows.map((e,n)=>{let r=i(e.value);if(r>=1)return`<circle r="1" fill="${a(n)}"></circle>`;let o=s;s+=r*Math.PI*2;let[c,l,u,d]=[Math.cos(o),Math.sin(o),Math.cos(s),Math.sin(s)].map(e=>t(e,4));return`<path d="M0 0L${c} ${l}A1 1 0 ${+(r>.5)} 1 ${u} ${d}Z" fill="${a(n)}"></path>`}).join(``),l=e.unit===`%`;return`<div class="assistantPie"><svg viewBox="-1 -1 2 2" aria-hidden="true">${c}</svg><ul>${e.rows.map((r,o)=>`<li${l?``:` data-tip="${ia(r.value,e.unit)}"`}>
        <i style="background: ${a(o)}"></i>${aa(r,n)}
        <small>${t(i(r.value)*100,1)}%</small>
      </li>`).join(``)}</ul></div><div class="assistantChartCaption">${l?o(`Share of the total`):`Share of ${ia(r,e.unit)}`}</div>`}function ca(e,{index:t,live:n,canAsk:r}){let i=e.choices.map((i,s)=>{let c=e.picked===s,l=e.picked===void 0&&(i.operations?n:r),u=i.operations?o(`Propose this change`):`Ask this`;return`<button type="button" class="assistantButton${c?` assistantPrimary`:``}" data-action="choose" data-index="${t}" data-choice="${s}" data-tip="${u}" aria-pressed="${c}" ${l?``:`disabled`}>${a(i.label)}</button>`}).join(``);return F(`<span>${a(e.title)}</span>`,`<div class="assistantActions assistantChoices">${i}</div>`,!0)}function la(e){if(e.box)return[e.box.slice(0,2),e.box.slice(2)];let t=x.resolveKey(e.entity);return t?x.getPoints(t):[]}var ua=e=>ni(la(e),Ii,!!e.box);function da(e,{x0:t,y0:n,x1:r,y1:i}){let a=x.resolveKey(e.entity),o=a&&x.getAnchor(a);if(!o)return``;let s=(r-t)/40;return`<svg viewBox="${t} ${n} ${r-t} ${i-n}" aria-hidden="true"><circle cx="${o[0]}" cy="${o[1]}" r="${s}" fill="none" stroke="#d0240f" stroke-width="${s/4}"></circle></svg>`}var fa=(e,{region:t,image:n,failed:r})=>n&&t?`<img src="${n}" alt="" />${da(e,t)}`:`<span>${o(r?`Could not draw this part of the map`:`Drawing the map…`)}</span>`;async function pa(e,t){try{if(!t.region)throw Error(`No region`);let{ExportMap:e}=await i(async()=>{let{ExportMap:e}=await import(`./export-BRH6E0ay.js`).then(e=>e.t);return{ExportMap:e}},__vite__mapDeps([67,1,8,3,23,6,4,5,7,2,9,10,11,12,13,14,15,16,17,18,19,20,21,24,25,26,27,28,29,30,39,40,34,41,42,43,48,49,33,35,37,44,32,36,38,45,50,51,52,53,54,55,56,57,58,59,0,22,31,60,61,62,63,64]));t.image=await e.getRegionImage(t.region)}catch{t.failed=!0}let n=S(t.id);n&&(n.innerHTML=fa(e,t))}function ma(e,{index:t,live:n}){let r=`<span>${a(e.title)}</span>`;if(!n)return F(r,``,!1);let i=Li.get(e);return i||(i={id:`assistantInset${++Ri}`,region:ua(e)},Li.set(e,i),pa(e,i)),F(r,`<button type="button" id="${i.id}" class="assistantInset" data-action="inset" data-index="${t}" data-tip="${o(`Show on map`)}">${fa(e,i)}</button>`,!0)}function ha(e){let t=x.resolveKey(e.entity);t?pt(t,zi()):mt(la(e),{layers:[],maxScale:20,element:()=>null,cover:zi()})}function ga(e){let t=x.resolveKey(e);t&&(pt(t,zi())||gt(t)||vt(o(`This element has no map location`),`warn`))}function _a(e){Bi(e)?.run()}function va(e){if(P===e){ya();return}let t=e.entities.flatMap(e=>x.resolveKey(e)??[]);P=ht(t,zi())?e:null,P||vt(o(`These entities have no map location`),`warn`)}function ya(){P=null,_t()}var I={answer:qi,html:Xi,openEntity:ga,runCommand:_a,revealInset:ha,toggleMarks:va,clearMarks:ya},L=`assistant`,ba=2e3,xa=4,Sa=`https://github.com/Azgaar/Fantasy-Map-Generator/wiki/Policy`,Ca=`https://discordapp.com/invite/X7E84HU`,wa=`https://www.patreon.com/azgaar`,R,z=`chat`,B=!1,Ta=null,Ea=null,V=null,H=!1,Da,Oa=0,ka=null,U=null,Aa=`Thinking`,W=[],G=()=>ue()?`key`:Ct()?c()?`member`:`guest`:null,ja=e=>e?e.usage.input+e.usage.output+e.usage.cached:0,K=e=>!!(e&&qt(e,G(),N.id())),Ma=()=>S(L)!==null,q=!1,Na=!1,J=e=>C(e);function Pa(){q?Ge.close(L):Fa()}function Fa(){Ma()?(Ge.open(L),q||(q=!0,X(!Na),Na=!1),eo()):(q=!0,Ia()),f(!0)}function Ia(){z=`chat`,za(),Ge.open(L,{title:o(`Azgaar Assistant`),position:{my:`right bottom`,at:`right-16 bottom-44`,of:window},width:Math.min(340,window.innerWidth-24),height:Math.min(580,window.innerHeight-140),minWidth:300,minHeight:320,resizable:!0,persistent:!0,titlebarButtons:[{id:`assistantOpenChats`,label:`Chats`,tip:o(`Chats`),className:`icon-list-bullet`,onClick:()=>{!B&&H&&Y(z===`chats`?`chat`:`chats`)}}],onClose:La}),Da=Va()}function La(){q=!1,f(!1),I.clearMarks()}var Ra=`
  <style>
    /* dialogs turn selection off to drag cleanly: the panel opts back in so answers can be copied */
    #assistant { display: flex; flex-direction: column; gap: .5em; height: 100%; overflow: hidden; padding: .6em .7em .5em; font-family: var(--sans-serif); user-select: text; }
    #assistant > * { width: auto; }
    #assistant [hidden] { display: none !important; }
    #assistant button { cursor: pointer; font: inherit; }
    #assistant button:disabled { cursor: default; opacity: .5; }
    #assistant pre, #assistant code { font-family: var(--monospace); }
    #assistantOpenChats { font-size: .62em; }

    #assistantTranscript, #assistantChats, #assistantKey { flex: 1; min-height: 0; overflow: hidden auto; padding-right: .2em; line-height: 1.45; }

    #assistant .assistantItem { max-width: 92%; margin: 0 0 .7em; overflow-wrap: anywhere; }
    #assistant .assistantItem > :first-child { margin-top: 0; }
    #assistant .assistantItem > :last-child { margin-bottom: 0; }
    #assistant .assistantItem p { margin: .45em 0; }
    #assistant .assistantItem :is(h1, h2, h3, h4, h5, h6) { margin: .7em 0 .3em; font-size: 1em; }
    #assistant .assistantItem :is(ol, ul) { margin: .45em 0; padding-left: 1.3em; }
    #assistant .assistantItem pre { overflow: auto; max-height: 14em; margin: .45em 0; padding: .4em .55em; border-radius: .3em; background: rgb(0 0 0 / 6%); white-space: pre-wrap; }
    #assistant .assistantItem table { display: block; overflow-x: auto; margin: .45em 0; border-collapse: collapse; font-size: .92em; }
    #assistant .assistantItem :is(td, th) { padding: .2em .5em; border: 1px solid rgb(0 0 0 / 14%); }
    #assistant .assistantItem th { background: rgb(0 0 0 / 5%); }

    #assistant .assistantQuestion { width: fit-content; margin-left: auto; padding: .45em .7em; border-radius: .8em .8em .2em .8em; background: var(--header); color: #fff; white-space: pre-wrap; }
    #assistant .assistantQuestionImages { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: .3em; }
    #assistant .assistantQuestionImages:not(:last-child) { margin-bottom: .35em; }
    #assistant .assistantQuestionImages img { max-width: 100%; max-height: 8em; border-radius: .4em; }
    #assistant .assistantAnswer { padding: .1em .1em 0; }
    #assistant .assistantWelcome { padding: .6em .75em; border-radius: .5em; background: rgb(0 0 0 / 5%); }

    #assistant .assistantStep { width: fit-content; margin: 0 0 .5em; font-size: .9em; opacity: .75; }
    #assistant .assistantStep summary { cursor: pointer; }
    #assistant .assistantStep.failed summary { color: #a3262e; }
    #assistant .assistantProposal { width: 100%; overflow: hidden; border: 1px solid rgb(0 0 0 / 14%); border-radius: .55em; background: rgb(255 255 255 / 60%); }
    #assistant .assistantProposalHeader { display: flex; align-items: center; gap: .55em; padding: .5em .7em; border-bottom: 1px solid rgb(0 0 0 / 8%); background: rgb(0 0 0 / 3%); }
    #assistant .assistantProposalState { flex: none; padding: .1em .55em; border-radius: 1em; background: var(--header); color: #fff; font-size: .72em; font-weight: 600; letter-spacing: .05em; text-transform: uppercase; }
    #assistant .assistantProposal.applied .assistantProposalState { background: #3d7a3a; }
    #assistant .assistantProposal:is(.undone, .discarded) .assistantProposalState { background: rgb(0 0 0 / 40%); }
    #assistant .assistantProposalSummary { flex: 1; font-weight: 600; }
    #assistant .assistantProposalHeader .assistantButton { flex: none; padding: .1em .6em; font-size: .9em; }
    #assistant .assistantProposalBody { display: grid; gap: .55em; padding: .55em .7em; }
    #assistant details.assistantProposalBody:not([open]) { padding-block: .35em; }
    #assistant .assistantProposalBody > summary { cursor: pointer; opacity: .7; font-size: .9em; }
    #assistant .assistantChangeName { display: flex; align-items: center; gap: .35em; margin-bottom: .1em; font-weight: 600; }
    #assistant .assistantChangeName > svg { flex: none; }
    #assistant .assistantChangeTag { margin-left: auto; padding: 0 .5em; border-radius: 1em; font-size: .75em; font-weight: 600; }
    #assistant .assistantChangeTag.add { background: rgb(61 122 58 / 15%); color: #2f6a2c; }
    #assistant .assistantChangeTag.remove { background: rgb(160 40 40 / 12%); color: #8a2a2a; }
    #assistant .assistantChangeField { display: grid; grid-template-columns: 5.5em minmax(0, 1fr); gap: 0 .6em; padding-left: .6em; font-size: .92em; }
    #assistant .assistantChangeField > span:first-child { opacity: .6; }
    #assistant .assistantChangeField del { opacity: .55; }
    #assistant .assistantChangeField i { margin: 0 .35em; font-style: normal; opacity: .45; }
    #assistant .assistantChangeField ins { font-weight: 600; text-decoration: none; }
    #assistant .assistantChangeField em { opacity: .6; }
    #assistant .assistantSwatch { display: inline-block; width: .8em; height: .8em; margin-right: .3em; border: 1px solid rgb(0 0 0 / 25%); border-radius: 2px; vertical-align: -.1em; }
    #assistant .assistantChangeMore { opacity: .6; font-size: .9em; }
    #assistant .assistantNotePreview { contain: paint; grid-column: 1 / -1; max-height: 10em; overflow: auto; margin-top: .35em; padding: .35em .6em; border-radius: .35em; background: rgb(0 0 0 / 4%); }
    #assistant .assistantNotePreview p { margin: .3em 0; }
    #assistant .assistantChangeEntity > .assistantNotePreview { margin: .15em 0 0 .6em; font-size: .92em; }
    #assistant .assistantProposalFooter { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .4em; padding: .4em .7em; border-top: 1px solid rgb(0 0 0 / 8%); }
    #assistant .assistantProposalFooter > span:first-child { opacity: .6; font-size: .88em; }
    #assistant .assistantProposalActions { display: flex; gap: .4em; }
    #assistant :is(.assistantEntity, .assistantCommand) { padding: 0; border: 0; background: none; color: inherit; }
    #assistant .assistantEntity { text-decoration-line: underline; text-decoration-style: dotted; text-underline-offset: 2px; }
    #assistant .assistantEntity:hover { color: var(--header-active); }
    #assistant .assistantEntity > span { display: inline-block; margin-right: .35em; opacity: .55; font-size: .9em; }
    #assistant .assistantEntity > .assistantGood { width: 1.2em; height: 1.2em; margin-right: .3em; vertical-align: -.25em; }
    #assistant .assistantCommand { padding: 0 .4em; border: 1px solid var(--header); border-radius: .35em; }
    #assistant .assistantCommand:hover { background: rgb(0 0 0 / 5%); }
    #assistant .assistantWidget { width: 100%; overflow: hidden; border: 1px solid rgb(0 0 0 / 14%); border-radius: .55em; background: rgb(255 255 255 / 60%); }
    #assistant .assistantWidgetHeader { display: flex; align-items: center; justify-content: space-between; gap: .55em; padding: .4em .7em; border-bottom: 1px solid rgb(0 0 0 / 8%); background: rgb(0 0 0 / 3%); font-weight: 600; }
    #assistant .assistantWidgetHeader .assistantButton { flex: none; padding: .1em .6em; font-size: .9em; font-weight: normal; }
    #assistant .assistantWidgetHeader .assistantButton[aria-pressed="true"] { background: var(--header); color: #fff; }
    #assistant .assistantWidgetNote { padding: .3em .7em 0; opacity: .6; font-size: .9em; }
    #assistant .assistantWidget ul { max-height: 16em; overflow-y: auto; margin: 0; padding: .35em .7em; list-style: none; }
    #assistant .assistantWidget li { display: flex; align-items: baseline; gap: .4em; padding: .1em 0; }
    #assistant .assistantWidget li small { margin-left: auto; opacity: .6; text-align: right; }
    #assistant .assistantWidget li.gone { opacity: .5; }
    #assistant .assistantCard { padding: .6em .7em; }
    #assistant .assistantCardHead { display: flex; align-items: center; gap: .6em; }
    #assistant .assistantCardHead svg { flex: none; width: 3.6em; height: 3.6em; }
    #assistant .assistantCardHead strong { display: block; font-size: 1.05em; }
    #assistant .assistantCardHead small { opacity: .6; }
    #assistant .assistantCard dl { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: .15em .8em; margin: .55em 0 0; }
    #assistant .assistantCard dt { opacity: .6; }
    #assistant .assistantCard dd { margin: 0; }
    #assistant .assistantCardNote { margin: .5em 0 0; opacity: .8; font-size: .92em; }
    #assistant .assistantChart { display: grid; grid-template-columns: minmax(0, max-content) minmax(3em, 1fr) auto; align-items: center; gap: .25em .6em; padding: .45em .7em; }
    #assistant .assistantBar { display: contents; }
    #assistant .assistantBar > span:first-child { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    #assistant .assistantBar > span:last-child { font-variant-numeric: tabular-nums; opacity: .75; text-align: right; }
    #assistant .assistantBarTrack { height: .75em; border-radius: .2em; background: rgb(0 0 0 / 6%); }
    #assistant .assistantBarTrack i { display: block; height: 100%; min-width: 1px; border-radius: .2em; background: var(--header); }
    #assistant .assistantPie { display: flex; align-items: center; gap: .8em; padding: .45em .7em; }
    #assistant .assistantPie svg { flex: none; width: 6.5em; height: 6.5em; }
    #assistant .assistantPie ul { flex: 1; padding: 0; }
    #assistant .assistantPie li i { flex: none; width: .75em; height: .75em; border-radius: .15em; }
    #assistant .assistantChoices { margin: 0; padding: .5em .7em; }
    #assistant .assistantChartCaption { padding: 0 .7em .45em; opacity: .6; font-size: .88em; }
    #assistant .assistantInset { position: relative; display: grid; place-items: center; width: 100%; aspect-ratio: 480 / 300; padding: 0; border: 0; background: rgb(0 0 0 / 4%); color: inherit; }
    #assistant .assistantInset :is(img, svg) { position: absolute; inset: 0; display: block; width: 100%; height: 100%; }
    #assistant .assistantInset span { opacity: .6; font-size: .9em; }
    #assistant .assistantSource { padding: .45em .7em; }
    #assistant .assistantSource a { color: inherit; }
    #assistant .assistantEmblem { display: block; width: 9em; height: 9em; margin: .5em auto; }
    #assistant .assistantNoticeItem { padding: .4em .6em; border-left: 3px solid var(--header); border-radius: .25em; background: rgb(0 0 0 / 4%); font-size: .9em; }
    #assistant .assistantDivider { display: flex; align-items: center; gap: .6em; margin: .8em 0; opacity: .5; font-size: .78em; text-transform: uppercase; letter-spacing: .06em; }
    #assistant .assistantDivider::before, #assistant .assistantDivider::after { content: ""; flex: 1; height: 1px; background: currentcolor; }

    #assistant .assistantActions { display: flex; flex-wrap: wrap; gap: .4em; margin-top: .5em; }
    #assistant .assistantButton { padding: .25em .7em; border: 1px solid var(--header); border-radius: .35em; background: none; color: inherit; }
    #assistant .assistantButton:hover:not(:disabled) { background: rgb(0 0 0 / 5%); }
    #assistant .assistantPrimary { background: var(--header); color: #fff; }
    #assistant .assistantPrimary:hover:not(:disabled) { background: var(--header-active); }
    #assistant .assistantLink { padding: 0; border: 0; background: none; color: inherit; text-decoration: underline; }
    #assistant .assistantLink:hover:not(:disabled) { color: var(--header-active); }

    #assistant .assistantFeedback { display: flex; gap: .15em; margin-top: .2em; }
    #assistant .assistantFeedback button { padding: 0 .2em; border: 0; background: none; opacity: .3; font-size: .9em; }
    #assistant .assistantFeedback button:hover { opacity: .7; }
    #assistant .assistantFeedback button[aria-pressed="true"] { opacity: 1; }

    #assistant .assistantTyping { display: flex; align-items: center; gap: .28em; padding: .2em .1em; opacity: .7; }
    #assistant .assistantTyping i { width: .4em; height: .4em; border-radius: 50%; background: currentcolor; animation: assistantTyping 1.2s infinite ease-in-out; }
    #assistant .assistantTyping i:nth-child(2) { animation-delay: .15s; }
    #assistant .assistantTyping i:nth-child(3) { animation-delay: .3s; margin-right: .35em; }
    @keyframes assistantTyping { 0%, 60%, 100% { opacity: .25; transform: none; } 30% { opacity: .9; transform: translateY(-.18em); } }
    @media (prefers-reduced-motion: reduce) { #assistant .assistantTyping i { animation: none; } }

    #assistantContext { flex: none; align-self: flex-start; padding: .1em .55em; border-radius: 1em; background: rgb(0 0 0 / 6%); font-size: .9em; }
    #assistantNotice { flex: none; max-height: 30%; overflow-y: auto; padding: .45em .6em; border-left: 3px solid var(--header); border-radius: .25em; background: rgb(0 0 0 / 5%); font-size: .9em; }
    #assistantNotice p { margin: 0 0 .3em; }

    #assistantComposer { flex: none; display: flex; flex-wrap: wrap; align-items: flex-end; gap: .4em; padding: .3em .3em .3em .6em; border: 1px solid rgb(0 0 0 / 20%); border-radius: .6em; background: rgb(255 255 255 / 70%); }
    #assistantComposer:focus-within { border-color: var(--header); }
    #assistantQuestion { flex: 1; min-width: 0; height: 1.7em; max-height: 108px; padding: .2em 0; border: 0; outline: none; background: none; resize: none; font: inherit; line-height: 1.4; }
    #assistantAsk { flex: none; display: flex; align-items: center; justify-content: center; width: 1.9em; height: 1.9em; padding: 0; border: 0; border-radius: .45em; background: var(--header); color: #fff; }
    #assistantAsk::before { margin: 0; }
    #assistantAsk:hover { background: var(--header-active); }
    #assistantQuestion:placeholder-shown + #assistantAsk:not(.busy) { opacity: .45; }
    #assistantAttachments { flex-basis: 100%; display: flex; flex-wrap: wrap; gap: .4em; padding-top: .3em; }
    #assistantAttachments:not([hidden]) ~ #assistantAsk:not(.busy) { opacity: 1; }
    #assistant .assistantAttachment { position: relative; }
    #assistant .assistantAttachment img { display: block; max-width: 6em; height: 3.2em; object-fit: cover; border-radius: .3em; }
    #assistant .assistantAttachment button { position: absolute; top: -.4em; right: -.4em; width: 1.4em; height: 1.4em; padding: 0; border: 0; border-radius: 50%; background: rgb(0 0 0 / 65%); color: #fff; font-size: .8em; line-height: 1; }

    #assistant .assistantFooter { flex: none; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .2em .8em; padding-top: .4em; border-top: 1px solid rgb(0 0 0 / 10%); font-size: .9em; }
    #assistant .assistantFooter > span { display: flex; flex-wrap: wrap; align-items: center; gap: .2em .7em; }
    #assistant .assistantFooter a { color: inherit; }
    #assistantTier { padding: 0 .5em; border-radius: 1em; background: var(--header); color: #fff; }

    #assistant .assistantViewHeader { display: flex; justify-content: space-between; align-items: center; padding-bottom: .45em; border-bottom: 1px solid rgb(0 0 0 / 15%); }
    #assistant .assistantChatRow { display: grid; grid-template-columns: minmax(0, 1fr) auto auto; align-items: center; gap: .1em .6em; padding: .45em .3em; border-bottom: 1px solid rgb(0 0 0 / 8%); }
    #assistant .assistantChatRow:hover, #assistant .assistantChatRow.current { background: rgb(0 0 0 / 4%); }
    #assistant .assistantChatRow.current .assistantChatTitle { font-weight: bold; }
    #assistant .assistantChatTitle { overflow: hidden; padding: 0; border: 0; background: none; color: inherit; text-align: left; text-overflow: ellipsis; white-space: nowrap; }
    #assistant .assistantChatRow :is(time, small) { font-size: .9em; opacity: .65; }
    #assistant .assistantChatRow small { grid-column: 1 / -1; }
    #assistant .assistantDelete { padding: 0 .2em; border: 0; background: none; opacity: .4; }
    #assistant .assistantDelete:is(:hover, :focus-visible) { opacity: 1; }
    #assistant .assistantEmpty { padding: 1em 0; opacity: .65; }

    #assistantKey h3 { margin: 0 0 .4em; font-size: 1.1em; }
    #assistantKey p { margin: 0 0 .5em; }
    #assistantKey .assistantFields { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: .45em .6em; margin: .8em 0 .4em; }
    #assistantKey .assistantFields :is(input, select) { width: 100%; box-sizing: border-box; }
    #assistantKey .assistantFields a { grid-column: 2; justify-self: start; color: inherit; font-size: .9em; }
    #assistantLocalHint { font-size: .9em; opacity: .8; }
    #assistantDiscoveryError { min-height: 1.2em; color: #a3262e; font-size: .9em; overflow-wrap: anywhere; }
    #assistant .assistantSheetActions { display: flex; justify-content: flex-end; gap: .5em; margin-top: .4em; }
  </style>`;function za(){let e=de.map(e=>`<option value="${e.id}">${e.label}</option>`).join(``),t=`<div id="${L}" class="dialog stable">
    ${Ra}
    <div id="assistantTranscript" role="log" aria-live="polite" aria-label="${o(`Assistant chat`)}"></div>

    <div id="assistantChats" hidden>
      <div class="assistantViewHeader">
        <strong>${o(`Chats`)}</strong>
        <button type="button" class="assistantLink" data-action="new-chat">+ ${o(`New chat`)}</button>
      </div>
      <div id="assistantChatList"></div>
    </div>

    <form id="assistantKey" hidden>
      <h3>${o(`Connect your AI key`)}</h3>
      <p>${o(`Unlimited questions, and I can read and edit this map. Your key stays in this browser and goes only to the provider. I run scripts in this page to read your map. Only use me on maps from sources you trust.`)}</p>
      <div class="assistantFields">
        <label for="assistantProvider">${o(`Provider`)}</label>
        <select id="assistantProvider">${e}</select>
        <label id="assistantModelLabel" for="assistantModel">${o(`Model`)}</label>
        <input id="assistantModel" list="assistantModels" autocomplete="off" spellcheck="false" />
        <label for="assistantApiKey" data-remote>${o(`API key`)}</label>
        <input id="assistantApiKey" type="password" autocomplete="off" data-remote />
        <a id="assistantKeyLink" target="_blank" rel="noopener noreferrer" data-remote>${o(`Where to get one`)}</a>
        <label for="assistantLocalUrl" data-local>${o(`Server`)}</label>
        <input id="assistantLocalUrl" autocomplete="off" spellcheck="false" data-local />
      </div>
      <datalist id="assistantModels"></datalist>
      <p id="assistantLocalHint" data-local>ⓘ ${o(`Local models need no key. Point to the server and enter the model name. Set the server's context window to at least 8k tokens (Ollama's num_ctx).`)}</p>
      <div id="assistantDiscoveryError" role="status"></div>
      <div class="assistantSheetActions">
        <button type="button" class="assistantButton" data-action="close-key">${o(`Cancel`)}</button>
        <button type="button" id="assistantDisconnect" class="assistantButton" data-action="disconnect">${o(`Disconnect`)}</button>
        <button type="submit" class="assistantButton assistantPrimary">${o(`Connect`)}</button>
      </div>
    </form>

    <div id="assistantContext" hidden></div>

    <div id="assistantNotice" role="status" hidden>
      <div id="assistantNoticeText"></div>
      <div id="assistantNoticeActions" class="assistantActions">
        <button type="button" id="assistantRetry" class="assistantButton" data-action="retry">${o(`Retry`)}</button>
        <button type="button" id="assistantNoticeSignIn" class="assistantButton" data-action="sign-in">${o(`Sign in`)}</button>
        <button type="button" id="assistantNoticeKey" class="assistantButton assistantPrimary" data-action="key"></button>
      </div>
      <div id="assistantLong">
        <p>${o(`This chat is getting long — each question re-sends all of it.`)}</p>
        <button type="button" class="assistantButton" data-action="new-chat">${o(`Start a new chat`)}</button>
      </div>
    </div>

    <div id="assistantComposer">
      <div id="assistantAttachments" hidden></div>
      <textarea id="assistantQuestion" rows="1" maxlength="${ba}" aria-label="${o(`Your question`)}" placeholder="${o(`Ask a question…`)}"></textarea>
      <button id="assistantAsk" type="button"></button>
    </div>

    <div class="assistantFooter">
      <span>
        <a href="${Ca}" target="_blank" rel="noopener noreferrer">Discord</a>
        <a href="${wa}" target="_blank" rel="noopener noreferrer">Patreon</a>
        <a href="${Sa}" target="_blank" rel="noopener noreferrer">${o(`Policy`)}</a>
      </span>
      <span id="assistantAccount">
        <span id="assistantTier"></span>
        <span id="assistantStatus"></span>
        <button type="button" id="assistantSignIn" class="assistantLink" data-action="sign-in">${o(`Sign in`)}</button>
        <button type="button" id="assistantSignOut" class="assistantLink" data-action="sign-out">${o(`Sign out`)}</button>
        <button type="button" id="assistantUseKey" class="assistantLink" data-action="key"></button>
      </span>
    </div>
  </div>`;C(`dialogs`).insertAdjacentHTML(`beforeend`,t),J(L).addEventListener(`click`,Ba),J(`assistantAsk`).addEventListener(`click`,()=>B?yo():void $());let n=J(`assistantQuestion`);n.addEventListener(`keydown`,e=>{e.key!==`Enter`||e.shiftKey||e.isComposing||(e.preventDefault(),B||$())}),n.addEventListener(`input`,()=>$a(n)),n.addEventListener(`paste`,e=>{let t=Array.from(e.clipboardData?.files??[]).filter(e=>e.type.startsWith(`image/`));t.length&&(e.preventDefault(),go(t))}),J(`assistantKey`).addEventListener(`submit`,e=>{e.preventDefault(),uo()}),dr.wire()}function Ba(e){let t=e.target.closest(`[data-action]`);if(!t||t.disabled)return;let{action:n,id:r,index:i,rating:a}=t.dataset;n===`new-chat`?Ua():n===`key`?lo():n===`close-key`?Y(`chat`):n===`disconnect`?fo():n===`sign-in`?Ot():n===`sign-out`?ro():n===`retry`?V?.retry?.():n===`open-chat`&&r?Wa(r):n===`delete-chat`&&r?Ga(r):n===`apply`||n===`undo`||n===`redo`||n===`discard`?io(n,Number(i)):n===`rate`?co(Number(i),a):n===`entity`&&r?I.openEntity(r):n===`command`&&r?I.runCommand(r):n===`mark`?ao(Number(i)):n===`choose`?so(Number(i),Number(t.dataset.choice)):n===`inset`?oo(Number(i)):n===`detach`&&_o(Number(i))}async function Va(){try{await zt()}catch{V={text:o(`Chats could not be loaded.`),retry:()=>void Va()},X();return}let e=G();Oa=N.id(),R=Vt(),K(R)&&R?.tier===e||(R=e?Ut(e,N.id(),N.name()):void 0),ka=e,H=!0,V=null,X(),eo(),Ct()&&e!==`key`&&no()}function Ha(){let e=G();R=e?Ut(e,N.id(),N.name()):void 0,ka=e,Qa(),I.clearMarks();let t=J(`assistantQuestion`);t.value=``,$a(t),Y(`chat`)}function Ua(){!B&&H&&Ha()}function Wa(e){R=Ht(e),Qa(),I.clearMarks(),Y(`chat`)}function Ga(e){Wt(e),R?.id===e&&(R=void 0,I.clearMarks()),Ja()}function Y(e){z===`key`&&e!==`key`&&dr.cancelDiscovery(),z=e,X()}function X(e=!1){let t=!K(R);J(`assistantTranscript`).hidden=z!==`chat`,J(`assistantChats`).hidden=z!==`chats`,J(`assistantKey`).hidden=z!==`key`,J(`assistantComposer`).hidden=z!==`chat`||t,to();let n=S(`assistantOpenChats`);n&&(n.disabled=B||!H);let r=J(`assistantAsk`);r.className=B?`busy icon-cancel`:`icon-right-big`,r.setAttribute(`aria-label`,B?`Stop`:`Send`),r.title=B?`Stop`:`Send (Enter)`,z===`chat`&&Z(e),z===`chats`&&Ja(),Za(),Xa()}function Z(e=!1){if(!q){Na=!0;return}let t=J(`assistantTranscript`),n=t.scrollTop,r=R?.items??[],i=G(),s=R?.mapId===N.id(),c=K(R),l=!B&&c,u=r.length?``:Ka(i);r.forEach((e,t)=>{e!==V?.item&&(u+=qa(e,{index:t,live:s,canAsk:l}))}),H&&!c&&(R||i)&&(u+=`<div class="assistantItem assistantNoticeItem">${o(`Start a new chat to continue`)}
      <div class="assistantActions"><button type="button" class="assistantButton" data-action="new-chat">${o(`New chat`)}</button></div>
    </div>`),B&&(u+=`<div class="assistantTyping"><i></i><i></i><i></i>${a(Aa)}…</div>`),t.innerHTML=u,t.scrollTop=e?n:t.scrollHeight}function Ka(e){let t=U?a(U):``,n=e?e===`key`?[o(`Hi! Ask about the Fantasy Map Generator or this map. I can read and propose changes to your map.`),t?o(`I can work on the note “{{note}}”.`,{note:t}):``]:[o(`Hi! Ask anything about the Fantasy Map Generator.`),t?o(`Connect your own AI key and I can write the note “{{note}}”, and read, answer questions about and edit this map, with no daily limit.`,{note:t}):o(`Connect your own AI key and I can read this map, answer questions about it and edit it, with no daily limit.`)]:[o(`The free Assistant runs only on the official site. Connect your own AI key or a local model to ask questions here.`)],r=e===`key`?``:`<div class="assistantActions"><button type="button" class="assistantButton assistantPrimary" data-action="key">🔑 ${o(`Connect your AI key`)}</button></div>`;return`<div class="assistantItem assistantWelcome">${n.filter(Boolean).map(e=>`<p>${e}</p>`).join(``)}${r}</div>`}function qa(e,t){let{index:n,live:r}=t;if(e.kind===`question`)return`<div class="assistantItem assistantQuestion">${e.images?.length?`<div class="assistantQuestionImages">${e.images.map(e=>`<img src="${a(e)}" alt="${o(`Attached image`)}" />`).join(``)}</div>`:``}${a(e.text)}</div>`;if(e.kind===`answer`){let t=e.ratingId==null?``:`<div class="assistantFeedback">${[`up`,`down`].map(t=>`<button type="button" data-action="rate" data-index="${n}" data-rating="${t}" aria-pressed="${e.rating===t}" aria-label="${t===`up`?`Good answer`:`Bad answer`}">${t===`up`?`👍`:`👎`}</button>`).join(``)}</div>`;return`<div class="assistantItem assistantAnswer">${I.answer(e.text,r)}${t}</div>`}if(e.kind===`step`){let{result:t}=e,n=t?t.ok?o(`Read the map`):o(`Map read failed`):o(`Reading the map`),r=t?t.ok?[t.value,...t.logs].join(`
`):t.error?.message:``;return`<details class="assistantItem assistantStep${t&&!t.ok?` failed`:``}">
      <summary>${n}${t?` · ${t.ms} ms`:``}</summary>
      <pre>${a(e.code)}</pre>${r?`<pre>${a(r)}</pre>`:``}
    </details>`}return e.kind===`proposal`?ei.html(e.proposal,n,N.id()):e.kind===`divider`?`<div class="assistantDivider">${o(`New memory`)}</div>`:e.kind===`widget`?I.html(e.widget,t):`<div class="assistantItem assistantNoticeItem">${Ke(e.text)}</div>`}function Ja(){let e=Bt();J(`assistantChatList`).innerHTML=e.length?e.map(Ya).join(``):`<div class="assistantEmpty">${o(`No chats yet.`)}</div>`}function Ya(e){let t=ja(e),r=[a(e.mapName)+(e.mapId===N.id()?``:` (other map)`),e.tier===`key`?`🔑`:``,t?`${n(t)} tokens`:``].filter(Boolean).join(` · `),i=a(e.title),s=new Date(e.updated);return`<div class="assistantChatRow${e===R?` current`:``}">
    <button type="button" class="assistantChatTitle" data-action="open-chat" data-id="${e.id}" title="${i}">${i}</button>
    <time datetime="${s.toISOString()}" title="${s.toLocaleString()}">${bo(e.updated)}</time>
    <button type="button" class="assistantDelete icon-trash" data-action="delete-chat" data-id="${e.id}" aria-label="${o(`Delete chat {{- title}}`,{title:i})}"></button>
    <small>${r}</small>
  </div>`}function Xa(){let e=G(),t=b();J(`assistantTier`).hidden=e!==`guest`&&e!==`member`,J(`assistantTier`).textContent=e===`member`?`Member`:`Guest`,J(`assistantStatus`).textContent=e===`key`?`${t.provider===`local`?`Local`:`🔑`} ${t.model} · ${n(ja(R))} tokens`:e&&Ea?xo(Ea):``,J(`assistantSignIn`).hidden=e!==`guest`,J(`assistantSignOut`).hidden=e!==`member`,J(`assistantUseKey`).textContent=e===`key`?`Key`:`Use key`;for(let e of J(`assistantAccount`).querySelectorAll(`button`))e.disabled=B||!H}function Za(){let e=!!(R&&Jt(R)),t=!!V?.item,n=G();J(`assistantNotice`).hidden=z!==`chat`||!V&&!e,J(`assistantNoticeText`).hidden=!V,J(`assistantNoticeText`).innerHTML=V?Ke(V.text):``,J(`assistantRetry`).hidden=!V?.retry,J(`assistantNoticeSignIn`).hidden=!t||n!==`guest`,J(`assistantNoticeKey`).hidden=!t,J(`assistantNoticeKey`).textContent=n===`key`?`Key`:`🔑 ${o(`Connect your AI key`)}`,J(`assistantNoticeActions`).hidden=!V?.retry&&!t,J(`assistantLong`).hidden=!e;for(let e of J(`assistantNotice`).querySelectorAll(`button`))e.disabled=B}function Q(e){V=e,Za()}function Qa(){V=null}function $a(e){e.style.height=``,e.value&&(e.style.height=`${e.scrollHeight}px`)}async function eo(){let t=await e.NotesEditor.current();U=t?t.name||t.id:null,to(),z===`chat`&&!R?.items.length&&Z()}function to(){J(`assistantContext`).textContent=U?`Note: ${U}`:``,J(`assistantContext`).hidden=z!==`chat`||!U}async function no(){if(Ct()&&G()!==`key`){try{Ea=await Dt()}catch(e){Ea=e instanceof T&&e.code===`unauthorized`?await Dt().catch(()=>null):null}H&&ka!==G()&&Ua(),Xa()}}async function ro(){await kt(),Ua(),no()}function io(e,t){let n=R,i=n?.items[t];if(n&&i?.kind===`proposal`){try{e===`discard`?A.discard(i.proposal):A.run(e,i.proposal,N.id())||Q({text:o(e===`undo`?`The map changed since; Undo is unavailable.`:`The map changed since; Apply is unavailable.`)}),Kt(n)}catch(e){Q({text:r(e)})}R===n&&z===`chat`&&(Z(),eo())}}function ao(e){let t=R?.items[e];t?.kind===`widget`&&t.widget.type===`entities`&&(I.toggleMarks(t.widget),Z(!0))}function oo(e){let t=R?.items[e];t?.kind===`widget`&&t.widget.type===`inset`&&I.revealInset(t.widget)}async function so(e,t){let n=R,r=n?.items[e];if(!n||r?.kind!==`widget`||r.widget.type!==`choices`||r.widget.picked!==void 0)return;let{widget:i}=r,a=i.choices[t];if(!a)return;if(!a.operations){if(B||!K(n))return;i.picked=t,J(`assistantQuestion`).value=a.label,$();return}if(await A.prepare(a.operations),i.picked!==void 0)return;let o=n.items.filter(e=>e.kind===`proposal`).length,s=A.propose(a.label,a.operations,o+1,N.id());typeof s==`string`?Q({text:s}):(i.picked=t,Gt(n,{kind:`proposal`,proposal:s}),Z())}async function co(e,t){let n=R,r=n?.items[e];if(!n||r?.kind!==`answer`||r.ratingId==null||r.rating===t)return;let i=e=>{r.rating=e,Kt(n),R===n&&z===`chat`&&Z()},a=r.rating;i(t);try{await Et(r.ratingId,t)}catch(e){i(a),e instanceof T&&e.code===`unauthorized`&&no()}}function lo(){B||(Y(`key`),dr.fill())}function uo(){let e=ue();dr.save()&&(e?Y(`chat`):Ua())}function fo(){fe(),Ua(),no()}async function $(){if(B||!K(R))return;let e=J(`assistantQuestion`),t=W,n=So(e.value)??(t.length&&!e.value.trim()?``:null);if(n===null)return;if(t.length&&R.tier!==`key`)return Q({text:ho});e.value=``,$a(e),W=[],vo(),Qa(),B=!0,Aa=`Thinking`;let i=new AbortController;Ta=i;let a=R,o=a.items.length,s=()=>R===a,c=e=>{Gt(a,e),s()&&(e.kind===`notice`&&Q({text:e.text,item:e}),e.kind===`answer`&&V&&(Qa(),Za()),z===`chat`&&Z())},l=e=>{Aa=e,s()&&z===`chat`&&Z()};X();try{a.tier===`key`?await Yn(a,n,c,i.signal,{tools:N.tools(a),context:()=>N.context(a),onStatus:l,images:t}):await At(a,n,c,i.signal)}catch(e){if(!i.signal.aborted){let i={kind:`notice`,text:r(e)};Gt(a,i),R===a&&Q({text:i.text,item:i,retry:()=>mo(a,n,t,o)})}}finally{B=!1,Ta=null,Kt(a),X(),q&&J(`assistantQuestion`).focus(),no()}}async function po(e){Fa(),await Da,K(R)?z!==`chat`&&Y(`chat`):Ha();let t=J(`assistantQuestion`),n=t.value;if(B)n.trim()||(t.value=e),$a(t);else{t.value=e;let r=$();t.value=n,$a(t),await r}}function mo(e,t,n,r){if(B||R!==e)return;let i=e.items.slice(r);i.every(e=>e.kind===`question`||e.kind===`notice`)?e.items.splice(r):i.at(-1)?.kind===`notice`&&e.items.pop(),J(`assistantQuestion`).value=t,W=n,$()}var ho=o(`Images need your own AI key with a vision model: the free Assistant reads text only.`);async function go(e){if(G()!==`key`)return Q({text:ho});let t=()=>Q({text:o(`Image limit per question: {{max}}`,{max:xa})});e.length>xa-W.length&&t();for(let n of e.slice(0,Math.max(xa-W.length,0)))try{let e=await rr.read(n);W.length<xa?W.push(e):t()}catch(e){Q({text:r(e)})}vo()}function _o(e){W.splice(e,1),vo(),J(`assistantQuestion`).focus()}function vo(){let e=J(`assistantAttachments`);e.hidden=!W.length,e.innerHTML=W.map((e,t)=>`<span class="assistantAttachment"><img src="${a(e)}" alt="${o(`Attached image {{number}}`,{number:t+1})}" /><button type="button" data-action="detach" data-index="${t}" aria-label="${o(`Remove image {{number}}`,{number:t+1})}">✕</button></span>`).join(``)}function yo(){Ta?.abort()}function bo(e){let t=Math.round((Date.now()-e)/6e4);if(t<1)return`just now`;if(t<60)return`${t} min ago`;let n=Math.round(t/60);if(n<24)return`${n} h ago`;let r=Math.round(n/24);return r===1?`yesterday`:r<30?`${r} days ago`:new Date(e).toLocaleDateString()}window.addEventListener(`map:generated`,()=>{H&&Oa!==N.id()&&(Oa=N.id(),yo(),Ha(),eo())}),window.addEventListener(`notes:context-changed`,()=>{Ma()&&eo()});var xo=e=>e.remaining?`${e.remaining} question${e.remaining===1?``:`s`} left today`:o(`No questions left today`);function So(e){let t=e.trim();return t&&t.length<=ba?t:null}var Co={open:Fa,toggle:Pa,ask:po};export{Co as Assistant};