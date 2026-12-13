importScripts("https://storage.googleapis.com/workbox-cdn/releases/6.2.0/workbox-sw.js");

const {registerRoute, setCatchHandler} = workbox.routing;
const {CacheFirst, NetworkFirst, StaleWhileRevalidate} = workbox.strategies;
const {CacheableResponsePlugin} = workbox.cacheableResponse;
const {ExpirationPlugin} = workbox.expiration;
const {PrecacheController, PrecacheRoute, cleanupOutdatedCaches} = workbox.precaching;

self.skipWaiting();
workbox.core.clientsClaim();

const DAY = 24 * 60 * 60; // in seconds
const precache = new PrecacheController();
precache.addToCacheList([{"url":"Advanced-options-DxeUOEDW.js","revision":"c690a202"},{"url":"Assistant-EyBgn0Wh.js","revision":"0718772c"},{"url":"Battle-Simulator-djzCxr0p.js","revision":"00418e01"},{"url":"Changelog-DFo6cGTR.js","revision":"ae796951"},{"url":"Chronicle-BrE09noq.js","revision":"26f2d110"},{"url":"Coastline-Editor-Bm7KFlWw.js","revision":"974602d0"},{"url":"Culture-sets-oduH_LM7.js","revision":"064f8faa"},{"url":"Culture-types-7rOSwQCu.js","revision":"9e7c81d9"},{"url":"Data-import-BS4L0z5R.js","revision":"42b1cf01"},{"url":"Dependencies-Dpt3ysrM.js","revision":"a32c7afd"},{"url":"Development-CoEAi1Mt.js","revision":"3f34538c"},{"url":"Dropbox-sdk.min-UGaBgXJl.js","revision":"662a9b2a"},{"url":"Economy-B45yZUVp.js","revision":"b5cb05ef"},{"url":"Emblems-CwG4W3zg.js","revision":"d09743e1"},{"url":"GIS-data-export-BC98XCp8.js","revision":"a0decc22"},{"url":"Geographical-Features-Overview-CdHvki_h.js","revision":"81fba08e"},{"url":"Heightmap-customization-X4HE1tRU.js","revision":"c28b525c"},{"url":"Heightmap-image-overlay-DrFCjdsw.js","revision":"7d01eb38"},{"url":"Heightmap-template-editor-Dy3ZRcdZ.js","revision":"1fd8642f"},{"url":"Home-BGe2sjiC.js","revision":"bdd2f596"},{"url":"Hotkeys-BR6peWmv.js","revision":"38155e9f"},{"url":"Icons-BkM6eRZn.js","revision":"bf9cb478"},{"url":"Install-with-Nix-DyyKMmMl.js","revision":"2a9164a2"},{"url":"Journeys-CYRbQVdj.js","revision":"623b0f17"},{"url":"Knowledge Base-Dz0OpLm4.js","revision":"faf29a49"},{"url":"Map-embellishments-Ds6n3Van.js","revision":"fa7c2f5e"},{"url":"Markers-PNqdas2L.js","revision":"bbb34abc"},{"url":"Military-Forces-DaSHZxiS.js","revision":"24d067d1"},{"url":"Names-D300BMUI.js","revision":"8369baaa"},{"url":"Ollama-text-generation-DP-WeU7w.js","revision":"b66b6c62"},{"url":"Omnibar-xZanHWOb.js","revision":"66fbe327"},{"url":"Performance-settings-DguNxvMG.js","revision":"5190a498"},{"url":"Policy-CQh8hApH.js","revision":"370f3c8f"},{"url":"Q_A-cMf8M3Gq.js","revision":"3edca12e"},{"url":"Quick-Start-Tutorial-DpioJJoQ.js","revision":"ac455a30"},{"url":"Reporting-bugs-and-ideas-CJDEmQvV.js","revision":"205507ae"},{"url":"River-Editor-DOlQCgfO.js","revision":"668a799d"},{"url":"Run-FMG-locally-DCjn9mNi.js","revision":"0677e9d0"},{"url":"Scale-and-distance-BruyH_Yy.js","revision":"77c349ea"},{"url":"URL-parameters-Bbj7Po6E.js","revision":"69bcd904"},{"url":"User-Interface-Br8m8dFL.js","revision":"55287d21"},{"url":"Working-offline-BjcPaP9y.js","revision":"0f8eb060"},{"url":"Wrap-Tool-CvixOv1C.js","revision":"db37eaea"},{"url":"_Footer-CoCNk46l.js","revision":"6bcf9a6f"},{"url":"added-labels-DFQoQcKo.js","revision":"11faf231"},{"url":"af-VVrpIG_A.js","revision":"f6837f4c"},{"url":"ai-generator-B755f7dG.js","revision":"a5f8173a"},{"url":"amazigh-c2ePpwi2.js","revision":"b91f4956"},{"url":"annex-mode-BiGNq-TF.js","revision":"f0316082"},{"url":"app-hGBC1d86.js","revision":"e7f3c396"},{"url":"app-offer-DpdWgfc0.js","revision":"7b9013f4"},{"url":"arabic-_qk2vfJW.js","revision":"5559882f"},{"url":"arachnid-CH_Qq1Ln.js","revision":"f75501b9"},{"url":"armenian-DAihfwDo.js","revision":"3ce336c1"},{"url":"array-utils-CTckpNfk.js","revision":"58138a3b"},{"url":"assistant-DeQOtqKD.js","revision":"220db9bb"},{"url":"auto-update-B6dgeTLN.js","revision":"658b0cf9"},{"url":"axis-ChvWZg1j.js","revision":"6100f9ad"},{"url":"basque-BL33kQf_.js","revision":"665b12c5"},{"url":"battle-screen-B27n0Dqg.js","revision":"792ab6e3"},{"url":"battle-site-B2Ky6vJ1.js","revision":"0d1cb38c"},{"url":"be-DJy0SEiW.js","revision":"8577dda3"},{"url":"bg-CPsZI_7j.js","revision":"8e31dc60"},{"url":"biomes-editor-DDfnGB41.js","revision":"d7aad0fb"},{"url":"biomes-generator-BVVCRnRE.js","revision":"3fd40479"},{"url":"bn-Ds4__yoL.js","revision":"85036fed"},{"url":"browser-saves-BTPJiafo.js","revision":"01890381"},{"url":"brush-circle-jTkHtmou.js","revision":"5a934cec"},{"url":"brush-utils-B5xtY9tr.js","revision":"da893237"},{"url":"burg-creator-DZ9ZnnY7.js","revision":"829e811c"},{"url":"burg-economy-overview-CegGK3-L.js","revision":"8e832307"},{"url":"burg-editor-BcOXSsMU.js","revision":"7d0bcf1b"},{"url":"burg-group-editor-DRwi8QPL.js","revision":"8e922454"},{"url":"burgs-overview-DEn9BkWY.js","revision":"5c0acf32"},{"url":"cantonese-Bq1aM6JU.js","revision":"920bb49b"},{"url":"canvas-CTFBAvNV.js","revision":"62eac3e8"},{"url":"castillian-BwhjOxFc.js","revision":"f2551a83"},{"url":"celestial-t8rfiTuy.js","revision":"86222fa7"},{"url":"cell-info-OngRBmad.js","revision":"cc0dcb7f"},{"url":"charges-XaoNl-VI.js","revision":"70b970c3"},{"url":"charts-overview-CD5aRtzt.js","revision":"af1f26fe"},{"url":"chinese-DocAyhvZ.js","revision":"f4c2fc20"},{"url":"chronicle-ChshGH7N.js","revision":"8705c015"},{"url":"chronicle-record-editor-DM5RUO5L.js","revision":"12fdfacd"},{"url":"cloud-CTKCQgtU.js","revision":"3013e382"},{"url":"coastline-editor-DXXKw438.js","revision":"174871b1"},{"url":"color-picker-Cgywabwa.js","revision":"c8e6d0fe"},{"url":"color-utils-BSTuseue.js","revision":"22d354e8"},{"url":"common-utils-WLCLjkSy.js","revision":"d39ccae2"},{"url":"compare-prices-BKgzh3vu.js","revision":"d18d8849"},{"url":"configuration-B0gI0wBd.js","revision":"b6d39c04"},{"url":"connection-Bgtu_06o.js","revision":"46b4cd1d"},{"url":"constant-CUk6ox2a.js","revision":"1abf13b6"},{"url":"context-menu-GFdpjt95.js","revision":"adfc04d7"},{"url":"control-points-xKpADVnB.js","revision":"91c495b0"},{"url":"controllers-giRj72ER.js","revision":"c89f13a3"},{"url":"controls-BIeOQbvF.js","revision":"23c23f83"},{"url":"cs-C_PQmhGA.js","revision":"9add8247"},{"url":"csv-D2AA6S8c.js","revision":"224bc4f7"},{"url":"csv-upload-BK_WQ_qh.js","revision":"e995cec4"},{"url":"cultures-editor-CvxViJSN.js","revision":"0bf23091"},{"url":"da-4HSDURDi.js","revision":"9878d9cb"},{"url":"dark-elven-C8CIGdUc.js","revision":"f2a097c7"},{"url":"data-model-CUk7-CW1.js","revision":"bb4da3e3"},{"url":"de-BQD_NBjO.js","revision":"47594f69"},{"url":"development-editor-D4M9FxuJ.js","revision":"ddab061e"},{"url":"development-overlay-D6BpAUHw.js","revision":"08521564"},{"url":"development-view-ie9IT3uG.js","revision":"9524cd73"},{"url":"dialog-wfmHf93L.js","revision":"d022172e"},{"url":"diplomacy-B9y6TTut.js","revision":"5ebaa049"},{"url":"diplomacy-editor-bOCL6YP1.js","revision":"8c3fabe8"},{"url":"diplomacy-overview-Cl045zh0.js","revision":"afbc3641"},{"url":"divisions-yddbEqou.js","revision":"c211cf51"},{"url":"dothraki-DXp_MqGh.js","revision":"68158dd5"},{"url":"dovahzul-ZZRJF9Jb.js","revision":"d450175a"},{"url":"drag-DBsoJCzI.js","revision":"3699a3c8"},{"url":"draw-heightmap-BbVK6Zle.js","revision":"f4af123f"},{"url":"drawability-ChXguDT3.js","revision":"dd452de7"},{"url":"dropbox.html","revision":"f77bfd7c"},{"url":"dutch-CT0ZZ0qs.js","revision":"36653e6b"},{"url":"dwarven-BT3kr8Tc.js","revision":"695ed1a0"},{"url":"economy-overview-4YPCuJTU.js","revision":"cf78c0ff"},{"url":"economy-view-CeCa-jq5.js","revision":"13757b42"},{"url":"effects-Uc8A00qm.js","revision":"2208da45"},{"url":"egyptian-DmQGSTN6.js","revision":"ffaa3229"},{"url":"el-BgXm-UFi.js","revision":"0cc20203"},{"url":"elevation-profile-CXmhwkV9.js","revision":"afc53097"},{"url":"emblem-image-1CsijIDG.js","revision":"9fa53cf3"},{"url":"emblems-editor-BrMD3Mad.js","revision":"432cc275"},{"url":"english-am4XVhGu.js","revision":"dab1b4fd"},{"url":"environment-BDBII_BV.js","revision":"b689f5f0"},{"url":"eras-editor-BHtb6sos.js","revision":"090fdd99"},{"url":"es-C1uocyIf.js","revision":"f2b019c6"},{"url":"ethiopic-BOKJr-7v.js","revision":"2649aec7"},{"url":"export-BRH6E0ay.js","revision":"ce0dfb0e"},{"url":"export-json-D0DiM_qZ.js","revision":"166e1c95"},{"url":"features-overview-B_9xSNOq.js","revision":"bd47259b"},{"url":"file-name-B95gRTjS.js","revision":"b656d430"},{"url":"finnic-DEqUWNyf.js","revision":"8a759fe2"},{"url":"fonts-BW36LASU.js","revision":"bb598255"},{"url":"fr-D_O0NLYq.js","revision":"f2d67ea7"},{"url":"french-uYnEWd5J.js","revision":"df9d538b"},{"url":"gaelic-xbI4A4HB.js","revision":"411717b2"},{"url":"gaulish-CVAUI7B9.js","revision":"d311797c"},{"url":"georgian-nqDdSGPc.js","revision":"653396a5"},{"url":"german-DqXUUn2s.js","revision":"30651d9b"},{"url":"giant-DqZg2H_y.js","revision":"270403fe"},{"url":"gifenc-DhA5Jr1n.js","revision":"63236564"},{"url":"gnome-ChitPYo2.js","revision":"3b9fde00"},{"url":"goblin-Or2MnIUt.js","revision":"13b400a2"},{"url":"good-editor-BzMTIuKO.js","revision":"015c4a11"},{"url":"goods-distribution-editor-BJr-qRxv.js","revision":"e73df311"},{"url":"goods-editor-DuagRotZ.js","revision":"31425d8d"},{"url":"gothic-xWttlWi0.js","revision":"95a2c0d6"},{"url":"graph-override-CQ1W0SH5.js","revision":"b154bcbf"},{"url":"greek-9WjB2XFM.js","revision":"e336521f"},{"url":"halfling-C3kHGh9U.js","revision":"2d137b42"},{"url":"hawaiian-C6BMCrKP.js","revision":"47c43ebe"},{"url":"header-BbMfhoGr.jpg","revision":"d1d09829"},{"url":"heightmap-editor-CjX989XF.js","revision":"61069776"},{"url":"heightmap-generator-Brj6C9kr.js","revision":"0bef914c"},{"url":"heightmap-selection-CjjVm4n2.js","revision":"f9a53a47"},{"url":"heightmaps/africa-centric.png","revision":"5983b84f"},{"url":"heightmaps/arabia.png","revision":"60e4b200"},{"url":"heightmaps/atlantics.png","revision":"297ee191"},{"url":"heightmaps/britain.png","revision":"184d3e92"},{"url":"heightmaps/caribbean.png","revision":"e3a7f190"},{"url":"heightmaps/east-asia.png","revision":"7a7cc7e1"},{"url":"heightmaps/eurasia.png","revision":"b39d203b"},{"url":"heightmaps/europe-accented.png","revision":"e83ef22a"},{"url":"heightmaps/europe-and-central-asia.png","revision":"a78319b6"},{"url":"heightmaps/europe-central.png","revision":"28f7f5f5"},{"url":"heightmaps/europe-north.png","revision":"5c75687a"},{"url":"heightmaps/europe.png","revision":"7f7debbe"},{"url":"heightmaps/greenland.png","revision":"403c79ec"},{"url":"heightmaps/hellenica.png","revision":"a26c47fe"},{"url":"heightmaps/iceland.png","revision":"9e6b3932"},{"url":"heightmaps/import-rules.txt","revision":"717d7d5b"},{"url":"heightmaps/indian-ocean.png","revision":"0fde55cb"},{"url":"heightmaps/mediterranean-sea.png","revision":"da56ae5f"},{"url":"heightmaps/middle-east.png","revision":"f7764042"},{"url":"heightmaps/north-america.png","revision":"a34787a2"},{"url":"heightmaps/us-centric.png","revision":"8f491da6"},{"url":"heightmaps/us-mainland.png","revision":"4d5b9521"},{"url":"heightmaps/world-from-pacific.png","revision":"64a9b798"},{"url":"heightmaps/world.png","revision":"71e82ef4"},{"url":"hi-DvGznnCt.js","revision":"dd26e959"},{"url":"hierarchy-tree-DY015m5m.js","revision":"ebe73aa4"},{"url":"highlight-BwdUrd2f.js","revision":"0bba0105"},{"url":"highlighting-CnXPPlFs.js","revision":"dcf014bb"},{"url":"hindustani-DLk4vBWU.js","revision":"71945cb9"},{"url":"hover-tooltip-DuCBsLxE.js","revision":"f270626a"},{"url":"hu-04Dw5gF_.js","revision":"885ead24"},{"url":"human-generic-BsLZEjTk.js","revision":"46e3e810"},{"url":"hungarian-BbhjvegS.js","revision":"588cffdf"},{"url":"ice-editor-p2_Uj-0V.js","revision":"2ed11f14"},{"url":"ice-generator-ChVkAZEL.js","revision":"a2ab72d3"},{"url":"icon-picker-DkE1y0TC.js","revision":"5c92e348"},{"url":"icons-archive-Bfhoedzo.js","revision":"60c4a893"},{"url":"icons-burgs-atlas-DLO2mD1F.js","revision":"a20352a1"},{"url":"icons-burgs-illustrated-Bn2vbxRI.js","revision":"e86821fd"},{"url":"icons-burgs-watabou-BOBteazN.js","revision":"507026df"},{"url":"icons-charges-agriculture-BkSBg_f6.js","revision":"19f0d99f"},{"url":"icons-charges-architecture-B6c1gnbZ.js","revision":"0777f472"},{"url":"icons-charges-arms-MHy39wx7.js","revision":"f08258d1"},{"url":"icons-charges-beastHeads-nljepei1.js","revision":"0ea79c2c"},{"url":"icons-charges-beasts-BJIBbmh6.js","revision":"dd66b3a1"},{"url":"icons-charges-birds-BR1O6XNf.js","revision":"2d1a4c38"},{"url":"icons-charges-bodyparts-Bek01AVe.js","revision":"904e8f73"},{"url":"icons-charges-bugs-wwzDs9Zt.js","revision":"10044536"},{"url":"icons-charges-conventional-B1h0IKUV.js","revision":"4f7f02bd"},{"url":"icons-charges-crosses-DvoLrs4k.js","revision":"74995521"},{"url":"icons-charges-fantastic-CPjyu_wB.js","revision":"977b3991"},{"url":"icons-charges-fishes-i_9RlJZd.js","revision":"93f208a7"},{"url":"icons-charges-miscellaneous-aiWaz9Fc.js","revision":"0f6c6f47"},{"url":"icons-charges-molluscs-C1P6pZ7O.js","revision":"eb03a9e9"},{"url":"icons-charges-ornaments-BIVHdTrq.js","revision":"a0b6e89f"},{"url":"icons-charges-people-CCNS8tEr.js","revision":"2a6917cf"},{"url":"icons-charges-plants-COpZoa6_.js","revision":"69a07de3"},{"url":"icons-charges-reptiles-BuoBB69G.js","revision":"dbb20fff"},{"url":"icons-charges-seafaring-BeYFjgok.js","revision":"ee8f3c0f"},{"url":"icons-charges-tools-D6ZR0Kb1.js","revision":"5e3b0920"},{"url":"icons-goods-BaT7RnvY.js","revision":"8859bbc5"},{"url":"icons-ports-C3vqFXcU.js","revision":"5e981a40"},{"url":"icons-relief-colored-Buf_LRYD.js","revision":"26502bc4"},{"url":"icons-relief-gray-DOBSOXRD.js","revision":"bb498b0d"},{"url":"icons-relief-illustrated-Cgy8warU.js","revision":"87f49af5"},{"url":"icons-relief-simple-Z6-zpwYe.js","revision":"fc9df39d"},{"url":"icons-relief-stickers-DJ9Ev8_D.js","revision":"97c104c2"},{"url":"id-D5mePHet.js","revision":"7397bb19"},{"url":"images/Discord.png","revision":"c286fac8"},{"url":"images/Facebook.png","revision":"d8f6fd63"},{"url":"images/Pinterest.png","revision":"8180482a"},{"url":"images/Reddit.png","revision":"1d9fb4c9"},{"url":"images/Twitter.png","revision":"3d4be405"},{"url":"images/icons/favicon-16x16.png","revision":"ef1dc52c"},{"url":"images/icons/favicon-32x32.png","revision":"85b2ed24"},{"url":"images/icons/icon_x512.png","revision":"96db41ec"},{"url":"images/icons/maskable_icon_x128.png","revision":"43deca06"},{"url":"images/icons/maskable_icon_x192.png","revision":"8df7457d"},{"url":"images/icons/maskable_icon_x384.png","revision":"29269c99"},{"url":"images/icons/maskable_icon_x512.png","revision":"a4549048"},{"url":"images/kiwiroo.png","revision":"61f54115"},{"url":"images/markers/ship.svg","revision":"2ab0488f"},{"url":"images/markers/wagon.svg","revision":"b886e64e"},{"url":"images/pattern1.png","revision":"5bed361c"},{"url":"images/pattern2.png","revision":"f0940ccd"},{"url":"images/pattern3.png","revision":"e17a59c5"},{"url":"images/pattern4.png","revision":"4c29905f"},{"url":"images/pattern5.png","revision":"27767e4b"},{"url":"images/pattern6.png","revision":"54e9be30"},{"url":"images/preview.png","revision":"d30e01fe"},{"url":"images/style-presets/ancient.avif","revision":"1f8ce67c"},{"url":"images/style-presets/atlas.avif","revision":"8c4871c4"},{"url":"images/style-presets/cinderwood.avif","revision":"c24dd37c"},{"url":"images/style-presets/clean.avif","revision":"c4cccc45"},{"url":"images/style-presets/cyberpunk.avif","revision":"48b0c56e"},{"url":"images/style-presets/darkSeas.avif","revision":"44b7954c"},{"url":"images/style-presets/default.avif","revision":"347a7e43"},{"url":"images/style-presets/frostbite.avif","revision":"bbbbaeef"},{"url":"images/style-presets/gloom.avif","revision":"0ab45eb3"},{"url":"images/style-presets/ink.avif","revision":"b622b205"},{"url":"images/style-presets/light.avif","revision":"7196d45a"},{"url":"images/style-presets/monochrome.avif","revision":"39b3cdd1"},{"url":"images/style-presets/night.avif","revision":"8d13e517"},{"url":"images/style-presets/pale.avif","revision":"6827632a"},{"url":"images/style-presets/watercolor.avif","revision":"e0c90db2"},{"url":"images/textures/antique-big.jpg","revision":"e018ce4b"},{"url":"images/textures/antique-small.jpg","revision":"18ebde80"},{"url":"images/textures/folded-paper-big.jpg","revision":"eb156d1b"},{"url":"images/textures/folded-paper-small.jpg","revision":"d4588330"},{"url":"images/textures/gray-paper.jpg","revision":"79d3e355"},{"url":"images/textures/iran-small.jpg","revision":"7a2c9c37"},{"url":"images/textures/marble-big.jpg","revision":"264f0ff8"},{"url":"images/textures/marble-blue-big.jpg","revision":"85017608"},{"url":"images/textures/marble-blue-small.jpg","revision":"7aa3717b"},{"url":"images/textures/marble-small.jpg","revision":"062aabd9"},{"url":"images/textures/mars-big.jpg","revision":"e835a07b"},{"url":"images/textures/mars-small.jpg","revision":"6cefbda7"},{"url":"images/textures/mauritania-small.jpg","revision":"8886930b"},{"url":"images/textures/mercury-big.jpg","revision":"1603b5c7"},{"url":"images/textures/mercury-small.jpg","revision":"334fbff6"},{"url":"images/textures/ocean.jpg","revision":"4fc82bfc"},{"url":"images/textures/pergamena-small.jpg","revision":"eeb50ab4"},{"url":"images/textures/plaster.jpg","revision":"0094ce95"},{"url":"images/textures/soiled-paper-vertical.png","revision":"0b33f76d"},{"url":"images/textures/soiled-paper.jpg","revision":"af3e72ba"},{"url":"images/textures/spain-small.jpg","revision":"c7fdf23d"},{"url":"images/textures/timbercut-big.jpg","revision":"1f009d0e"},{"url":"images/textures/timbercut-small.jpg","revision":"93c12f56"},{"url":"images/waves.png","revision":"d6665b72"},{"url":"images/whitecaps.png","revision":"02c85e61"},{"url":"index-COZyPlgz.js","revision":"551d4fa1"},{"url":"index-DzK-m6QN.css","revision":"0c18e1d8"},{"url":"index.html","revision":"d8d0a65c"},{"url":"infernal-CpzGnCWh.js","revision":"c950c5d2"},{"url":"inuit-DtIBOKHY.js","revision":"c3e75f2a"},{"url":"iranian-Bftupqx9.js","revision":"134a33a8"},{"url":"iroquoian-CRb5Guy3.js","revision":"684ad703"},{"url":"it-DY_g9Ky_.js","revision":"06886914"},{"url":"italian-DEAMQ2JN.js","revision":"7ca30f08"},{"url":"ja-CBKusVM3.js","revision":"a3f37be1"},{"url":"japanese-VHLA14JE.js","revision":"a7db3588"},{"url":"journey-editor-VxkDTAMm.js","revision":"f7f1ed93"},{"url":"journey-travel-BwZFrGfO.js","revision":"94c8a5d9"},{"url":"journeys-generator-PY7zKXRx.js","revision":"7e924638"},{"url":"journeys-overview-udLTL_qp.js","revision":"6a9d3dda"},{"url":"jszip.min-DHI56sS5.js","revision":"550a01ac"},{"url":"karnataka-B98TjwrK.js","revision":"274962f5"},{"url":"khmer-B8PQvpAA.js","revision":"146d5303"},{"url":"ko-CP42F6CF.js","revision":"5370ef85"},{"url":"korean-D8bg2oPh.js","revision":"d43b6860"},{"url":"label-creator-CMhx2KG2.js","revision":"3c9ecd05"},{"url":"labels-editor-CraV3WGx.js","revision":"7a982a26"},{"url":"labels-group-editor-D0J4tpvN.js","revision":"754095fe"},{"url":"labels-overview-HzNHaDdS.js","revision":"ddace997"},{"url":"lakes-editor-BevpI3vO.js","revision":"2df19a87"},{"url":"layers-BieeO5oI.js","revision":"7c2a38e3"},{"url":"layers-order-BTG5g1Hv.js","revision":"69664f04"},{"url":"levantine-Eg_kP9p9.js","revision":"e7e8c283"},{"url":"limitation-picker-BNchvjF0.js","revision":"59ff67a5"},{"url":"line-weights-DMXPYRDE.js","revision":"3eb2ea6e"},{"url":"linear-asdZ4baB.js","revision":"a7fb841b"},{"url":"lithuanian-UkEOwt_y.js","revision":"2bc17b60"},{"url":"load-DKt7lW78.js","revision":"38010ec3"},{"url":"local-db-TeeI9UQv.js","revision":"63228df1"},{"url":"logger-mqc6L8RD.js","revision":"5e13678c"},{"url":"lore-editor-B-RvL-rf.js","revision":"ef426dba"},{"url":"malay-Bes2ueEU.js","revision":"f54b9b27"},{"url":"manifest.webmanifest","revision":"b989c1f5"},{"url":"maori-Cr3MFa_F.js","revision":"ba0b56fa"},{"url":"map-brush-DgYAY3w2.js","revision":"448f76ab"},{"url":"map-history-K5qw7kQV.js","revision":"a74fcac9"},{"url":"map-placement-62Ldsh1s.js","revision":"8321c339"},{"url":"map-restoration-Bm0j564Q.js","revision":"1a0b142e"},{"url":"markdown-CKLBkj6p.js","revision":"d0c2a7d9"},{"url":"marker-creator-B-zIN5uk.js","revision":"849e4184"},{"url":"markers-editor-CIqU_-O1.js","revision":"f9e9b356"},{"url":"markers-in-radius-CNp8Qc3e.js","revision":"af273941"},{"url":"markers-overview-B6EejhU0.js","revision":"74036d71"},{"url":"markers-settings-B1MoVXWC.js","revision":"e5dce65f"},{"url":"market-deals-overview-Ckpc-mCL.js","revision":"0017c649"},{"url":"market-overview-BQofOKxX.js","revision":"52ac0295"},{"url":"markets-overview-B0LCh_ir.js","revision":"c9ddc8f2"},{"url":"maya-DFS4x615.js","revision":"87f144f6"},{"url":"measurers-editor-BDX5UjMu.js","revision":"e9a131c1"},{"url":"measurers-generator-DazKvylb.js","revision":"b5a6a570"},{"url":"mesopotamian-BtU0q4MZ.js","revision":"4d14ac1a"},{"url":"military-generator-L7GL5ScH.js","revision":"eaf4ffad"},{"url":"military-overview-BO9gc3MB.js","revision":"0a2be536"},{"url":"minimap-CWD9vht2.js","revision":"ec00c7a9"},{"url":"mongolian-Db_uD1Pd.js","revision":"a196b9fc"},{"url":"nahuatl-NRIhwGpE.js","revision":"1c72bc22"},{"url":"name-concepts-B6wqJbI6.js","revision":"daa44d67"},{"url":"name-editor-BCB_Onf2.js","revision":"944d0165"},{"url":"name-patterns-DkQyZUMm.js","revision":"ded1f557"},{"url":"named-places-Lioo174M.js","revision":"9ab5d198"},{"url":"namesbase-editor-BEA-okNI.js","revision":"ea661e72"},{"url":"namesbase-file-Cczwk5Mm.js","revision":"e1d81784"},{"url":"namesbases-overview-BI_P7I1R.js","revision":"5ba18a0e"},{"url":"navajo-DvMswPZa.js","revision":"58a0b5cf"},{"url":"nigerian-Cxf9C-7C.js","revision":"287a9c60"},{"url":"nl-BT1KCgW8.js","revision":"07e766c7"},{"url":"node-utils-DZOQ1SIg.js","revision":"d7182fd7"},{"url":"nordic-DMryaDVM.js","revision":"1caae068"},{"url":"notes-editor-DFLwyVKG.js","revision":"4a0550f5"},{"url":"notes-editor-DVB7LGv8.css","revision":"f77202e3"},{"url":"notes-fCRnOtG9.js","revision":"d58051b6"},{"url":"notices-D9Mlby4i.js","revision":"4090380b"},{"url":"ojibwe-DX5MwWxl.js","revision":"4dc85898"},{"url":"omnibar-CUNfJ9gJ.js","revision":"d06c2749"},{"url":"options-model-7_SKwtv2.js","revision":"fd9b8095"},{"url":"orc-B0wHelOd.js","revision":"3d865146"},{"url":"ordinaries-DXI0TOB4.js","revision":"79525c24"},{"url":"pack-CyBKcrr4.js","revision":"f082fa13"},{"url":"pack-generator-_h43_zbv.js","revision":"eea62d8e"},{"url":"packed-graph-CEB7xWqO.js","revision":"6e85a573"},{"url":"paint-editor-DU9W0szB.js","revision":"c94d24c4"},{"url":"phoenician-DFN-7zyl.js","revision":"a23e3dce"},{"url":"pictures-Dr3oJEKc.js","revision":"e5897379"},{"url":"pl-DlLZuO0x.js","revision":"409bfc07"},{"url":"platform-ls4eQdil.js","revision":"4947eafc"},{"url":"polish-BjFGMoBO.js","revision":"a19b064c"},{"url":"portuguese-CdQaDd0V.js","revision":"e972ca8f"},{"url":"production-chains--F9Jj4n7.js","revision":"617d8639"},{"url":"production-generator-ByoegoiA.js","revision":"fd33ab69"},{"url":"prosperity-CxcqafeQ.js","revision":"85fc9fb2"},{"url":"provinces-editor-LtPRzKX3.js","revision":"a83c2c36"},{"url":"provinces-regeneration-DvH7AhcY.js","revision":"8b7e147b"},{"url":"pt-BR-CQOAb_eg.js","revision":"c253b099"},{"url":"pt-CAljHMGb.js","revision":"9f60ed03"},{"url":"quechua-DU_q_pfM.js","revision":"f8271c51"},{"url":"quenya-Cm50K4zR.js","revision":"db5db41c"},{"url":"regiment-editor-DNLOpB9z.js","revision":"54136325"},{"url":"regiments-overview-CpZ3T6uj.js","revision":"8325094b"},{"url":"registry-CwrTqJ86.js","revision":"f6d60ff3"},{"url":"release-notes-DV5D52R1.js","revision":"1d53b3fb"},{"url":"relief-editor-B7ypgkKv.js","revision":"827415a9"},{"url":"relief-pool-editor-CoY7w-2p.js","revision":"661dec03"},{"url":"relief-previews-DB3j5xMZ.js","revision":"5eba06c4"},{"url":"relief-rules-editor-vOejMkea.js","revision":"1f96dbd3"},{"url":"religions-editor-DeTsplgO.js","revision":"8a7d02ad"},{"url":"reveal-CikfgwrL.js","revision":"bb836db5"},{"url":"river-auto-creator-3xOh49GN.js","revision":"6e12c43a"},{"url":"river-creator-sQiNakRx.js","revision":"5e9a0ad0"},{"url":"river-editor-Zy5q0vvA.js","revision":"bac167bb"},{"url":"river-groups-editor-eByCzZm5.js","revision":"2b959f8a"},{"url":"rivers-overview-B5H0ETzc.js","revision":"8a9b42f4"},{"url":"ro-C1NKNBu3.js","revision":"70720bb3"},{"url":"robotic-SFESCask.js","revision":"77ebcdf0"},{"url":"rolldown-runtime-COiEfhsA.js","revision":"174e7e98"},{"url":"roman-Dl3-qdct.js","revision":"b2ef66a3"},{"url":"romanian-CvyQx7M5.js","revision":"dd7e7801"},{"url":"route-creator-DHmYVI_m.js","revision":"01223de1"},{"url":"route-editor-B4PDtsK9.js","revision":"87534a22"},{"url":"route-groups-editor-DjLBksf5.js","revision":"91131707"},{"url":"routes-overview-DEY_6Q8s.js","revision":"95c85c43"},{"url":"ru-DGqhL-nP.js","revision":"179f083f"},{"url":"ruthenian-DVbEpwbm.js","revision":"3c8999f4"},{"url":"sanskrit-D6AhU7Je.js","revision":"720b45d7"},{"url":"schema-form-CJo4t9Xz.js","revision":"1c6b1bf5"},{"url":"serbian-DG64XugW.js","revision":"e12092f8"},{"url":"serpents-CUe5QSHC.js","revision":"5e62deed"},{"url":"services-DkUlPbJf.js","revision":"d1e2f200"},{"url":"shields-QQIBRbRT.js","revision":"20fc9de2"},{"url":"sindarin-CerLJCxp.js","revision":"9839abd6"},{"url":"siouan-cLBytvFv.js","revision":"3a82eed9"},{"url":"songhai-BMXsMwc3.js","revision":"f90c5359"},{"url":"sortable-list-DYJVCg0u.js","revision":"fff00793"},{"url":"sortable-list-z9wS_2BE.css","revision":"597f47cc"},{"url":"stability-CZwJuXmQ.js","revision":"b73082d2"},{"url":"stability-overview-BGRPuij0.js","revision":"cda68b1f"},{"url":"state-B2hBYDzv.js","revision":"566a1269"},{"url":"state-budget-editor-C1hrL3K8.js","revision":"9aa87830"},{"url":"state-editor-CqS9NnXJ.js","revision":"4d6137ff"},{"url":"states-overview-rAJPjDR0.js","revision":"bf43541b"},{"url":"status-line-BXymBlDz.js","revision":"dbfc5f2b"},{"url":"stratify-CGdiYggi.js","revision":"171bdc70"},{"url":"style-BAuPe7ZL.js","revision":"01404c83"},{"url":"style-preset-CnkRnlnE.js","revision":"f40e8c57"},{"url":"style-presets-B4o71fPH.js","revision":"9f5f63a5"},{"url":"style-reference-BwxCJlxp.js","revision":"547e3d22"},{"url":"style-writer-BdR0bwVD.js","revision":"df121121"},{"url":"styles-3xeVitlP.js","revision":"b00d64b8"},{"url":"styles/ancient.json","revision":"d7665409"},{"url":"styles/atlas.json","revision":"96de5274"},{"url":"styles/cinderwood.json","revision":"93dc4b67"},{"url":"styles/clean.json","revision":"ad65ab22"},{"url":"styles/cyberpunk.json","revision":"95917ea3"},{"url":"styles/darkSeas.json","revision":"bc50288a"},{"url":"styles/frostbite.json","revision":"18bc213e"},{"url":"styles/gloom.json","revision":"373b3ad4"},{"url":"styles/ink.json","revision":"5549e625"},{"url":"styles/light.json","revision":"9ba5cb9f"},{"url":"styles/monochrome.json","revision":"724d3ede"},{"url":"styles/night.json","revision":"e9310c6b"},{"url":"styles/pale.json","revision":"fa2fc1b8"},{"url":"styles/watercolor.json","revision":"b68f22fb"},{"url":"submap-tool-B2FGMTPA.js","revision":"6f58efea"},{"url":"sv-CtFmVLPX.js","revision":"7f4eed2d"},{"url":"swahili-CMkjf-iY.js","revision":"19267117"},{"url":"tagalog-BQYEhpnz.js","revision":"10f68ef8"},{"url":"temperature-generator-BY6MPmmm.js","revision":"0a053261"},{"url":"temperature-graph-DDwKwhhm.js","revision":"15a5c207"},{"url":"textures-Dmv3UJQa.js","revision":"a882820a"},{"url":"th-BrC7hoIX.js","revision":"df4cebb5"},{"url":"thai-Dc-MInHt.js","revision":"3d2c92b6"},{"url":"tibetan-Y7wmsvJA.js","revision":"e3b316e5"},{"url":"tinctures-CsgIeV6I.js","revision":"f7c1cb15"},{"url":"tip-markup-D8Ur4SvI.js","revision":"3de97cc8"},{"url":"toasts-DsaQWZkL.js","revision":"ed4a9758"},{"url":"tr-CSs1hr4-.js","revision":"21b6a6a0"},{"url":"trade-animation-editor-1NEIUA8O.js","revision":"f0d2b1b0"},{"url":"trade-details-BifUJkxQ.js","revision":"56d0b933"},{"url":"transform-tool-Bna_U-JX.js","revision":"4b12950c"},{"url":"transport-editor-C1cPxnkJ.js","revision":"73e028fe"},{"url":"turkic-Dt2A9waJ.js","revision":"980fb6ac"},{"url":"turkish-BTPbpNHY.js","revision":"e974aaca"},{"url":"ui-tour-BLrQ5kpF.js","revision":"08e363a5"},{"url":"uk-DF9eumLJ.js","revision":"7392e486"},{"url":"units-ZBYdi_vD.js","revision":"3d6984ad"},{"url":"units-editor-C9BW_gya.js","revision":"4d12a739"},{"url":"valyrian-D9M0lmSE.js","revision":"85652a95"},{"url":"vi-CPok4NuU.js","revision":"9dd90d70"},{"url":"vietnamese-AS0L6Pup.js","revision":"28dbd7c2"},{"url":"view-3d-B2a4JXFB.js","revision":"b3aa0cee"},{"url":"view-3d-renderer-CTEtLM-T.js","revision":"34f0036f"},{"url":"viewport-CfsP9UXS.js","revision":"7f81ff51"},{"url":"welsh-pd-h2EuP.js","revision":"20987e72"},{"url":"world-BsAsNOnB.js","revision":"d0ee0714"},{"url":"world-configurator-BkiNTo4q.js","revision":"c86501be"},{"url":"wrap-tool-BIXj2yDc.js","revision":"b544131f"},{"url":"zh-CSD_5QGZ.js","revision":"e78cf6b6"},{"url":"zh-TW-BbvRno3k.js","revision":"8acbe573"},{"url":"zones-editor-C0b68uN5.js","revision":"3228d150"},{"url":"zoom-DssEiR_K.js","revision":"8f796428"},{"url":"zulu-B88gNMnP.js","revision":"3fcc2824"}] || []);
const assets = new CacheFirst({
  cacheName: precache.strategy.cacheName,
  plugins: [...precache.strategy.plugins, new CacheableResponsePlugin({statuses: [200]})]
});
const runtimeAssets = new CacheFirst({
  cacheName: "fmg-assets",
  plugins: [...assets.plugins, new ExpirationPlugin({maxEntries: 100, maxAgeSeconds: 30 * DAY})]
});
const indexURL = new URL("index.html", self.location.href).href;
const offlineCacheName = `fmg-offline-${self.registration.scope}`;
let offlineDownload;

registerRoute(
  ({request}) => request.mode === "navigate",
  new NetworkFirst({
    networkTimeoutSeconds: 15,
    cacheName: "fmg-html",
    plugins: [
      new CacheableResponsePlugin({statuses: [0, 200]}),
      {cachedResponseWillBeUsed: async ({cachedResponse}) => (await offlinePage()) || cachedResponse}
    ]
  })
);

cleanupOutdatedCaches();
const assetRoute = new PrecacheRoute(precache, {ignoreURLParametersMatching: [/.*/]});
registerRoute(assetRoute.match, async options => {
  const stamp = options.url.searchParams.get("v");
  if (/^[a-f0-9]{8}$/.test(stamp)) {
    // Keep content-hash stamps from stamp-assets.js tied to their original revision.
    const key = new URL(options.params.cacheKey);
    key.searchParams.set("__WB_REVISION__", stamp);
    options.params.cacheKey = key.href;
  }
  return (await caches.match(options.params.cacheKey, {cacheName: assets.cacheName})) || runtimeAssets.handle(options);
});

self.addEventListener("message", event => {
  if (event.data?.type !== "CACHE_OFFLINE") return;
  offlineDownload ||= cacheOffline(event).finally(() => { offlineDownload = undefined; });
  event.waitUntil(offlineDownload.then(
    () => event.ports[0]?.postMessage({type: "CACHE_OFFLINE", ok: true}),
    error => {
      console.warn("Offline caching failed: ", error);
      event.ports[0]?.postMessage({type: "CACHE_OFFLINE", ok: false});
    }
  ));
});

async function cacheOffline(event) {
  const offlineCache = await caches.open(offlineCacheName);
  const previous = await offlinePage();
  if (previous) await offlineCache.put(indexURL, previous);

  // Commit the offline page and remove old assets only after the whole download succeeds.
  const urls = precache.getCachedURLs().filter(url => url !== indexURL);
  urls.push(indexURL);
  for (const url of urls) {
    const request = new Request(url, {cache: "reload", credentials: "same-origin"});
    const [response] = await Promise.all(assets.handleAll({event, request}));
    if (response.status !== 200) throw new Error(`Cannot cache ${url}: ${response.status}`);
  }
  await offlineCache.put(indexURL, await precache.matchPrecache(indexURL));
  await precache.activate(event);
}

async function offlinePage() {
  const offlineCache = await caches.open(offlineCacheName);
  const cache = await caches.open(assets.cacheName);
  return (await offlineCache.match(indexURL)) || cache.match(indexURL, {ignoreSearch: true});
}

setCatchHandler(async ({request}) => {
  if (request.mode === "navigate") return (await offlinePage()) || Response.error();
  const cache = await caches.open(assets.cacheName);
  return (await cache.match(request, {ignoreSearch: true})) || Response.error();
});

const retainedAssets = {
  cachedResponseWillBeUsed: async ({request, cachedResponse}) =>
    cachedResponse || caches.match(request, {cacheName: assets.cacheName, ignoreSearch: true})
};

// Google-hosted scripts (analytics) are left to the browser: with a blocker installed the
// request never gets a response, and a worker strategy would surface that as an uncaught error
registerRoute(
  ({request, url}) =>
    request.destination === "script" &&
    !url.pathname.endsWith("min.js") &&
    !url.hostname.includes("google"),
  new StaleWhileRevalidate({
    cacheName: "fmg-scripts",
    plugins: [
      new CacheableResponsePlugin({statuses: [0, 200]}),
      new ExpirationPlugin({maxEntries: 100, maxAgeSeconds: 30 * DAY}),
      retainedAssets
    ]
  })
);

registerRoute(
  ({request}) => request.destination === "style",
  new CacheFirst({
    cacheName: "fmg-stylesheets",
    plugins: [
      new CacheableResponsePlugin({statuses: [0, 200]}),
      new ExpirationPlugin({maxEntries: 100, maxAgeSeconds: 30 * DAY}),
      retainedAssets
    ]
  })
);

registerRoute(
  ({request, url}) => request.destination === "script" && url.pathname.endsWith("min.js"),
  new CacheFirst({
    cacheName: "fmg-libs",
    plugins: [
      new CacheableResponsePlugin({statuses: [0, 200]}),
      new ExpirationPlugin({maxEntries: 100, maxAgeSeconds: 30 * DAY}),
      retainedAssets
    ]
  })
);

registerRoute(
  new RegExp(".json$"),
  new CacheFirst({
    cacheName: "fmg-json",
    plugins: [
      new CacheableResponsePlugin({statuses: [0, 200]}),
      new ExpirationPlugin({maxEntries: 100, maxAgeSeconds: 30 * DAY}),
      retainedAssets
    ]
  })
);

registerRoute(
  ({request}) => request.destination === "image",
  new CacheFirst({
    cacheName: "fmg-images",
    plugins: [
      new CacheableResponsePlugin({statuses: [0, 200]}),
      new ExpirationPlugin({maxEntries: 100, maxAgeSeconds: 60 * DAY}),
      retainedAssets
    ]
  })
);

registerRoute(
  ({request}) => request.destination === "font",
  new CacheFirst({
    cacheName: "fmg-fonts",
    plugins: [
      new CacheableResponsePlugin({statuses: [0, 200]}),
      new ExpirationPlugin({maxEntries: 100, maxAgeSeconds: 60 * DAY}),
      retainedAssets
    ]
  })
);

