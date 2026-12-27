import{B as i,H as e,V as t}from"./utils-MMIp77hS.js";import{_ as n}from"./errorBoundaries-C0BopMxP.js";import{t as r}from"./jsx-runtime-Bf9orcBD.js";import{A as a,B as o,C as s,D as c,E as l,F as u,G as d,H as f,I as p,L as m,M as h,N as g,O as _,P as v,R as y,S as b,T as x,U as S,V as C,W as w,_ as T,a as E,b as D,d as O,f as k,g as A,h as j,i as M,j as N,k as P,m as ee,n as te,o as F,p as ne,r as re,s as I,t as L,u as ie,v as R,w as V,x as B,y as ae,z}from"./dist-CJwsmGaU.js";import{t as oe}from"./Container-B30SGUB2.js";var H=e(i(),1),se=e(n(),1),U=r();function ce(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}function le(e,t){var n=typeof Symbol<`u`&&e[Symbol.iterator]||e[`@@iterator`];if(!n){if(Array.isArray(e)||(n=me(e))||t&&e&&typeof e.length==`number`){n&&(e=n);var r=0,i=function(){};return{s:i,n:function(){return r>=e.length?{done:!0}:{done:!1,value:e[r++]}},e:function(e){throw e},f:i}}throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var a,o=!0,s=!1;return{s:function(){n=n.call(e)},n:function(){var e=n.next();return o=e.done,e},e:function(e){s=!0,a=e},f:function(){try{o||n.return==null||n.return()}finally{if(s)throw a}}}}function W(e,t,n){return(t=fe(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function ue(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function G(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?ue(Object(n),!0).forEach(function(t){W(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):ue(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}function de(e,t){return function(e){if(Array.isArray(e))return e}(e)||function(e,t){var n=e==null?null:typeof Symbol<`u`&&e[Symbol.iterator]||e[`@@iterator`];if(n!=null){var r,i,a,o,s=[],c=!0,l=!1;try{if(a=(n=n.call(e)).next,t===0){if(Object(n)!==n)return;c=!1}else for(;!(c=(r=a.call(n)).done)&&(s.push(r.value),s.length!==t);c=!0);}catch(e){l=!0,i=e}finally{try{if(!c&&n.return!=null&&(o=n.return(),Object(o)!==o))return}finally{if(l)throw i}}return s}}(e,t)||me(e,t)||function(){throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}()}function K(e){return function(e){if(Array.isArray(e))return ce(e)}(e)||function(e){if(typeof Symbol<`u`&&e[Symbol.iterator]!=null||e[`@@iterator`]!=null)return Array.from(e)}(e)||me(e)||function(){throw TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}()}function fe(e){var t=function(e,t){if(typeof e!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return String(e)}(e,`string`);return typeof t==`symbol`?t:t+``}function pe(e){"@babel/helpers - typeof";return pe=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},pe(e)}function me(e,t){if(e){if(typeof e==`string`)return ce(e,t);var n={}.toString.call(e).slice(8,-1);return n===`Object`&&e.constructor&&(n=e.constructor.name),n===`Map`||n===`Set`?Array.from(e):n===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?ce(e,t):void 0}}var he=function(){},ge={},_e={},et=null,tt={mark:he,measure:he};try{typeof window<`u`&&(ge=window),typeof document<`u`&&(_e=document),typeof MutationObserver<`u`&&(et=MutationObserver),typeof performance<`u`&&(tt=performance)}catch{}var nt=(ge.navigator||{}).userAgent,rt=nt===void 0?``:nt,it=ge,q=_e,at=et,ot=tt;it.document;var J=!!q.documentElement&&!!q.head&&typeof q.addEventListener==`function`&&typeof q.createElement==`function`,st=~rt.indexOf(`MSIE`)||~rt.indexOf(`Trident/`),ct,lt=/fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt|sldr|slpdr|pr|ms|vs)?[\-\ ]/,ut=/Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Slab Duo|Slab Press Duo|Pixel|Mosaic|Vellum|Whiteboard)?.*/i,dt={classic:{fa:`solid`,fas:`solid`,"fa-solid":`solid`,far:`regular`,"fa-regular":`regular`,fal:`light`,"fa-light":`light`,fat:`thin`,"fa-thin":`thin`,fab:`brands`,"fa-brands":`brands`},duotone:{fa:`solid`,fad:`solid`,"fa-solid":`solid`,"fa-duotone":`solid`,fadr:`regular`,"fa-regular":`regular`,fadl:`light`,"fa-light":`light`,fadt:`thin`,"fa-thin":`thin`},sharp:{fa:`solid`,fass:`solid`,"fa-solid":`solid`,fasr:`regular`,"fa-regular":`regular`,fasl:`light`,"fa-light":`light`,fast:`thin`,"fa-thin":`thin`},"sharp-duotone":{fa:`solid`,fasds:`solid`,"fa-solid":`solid`,fasdr:`regular`,"fa-regular":`regular`,fasdl:`light`,"fa-light":`light`,fasdt:`thin`,"fa-thin":`thin`},slab:{"fa-regular":`regular`,faslr:`regular`},"slab-press":{"fa-regular":`regular`,faslpr:`regular`},"slab-duo":{"fa-regular":`regular`,fasldr:`regular`},"slab-press-duo":{"fa-regular":`regular`,faslpdr:`regular`},thumbprint:{"fa-light":`light`,fatl:`light`},vellum:{"fa-solid":`solid`,favs:`solid`},pixel:{"fa-regular":`regular`,fapr:`regular`},mosaic:{"fa-solid":`solid`,fams:`solid`},whiteboard:{"fa-semibold":`semibold`,fawsb:`semibold`},notdog:{"fa-solid":`solid`,fans:`solid`},"notdog-duo":{"fa-solid":`solid`,fands:`solid`},etch:{"fa-solid":`solid`,faes:`solid`},graphite:{"fa-thin":`thin`,fagt:`thin`},jelly:{"fa-regular":`regular`,fajr:`regular`},"jelly-fill":{"fa-regular":`regular`,fajfr:`regular`},"jelly-duo":{"fa-regular":`regular`,fajdr:`regular`},chisel:{"fa-regular":`regular`,facr:`regular`},utility:{"fa-semibold":`semibold`,fausb:`semibold`},"utility-duo":{"fa-semibold":`semibold`,faudsb:`semibold`},"utility-fill":{"fa-semibold":`semibold`,faufsb:`semibold`}},ft={GROUP:`duotone-group`,SWAP_OPACITY:`swap-opacity`,PRIMARY:`primary`,SECONDARY:`secondary`},pt=[`fa-classic`,`fa-duotone`,`fa-sharp`,`fa-sharp-duotone`,`fa-thumbprint`,`fa-whiteboard`,`fa-notdog`,`fa-notdog-duo`,`fa-chisel`,`fa-etch`,`fa-graphite`,`fa-jelly`,`fa-jelly-fill`,`fa-jelly-duo`,`fa-slab`,`fa-slab-press`,`fa-slab-press-duo`,`fa-slab-duo`,`fa-mosaic`,`fa-pixel`,`fa-vellum`,`fa-utility`,`fa-utility-duo`,`fa-utility-fill`],Y=`classic`,mt=`duotone`,ht=`sharp`,gt=`sharp-duotone`,_t=`chisel`,en=`etch`,tn=`graphite`,nn=`jelly`,rn=`jelly-duo`,an=`jelly-fill`,on=`mosaic`,sn=`notdog`,cn=`notdog-duo`,ln=`pixel`,un=`slab`,dn=`slab-duo`,fn=`slab-press`,pn=`slab-press-duo`,mn=`thumbprint`,hn=`utility`,gn=`utility-duo`,_n=`utility-fill`,er=`vellum`,tr=`whiteboard`,nr=[Y,mt,ht,gt,_t,en,tn,nn,rn,an,on,sn,cn,ln,un,dn,fn,pn,mn,hn,gn,_n,er,tr];ct={},W(W(W(W(W(W(W(W(W(W(ct,Y,`Classic`),mt,`Duotone`),ht,`Sharp`),gt,`Sharp Duotone`),_t,`Chisel`),en,`Etch`),tn,`Graphite`),nn,`Jelly`),rn,`Jelly Duo`),an,`Jelly Fill`),W(W(W(W(W(W(W(W(W(W(ct,on,`Mosaic`),sn,`Notdog`),cn,`Notdog Duo`),ln,`Pixel`),un,`Slab`),dn,`Slab Duo`),fn,`Slab Press`),pn,`Slab Press Duo`),mn,`Thumbprint`),hn,`Utility`),W(W(W(W(ct,gn,`Utility Duo`),_n,`Utility Fill`),er,`Vellum`),tr,`Whiteboard`);var rr={classic:{900:`fas`,400:`far`,normal:`far`,300:`fal`,100:`fat`},duotone:{900:`fad`,400:`fadr`,300:`fadl`,100:`fadt`},sharp:{900:`fass`,400:`fasr`,300:`fasl`,100:`fast`},"sharp-duotone":{900:`fasds`,400:`fasdr`,300:`fasdl`,100:`fasdt`},slab:{400:`faslr`},"slab-press":{400:`faslpr`},"slab-duo":{400:`fasldr`},"slab-press-duo":{400:`faslpdr`},vellum:{900:`favs`},mosaic:{900:`fams`},pixel:{400:`fapr`},whiteboard:{600:`fawsb`},thumbprint:{300:`fatl`},notdog:{900:`fans`},"notdog-duo":{900:`fands`},etch:{900:`faes`},graphite:{100:`fagt`},chisel:{400:`facr`},jelly:{400:`fajr`},"jelly-fill":{400:`fajfr`},"jelly-duo":{400:`fajdr`},utility:{600:`fausb`},"utility-duo":{600:`faudsb`},"utility-fill":{600:`faufsb`}},ir={"Font Awesome 7 Free":{900:`fas`,400:`far`},"Font Awesome 7 Pro":{900:`fas`,400:`far`,normal:`far`,300:`fal`,100:`fat`},"Font Awesome 7 Brands":{400:`fab`,normal:`fab`},"Font Awesome 7 Duotone":{900:`fad`,400:`fadr`,normal:`fadr`,300:`fadl`,100:`fadt`},"Font Awesome 7 Sharp":{900:`fass`,400:`fasr`,normal:`fasr`,300:`fasl`,100:`fast`},"Font Awesome 7 Sharp Duotone":{900:`fasds`,400:`fasdr`,normal:`fasdr`,300:`fasdl`,100:`fasdt`},"Font Awesome 7 Jelly":{400:`fajr`,normal:`fajr`},"Font Awesome 7 Jelly Fill":{400:`fajfr`,normal:`fajfr`},"Font Awesome 7 Jelly Duo":{400:`fajdr`,normal:`fajdr`},"Font Awesome 7 Slab":{400:`faslr`,normal:`faslr`},"Font Awesome 7 Slab Press":{400:`faslpr`,normal:`faslpr`},"Font Awesome 7 Slab Duo":{400:`fasldr`,normal:`fasldr`},"Font Awesome 7 Slab Press Duo":{400:`faslpdr`,normal:`faslpdr`},"Font Awesome 7 Pixel":{400:`fapr`,normal:`fapr`},"Font Awesome 7 Mosaic":{900:`fams`,normal:`fams`},"Font Awesome 7 Vellum":{900:`favs`,normal:`favs`},"Font Awesome 7 Thumbprint":{300:`fatl`,normal:`fatl`},"Font Awesome 7 Notdog":{900:`fans`,normal:`fans`},"Font Awesome 7 Notdog Duo":{900:`fands`,normal:`fands`},"Font Awesome 7 Etch":{900:`faes`,normal:`faes`},"Font Awesome 7 Graphite":{100:`fagt`,normal:`fagt`},"Font Awesome 7 Chisel":{400:`facr`,normal:`facr`},"Font Awesome 7 Whiteboard":{600:`fawsb`,normal:`fawsb`},"Font Awesome 7 Utility":{600:`fausb`,normal:`fausb`},"Font Awesome 7 Utility Duo":{600:`faudsb`,normal:`faudsb`},"Font Awesome 7 Utility Fill":{600:`faufsb`,normal:`faufsb`}},ar=new Map([[`classic`,{defaultShortPrefixId:`fas`,defaultStyleId:`solid`,styleIds:[`solid`,`regular`,`light`,`thin`,`brands`],futureStyleIds:[],defaultFontWeight:900}],[`duotone`,{defaultShortPrefixId:`fad`,defaultStyleId:`solid`,styleIds:[`solid`,`regular`,`light`,`thin`],futureStyleIds:[],defaultFontWeight:900}],[`sharp`,{defaultShortPrefixId:`fass`,defaultStyleId:`solid`,styleIds:[`solid`,`regular`,`light`,`thin`],futureStyleIds:[],defaultFontWeight:900}],[`sharp-duotone`,{defaultShortPrefixId:`fasds`,defaultStyleId:`solid`,styleIds:[`solid`,`regular`,`light`,`thin`],futureStyleIds:[],defaultFontWeight:900}],[`chisel`,{defaultShortPrefixId:`facr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`etch`,{defaultShortPrefixId:`faes`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`graphite`,{defaultShortPrefixId:`fagt`,defaultStyleId:`thin`,styleIds:[`thin`],futureStyleIds:[],defaultFontWeight:100}],[`jelly`,{defaultShortPrefixId:`fajr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`jelly-duo`,{defaultShortPrefixId:`fajdr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`jelly-fill`,{defaultShortPrefixId:`fajfr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`mosaic`,{defaultShortPrefixId:`fams`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`notdog`,{defaultShortPrefixId:`fans`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`notdog-duo`,{defaultShortPrefixId:`fands`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`pixel`,{defaultShortPrefixId:`fapr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`slab`,{defaultShortPrefixId:`faslr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`slab-duo`,{defaultShortPrefixId:`fasldr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`slab-press`,{defaultShortPrefixId:`faslpr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`slab-press-duo`,{defaultShortPrefixId:`faslpdr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`thumbprint`,{defaultShortPrefixId:`fatl`,defaultStyleId:`light`,styleIds:[`light`],futureStyleIds:[],defaultFontWeight:300}],[`utility`,{defaultShortPrefixId:`fausb`,defaultStyleId:`semibold`,styleIds:[`semibold`],futureStyleIds:[],defaultFontWeight:600}],[`utility-duo`,{defaultShortPrefixId:`faudsb`,defaultStyleId:`semibold`,styleIds:[`semibold`],futureStyleIds:[],defaultFontWeight:600}],[`utility-fill`,{defaultShortPrefixId:`faufsb`,defaultStyleId:`semibold`,styleIds:[`semibold`],futureStyleIds:[],defaultFontWeight:600}],[`vellum`,{defaultShortPrefixId:`favs`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`whiteboard`,{defaultShortPrefixId:`fawsb`,defaultStyleId:`semibold`,styleIds:[`semibold`],futureStyleIds:[],defaultFontWeight:600}]]),or={chisel:{regular:`facr`},classic:{brands:`fab`,light:`fal`,regular:`far`,solid:`fas`,thin:`fat`},duotone:{light:`fadl`,regular:`fadr`,solid:`fad`,thin:`fadt`},etch:{solid:`faes`},graphite:{thin:`fagt`},jelly:{regular:`fajr`},"jelly-duo":{regular:`fajdr`},"jelly-fill":{regular:`fajfr`},mosaic:{solid:`fams`},notdog:{solid:`fans`},"notdog-duo":{solid:`fands`},pixel:{regular:`fapr`},sharp:{light:`fasl`,regular:`fasr`,solid:`fass`,thin:`fast`},"sharp-duotone":{light:`fasdl`,regular:`fasdr`,solid:`fasds`,thin:`fasdt`},slab:{regular:`faslr`},"slab-duo":{regular:`fasldr`},"slab-press":{regular:`faslpr`},"slab-press-duo":{regular:`faslpdr`},thumbprint:{light:`fatl`},utility:{semibold:`fausb`},"utility-duo":{semibold:`faudsb`},"utility-fill":{semibold:`faufsb`},vellum:{solid:`favs`},whiteboard:{semibold:`fawsb`}},sr=[`fak`,`fa-kit`,`fakd`,`fa-kit-duotone`],cr={kit:{fak:`kit`,"fa-kit":`kit`},"kit-duotone":{fakd:`kit-duotone`,"fa-kit-duotone":`kit-duotone`}},lr=[`kit`];W(W({},`kit`,`Kit`),`kit-duotone`,`Kit Duotone`);var ur={kit:{"fa-kit":`fak`},"kit-duotone":{"fa-kit-duotone":`fakd`}},dr={"Font Awesome Kit":{400:`fak`,normal:`fak`},"Font Awesome Kit Duotone":{400:`fakd`,normal:`fakd`}},fr={kit:{fak:`fa-kit`},"kit-duotone":{fakd:`fa-kit-duotone`}},pr={kit:{kit:`fak`},"kit-duotone":{"kit-duotone":`fakd`}},mr,hr=[`fa-classic`,`fa-duotone`,`fa-sharp`,`fa-sharp-duotone`,`fa-thumbprint`,`fa-whiteboard`,`fa-notdog`,`fa-notdog-duo`,`fa-chisel`,`fa-etch`,`fa-graphite`,`fa-jelly`,`fa-jelly-fill`,`fa-jelly-duo`,`fa-slab`,`fa-slab-press`,`fa-slab-press-duo`,`fa-slab-duo`,`fa-mosaic`,`fa-pixel`,`fa-vellum`,`fa-utility`,`fa-utility-duo`,`fa-utility-fill`];mr={},W(W(W(W(W(W(W(W(W(W(mr,`classic`,`Classic`),`duotone`,`Duotone`),`sharp`,`Sharp`),`sharp-duotone`,`Sharp Duotone`),`chisel`,`Chisel`),`etch`,`Etch`),`graphite`,`Graphite`),`jelly`,`Jelly`),`jelly-duo`,`Jelly Duo`),`jelly-fill`,`Jelly Fill`),W(W(W(W(W(W(W(W(W(W(mr,`mosaic`,`Mosaic`),`notdog`,`Notdog`),`notdog-duo`,`Notdog Duo`),`pixel`,`Pixel`),`slab`,`Slab`),`slab-duo`,`Slab Duo`),`slab-press`,`Slab Press`),`slab-press-duo`,`Slab Press Duo`),`thumbprint`,`Thumbprint`),`utility`,`Utility`),W(W(W(W(mr,`utility-duo`,`Utility Duo`),`utility-fill`,`Utility Fill`),`vellum`,`Vellum`),`whiteboard`,`Whiteboard`),W(W({},`kit`,`Kit`),`kit-duotone`,`Kit Duotone`);var gr={classic:{"fa-brands":`fab`,"fa-duotone":`fad`,"fa-light":`fal`,"fa-regular":`far`,"fa-solid":`fas`,"fa-thin":`fat`},duotone:{"fa-regular":`fadr`,"fa-light":`fadl`,"fa-thin":`fadt`},sharp:{"fa-solid":`fass`,"fa-regular":`fasr`,"fa-light":`fasl`,"fa-thin":`fast`},"sharp-duotone":{"fa-solid":`fasds`,"fa-regular":`fasdr`,"fa-light":`fasdl`,"fa-thin":`fasdt`},slab:{"fa-regular":`faslr`},"slab-press":{"fa-regular":`faslpr`},"slab-duo":{"fa-regular":`fasldr`},"slab-press-duo":{"fa-regular":`faslpdr`},pixel:{"fa-regular":`fapr`},mosaic:{"fa-solid":`fams`},vellum:{"fa-solid":`favs`},whiteboard:{"fa-semibold":`fawsb`},thumbprint:{"fa-light":`fatl`},notdog:{"fa-solid":`fans`},"notdog-duo":{"fa-solid":`fands`},etch:{"fa-solid":`faes`},graphite:{"fa-thin":`fagt`},jelly:{"fa-regular":`fajr`},"jelly-fill":{"fa-regular":`fajfr`},"jelly-duo":{"fa-regular":`fajdr`},chisel:{"fa-regular":`facr`},utility:{"fa-semibold":`fausb`},"utility-duo":{"fa-semibold":`faudsb`},"utility-fill":{"fa-semibold":`faufsb`}},_r={classic:[`fas`,`far`,`fal`,`fat`,`fad`],duotone:[`fadr`,`fadl`,`fadt`],sharp:[`fass`,`fasr`,`fasl`,`fast`],"sharp-duotone":[`fasds`,`fasdr`,`fasdl`,`fasdt`],slab:[`faslr`],"slab-press":[`faslpr`],"slab-duo":[`fasldr`],"slab-press-duo":[`faslpdr`],pixel:[`fapr`],mosaic:[`fams`],vellum:[`favs`],whiteboard:[`fawsb`],thumbprint:[`fatl`],notdog:[`fans`],"notdog-duo":[`fands`],etch:[`faes`],graphite:[`fagt`],jelly:[`fajr`],"jelly-fill":[`fajfr`],"jelly-duo":[`fajdr`],chisel:[`facr`],utility:[`fausb`],"utility-duo":[`faudsb`],"utility-fill":[`faufsb`]},ei={classic:{fab:`fa-brands`,fad:`fa-duotone`,fal:`fa-light`,far:`fa-regular`,fas:`fa-solid`,fat:`fa-thin`},duotone:{fadr:`fa-regular`,fadl:`fa-light`,fadt:`fa-thin`},sharp:{fass:`fa-solid`,fasr:`fa-regular`,fasl:`fa-light`,fast:`fa-thin`},"sharp-duotone":{fasds:`fa-solid`,fasdr:`fa-regular`,fasdl:`fa-light`,fasdt:`fa-thin`},slab:{faslr:`fa-regular`},"slab-press":{faslpr:`fa-regular`},"slab-duo":{fasldr:`fa-regular`},"slab-press-duo":{faslpdr:`fa-regular`},pixel:{fapr:`fa-regular`},mosaic:{fams:`fa-solid`},vellum:{favs:`fa-solid`},whiteboard:{fawsb:`fa-semibold`},thumbprint:{fatl:`fa-light`},notdog:{fans:`fa-solid`},"notdog-duo":{fands:`fa-solid`},etch:{faes:`fa-solid`},graphite:{fagt:`fa-thin`},jelly:{fajr:`fa-regular`},"jelly-fill":{fajfr:`fa-regular`},"jelly-duo":{fajdr:`fa-regular`},chisel:{facr:`fa-regular`},utility:{fausb:`fa-semibold`},"utility-duo":{faudsb:`fa-semibold`},"utility-fill":{faufsb:`fa-semibold`}},ti=`fa.fas.far.fal.fat.fad.fadr.fadl.fadt.fab.fass.fasr.fasl.fast.fasds.fasdr.fasdl.fasdt.faslr.faslpr.fasldr.faslpdr.fapr.fams.favs.fawsb.fatl.fans.fands.faes.fagt.fajr.fajfr.fajdr.facr.fausb.faudsb.faufsb`.split(`.`).concat(hr,[`fa-solid`,`fa-regular`,`fa-light`,`fa-thin`,`fa-duotone`,`fa-brands`,`fa-semibold`]),ni=[`solid`,`regular`,`light`,`thin`,`duotone`,`brands`,`semibold`],ri=[1,2,3,4,5,6,7,8,9,10],ii=ri.concat([11,12,13,14,15,16,17,18,19,20]),ai=[].concat(K(Object.keys(_r)),ni,[`aw`,`fw`,`pull-left`,`pull-right`],`2xs.xs.sm.lg.xl.2xl.beat.beat-fade.border.bounce.buzz.canvas-square.canvas-roomy.fade.flip-360.flip-both.flip-horizontal.flip-vertical.flip.float.inverse.jello.layers.layers-bottom-left.layers-bottom-right.layers-counter.layers-text.layers-top-left.layers-top-right.li.pull-end.pull-start.pulse.rotate-180.rotate-270.rotate-90.rotate-by.shake.spin-pulse.spin-reverse.spin.spin-snap.spin-snap-4.spin-snap-8.stack-1x.stack-2x.stack.swing.ul.wag.width-auto.width-fixed.duotone-group.swap-opacity.primary.secondary`.split(`.`)).concat(ri.map(function(e){return`${e}x`})).concat(ii.map(function(e){return`w-${e}`})),oi={"Font Awesome 5 Free":{900:`fas`,400:`far`},"Font Awesome 5 Pro":{900:`fas`,400:`far`,normal:`far`,300:`fal`},"Font Awesome 5 Brands":{400:`fab`,normal:`fab`},"Font Awesome 5 Duotone":{900:`fad`}},si=`___FONT_AWESOME___`,ci=16,li=`fa`,ui=`svg-inline--fa`,di=`data-fa-i2svg`,fi=`data-fa-pseudo-element`,pi=`data-fa-pseudo-element-pending`,mi=`data-prefix`,hi=`data-icon`,gi=`fontawesome-i2svg`,_i=`async`,ea=[`HTML`,`HEAD`,`STYLE`,`SCRIPT`],ta=[`::before`,`::after`,`:before`,`:after`],na=function(){try{return!0}catch{return!1}}();function ra(e){return new Proxy(e,{get:function(e,t){return t in e?e[t]:e[Y]}})}var ia=G({},dt);ia[Y]=G(G(G(G({},{"fa-duotone":`duotone`}),dt[Y]),cr.kit),cr[`kit-duotone`]);var aa=ra(ia),oa=G({},or);oa[Y]=G(G(G(G({},{duotone:`fad`}),oa[Y]),pr.kit),pr[`kit-duotone`]);var sa=ra(oa),ca=G({},ei);ca[Y]=G(G({},ca[Y]),fr.kit);var la=ra(ca),ua=G({},gr);ua[Y]=G(G({},ua[Y]),ur.kit),ra(ua);var da=lt,fa=`fa-layers-text`,pa=ut;ra(G({},rr));var ma=[`class`,`data-prefix`,`data-icon`,`data-fa-transform`,`data-fa-mask`],ha=ft,ga=[].concat(K(lr),K(ai)),_a=it.FontAwesomeConfig||{};q&&typeof q.querySelector==`function`&&[[`data-family-prefix`,`familyPrefix`],[`data-css-prefix`,`cssPrefix`],[`data-family-default`,`familyDefault`],[`data-style-default`,`styleDefault`],[`data-replacement-class`,`replacementClass`],[`data-auto-replace-svg`,`autoReplaceSvg`],[`data-auto-add-css`,`autoAddCss`],[`data-search-pseudo-elements`,`searchPseudoElements`],[`data-search-pseudo-elements-warnings`,`searchPseudoElementsWarnings`],[`data-search-pseudo-elements-full-scan`,`searchPseudoElementsFullScan`],[`data-observe-mutations`,`observeMutations`],[`data-mutate-approach`,`mutateApproach`],[`data-keep-original-source`,`keepOriginalSource`],[`data-measure-performance`,`measurePerformance`],[`data-show-missing-icons`,`showMissingIcons`]].forEach(function(e){var t,n=de(e,2),r=n[0],i=n[1],a=(t=function(e){var t=q.querySelector(`script[`+e+`]`);if(t)return t.getAttribute(e)}(r))===``?!0:t===`false`?!1:t===`true`||t;a!=null&&(_a[i]=a)});var eo={styleDefault:`solid`,familyDefault:Y,cssPrefix:li,replacementClass:ui,autoReplaceSvg:!0,autoAddCss:!0,searchPseudoElements:!1,searchPseudoElementsWarnings:!0,searchPseudoElementsFullScan:!1,observeMutations:!0,mutateApproach:`async`,keepOriginalSource:!0,measurePerformance:!1,showMissingIcons:!0};_a.familyPrefix&&(_a.cssPrefix=_a.familyPrefix);var to=G(G({},eo),_a);to.autoReplaceSvg||(to.observeMutations=!1);var X={};Object.keys(eo).forEach(function(e){Object.defineProperty(X,e,{enumerable:!0,set:function(t){to[e]=t,no.forEach(function(e){return e(X)})},get:function(){return to[e]}})}),Object.defineProperty(X,"familyPrefix",{enumerable:!0,set:function(e){to.cssPrefix=e,no.forEach(function(e){return e(X)})},get:function(){return to.cssPrefix}}),it.FontAwesomeConfig=X;var no=[],ro=ci,io={size:16,x:0,y:0,rotate:0,flipX:!1,flipY:!1},ao=`0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ`;function oo(){for(var e=12,t=``;e-->0;)t+=ao[Math.random()*62|0];return t}function so(e){for(var t=[],n=(e||[]).length>>>0;n--;)t[n]=e[n];return t}function co(e){return e.classList?so(e.classList):(e.getAttribute(`class`)||``).split(` `).filter(function(e){return e})}function lo(e){return`${e}`.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function uo(e){return Object.keys(e||{}).reduce(function(t,n){return t+`${n}: ${e[n].trim()};`},``)}function fo(e){return e.size!==io.size||e.x!==io.x||e.y!==io.y||e.rotate!==io.rotate||e.flipX||e.flipY}var po=`:root, :host {
  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';
  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';
  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';
  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';
  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';
  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';
  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';
  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';
  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';
  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';
  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';
  --fa-font-slab-duo-regular: normal 400 1em/1 'Font Awesome 7 Slab Duo';
  --fa-font-slab-press-duo-regular: normal 400 1em/1 'Font Awesome 7 Slab Press Duo';
  --fa-font-pixel-regular: normal 400 1em/1 'Font Awesome 7 Pixel';
  --fa-font-mosaic-solid: normal 900 1em/1 'Font Awesome 7 Mosaic';
  --fa-font-vellum-solid: normal 900 1em/1 'Font Awesome 7 Vellum';
  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';
  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';
  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';
  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';
  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';
  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';
  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';
  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';
  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';
  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';
  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';
  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';
  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';
}

.svg-inline--fa {
  box-sizing: content-box;
  display: var(--fa-display, inline-block);
  height: 1em;
  overflow: visible;
  vertical-align: -0.125em;
  width: var(--fa-width, 1.25em);
}
.svg-inline--fa.fa-2xs {
  vertical-align: 0.1em;
}
.svg-inline--fa.fa-xs {
  vertical-align: 0em;
}
.svg-inline--fa.fa-sm {
  vertical-align: -0.0714285714em;
}
.svg-inline--fa.fa-lg {
  vertical-align: -0.2em;
}
.svg-inline--fa.fa-xl {
  vertical-align: -0.25em;
}
.svg-inline--fa.fa-2xl {
  vertical-align: -0.3125em;
}
.svg-inline--fa.fa-pull-left,
.svg-inline--fa .fa-pull-start {
  float: inline-start;
  margin-inline-end: var(--fa-pull-margin, 0.3em);
}
.svg-inline--fa.fa-pull-right,
.svg-inline--fa .fa-pull-end {
  float: inline-end;
  margin-inline-start: var(--fa-pull-margin, 0.3em);
}
.svg-inline--fa.fa-li {
  width: var(--fa-li-width, 2em);
  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));
  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */
}

.fa-layers-counter, .fa-layers-text {
  display: inline-block;
  position: absolute;
  text-align: center;
}

.fa-layers {
  display: inline-block;
  height: 1em;
  position: relative;
  text-align: center;
  vertical-align: -0.125em;
  width: var(--fa-width, 1.25em);
}
.fa-layers .svg-inline--fa {
  inset: 0;
  margin: auto;
  position: absolute;
  transform-origin: center center;
}

.fa-layers-text {
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  transform-origin: center center;
}

.fa-layers-counter {
  background-color: var(--fa-counter-background-color, #ff253a);
  border-radius: var(--fa-counter-border-radius, 1em);
  box-sizing: border-box;
  color: var(--fa-inverse, #fff);
  line-height: var(--fa-counter-line-height, 1);
  max-width: var(--fa-counter-max-width, 5em);
  min-width: var(--fa-counter-min-width, 1.5em);
  overflow: hidden;
  padding: var(--fa-counter-padding, 0.25em 0.5em);
  right: var(--fa-right, 0);
  text-overflow: ellipsis;
  top: var(--fa-top, 0);
  transform: scale(var(--fa-counter-scale, 0.25));
  transform-origin: top right;
}

.fa-layers-bottom-right {
  bottom: var(--fa-bottom, 0);
  right: var(--fa-right, 0);
  top: auto;
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: bottom right;
}

.fa-layers-bottom-left {
  bottom: var(--fa-bottom, 0);
  left: var(--fa-left, 0);
  right: auto;
  top: auto;
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: bottom left;
}

.fa-layers-top-right {
  top: var(--fa-top, 0);
  right: var(--fa-right, 0);
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: top right;
}

.fa-layers-top-left {
  left: var(--fa-left, 0);
  right: auto;
  top: var(--fa-top, 0);
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: top left;
}

.fa-1x {
  font-size: 1em;
}

.fa-2x {
  font-size: 2em;
}

.fa-3x {
  font-size: 3em;
}

.fa-4x {
  font-size: 4em;
}

.fa-5x {
  font-size: 5em;
}

.fa-6x {
  font-size: 6em;
}

.fa-7x {
  font-size: 7em;
}

.fa-8x {
  font-size: 8em;
}

.fa-9x {
  font-size: 9em;
}

.fa-10x {
  font-size: 10em;
}

.fa-2xs {
  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-xs {
  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-sm {
  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-lg {
  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-xl {
  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-2xl {
  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-width-auto {
  --fa-width: auto;
}

.fa-fw,
.fa-width-fixed {
  --fa-width: 1.25em;
}

.fa-canvas-square {
  padding-block: 0.125em;
  margin-block-end: -0.125em;
}

.fa-canvas-roomy {
  padding-block: 0.25em;
  padding-inline: 0.125em;
  margin-block-end: -0.25em;
  box-sizing: content-box;
}

.fa-ul {
  list-style-type: none;
  margin-inline-start: var(--fa-li-margin, 2.5em);
  padding-inline-start: 0;
}
.fa-ul > li {
  position: relative;
}

.fa-li {
  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));
  position: absolute;
  text-align: center;
  width: var(--fa-li-width, 2em);
  line-height: inherit;
}

/* Heads Up: Bordered Icons will not be supported in the future!
  - This feature will be deprecated in the next major release of Font Awesome (v8)!
  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.
*/
/* Notes:
* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)
* --@{v.$css-prefix}-border-padding =
  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)
  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)
*/
.fa-border {
  border-color: var(--fa-border-color, #eee);
  border-radius: var(--fa-border-radius, 0.1em);
  border-style: var(--fa-border-style, solid);
  border-width: var(--fa-border-width, 0.0625em);
  box-sizing: var(--fa-border-box-sizing, content-box);
  padding: var(--fa-border-padding, 0.1875em 0.25em);
}

.fa-pull-left,
.fa-pull-start {
  float: inline-start;
  margin-inline-end: var(--fa-pull-margin, 0.3em);
}

.fa-pull-right,
.fa-pull-end {
  float: inline-end;
  margin-inline-start: var(--fa-pull-margin, 0.3em);
}

.fa-beat {
  animation-name: fa-beat;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-bounce {
  animation-name: fa-bounce;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));
}

.fa-fade {
  animation-name: fa-fade;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-beat-fade {
  animation-name: fa-beat-fade;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-flip {
  animation-name: fa-flip;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1.5s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-flip-360 {
  animation-name: fa-flip-360;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-shake {
  animation-name: fa-shake;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.75s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-spin {
  animation-name: fa-spin;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 2s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-reverse {
  --fa-animation-direction: reverse;
}

.fa-pulse,
.fa-spin-pulse {
  animation-name: fa-spin;
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, steps(8));
}

.fa-spin-snap {
  animation-name: fa-spin-snap;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 3s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-snap-4 {
  animation-name: fa-spin-snap-4;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 2.4s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-snap-8 {
  animation-name: fa-spin-snap-8;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 4s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-buzz {
  animation-name: fa-buzz;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.6s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-wag {
  animation-name: fa-wag;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.9s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-out);
  transform-origin: bottom center;
}

.fa-float {
  animation-name: fa-float;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 3s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
  will-change: transform;
}

.fa-swing {
  animation-name: fa-swing;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1.2s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-out);
  transform-origin: top center;
}

.fa-jello {
  animation-name: fa-jello;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.9s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-out);
}

@media (prefers-reduced-motion: reduce) {
  .fa-beat,
  .fa-bounce,
  .fa-fade,
  .fa-beat-fade,
  .fa-flip,
  .fa-flip-360,
  .fa-pulse,
  .fa-shake,
  .fa-spin,
  .fa-spin-pulse,
  .fa-buzz,
  .fa-float,
  .fa-jello,
  .fa-spin-snap,
  .fa-spin-snap-4,
  .fa-spin-snap-8,
  .fa-swing,
  .fa-wag {
    animation: none !important;
    transition: none !important;
  }
}
@keyframes fa-beat {
  0% {
    transform: scale(1);
  }
  25% {
    transform: scale(calc(1.25 * var(--fa-beat-scale, 1.25)));
  }
  45% {
    transform: scale(calc(1.22 * var(--fa-beat-scale, 1.22)));
  }
  65% {
    transform: scale(calc(1.25 * var(--fa-beat-scale, 1.25)));
  }
  90% {
    transform: scale(1);
  }
}
@keyframes fa-bounce {
  0% {
    transform: scale(1, 1) translateY(0);
    animation-timing-function: var(--fa-animation-timing);
  }
  14% {
    transform: scale(var(--fa-bounce-start-scale-x, 1.06), var(--fa-bounce-start-scale-y, 0.94)) translateY(var(--fa-bounce-anticipation, 3px));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  32% {
    transform: scale(var(--fa-bounce-jump-scale-x, 0.94), var(--fa-bounce-jump-scale-y, 1.12)) translateY(calc(-1 * var(--fa-bounce-height, 0.5em)));
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  52% {
    transform: scale(1, 1) translateY(calc(-1 * var(--fa-bounce-height, 0.5em) * 1.1));
    animation-timing-function: cubic-bezier(0.5, 0, 1, 0.5);
  }
  70% {
    transform: scale(var(--fa-bounce-land-scale-x, 1.06), var(--fa-bounce-land-scale-y, 0.92)) translateY(0);
    animation-timing-function: cubic-bezier(0.33, 0.33, 0.66, 1);
  }
  85% {
    transform: scale(0.98, 1.04) translateY(calc(-2px * var(--fa-bounce-rebound, 1)));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: scale(1, 1) translateY(0);
  }
}
@keyframes fa-fade {
  0% {
    opacity: 1;
    transform: scale(1);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  40% {
    opacity: var(--fa-fade-opacity, 0.4);
    transform: scale(0.98);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes fa-beat-fade {
  0% {
    opacity: var(--fa-beat-fade-opacity, 0.4);
    transform: scale(1);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  25% {
    opacity: calc(var(--fa-beat-fade-opacity, 0.4) + 0.4);
    transform: scale(var(--fa-beat-fade-scale, 1.28));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  45% {
    opacity: 1;
    transform: scale(var(--fa-beat-fade-scale, 1.25));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  65% {
    opacity: calc(var(--fa-beat-fade-opacity, 0.4) + 0.4);
    transform: scale(var(--fa-beat-fade-scale, 1.28));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  100% {
    opacity: var(--fa-beat-fade-opacity, 0.4);
    transform: scale(1);
  }
}
@keyframes fa-flip {
  0% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  8% {
    transform: perspective(2em) scale(var(--fa-flip-anticipation-scale, 0.95)) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  35% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * 0.6));
    animation-timing-function: linear;
  }
  65% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * 0.5));
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  92% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * var(--fa-flip-overshoot, 1.04)));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -360deg));
  }
}
@keyframes fa-flip-360 {
  0% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  8% {
    transform: perspective(2em) scale(var(--fa-flip-anticipation-scale, 0.95)) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  50% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * 0.6));
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  80% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * var(--fa-flip-overshoot, 1.04)));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -360deg));
  }
}
@keyframes fa-shake {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
  }
  8% {
    transform: rotate(35deg) translateX(1px);
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  20% {
    transform: rotate(-22deg) translateX(-1px);
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  35% {
    transform: rotate(15deg) translateX(1px);
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  50% {
    transform: rotate(-9deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  65% {
    transform: rotate(5deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  78% {
    transform: rotate(-3deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  90% {
    transform: rotate(1deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  100% {
    transform: rotate(0deg);
  }
}
@keyframes fa-spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-spin-snap {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  12% {
    transform: rotate(60deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  16.67% {
    transform: rotate(60deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  28.67% {
    transform: rotate(120deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  33.33% {
    transform: rotate(120deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  45.33% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  50% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  62% {
    transform: rotate(240deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  66.67% {
    transform: rotate(240deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  78.67% {
    transform: rotate(300deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  83.33% {
    transform: rotate(300deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  95.33% {
    transform: rotate(360deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-spin-snap-4 {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  15% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  25% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  40% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  50% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  65% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  75% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  90% {
    transform: rotate(360deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-spin-snap-8 {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  9% {
    transform: rotate(45deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  12.5% {
    transform: rotate(45deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  21.5% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  25% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  34% {
    transform: rotate(135deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  37.5% {
    transform: rotate(135deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  46.5% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  50% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  59% {
    transform: rotate(225deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  62.5% {
    transform: rotate(225deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  71.5% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  75% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  84% {
    transform: rotate(315deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  87.5% {
    transform: rotate(315deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  96.5% {
    transform: rotate(360deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-buzz {
  0% {
    transform: translateX(0) rotate(0deg);
    animation-timing-function: cubic-bezier(0.1, 0, 0.9, 1);
  }
  5% {
    transform: translateX(var(--fa-buzz-distance, 4px)) rotate(0.5deg);
  }
  10% {
    transform: translateX(calc(-1 * var(--fa-buzz-distance, 4px))) rotate(-0.5deg);
  }
  15% {
    transform: translateX(var(--fa-buzz-distance, 4px)) rotate(0.3deg);
  }
  20% {
    transform: translateX(calc(-1 * var(--fa-buzz-distance, 4px))) rotate(-0.3deg);
  }
  25% {
    transform: translateX(calc(var(--fa-buzz-distance, 4px) * 0.7)) rotate(0.2deg);
  }
  30% {
    transform: translateX(calc(-1 * var(--fa-buzz-distance, 4px) * 0.7)) rotate(-0.2deg);
  }
  35% {
    transform: translateX(calc(var(--fa-buzz-distance, 4px) * 0.4)) rotate(0.1deg);
  }
  40% {
    transform: translateX(0) rotate(0deg);
  }
  100% {
    transform: translateX(0) rotate(0deg);
  }
}
@keyframes fa-wag {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
  }
  12% {
    transform: rotate(var(--fa-wag-angle, 12deg));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  24% {
    transform: rotate(2deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
  }
  36% {
    transform: rotate(calc(var(--fa-wag-angle, 12deg) * 0.85));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  48% {
    transform: rotate(1deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
  }
  58% {
    transform: rotate(calc(var(--fa-wag-angle, 12deg) * 0.6));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  68% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(0deg);
  }
}
@keyframes fa-float {
  0% {
    transform: translateY(0) translateX(0) rotate(0deg) scale(var(--fa-float-squash-x, 1.02), var(--fa-float-squash-y, 0.98));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  15% {
    transform: translateY(calc(-0.4 * var(--fa-float-height, 6px))) translateX(var(--fa-float-drift, 1px)) rotate(var(--fa-float-tilt, 1deg)) scale(1, 1);
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  35% {
    transform: translateY(calc(-1 * var(--fa-float-height, 6px))) translateX(0) rotate(0deg) scale(var(--fa-float-stretch-x, 0.98), var(--fa-float-stretch-y, 1.03));
    animation-timing-function: cubic-bezier(0.5, 0, 0.5, 0);
  }
  50% {
    transform: translateY(calc(-0.92 * var(--fa-float-height, 6px))) translateX(calc(-0.5 * var(--fa-float-drift, 1px))) rotate(calc(-0.5 * var(--fa-float-tilt, 1deg))) scale(0.995, 1.01);
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  70% {
    transform: translateY(calc(-0.3 * var(--fa-float-height, 6px))) translateX(calc(-1 * var(--fa-float-drift, 1px))) rotate(calc(-1 * var(--fa-float-tilt, 1deg))) scale(1, 1);
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  90% {
    transform: translateY(calc(0.05 * var(--fa-float-height, 6px))) translateX(0) rotate(0deg) scale(var(--fa-float-squash-x, 1.02), var(--fa-float-squash-y, 0.98));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: translateY(0) translateX(0) rotate(0deg) scale(var(--fa-float-squash-x, 1.02), var(--fa-float-squash-y, 0.98));
  }
}
@keyframes fa-swing {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
  }
  8% {
    transform: rotate(var(--fa-swing-angle, 22deg));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  18% {
    transform: rotate(calc(-1 * var(--fa-swing-angle, 22deg) * 0.85));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  28% {
    transform: rotate(calc(var(--fa-swing-angle, 22deg) * 0.65));
    animation-timing-function: cubic-bezier(0.35, 0, 0.65, 1);
  }
  38% {
    transform: rotate(calc(-1 * var(--fa-swing-angle, 22deg) * 0.45));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  48% {
    transform: rotate(calc(var(--fa-swing-angle, 22deg) * 0.25));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  56% {
    transform: rotate(calc(-1 * var(--fa-swing-angle, 22deg) * 0.1));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  64% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(0deg);
  }
}
@keyframes fa-jello {
  0% {
    transform: scale(1, 1);
    animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
  }
  12% {
    transform: scale(var(--fa-jello-scale-x, 1.15), calc(2 - var(--fa-jello-scale-x, 1.15)));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  24% {
    transform: scale(calc(2 - var(--fa-jello-scale-y, 1.12)), var(--fa-jello-scale-y, 1.12));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  36% {
    transform: scale(calc(1 + (var(--fa-jello-scale-x, 1.15) - 1) * 0.5), calc(2 - (1 + (var(--fa-jello-scale-x, 1.15) - 1) * 0.5)));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  48% {
    transform: scale(calc(2 - (1 + (var(--fa-jello-scale-y, 1.12) - 1) * 0.3)), calc(1 + (var(--fa-jello-scale-y, 1.12) - 1) * 0.3));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  58% {
    transform: scale(1.02, 0.98);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  68% {
    transform: scale(1, 1);
  }
  100% {
    transform: scale(1, 1);
  }
}
.fa-rotate-90 {
  transform: rotate(90deg);
}

.fa-rotate-180 {
  transform: rotate(180deg);
}

.fa-rotate-270 {
  transform: rotate(270deg);
}

.fa-flip-horizontal {
  transform: scale(-1, 1);
}

.fa-flip-vertical {
  transform: scale(1, -1);
}

.fa-flip-both,
.fa-flip-horizontal.fa-flip-vertical {
  transform: scale(-1, -1);
}

.fa-rotate-by {
  transform: rotate(var(--fa-rotate-angle, 0));
}

.svg-inline--fa .fa-primary {
  fill: var(--fa-primary-color, currentColor);
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa .fa-secondary {
  fill: var(--fa-secondary-color, currentColor);
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-primary {
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-secondary {
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa mask .fa-primary,
.svg-inline--fa mask .fa-secondary {
  fill: black;
}

.svg-inline--fa.fa-inverse {
  fill: var(--fa-inverse, #fff);
}

.fa-stack {
  display: inline-block;
  height: 2em;
  line-height: 2em;
  position: relative;
  vertical-align: middle;
  width: 2.5em;
}

.fa-inverse {
  color: var(--fa-inverse, #fff);
}

.svg-inline--fa.fa-stack-1x {
  --fa-width: 1.25em;
  height: 1em;
  width: var(--fa-width);
}
.svg-inline--fa.fa-stack-2x {
  --fa-width: 2.5em;
  height: 2em;
  width: var(--fa-width);
}

.fa-stack-1x,
.fa-stack-2x {
  inset: 0;
  margin: auto;
  position: absolute;
  z-index: var(--fa-stack-z-index, auto);
}`;function mo(){var e=li,t=ui,n=X.cssPrefix,r=X.replacementClass,i=po;if(n!==e||r!==t){var a=RegExp(`\\.${e}\\-`,`g`),o=RegExp(`\\--${e}\\-`,`g`),s=RegExp(`\\.${t}`,`g`);i=i.replace(a,`.${n}-`).replace(o,`--${n}-`).replace(s,`.${r}`)}return i}var ho=!1;function go(){X.autoAddCss&&!ho&&(function(e){if(e&&J){var t=q.createElement(`style`);t.setAttribute(`type`,`text/css`),t.innerHTML=e;for(var n=q.head.childNodes,r=null,i=n.length-1;i>-1;i--){var a=n[i],o=(a.tagName||``).toUpperCase();[`STYLE`,`LINK`].indexOf(o)>-1&&(r=a)}return q.head.insertBefore(t,r),e}}(mo()),ho=!0)}var _o={mixout:function(){return{dom:{css:mo,insertCss:go}}},hooks:function(){return{beforeDOMElementCreation:function(){go()},beforeI2svg:function(){go()}}}},es=it||{};es[si]||(es[si]={}),es[si].styles||(es[si].styles={}),es[si].hooks||(es[si].hooks={}),es[si].shims||(es[si].shims=[]);var ts=es[si],ns=[],rs=function(){q.removeEventListener(`DOMContentLoaded`,rs),is=1,ns.map(function(e){return e()})},is=!1;J&&((is=(q.documentElement.doScroll?/^loaded|^c/:/^loaded|^i|^c/).test(q.readyState))||q.addEventListener(`DOMContentLoaded`,rs));function as(e){var t=e.tag,n=e.attributes,r=n===void 0?{}:n,i=e.children,a=i===void 0?[]:i;return typeof e==`string`?lo(e):`<${t} ${function(e){return Object.keys(e||{}).reduce(function(t,n){return t+`${n}="${lo(e[n])}" `},``).trim()}(r)}>${a.map(as).join(``)}</${t}>`}function os(e,t,n){if(e&&e[t]&&e[t][n])return{prefix:t,iconName:n,icon:e[t][n]}}var ss=function(e,t,n,r){var i=Object.keys(e),a=i.length,o=r===void 0?t:function(e,t){return function(n,r,i,a){return e.call(t,n,r,i,a)}}(t,r),s,c,l;for(n===void 0?(s=1,l=e[i[0]]):(s=0,l=n);s<a;s++)c=i[s],l=o(l,e[c],c,e);return l};function cs(e){return K(e).length===1?e.codePointAt(0).toString(16):null}function ls(e){return Object.keys(e).reduce(function(t,n){var r=e[n];return r.icon?t[r.iconName]=r.icon:t[n]=r,t},{})}function us(e,t){var n=(arguments.length>2&&arguments[2]!==void 0?arguments[2]:{}).skipHooks,r=n!==void 0&&n,i=ls(t);typeof ts.hooks.addPack==`function`&&!r?ts.hooks.addPack(e,ls(t)):ts.styles[e]=G(G({},ts.styles[e]||{}),i),e===`fas`&&us(`fa`,t)}var ds=ts.styles,fs=ts.shims,ps=Object.keys(la),ms=ps.reduce(function(e,t){return e[t]=Object.keys(la[t]),e},{}),hs=null,gs={},_s={},ec={},tc={},nc={},rc=function(){var e=function(e){return ss(ds,function(t,n,r){return t[r]=ss(n,e,{}),t},{})};gs=e(function(e,t,n){return t[3]&&(e[t[3]]=n),t[2]&&t[2].filter(function(e){return typeof e==`number`}).forEach(function(t){e[t.toString(16)]=n}),e}),_s=e(function(e,t,n){return e[n]=n,t[2]&&t[2].filter(function(e){return typeof e==`string`}).forEach(function(t){e[t]=n}),e}),nc=e(function(e,t,n){var r=t[2];return e[n]=n,r.forEach(function(t){e[t]=n}),e});var t=`far`in ds||X.autoFetchSvg,n=ss(fs,function(e,n){var r=n[0],i=n[1],a=n[2];return i===`far`&&!t&&(i=`fas`),typeof r==`string`&&(e.names[r]={prefix:i,iconName:a}),typeof r==`number`&&(e.unicodes[r.toString(16)]={prefix:i,iconName:a}),e},{names:{},unicodes:{}});ec=n.names,tc=n.unicodes,hs=lc(X.styleDefault,{family:X.familyDefault})};(function(e){return no.push(e),function(){no.splice(no.indexOf(e),1)}})(function(e){hs=lc(e.styleDefault,{family:X.familyDefault})}),rc();function ic(e,t){return(gs[e]||{})[t]}function ac(e,t){return(nc[e]||{})[t]}function oc(e){return ec[e]||{prefix:null,iconName:null}}function sc(){return hs}var cc=function(){return{prefix:null,iconName:null,rest:[]}};function lc(e){var t=(arguments.length>1&&arguments[1]!==void 0?arguments[1]:{}).family,n=t===void 0?Y:t,r=aa[n][e];if(n===mt&&!e)return`fad`;var i=sa[n][e]||sa[n][r],a=e in ts.styles?e:null;return i||a||null}function uc(e){return e.sort().filter(function(e,t,n){return n.indexOf(e)===t})}var dc=ti.concat(sr);function fc(e){var t=(arguments.length>1&&arguments[1]!==void 0?arguments[1]:{}).skipLookups,n=t!==void 0&&t,r=null,i=uc(e.filter(function(e){return dc.includes(e)})),a=uc(e.filter(function(e){return!dc.includes(e)})),o=de(i.filter(function(e){return r=e,!pt.includes(e)}),1)[0],s=o===void 0?null:o,c=function(e){var t=Y,n=ps.reduce(function(e,t){return e[t]=`${X.cssPrefix}-${t}`,e},{});return nr.forEach(function(r){(e.includes(n[r])||e.some(function(e){return ms[r].includes(e)}))&&(t=r)}),t}(i),l=G(G({},function(e){var t=[],n=null;return e.forEach(function(e){var r=function(e,t){var n=t.split(`-`),r=n[0],i=n.slice(1).join(`-`);return r===e&&i!==``&&!function(e){return~ga.indexOf(e)}(i)?i:null}(X.cssPrefix,e);r?n=r:e&&t.push(e)}),{iconName:n,rest:t}}(a)),{},{prefix:lc(s,{family:c})});return G(G(G({},l),function(e){var t=e.values,n=e.family,r=e.canonical,i=e.givenPrefix,a=i===void 0?``:i,o=e.styles,s=o===void 0?{}:o,c=e.config,l=c===void 0?{}:c,u=n===mt,d=t.includes(`fa-duotone`)||t.includes(`fad`),f=l.familyDefault===`duotone`,p=r.prefix===`fad`||r.prefix===`fa-duotone`;return!u&&(d||f||p)&&(r.prefix=`fad`),(t.includes(`fa-brands`)||t.includes(`fab`))&&(r.prefix=`fab`),!r.prefix&&pc.includes(n)&&(Object.keys(s).find(function(e){return mc.includes(e)})||l.autoFetchSvg)&&(r.prefix=ar.get(n).defaultShortPrefixId,r.iconName=ac(r.prefix,r.iconName)||r.iconName),(r.prefix===`fa`||a===`fa`)&&(r.prefix=sc()||`fas`),r}({values:e,family:c,styles:ds,config:X,canonical:l,givenPrefix:r})),function(e,t,n){var r=n.prefix,i=n.iconName;if(e||!r||!i)return{prefix:r,iconName:i};var a=t===`fa`?oc(i):{},o=ac(r,i);return i=a.iconName||o||i,(r=a.prefix||r)===`far`&&!ds.far&&ds.fas&&!X.autoFetchSvg&&(r=`fas`),{prefix:r,iconName:i}}(n,r,l))}var pc=nr.filter(function(e){return e!==Y||e!==mt}),mc=Object.keys(ei).filter(function(e){return e!==Y}).map(function(e){return Object.keys(ei[e])}).flat(),hc=function(){function e(){(function(e,t){if(!(e instanceof t))throw TypeError(`Cannot call a class as a function`)})(this,e),this.definitions={}}return function(e,t,n){return t&&function(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,fe(r.key),r)}}(e.prototype,t),Object.defineProperty(e,"prototype",{writable:!1}),e}(e,[{key:`add`,value:function(){var e=this,t=[...arguments].reduce(this._pullDefinitions,{});Object.keys(t).forEach(function(n){e.definitions[n]=G(G({},e.definitions[n]||{}),t[n]),us(n,t[n]);var r=la[Y][n];r&&us(r,t[n]),rc()})}},{key:`reset`,value:function(){this.definitions={}}},{key:`_pullDefinitions`,value:function(e,t){var n=t.prefix&&t.iconName&&t.icon?{0:t}:t;return Object.keys(n).map(function(t){var r=n[t],i=r.prefix,a=r.iconName,o=r.icon,s=o[2];e[i]||(e[i]={}),s.length>0&&s.forEach(function(t){typeof t==`string`&&(e[i][t]=o)}),e[i][a]=o}),e}}])}(),gc=[],_c={},el={},tl=Object.keys(el);function nl(e,t){var n=[...arguments].slice(2);return(_c[e]||[]).forEach(function(e){t=e.apply(null,[t].concat(n))}),t}function rl(e){var t=[...arguments].slice(1);(_c[e]||[]).forEach(function(e){e.apply(null,t)})}function il(){var e=arguments[0],t=Array.prototype.slice.call(arguments,1);return el[e]?el[e].apply(null,t):void 0}function al(e){e.prefix===`fa`&&(e.prefix=`fas`);var t=e.iconName,n=e.prefix||sc();if(t)return t=ac(n,t)||t,os(ol.definitions,n,t)||os(ts.styles,n,t)}var ol=new hc,sl={noAuto:function(){X.autoReplaceSvg=!1,X.observeMutations=!1,rl(`noAuto`)},config:X,dom:{i2svg:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return J?(rl(`beforeI2svg`,e),il(`pseudoElements2svg`,e),il(`i2svg`,e)):Promise.reject(Error(`Operation requires a DOM of some kind.`))},watch:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},t=e.autoReplaceSvgRoot;X.autoReplaceSvg===!1&&(X.autoReplaceSvg=!0),X.observeMutations=!0,function(e){J&&(is?setTimeout(e,0):ns.push(e))}(function(){cl({autoReplaceSvgRoot:t}),rl(`watch`,e)})}},parse:{icon:function(e){if(e===null)return null;if(pe(e)===`object`&&e.prefix&&e.iconName)return{prefix:e.prefix,iconName:ac(e.prefix,e.iconName)||e.iconName};if(Array.isArray(e)&&e.length===2){var t=e[1].indexOf(`fa-`)===0?e[1].slice(3):e[1],n=lc(e[0]);return{prefix:n,iconName:ac(n,t)||t}}if(typeof e==`string`&&(e.indexOf(`${X.cssPrefix}-`)>-1||e.match(da))){var r=fc(e.split(` `),{skipLookups:!0});return{prefix:r.prefix||sc(),iconName:ac(r.prefix,r.iconName)||r.iconName}}if(typeof e==`string`){var i=sc();return{prefix:i,iconName:ac(i,e)||e}}}},library:ol,findIconDefinition:al,toHtml:as},cl=function(){var e=(arguments.length>0&&arguments[0]!==void 0?arguments[0]:{}).autoReplaceSvgRoot,t=e===void 0?q:e;(Object.keys(ts.styles).length>0||X.autoFetchSvg)&&J&&X.autoReplaceSvg&&sl.dom.i2svg({node:t})};function ll(e,t){return Object.defineProperty(e,"abstract",{get:t}),Object.defineProperty(e,"html",{get:function(){return e.abstract.map(function(e){return as(e)})}}),Object.defineProperty(e,"node",{get:function(){if(J){var t=q.createElement(`div`);return t.innerHTML=e.html,t.children}}}),e}function ul(e){var t=e.icons,n=t.main,r=t.mask,i=e.prefix,a=e.iconName,o=e.transform,s=e.symbol,c=e.maskId,l=e.extra,u=e.watchable,d=u!==void 0&&u,f=r.found?r:n,p=f.width,m=f.height,h=[X.replacementClass,a?`${X.cssPrefix}-${a}`:``].filter(function(e){return l.classes.indexOf(e)===-1}).filter(function(e){return e!==``||!!e}).concat(l.classes).join(` `),g={children:[],attributes:G(G({},l.attributes),{},{"data-prefix":i,"data-icon":a,class:h,role:l.attributes.role||`img`,viewBox:`0 0 ${p} ${m}`})};!function(e){return[`aria-label`,`aria-labelledby`,`title`,`role`].some(function(t){return t in e})}(l.attributes)&&!l.attributes[`aria-hidden`]&&(g.attributes[`aria-hidden`]=`true`),d&&(g.attributes[di]=``);var _=G(G({},g),{},{prefix:i,iconName:a,main:n,mask:r,maskId:c,transform:o,symbol:s,styles:G({},l.styles)}),v=r.found&&n.found?il(`generateAbstractMask`,_)||{children:[],attributes:{}}:il(`generateAbstractIcon`,_)||{children:[],attributes:{}},y=v.children,b=v.attributes;return _.children=y,_.attributes=b,s?function(e){var t=e.prefix,n=e.iconName,r=e.children,i=e.attributes,a=e.symbol,o=a===!0?`${t}-${X.cssPrefix}-${n}`:a;return[{tag:`svg`,attributes:{style:`display: none;`},children:[{tag:`symbol`,attributes:G(G({},i),{},{id:o}),children:r}]}]}(_):function(e){var t=e.children,n=e.main,r=e.mask,i=e.attributes,a=e.styles,o=e.transform;if(fo(o)&&n.found&&!r.found){var s={x:n.width/n.height/2,y:.5};i.style=uo(G(G({},a),{},{"transform-origin":`${s.x+o.x/16}em ${s.y+o.y/16}em`}))}return[{tag:`svg`,attributes:i,children:t}]}(_)}function dl(e){var t=e.content,n=e.width,r=e.height,i=e.transform,a=e.extra,o=e.watchable,s=o!==void 0&&o,c=G(G({},a.attributes),{},{class:a.classes.join(` `)});s&&(c[di]=``);var l=G({},a.styles);fo(i)&&(l.transform=function(e){var t=e.transform,n=e.width,r=n===void 0?ci:n,i=e.height,a=i===void 0?ci:i,o=e.startCentered,s=o!==void 0&&o,c=``;return c+=s&&st?`translate(${t.x/ro-r/2}em, ${t.y/ro-a/2}em) `:s?`translate(calc(-50% + ${t.x/ro}em), calc(-50% + ${t.y/ro}em)) `:`translate(${t.x/ro}em, ${t.y/ro}em) `,c+=`scale(${t.size/ro*(t.flipX?-1:1)}, ${t.size/ro*(t.flipY?-1:1)}) `,c+=`rotate(${t.rotate}deg) `}({transform:i,startCentered:!0,width:n,height:r}),l[`-webkit-transform`]=l.transform);var u=uo(l);u.length>0&&(c.style=u);var d=[];return d.push({tag:`span`,attributes:c,children:[t]}),d}var fl=ts.styles;function pl(e){var t=e[0],n=e[1],r=de(e.slice(4),1)[0],i=null;return i=Array.isArray(r)?{tag:`g`,attributes:{class:`${X.cssPrefix}-${ha.GROUP}`},children:[{tag:`path`,attributes:{class:`${X.cssPrefix}-${ha.SECONDARY}`,fill:`currentColor`,d:r[0]}},{tag:`path`,attributes:{class:`${X.cssPrefix}-${ha.PRIMARY}`,fill:`currentColor`,d:r[1]}}]}:{tag:`path`,attributes:{fill:`currentColor`,d:r}},{found:!0,width:t,height:n,icon:i}}var ml={found:!1,width:512,height:512};function hl(e,t){var n=t;return t===`fa`&&X.styleDefault!==null&&(t=sc()),new Promise(function(r,i){if(n===`fa`){var a=oc(e)||{};e=a.iconName||e,t=a.prefix||t}if(e&&t&&fl[t]&&fl[t][e])return r(pl(fl[t][e]));(function(e,t){!na&&!X.showMissingIcons&&e&&console.error(`Icon with name "${e}" and prefix "${t}" is missing.`)})(e,t),r(G(G({},ml),{},{icon:X.showMissingIcons&&e&&il(`missingIconAbstract`)||{}}))})}var gl=function(){},_l=X.measurePerformance&&ot&&ot.mark&&ot.measure?ot:{mark:gl,measure:gl},eu=`FA "7.3.1"`,tu=function(e){return _l.mark(`${eu} ${e} begins`),function(){return nu(e)}},nu=function(e){_l.mark(`${eu} ${e} ends`),_l.measure(`${eu} ${e}`,`${eu} ${e} begins`,`${eu} ${e} ends`)},ru={begin:tu,end:nu},iu=function(){};function au(e){return typeof(e.getAttribute?e.getAttribute(di):null)==`string`}function ou(e){return q.createElementNS(`http://www.w3.org/2000/svg`,e)}function su(e){return q.createElement(e)}function cu(e){var t=(arguments.length>1&&arguments[1]!==void 0?arguments[1]:{}).ceFn,n=t===void 0?e.tag===`svg`?ou:su:t;if(typeof e==`string`)return q.createTextNode(e);var r=n(e.tag);return Object.keys(e.attributes||[]).forEach(function(t){r.setAttribute(t,e.attributes[t])}),(e.children||[]).forEach(function(e){r.appendChild(cu(e,{ceFn:n}))}),r}var lu={replace:function(e){var t=e[0];if(t.parentNode){if(e[1].forEach(function(e){t.parentNode.insertBefore(cu(e),t)}),t.getAttribute(di)===null&&X.keepOriginalSource){var n=q.createComment(function(e){var t=` ${e.outerHTML} `;return t=`${t}Font Awesome fontawesome.com `}(t));t.parentNode.replaceChild(n,t)}else t.remove()}},nest:function(e){var t=e[0],n=e[1];if(~co(t).indexOf(X.replacementClass))return lu.replace(e);var r=RegExp(`${X.cssPrefix}-.*`);if(delete n[0].attributes.id,n[0].attributes.class){var i=n[0].attributes.class.split(` `).reduce(function(e,t){return t===X.replacementClass||t.match(r)?e.toSvg.push(t):e.toNode.push(t),e},{toNode:[],toSvg:[]});n[0].attributes.class=i.toSvg.join(` `),i.toNode.length===0?t.removeAttribute(`class`):t.setAttribute(`class`,i.toNode.join(` `))}var a=n.map(function(e){return as(e)}).join(`
`);t.setAttribute(di,``),t.innerHTML=a}};function uu(e){e()}function du(e,t){var n=typeof t==`function`?t:iu;if(e.length===0)n();else{var r=uu;X.mutateApproach===_i&&(r=it.requestAnimationFrame||uu),r(function(){var t=X.autoReplaceSvg===!0?lu.replace:lu[X.autoReplaceSvg]||lu.replace,r=ru.begin(`mutate`);e.map(t),r(),n()})}}var fu=!1;function pu(){fu=!0}function mu(){fu=!1}var hu=null;function gu(e){if(at&&X.observeMutations){var t=e.treeCallback,n=t===void 0?iu:t,r=e.nodeCallback,i=r===void 0?iu:r,a=e.pseudoElementsCallback,o=a===void 0?iu:a,s=e.observeMutationsRoot,c=s===void 0?q:s;hu=new at(function(e){if(!fu){var t=sc();so(e).forEach(function(e){if(e.type===`childList`&&e.addedNodes.length>0&&!au(e.addedNodes[0])&&(X.searchPseudoElements&&o(e.target),n(e.target)),e.type===`attributes`&&e.target.parentNode&&X.searchPseudoElements&&o([e.target],!0),e.type===`attributes`&&au(e.target)&&~ma.indexOf(e.attributeName)){if(e.attributeName===`class`&&function(e){var t=e.getAttribute?e.getAttribute(mi):null,n=e.getAttribute?e.getAttribute(hi):null;return t&&n}(e.target)){var r=fc(co(e.target)),a=r.prefix,s=r.iconName;e.target.setAttribute(mi,a||t),s&&e.target.setAttribute(hi,s)}else(function(e){return e&&e.classList&&e.classList.contains&&e.classList.contains(X.replacementClass)})(e.target)&&i(e.target)}})}}),J&&hu.observe(c,{childList:!0,attributes:!0,characterData:!0,subtree:!0})}}function _u(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{styleParser:!0},n=function(e){var t=e.getAttribute(`data-prefix`),n=e.getAttribute(`data-icon`),r=e.innerText===void 0?``:e.innerText.trim(),i=fc(co(e));return i.prefix||=sc(),t&&n&&(i.prefix=t,i.iconName=n),i.iconName&&i.prefix||(i.prefix&&r.length>0&&(i.iconName=function(e,t){return(_s[e]||{})[t]}(i.prefix,e.innerText)||ic(i.prefix,cs(e.innerText))),!i.iconName&&X.autoFetchSvg&&e.firstChild&&e.firstChild.nodeType===Node.TEXT_NODE&&(i.iconName=e.firstChild.data)),i}(e),r=n.iconName,i=n.prefix,a=n.rest,o=function(e){return so(e.attributes).reduce(function(e,t){return e.name!==`class`&&e.name!==`style`&&(e[t.name]=t.value),e},{})}(e),s=nl(`parseNodeAttributes`,{},e);return G({iconName:r,prefix:i,transform:io,mask:{iconName:null,prefix:null,rest:[]},maskId:null,symbol:!1,extra:{classes:a,styles:t.styleParser?function(e){var t=e.getAttribute(`style`),n=[];return t&&(n=t.split(`;`).reduce(function(e,t){var n=t.split(`:`),r=n[0],i=n.slice(1);return r&&i.length>0&&(e[r]=i.join(`:`).trim()),e},{})),n}(e):[],attributes:o}},s)}var ed=ts.styles;function td(e){var t=X.autoReplaceSvg===`nest`?_u(e,{styleParser:!1}):_u(e);return~t.extra.classes.indexOf(fa)?il(`generateLayersText`,e,t):il(`generateSvgReplacementMutation`,e,t)}function nd(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;if(!J)return Promise.resolve();var n=q.documentElement.classList,r=function(e){return n.add(`${gi}-${e}`)},i=function(e){return n.remove(`${gi}-${e}`)},a=X.autoFetchSvg?[].concat(K(sr),K(ti)):pt.concat(Object.keys(ed));a.includes(`fa`)||a.push(`fa`);var o=[`.${fa}:not([${di}])`].concat(a.map(function(e){return`.${e}:not([${di}])`})).join(`, `);if(o.length===0)return Promise.resolve();var s=[];try{s=so(e.querySelectorAll(o))}catch{}if(s.length>0)r(`pending`),i(`complete`);else return Promise.resolve();var c=ru.begin(`onTree`),l=s.reduce(function(e,t){try{var n=td(t);n&&e.push(n)}catch(e){na||e.name===`MissingIcon`&&console.error(e)}return e},[]);return new Promise(function(e,n){Promise.all(l).then(function(n){du(n,function(){r(`active`),r(`complete`),i(`pending`),typeof t==`function`&&t(),c(),e()})}).catch(function(e){c(),n(e)})})}function rd(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;td(e).then(function(e){e&&du([e],t)})}var id=function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.transform,r=n===void 0?io:n,i=t.symbol,a=i!==void 0&&i,o=t.mask,s=o===void 0?null:o,c=t.maskId,l=c===void 0?null:c,u=t.classes,d=u===void 0?[]:u,f=t.attributes,p=f===void 0?{}:f,m=t.styles,h=m===void 0?{}:m;if(e){var g=e.prefix,_=e.iconName,v=e.icon;return ll(G({type:`icon`},e),function(){return rl(`beforeDOMElementCreation`,{iconDefinition:e,params:t}),ul({icons:{main:pl(v),mask:s?pl(s.icon):{found:!1,width:null,height:null,icon:{}}},prefix:g,iconName:_,transform:G(G({},io),r),symbol:a,maskId:l,extra:{attributes:p,styles:h,classes:d}})})}},ad={mixout:function(){return{icon:function(e){return function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=(t||{}).icon?t:al(t||{}),i=n.mask;return i&&=(i||{}).icon?i:al(i||{}),e(r,G(G({},n),{},{mask:i}))}}(id)}},hooks:function(){return{mutationObserverCallbacks:function(e){return e.treeCallback=nd,e.nodeCallback=rd,e}}},provides:function(e){e.i2svg=function(e){var t=e.node,n=t===void 0?q:t,r=e.callback;return nd(n,r===void 0?function(){}:r)},e.generateSvgReplacementMutation=function(e,t){var n=t.iconName,r=t.prefix,i=t.transform,a=t.symbol,o=t.mask,s=t.maskId,c=t.extra;return new Promise(function(t,l){Promise.all([hl(n,r),o.iconName?hl(o.iconName,o.prefix):Promise.resolve({found:!1,width:512,height:512,icon:{}})]).then(function(o){var l=de(o,2);t([e,ul({icons:{main:l[0],mask:l[1]},prefix:r,iconName:n,transform:i,symbol:a,maskId:s,extra:c,watchable:!0})])}).catch(l)})},e.generateAbstractIcon=function(e){var t=e.children,n=e.attributes,r=e.main,i=e.transform,a=uo(e.styles);a.length>0&&(n.style=a);var o;return fo(i)&&(o=il(`generateAbstractTransformGrouping`,{main:r,transform:i,containerWidth:r.width,iconWidth:r.width})),t.push(o||r.icon),{children:t,attributes:n}}}},od={mixout:function(){return{layer:function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.classes,r=n===void 0?[]:n;return ll({type:`layer`},function(){rl(`beforeDOMElementCreation`,{assembler:e,params:t});var n=[];return e(function(e){Array.isArray(e)?e.map(function(e){n=n.concat(e.abstract)}):n=n.concat(e.abstract)}),[{tag:`span`,attributes:{class:[`${X.cssPrefix}-layers`].concat(K(r)).join(` `)},children:n}]})}}}},sd={mixout:function(){return{counter:function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.title,r=n===void 0?null:n,i=t.classes,a=i===void 0?[]:i,o=t.attributes,s=o===void 0?{}:o,c=t.styles,l=c===void 0?{}:c;return ll({type:`counter`,content:e},function(){return rl(`beforeDOMElementCreation`,{content:e,params:t}),function(e){var t=e.content,n=e.extra,r=G(G({},n.attributes),{},{class:n.classes.join(` `)}),i=uo(n.styles);i.length>0&&(r.style=i);var a=[];return a.push({tag:`span`,attributes:r,children:[t]}),a}({content:e.toString(),title:r,extra:{attributes:s,styles:l,classes:[`${X.cssPrefix}-layers-counter`].concat(K(a))}})})}}}},cd={mixout:function(){return{text:function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.transform,r=n===void 0?io:n,i=t.classes,a=i===void 0?[]:i,o=t.attributes,s=o===void 0?{}:o,c=t.styles,l=c===void 0?{}:c;return ll({type:`text`,content:e},function(){return rl(`beforeDOMElementCreation`,{content:e,params:t}),dl({content:e,transform:G(G({},io),r),extra:{attributes:s,styles:l,classes:[`${X.cssPrefix}-layers-text`].concat(K(a))}})})}}},provides:function(e){e.generateLayersText=function(e,t){var n=t.transform,r=t.extra,i=null,a=null;if(st){var o=parseInt(getComputedStyle(e).fontSize,10),s=e.getBoundingClientRect();i=s.width/o,a=s.height/o}return Promise.resolve([e,dl({content:e.innerHTML,width:i,height:a,transform:n,extra:r,watchable:!0})])}}},ld=RegExp(`"`,`ug`),ud=[1105920,1112319],dd=G(G(G(G({},{FontAwesome:{normal:`fas`,400:`fas`}}),ir),oi),dr),fd=Object.keys(dd).reduce(function(e,t){return e[t.toLowerCase()]=dd[t],e},{}),pd=Object.keys(fd).reduce(function(e,t){var n=fd[t];return e[t]=n[900]||K(Object.entries(n))[0][1],e},{});function md(e,t){var n=`${pi}${t.replace(`:`,`-`)}`;return new Promise(function(r,i){if(e.getAttribute(n)!==null)return r();var a=so(e.children).filter(function(e){return e.getAttribute(fi)===t})[0],o=it.getComputedStyle(e,t),s=o.getPropertyValue(`font-family`),c=s.match(pa),l=o.getPropertyValue(`font-weight`),u=o.getPropertyValue(`content`);if(a&&!c)return e.removeChild(a),r();if(c&&u!==`none`&&u!==``){var d=o.getPropertyValue(`content`),f=function(e,t){var n=e.replace(/^['"]|['"]$/g,``).toLowerCase(),r=parseInt(t),i=isNaN(r)?`normal`:r;return(fd[n]||{})[i]||pd[n]}(s,l),p=function(e){return cs(K(e.replace(ld,``))[0]||``)}(d),m=c[0].startsWith(`FontAwesome`),h=function(e){var t=e.getPropertyValue(`font-feature-settings`).includes(`ss01`),n=e.getPropertyValue(`content`).replace(ld,``),r=n.codePointAt(0),i=r>=ud[0]&&r<=ud[1],a=n.length===2&&n[0]===n[1];return i||a||t}(o),g=ic(f,p),_=g;if(m){var v=function(e){var t=tc[e],n=ic(`fas`,e);return t||(n?{prefix:`fas`,iconName:n}:null)||{prefix:null,iconName:null}}(p);v.iconName&&v.prefix&&(g=v.iconName,f=v.prefix)}if(g&&!h&&(!a||a.getAttribute(mi)!==f||a.getAttribute(hi)!==_)){e.setAttribute(n,_),a&&e.removeChild(a);var y={iconName:null,prefix:null,transform:io,symbol:!1,mask:{iconName:null,prefix:null,rest:[]},maskId:null,extra:{classes:[],styles:{},attributes:{}}},b=y.extra;b.attributes[fi]=t,hl(g,f).then(function(i){var a=ul(G(G({},y),{},{icons:{main:i,mask:cc()},prefix:f,iconName:_,extra:b,watchable:!0})),o=q.createElementNS(`http://www.w3.org/2000/svg`,`svg`);t===`::before`?e.insertBefore(o,e.firstChild):e.appendChild(o),o.outerHTML=a.map(function(e){return as(e)}).join(`
`),e.removeAttribute(n),r()}).catch(i)}else r()}else r()})}function hd(e){return Promise.all([md(e,`::before`),md(e,`::after`)])}function gd(e){return e.parentNode!==document.head&&!~ea.indexOf(e.tagName.toUpperCase())&&!e.getAttribute(fi)&&(!e.parentNode||e.parentNode.tagName!==`svg`)}var _d=function(e){return!!e&&ta.some(function(t){return e.includes(t)})},ef=function(e){if(!e)return[];var t=new Set,n=e.split(/,(?![^()]*\))/).map(function(e){return e.trim()});n=n.flatMap(function(e){return e.includes(`(`)?e:e.split(`,`).map(function(e){return e.trim()})});var r=le(n),i;try{for(r.s();!(i=r.n()).done;){var a=i.value;if(_d(a)){var o=ta.reduce(function(e,t){return e.replace(t,``)},a);o!==``&&o!==`*`&&t.add(o)}}}catch(e){r.e(e)}finally{r.f()}return t};function tf(e){var t=arguments.length>1&&arguments[1]!==void 0&&arguments[1];if(J){var n;if(t)n=e;else if(X.searchPseudoElementsFullScan)n=e.querySelectorAll(`*`);else{var r=new Set,i=le(document.styleSheets),a;try{for(i.s();!(a=i.n()).done;){var o=a.value;try{var s=le(o.cssRules),c;try{for(s.s();!(c=s.n()).done;){var l=le(ef(c.value.selectorText)),u;try{for(l.s();!(u=l.n()).done;){var d=u.value;r.add(d)}}catch(e){l.e(e)}finally{l.f()}}}catch(e){s.e(e)}finally{s.f()}}catch(e){X.searchPseudoElementsWarnings&&console.warn(`Font Awesome: cannot parse stylesheet: ${o.href} (${e.message})
If it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.`)}}}catch(e){i.e(e)}finally{i.f()}if(!r.size)return;var f=Array.from(r).join(`, `);try{n=e.querySelectorAll(f)}catch{}}return new Promise(function(e,t){var r=so(n).filter(gd).map(hd),i=ru.begin(`searchPseudoElements`);pu(),Promise.all(r).then(function(){i(),mu(),e()}).catch(function(){i(),mu(),t()})})}}var nf={hooks:function(){return{mutationObserverCallbacks:function(e){return e.pseudoElementsCallback=tf,e}}},provides:function(e){e.pseudoElements2svg=function(e){var t=e.node,n=t===void 0?q:t;X.searchPseudoElements&&tf(n)}}},rf=!1,af={mixout:function(){return{dom:{unwatch:function(){pu(),rf=!0}}}},hooks:function(){return{bootstrap:function(){gu(nl(`mutationObserverCallbacks`,{}))},noAuto:function(){hu&&hu.disconnect()},watch:function(e){var t=e.observeMutationsRoot;rf?mu():gu(nl(`mutationObserverCallbacks`,{observeMutationsRoot:t}))}}}},of=function(e){return e.toLowerCase().split(` `).reduce(function(e,t){var n=t.toLowerCase().split(`-`),r=n[0],i=n.slice(1).join(`-`);if(r&&i===`h`)return e.flipX=!0,e;if(r&&i===`v`)return e.flipY=!0,e;if(i=parseFloat(i),isNaN(i))return e;switch(r){case`grow`:e.size+=i;break;case`shrink`:e.size-=i;break;case`left`:e.x-=i;break;case`right`:e.x+=i;break;case`up`:e.y-=i;break;case`down`:e.y+=i;break;case`rotate`:e.rotate+=i}return e},{size:16,x:0,y:0,flipX:!1,flipY:!1,rotate:0})},sf={mixout:function(){return{parse:{transform:function(e){return of(e)}}}},hooks:function(){return{parseNodeAttributes:function(e,t){var n=t.getAttribute(`data-fa-transform`);return n&&(e.transform=of(n)),e}}},provides:function(e){e.generateAbstractTransformGrouping=function(e){var t=e.main,n=e.transform,r=e.containerWidth,i=e.iconWidth,a={outer:{transform:`translate(${r/2} 256)`},inner:{transform:`translate(${n.x*32}, ${n.y*32})  scale(${n.size/16*(n.flipX?-1:1)}, ${n.size/16*(n.flipY?-1:1)})  rotate(${n.rotate} 0 0)`},path:{transform:`translate(${i/2*-1} -256)`}};return{tag:`g`,attributes:G({},a.outer),children:[{tag:`g`,attributes:G({},a.inner),children:[{tag:t.icon.tag,children:t.icon.children,attributes:G(G({},t.icon.attributes),a.path)}]}]}}}},cf={x:0,y:0,width:`100%`,height:`100%`};function lf(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!0;return e.attributes&&(e.attributes.fill||t)&&(e.attributes.fill=`black`),e}(function(e,t){var n=t.mixoutsTo;return gc=e,_c={},Object.keys(el).forEach(function(e){tl.indexOf(e)===-1&&delete el[e]}),gc.forEach(function(e){var t=e.mixout?e.mixout():{};if(Object.keys(t).forEach(function(e){typeof t[e]==`function`&&(n[e]=t[e]),pe(t[e])===`object`&&Object.keys(t[e]).forEach(function(r){n[e]||(n[e]={}),n[e][r]=t[e][r]})}),e.hooks){var r=e.hooks();Object.keys(r).forEach(function(e){_c[e]||(_c[e]=[]),_c[e].push(r[e])})}e.provides&&e.provides(el)}),n})([_o,ad,od,sd,cd,nf,af,sf,{hooks:function(){return{parseNodeAttributes:function(e,t){var n=t.getAttribute(`data-fa-mask`),r=n?fc(n.split(` `).map(function(e){return e.trim()})):cc();return r.prefix||=sc(),e.mask=r,e.maskId=t.getAttribute(`data-fa-mask-id`),e}}},provides:function(e){e.generateAbstractMask=function(e){var t=e.children,n=e.attributes,r=e.main,i=e.mask,a=e.maskId,o=e.transform,s=r.width,c=r.icon,l=i.width,u=i.icon,d=function(e){var t=e.transform,n=e.containerWidth,r=e.iconWidth;return{outer:{transform:`translate(${n/2} 256)`},inner:{transform:`translate(${t.x*32}, ${t.y*32})  scale(${t.size/16*(t.flipX?-1:1)}, ${t.size/16*(t.flipY?-1:1)})  rotate(${t.rotate} 0 0)`},path:{transform:`translate(${r/2*-1} -256)`}}}({transform:o,containerWidth:l,iconWidth:s}),f={tag:`rect`,attributes:G(G({},cf),{},{fill:`white`})},p=c.children?{children:c.children.map(lf)}:{},m={tag:`g`,attributes:G({},d.inner),children:[lf(G({tag:c.tag,attributes:G(G({},c.attributes),d.path)},p))]},h={tag:`g`,attributes:G({},d.outer),children:[m]},g=`mask-${a||oo()}`,_=`clip-${a||oo()}`,v={tag:`mask`,attributes:G(G({},cf),{},{id:g,maskUnits:`userSpaceOnUse`,maskContentUnits:`userSpaceOnUse`}),children:[f,h]},y={tag:`defs`,children:[{tag:`clipPath`,attributes:{id:_},children:u.tag===`g`?u.children:[u]},v]};return t.push(y,{tag:`rect`,attributes:G({fill:`currentColor`,"clip-path":`url(#${_})`,mask:`url(#${g})`},cf)}),{children:t,attributes:n}}}},{provides:function(e){var t=!1;it.matchMedia&&(t=it.matchMedia(`(prefers-reduced-motion: reduce)`).matches),e.missingIconAbstract=function(){var e=[],n={fill:`currentColor`},r={attributeType:`XML`,repeatCount:`indefinite`,dur:`2s`};e.push({tag:`path`,attributes:G(G({},n),{},{d:`M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z`})});var i=G(G({},r),{},{attributeName:`opacity`}),a={tag:`circle`,attributes:G(G({},n),{},{cx:`256`,cy:`364`,r:`28`}),children:[]};return t||a.children.push({tag:`animate`,attributes:G(G({},r),{},{attributeName:`r`,values:`28;14;28;28;14;28;`})},{tag:`animate`,attributes:G(G({},i),{},{values:`1;0;1;1;0;1;`})}),e.push(a),e.push({tag:`path`,attributes:G(G({},n),{},{opacity:`1`,d:`M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z`}),children:t?[]:[{tag:`animate`,attributes:G(G({},i),{},{values:`1;0;0;0;0;1;`})}]}),t||e.push({tag:`path`,attributes:G(G({},n),{},{opacity:`0`,d:`M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z`}),children:[{tag:`animate`,attributes:G(G({},i),{},{values:`0;0;1;1;0;0;`})}]}),{tag:`g`,attributes:{class:`missing`},children:e}}}},{hooks:function(){return{parseNodeAttributes:function(e,t){var n=t.getAttribute(`data-fa-symbol`);return e.symbol=n===null?!1:n===``||n,e}}}}],{mixoutsTo:sl}),sl.noAuto;var uf=sl.config;sl.library,sl.dom;var df=sl.parse;sl.findIconDefinition,sl.toHtml;var ff=sl.icon;sl.layer,sl.text,sl.counter;function pf(e){return function(e){return(e=+e)===e}(e)?e:(e=e.replace(/[_-]+(.)?/g,(e,t)=>t?t.toUpperCase():``)).charAt(0).toLowerCase()+e.slice(1)}var mf=(e,t)=>H.createElement(`stop`,{key:`${t}-${e.offset}`,offset:e.offset,stopColor:e.color,...e.opacity!==void 0&&{stopOpacity:e.opacity}});function hf(e){return e.charAt(0).toUpperCase()+e.slice(1)}var gf=new Map;function _f(e){if(gf.has(e))return gf.get(e);let t={},n=0,r=e.length;for(;n<r;){let i=e.indexOf(`;`,n),a=i===-1?r:i,o=e.slice(n,a).trim();if(o){let e=o.indexOf(`:`);if(e>0){let n=o.slice(0,e).trim(),r=o.slice(e+1).trim();if(n&&r){let e=pf(n);t[e.startsWith(`webkit`)?hf(e):e]=r}}}n=a+1}if(gf.size===1e3){let e=gf.keys().next().value;e&&gf.delete(e)}return gf.set(e,t),t}function ep(e,t,n={}){if(typeof t==`string`)return t;let r=(t.children||[]).map(t=>{let r=t;return(`fill`in n||n.gradientFill)&&t.tag===`path`&&`fill`in t.attributes&&(r={...t,attributes:{...t.attributes,fill:void 0}}),ep(e,r)}),i=t.attributes||{},a={};for(let[e,t]of Object.entries(i))switch(!0){case e===`class`:a.className=t;break;case e===`style`:a.style=_f(String(t));break;case e.startsWith(`aria-`):case e.startsWith(`data-`):a[e.toLowerCase()]=t;break;default:a[pf(e)]=t}let{style:o,role:s,"aria-label":c,gradientFill:l,...u}=n;if(o&&(a.style=a.style?{...a.style,...o}:o),s&&(a.role=s),c&&(a[`aria-label`]=c,a[`aria-hidden`]=`false`),l){a.fill=`url(#${l.id})`;let{type:t,stops:n=[],...i}=l;r.unshift(e(t===`linear`?`linearGradient`:`radialGradient`,{...i,id:l.id},n.map(mf)))}return e(t.tag,{...a,...u},...r)}var tp=ep.bind(null,H.createElement),np=(e,t)=>{let n=H.useId();return e||(t?n:void 0)},rp=class{constructor(e=`react-fontawesome`){this.enabled=!1;let t=!1;try{t=typeof process<`u`&&!1}catch{}this.scope=e,this.enabled=t}log(...e){this.enabled&&console.log(`[${this.scope}]`,...e)}warn(...e){this.enabled&&console.warn(`[${this.scope}]`,...e)}error(...e){this.enabled&&console.error(`[${this.scope}]`,...e)}};typeof process<`u`&&{}.FA_VERSION;var ip=`searchPseudoElementsFullScan`in uf&&typeof uf.searchPseudoElementsFullScan==`boolean`?`7.0.0`:`6.0.0`,ap=Number.parseInt(ip)>=7,op=`fa`,Z={beat:`fa-beat`,fade:`fa-fade`,beatFade:`fa-beat-fade`,bounce:`fa-bounce`,shake:`fa-shake`,spin:`fa-spin`,spinPulse:`fa-spin-pulse`,spinReverse:`fa-spin-reverse`,pulse:`fa-pulse`,flip360:`fa-flip-360`,buzz:`fa-buzz`,float:`fa-float`,jello:`fa-jello`,spinSnap:`fa-spin-snap`,spinSnap4:`fa-spin-snap-4`,spinSnap8:`fa-spin-snap-8`,swing:`fa-swing`,wag:`fa-wag`},sp={left:`fa-pull-left`,right:`fa-pull-right`},cp={90:`fa-rotate-90`,180:`fa-rotate-180`,270:`fa-rotate-270`},lp={"2xs":`fa-2xs`,xs:`fa-xs`,sm:`fa-sm`,lg:`fa-lg`,xl:`fa-xl`,"2xl":`fa-2xl`,"1x":`fa-1x`,"2x":`fa-2x`,"3x":`fa-3x`,"4x":`fa-4x`,"5x":`fa-5x`,"6x":`fa-6x`,"7x":`fa-7x`,"8x":`fa-8x`,"9x":`fa-9x`,"10x":`fa-10x`},up={border:`fa-border`,fixedWidth:`fa-fw`,flip:`fa-flip`,flipHorizontal:`fa-flip-horizontal`,flipVertical:`fa-flip-vertical`,inverse:`fa-inverse`,rotateBy:`fa-rotate-by`,swapOpacity:`fa-swap-opacity`,widthAuto:`fa-width-auto`,canvasSquare:`fa-canvas-square`,canvasRoomy:`fa-canvas-roomy`};function dp(e){let t=uf.cssPrefix||uf.familyPrefix||op;return t===op?e:e.replace(new RegExp(String.raw`(?<=^|\s)${op}-`,`g`),`${t}-`)}var fp=e=>typeof e==`object`&&`icon`in e&&!!e.icon;function pp(e){if(e)return fp(e)?e:df.icon(e)}function mp(e){return Object.keys(e)}var hp=new rp(`FontAwesomeIcon`),gp={border:!1,className:``,mask:void 0,maskId:void 0,fixedWidth:!1,inverse:!1,flip:!1,icon:void 0,listItem:!1,pull:void 0,pulse:!1,rotation:void 0,rotateBy:!1,size:void 0,spin:!1,spinPulse:!1,spinReverse:!1,beat:!1,fade:!1,beatFade:!1,bounce:!1,shake:!1,symbol:!1,title:``,titleId:void 0,transform:void 0,swapOpacity:!1,widthAuto:!1,canvasSquare:!1,canvasRoomy:!1,flip360:!1,buzz:!1,float:!1,jello:!1,spinSnap:!1,spinSnap4:!1,spinSnap8:!1,swing:!1,wag:!1},_p=new Set(Object.keys(gp)),em=H.forwardRef((e,t)=>{let n={...gp,...e},{icon:r,mask:i,symbol:a,title:o,titleId:s,maskId:c,transform:l}=n,u=np(c,!!i),d=np(s,!!o),f=pp(r);if(!f)return hp.error(`Icon lookup is undefined`,r),null;let p=function(e){let{beat:t,fade:n,beatFade:r,bounce:i,shake:a,spin:o,spinPulse:s,spinReverse:c,pulse:l,fixedWidth:u,inverse:d,border:f,flip:p,size:m,rotation:h,pull:g,swapOpacity:_,rotateBy:v,widthAuto:y,canvasSquare:b,canvasRoomy:x,flip360:S,buzz:C,float:w,jello:T,spinSnap:E,spinSnap4:D,spinSnap8:O,swing:k,wag:A,className:j}=e,M=[];return j&&M.push(...j.split(` `)),t&&M.push(Z.beat),n&&M.push(Z.fade),r&&M.push(Z.beatFade),i&&M.push(Z.bounce),a&&M.push(Z.shake),o&&M.push(Z.spin),c&&M.push(Z.spinReverse),s&&M.push(Z.spinPulse),l&&M.push(Z.pulse),u&&M.push(up.fixedWidth),d&&M.push(up.inverse),f&&M.push(up.border),p===!0&&M.push(up.flip),(p===`horizontal`||p===`both`)&&M.push(up.flipHorizontal),(p===`vertical`||p===`both`)&&M.push(up.flipVertical),m!=null&&M.push(lp[m]),h!=null&&h!==0&&M.push(cp[h]),g!=null&&M.push(sp[g]),_&&M.push(up.swapOpacity),ap?(v&&M.push(up.rotateBy),y&&M.push(up.widthAuto),b&&M.push(up.canvasSquare),x&&M.push(up.canvasRoomy),S&&M.push(Z.flip360),C&&M.push(Z.buzz),w&&M.push(Z.float),T&&M.push(Z.jello),E&&M.push(Z.spinSnap),D&&M.push(Z.spinSnap4),O&&M.push(Z.spinSnap8),k&&M.push(Z.swing),A&&M.push(Z.wag),(uf.cssPrefix||uf.familyPrefix||op)===op?M:M.map(dp)):M}(n),m=typeof l==`string`?df.transform(l):l,h=pp(i),g=ff(f,{...p.length>0&&{classes:p},...m&&{transform:m},...h&&{mask:h},symbol:a,title:o,titleId:d,maskId:u});if(!g)return hp.error(`Could not find icon`,f),null;let{abstract:_}=g,v={ref:t};for(let e of mp(n))_p.has(e)||(v[e]=n[e]);return tp(_[0],v)});em.displayName=`FontAwesomeIcon`,`${up.fixedWidth}`;var tm={prefix:`fab`,iconName:`facebook`,icon:[512,512,[62e3],`f09a`,`M512 256C512 114.6 397.4 0 256 0S0 114.6 0 256C0 376 82.7 476.8 194.2 504.5l0-170.3-52.8 0 0-78.2 52.8 0 0-33.7c0-87.1 39.4-127.5 125-127.5 16.2 0 44.2 3.2 55.7 6.4l0 70.8c-6-.6-16.5-1-29.6-1-42 0-58.2 15.9-58.2 57.2l0 27.8 83.6 0-14.4 78.2-69.3 0 0 175.9C413.8 494.8 512 386.9 512 256z`]},nm={prefix:`fab`,iconName:`tiktok`,icon:[448,512,[],`e07b`,`M448.5 209.9c-44 .1-87-13.6-122.8-39.2l0 178.7c0 33.1-10.1 65.4-29 92.6s-45.6 48-76.6 59.6-64.8 13.5-96.9 5.3-60.9-25.9-82.7-50.8-35.3-56-39-88.9 2.9-66.1 18.6-95.2 40-52.7 69.6-67.7 62.9-20.5 95.7-16l0 89.9c-15-4.7-31.1-4.6-46 .4s-27.9 14.6-37 27.3-14 28.1-13.9 43.9 5.2 31 14.5 43.7 22.4 22.1 37.4 26.9 31.1 4.8 46-.1 28-14.4 37.2-27.1 14.2-28.1 14.2-43.8l0-349.4 88 0c-.1 7.4 .6 14.9 1.9 22.2 3.1 16.3 9.4 31.9 18.7 45.7s21.3 25.6 35.2 34.6c19.9 13.1 43.2 20.1 67 20.1l0 87.4z`]},rm={prefix:`fab`,iconName:`instagram`,icon:[448,512,[],`f16d`,`M224.3 141a115 115 0 1 0 -.6 230 115 115 0 1 0 .6-230zm-.6 40.4a74.6 74.6 0 1 1 .6 149.2 74.6 74.6 0 1 1 -.6-149.2zm93.4-45.1a26.8 26.8 0 1 1 53.6 0 26.8 26.8 0 1 1 -53.6 0zm129.7 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM399 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z`]},im=({useDark:e,...t})=>U.jsx(w,{...t,className:`h-fit!`,children:U.jsx(`img`,{style:e?{}:{filter:`invert(100%)`},src:`/assets/img/logo/imperial.svg`})}),am=({useDark:e,...t})=>U.jsx(w,{...t,className:`h-fit!`,children:U.jsx(`img`,{style:e?{}:{filter:`invert(100%)`},src:`/assets/img/logo/union.png`})}),om=({useDark:e,...t})=>U.jsx(w,{...t,className:`h-fit!`,children:U.jsx(`img`,{style:e?{}:{filter:`invert(100%)`},src:`/assets/img/logo/comus.png`})}),sm=[{icon:rm,url:`//instagram.com/ic_dramsoc`},{icon:tm,url:`//www.facebook.com/dramsoc`},{icon:nm,url:`//www.tiktok.com/@ic_dramsoc`}],cm=[{name:`Hire Terms and Consitutions`,url:`/static/files/hire_terms_and_conditions.pdf`},{name:`Constitution`,url:`/static/files/constitution.pdf`},{name:`Bye Laws`,url:`/static/files/bye_laws.pdf`},{name:`Data Protection`,url:`/static/files/data_protection_policy.pdf`},{name:`Debtor Policy`,url:`/static/files/debtor_policy.pdf`},{name:`Ticketing Policy`,url:`/policy/ticketing`},{name:`Privacy Notice`,url:`/static/files/privacy_notice.pdf`}],lm=[{name:`Committee Meeting Minutes`,url:`//drive.google.com/drive/folders/1k5JOO6hJiYjPn8yoFymKMHEBGHtOoada`},{name:`Past Committees`,url:`//wiki.dramsoc.org/Category:Committee`},{name:`Past Shows`,url:`//wiki.dramsoc.org/Events`},{name:`Winters`,url:`//wiki.dramsoc.org/Winters`},{name:`Horde`,url:`//horde.dramsoc.org/`},{name:`Wiki`,url:`//wiki.dramsoc.org/`}],um=()=>U.jsx(`div`,{className:`bg-black text-white w-full py-5 [&_a]:hover:opacity-70 **:transition-opacity`,children:U.jsxs(oe,{children:[U.jsxs(`div`,{className:`flex flex-wrap gap-6 [&_.flex]:gap-3`,children:[U.jsxs(`div`,{className:`flex flex-col grow`,children:[U.jsx(S,{width:75}),U.jsx(`p`,{children:`Est. 1912`}),U.jsx(`div`,{className:`flex`,children:sm.map(e=>U.jsx(d,{to:e.url,target:`_blank`,children:U.jsx(em,{icon:e.icon,fontSize:20,style:{transform:`translateX(-3px)`}})},e.url))})]}),U.jsxs(`div`,{className:`flex flex-col grow items-end md:items-start [&_p]:text-right [&_p]:md:text-left`,children:[U.jsx(`div`,{children:U.jsx(d,{to:`tel:+442075948102`,children:U.jsx(`p`,{children:`+44 (0) 20 759 48102`})})}),U.jsx(`div`,{children:U.jsx(d,{to:`https://maps.app.goo.gl/wFEc4Y3T66jhwqZj7`,target:`_blank`,children:U.jsxs(`p`,{children:[`Imperial College Dramatic Society`,U.jsx(`br`,{}),`Imperial College Union`,U.jsx(`br`,{}),`Beit Qudrangle`,U.jsx(`br`,{}),`Prince Consort Road`,U.jsx(`br`,{}),`South Kensington`,U.jsx(`br`,{}),`London`,U.jsx(`br`,{}),`SW7 2BB`]})})})]}),[cm,lm].map((e,t)=>U.jsx(`div`,{className:`grow flex flex-col gap-2! ${t%2?`items-end md:items-start text-right md:text-left`:``}`,children:e.map(e=>U.jsx(`div`,{children:U.jsx(d,{to:e.url,target:`_blank`,children:e.name})},e.name))})),U.jsxs(`div`,{className:`flex flex-col gap-6! justify-between`,children:[U.jsxs(`div`,{className:`flex flex-col gap-6!`,children:[U.jsx(d,{to:`//imperial.ac.uk`,target:`_blank`,children:U.jsx(im,{})}),U.jsx(d,{to:`//imperialcollegeunion.org`,target:`_blank`,children:U.jsx(am,{width:100})})]}),U.jsx(d,{to:`//comus.org.uk`,target:`_blank`,children:U.jsx(om,{width:50})})]})]}),U.jsxs(`div`,{className:`text-center mt-8 text-gray-500`,children:[U.jsxs(`p`,{children:[`DramSoc is a part of Imperial College Union which is a`,` `,U.jsx(d,{to:`//register-of-charities.charitycommission.gov.uk/charity-search/-/charity-details/5033166`,children:`UK Registered Charity, Number 1151241`})]}),U.jsxs(`p`,{children:[`Copyright © `,new Date().getFullYear(),` Imperial College Dramatic Society`]})]})]})});function dm({controlled:e,default:t,name:n,state:r=`value`}){let{current:i}=H.useRef(e!==void 0),[a,o]=H.useState(t);return[i&&e!==void 0?e:a,H.useCallback(e=>{i||o(e)},[])]}function fm(e){return e?.ownerDocument||document}var{userAgent:pm,platform:mm,maxTouchPoints:hm}=typeof navigator>`u`?{userAgent:``,platform:``,maxTouchPoints:0}:{userAgent:navigator.userAgent,platform:navigator.platform??``,maxTouchPoints:navigator.maxTouchPoints??0},gm=pm.toLowerCase(),_m=mm.toLowerCase(),eh=/^i(os$|p)/.test(_m)||_m===`macintel`&&hm>1,th=`android`,nh=_m===th||gm.includes(th),rh=!eh&&_m.startsWith(`mac`);_m.startsWith(`win`),!nh&&/^(linux|chrome os)/.test(_m);var ih=rh||eh,ah=typeof CSS<`u`&&!!CSS.supports?.(`-webkit-backdrop-filter:none`);!ah&&gm.includes(`firefox`),!ah&&gm.includes(`chrom`);var oh=ih;function sh(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement!=null;)t=t.shadowRoot.activeElement;return t}function Q(e,t){if(!e||!t)return!1;let n=t.getRootNode?.();if(e.contains(t))return!0;if(n&&z(n)){let n=t;for(;n;){if(e===n)return!0;n=n.parentNode||n.host}}return!1}function ch(e){return`composedPath`in e?e.composedPath()[0]??e.target:e.target}var lh=`input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])`,uh={"data-open":``},dh={"data-closed":``},fh={"data-anchor-hidden":``},ph={open(e){return e?uh:dh},anchorHidden(e){return e?fh:null}},mh={...ph,...ne},hh=`data-trigger-disabled`;function gh(e,t){return t==null?!1:`composedPath`in e?e.composedPath().includes(t):e.target!=null&&t.contains(e.target)}var _h=`trigger-press`,eg=`trigger-hover`,tg=`outside-press`,ng=`link-press`,rg=`focus-out`,ig=`escape-key`;function ag(e,t,n,r){let i=!1,a=!1,o=r??R;return{reason:e,event:t??new Event(`base-ui`),cancel(){i=!0},allowPropagation(){a=!0},get isCanceled(){return i},get isPropagationAllowed(){return a},trigger:n,...o}}function $(e,t,n,r){return e.addEventListener(t,n,r),()=>{e.removeEventListener(t,n,r)}}function og(...e){return()=>{for(let t=0;t<e.length;t+=1){let n=e[t];n&&n()}}}function sg(e){let t=b(cg,e).current;return t.next=e,D(t.effect),t}function cg(e){let t={current:e,next:e,effect:()=>{t.current=t.next}};return t}var lg={clipPath:`inset(50%)`,overflow:`hidden`,whiteSpace:`nowrap`,border:0,padding:0,width:1,height:1,margin:-1},ug={...lg,position:`fixed`,top:0,left:0};({...lg});var dg=H.forwardRef(function(e,t){let[n,r]=H.useState();D(()=>{oh&&ah&&r(`button`)},[]);let i={tabIndex:0,role:n};return U.jsx(`span`,{...e,ref:t,style:ug,"aria-hidden":!n||void 0,...i,"data-base-ui-focus-guard":``})}),fg=Math.min,pg=Math.max,mg=Math.round,hg=Math.floor,gg=e=>({x:e,y:e}),_g={left:`right`,right:`left`,bottom:`top`,top:`bottom`};function e_(e,t,n){return pg(e,fg(t,n))}function t_(e,t){return typeof e==`function`?e(t):e}function n_(e){return e.split(`-`)[0]}function r_(e){return e.split(`-`)[1]}function i_(e){return e===`x`?`y`:`x`}function a_(e){return e===`y`?`height`:`width`}function o_(e){let t=e[0];return t===`t`||t===`b`?`y`:`x`}function s_(e){return i_(o_(e))}function c_(e){return e.includes(`start`)?e.replace(`start`,`end`):e.replace(`end`,`start`)}var l_=[`left`,`right`],u_=[`right`,`left`],d_=[`top`,`bottom`],f_=[`bottom`,`top`];function p_(e){let t=n_(e);return _g[t]+e.slice(t.length)}function m_(e){return typeof e==`number`?{top:e,right:e,bottom:e,left:e}:{top:e.top??0,right:e.right??0,bottom:e.bottom??0,left:e.left??0}}function h_(e){let{x:t,y:n,width:r,height:i}=e;return{width:r,height:i,top:n,left:t,right:t+r,bottom:n+i,x:t,y:n}}function g_(e,t){return t<0||t>=e.length}function __(e,{startingIndex:t=-1,decrement:n=!1,disabledIndices:r,amount:i=1}={}){let a=t;do a+=n?-i:i;while(a>=0&&a<=e.length-1&&e1(e,a,r));return a}function e1(e,t,n){if(typeof n==`function`?n(t):n?.includes(t)??!1)return!0;let r=e[t];return r?!t1(r)||r.matches(`:disabled`)?!0:!n&&(r.hasAttribute(`disabled`)||r.getAttribute(`aria-disabled`)===`true`):!1}function t1(e,t=e?V(e):null){return!e||!e.isConnected||!t||t.visibility===`hidden`||t.visibility===`collapse`?!1:typeof e.checkVisibility==`function`?e.checkVisibility():t.display!==`none`&&t.display!==`contents`}var n1=`a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]`;function r1(e){let t=e.assignedSlot;if(t)return t;if(e.parentElement)return e.parentElement;let n=e.getRootNode();return z(n)?n.host:null}function i1(e){for(let t of Array.from(e.children))if(_(t)===`summary`)return t;return null}function a1(e,t){let n=i1(t);return!!n&&(e===n||Q(n,e))}function o1(e){let t=e?_(e):``;return e!=null&&e.matches(n1)&&(t!==`summary`||e.parentElement!=null&&_(e.parentElement)===`details`&&i1(e.parentElement)===e)&&(t!==`details`||i1(e)==null)&&(t!==`input`||e.type!==`hidden`)}function s1(e){if(!o1(e)||!e.isConnected||e.matches(`:disabled`))return!1;for(let t=e;t;t=r1(t)){let n=t!==e,r=_(t)===`slot`;if(t.hasAttribute(`inert`)||n&&_(t)===`details`&&!t.open&&!a1(e,t)||t.hasAttribute(`hidden`)||!r&&!c1(t,n))return!1}return!0}function c1(e,t){let n=V(e);return t?n.display!==`none`:t1(e,n)}function l1(e){return _(e)===`input`&&e.type===`radio`&&e.name!==``?e:null}function u1(e){if(u(e)&&_(e)===`slot`){let t=e.assignedElements({flatten:!0});if(t.length>0)return t}return u(e)&&e.shadowRoot?Array.from(e.shadowRoot.children):Array.from(e.children)}function d1(e,t){u1(e).forEach(e=>{o1(e)&&t.push(e),d1(e,t)})}function f1(e,t,n){u1(e).forEach(e=>{u(e)&&e.matches(t)&&n.push(e),f1(e,t,n)})}function p1(e){let t=function(e){let t=[];return d1(e,t),t.filter(s1)}(e);return t.filter(e=>function(e){let t=e.tabIndex;if(t<0){let t=_(e);if(t===`details`||t===`audio`||t===`video`||u(e)&&e.isContentEditable)return 0}return t}(e)>=0&&function(e,t){let n=l1(e);if(!n)return!0;let r=t.find(e=>{let t=l1(e);return t?.name===n.name&&t.form===n.form&&t.checked});return r?r===n:t.find(e=>{let t=l1(e);return t?.name===n.name&&t.form===n.form})===n}(e,t))}function m1(e,t){let n=p1(e),r=n.length;if(r===0)return;let i=sh(fm(e)),a=n.indexOf(i);return n[a===-1?t===1?0:r-1:a+t]}function h1(e){return m1(fm(e).body,1)||e}function g1(e){return m1(fm(e).body,-1)||e}function _1(e,t){let n=t||e.currentTarget,r=e.relatedTarget;return!r||!Q(n,r)}function e0(e){p1(e).forEach(e=>{e.dataset.tabindex=e.getAttribute(`tabindex`)||``,e.setAttribute(`tabindex`,`-1`)})}function t0(e){let t=[];f1(e,`[data-tabindex]`,t),t.forEach(e=>{let t=e.dataset.tabindex;delete e.dataset.tabindex,t?e.setAttribute(`tabindex`,t):e.removeAttribute(`tabindex`)})}function n0(e,t,n=!0){return e.filter(e=>e.parentId===t).flatMap(t=>[...!n||t.context?.open?[t]:[],...n0(e,t.id,n)])}function r0(e){return`data-base-ui-${e}`}var i0=0;function a0(e,t=`mui`){let[n,r]=H.useState(e),i=e||n;return H.useEffect(()=>{n??(i0+=1,r(`${t}-${i0}`))},[n,t]),i}var o0=s.useId;function s0(e,t){if(o0!==void 0){let n=o0();return e??(t?`${t}-${n}`:n)}return a0(e,t)}var c0={style:{transition:`none`}},l0={fallbackAxisSide:`none`},u0={fallbackAxisSide:`end`},d0={clipPath:`inset(50%)`,position:`fixed`,top:0,left:0},f0=H.createContext(null),p0=()=>H.useContext(f0),m0=r0(`portal`);function h0(e={}){let{ref:t,container:n,componentProps:r=R,elementProps:i}=e,a=s0(),o=p0()?.portalNode,[s,c]=H.useState(null),[l,u]=H.useState(null),d=B(e=>{e!==null&&u(e)}),f=H.useRef(null);D(()=>{if(n===null){f.current&&(f.current=null,u(null),c(null));return}let e=(n&&(m(n)?n:n.current))??o??document.body;e==null?f.current&&(f.current=null,u(null),c(null)):f.current!==e&&(f.current=e,u(null),c(e))},[n,o]);let p=I(`div`,r,{ref:[t,d],props:[{id:a,[m0]:``},i]}),h=s&&p?se.createPortal(p,s):null;return{node:l,nodeId:H.isValidElement(p)?p.props.id:void 0,subtree:h}}var g0=H.forwardRef(function(e,t){let{render:n,className:r,style:i,children:a,container:o,portalOwnerRole:s,...c}=e,{node:l,nodeId:u,subtree:d}=h0({container:o,ref:t,componentProps:e,elementProps:c}),f=H.useRef(null),p=H.useRef(null),m=H.useRef(null),h=H.useRef(null),[g,_]=H.useState(null),v=H.useRef(!1),y=g?.modal,b=g?.open,x=!!g&&!g.modal&&g.open&&!!l;H.useEffect(()=>{if(!l||y)return;function e(e){l&&e.relatedTarget&&_1(e)&&(e.type===`focusin`?v.current&&=(t0(l),!1):(e0(l),v.current=!0))}return og($(l,`focusin`,e,!0),$(l,`focusout`,e,!0))},[l,y]),D(()=>{l&&b===!0&&v.current&&(t0(l),v.current=!1)},[b,l]);let S=H.useMemo(()=>({beforeOutsideRef:f,afterOutsideRef:p,beforeInsideRef:m,afterInsideRef:h,portalNode:l,setFocusManagerState:_}),[l]);return U.jsxs(H.Fragment,{children:[d,U.jsxs(f0.Provider,{value:S,children:[x&&l&&U.jsx(dg,{"data-type":`outside`,ref:f,onFocus:e=>{_1(e,l)?m.current?.focus():g1(g?g.domReference:null)?.focus()}}),x&&l&&U.jsx(`span`,{role:s,"aria-owns":u,style:d0}),l&&se.createPortal(a,l),x&&l&&U.jsx(dg,{"data-type":`outside`,ref:p,onFocus:e=>{_1(e,l)?h.current?.focus():(h1(g?g.domReference:null)?.focus(),g?.closeOnFocusOut&&g?.onOpenChange(!1,ag(`focus-out`,e.nativeEvent)))}})]})]})});function _0(){let e=new Map;return{emit(t,n){e.get(t)?.forEach(e=>e(n))},on(t,n){e.has(t)||e.set(t,new Set),e.get(t).add(n)},off(t,n){e.get(t)?.delete(n)}}}var ev=class{nodesRef={current:[]};events=_0();addNode(e){this.nodesRef.current.push(e)}removeNode(e){let t=this.nodesRef.current.findIndex(t=>t===e);t!==-1&&this.nodesRef.current.splice(t,1)}},tv=H.createContext(null),nv=H.createContext(null),rv=()=>H.useContext(tv)?.id||null,iv=e=>{let t=H.useContext(nv);return e??t};function av(e){let{children:t,id:n}=e,r=rv();return U.jsx(tv.Provider,{value:H.useMemo(()=>({id:n,parentId:r}),[n,r]),children:t})}function ov(e){let{children:t,externalTree:n}=e,r=b(()=>n??new ev).current;return U.jsx(nv.Provider,{value:r,children:t})}function sv(){return!1}function cv(e,t={}){var n;let{enabled:r=!0,escapeKey:i=!0,outsidePress:a=!0,outsidePressEvent:o=`sloppy`,referencePress:s=sv,bubbles:c,externalTree:l}=t,d=`rootStore`in e?e.rootStore:e,f=d.useState(`open`),m=d.useState(`floatingElement`),{dataRef:h,events:g}=d.context,_=iv(l),y=B(typeof a==`function`?a:()=>!1),b=typeof a==`function`?y:a,x=b!==!1,S=B(()=>o),{escapeKey:C,outsidePress:w}=(n=c,{escapeKey:typeof n==`boolean`?n:n?.escapeKey??!1,outsidePress:typeof n==`boolean`?n:n?.outsidePress??!0}),T=H.useRef(!1),E=H.useRef(!1),D=H.useRef(!1),O=H.useRef(!1),k=H.useRef(!1),A=H.useRef(``),M=H.useRef(null),P=j(),te=j(),F=B(()=>{te.clear(),h.current.insideReactTree=!1}),ne=B(e=>{let t=h.current.floatingContext?.nodeId;return(_?n0(_.nodesRef.current,t):[]).some(t=>t.context?.open&&!t.context.dataRef.current[e])}),re=B(e=>gh(e,d.select(`floatingElement`))||gh(e,d.select(`domReferenceElement`))),I=B(e=>{s()&&d.setOpen(!1,ag(_h,e.nativeEvent))}),L=B(e=>{if(!f||!r||!i||e.key!==`Escape`||k.current||!C&&ne(`__escapeKeyBubbles`))return;let t=ag(ig,function(e){return`nativeEvent`in e}(e)?e.nativeEvent:e);d.setOpen(!1,t),t.isCanceled||e.preventDefault(),!C&&!t.isPropagationAllowed&&e.stopPropagation()}),ie=B(()=>{h.current.insideReactTree=!0,te.start(0,F)}),R=B(e=>{if(!f||!r||e.button!==0)return;let t=ch(e.nativeEvent);Q(d.select(`floatingElement`),t)&&(T.current||(T.current=!0,E.current=!1))}),ae=B(e=>{f&&r&&(e.defaultPrevented||e.nativeEvent.defaultPrevented)&&T.current&&(E.current=!0)});H.useEffect(()=>{function e(e){e.open||(O.current=!1)}return g.on(`openchange`,e),()=>{g.off(`openchange`,e)}},[g]),H.useEffect(()=>{if(!f||!r)return f||(O.current=!1),F;h.current.__escapeKeyBubbles=C,h.current.__outsidePressBubbles=w;let e=new ee,t=new ee,n=fm(m);function a(){D.current=!0,t.start(0,()=>{D.current=!1})}function o(){T.current=!1,E.current=!1}function s(){let e=A.current,t=e===`pen`||!e?`mouse`:e,n=S(),r=typeof n==`function`?n():n;return typeof r==`string`?r:r[t]}function c(e){let t=h.current.floatingContext?.nodeId,n=_&&n0(_.nodesRef.current,t).some(t=>gh(e,t.context?.elements.floating));return re(e)||n}function l(e){if(function(e){let t=s();return t===`intentional`&&e.type!==`click`||t===`sloppy`&&e.type===`click`}(e)){e.type!==`click`&&!re(e)&&(t.clear(),D.current=!1),F();return}if(h.current.insideReactTree){F();return}let n=ch(e),r=`[${r0(`inert`)}]`,i=v(n)?n.getRootNode():null,a=Array.from((z(i)?i:fm(d.select(`floatingElement`))).querySelectorAll(r)),o=d.context.triggerElements;if(n&&(o.hasElement(n)||o.hasMatchingElement(e=>Q(e,n))))return;let l=v(n)?n:null;for(;l&&!p(l);){let e=N(l);if(p(e)||!v(e))break;l=e}if(!(a.length&&v(n)&&!n.matches(`html,body`)&&!Q(n,d.select(`floatingElement`))&&a.every(e=>!Q(l,e)))){if(u(n)&&!(`touches`in e)){let t=p(n),r=V(n),i=/auto|scroll/,a=t||i.test(r.overflowX),o=t||i.test(r.overflowY),s=a&&n.clientWidth>0&&n.scrollWidth>n.clientWidth,c=o&&n.clientHeight>0&&n.scrollHeight>n.clientHeight,l=r.direction===`rtl`,u=c&&(l?e.offsetX<=n.offsetWidth-n.clientWidth:e.offsetX>n.clientWidth),d=s&&e.offsetY>n.clientHeight;if(u||d)return}if(!c(e)){if(s()===`intentional`){if(e.detail!==0&&!function(e){return e.pointerType===``&&e.isTrusted?!0:nh&&e.pointerType?e.type===`click`&&e.buttons===1:e.detail===0&&!e.pointerType}(e)&&!O.current)return;if(D.current){t.clear(),D.current=!1;return}}typeof b==`function`&&!b(e)||ne(`__outsidePressBubbles`)||(d.setOpen(!1,ag(tg,e)),F())}}}function g(e){if(s()!==`sloppy`||!d.select(`open`)||!r||re(e))return;let t=e.touches[0];t&&(M.current={startTime:Date.now(),startX:t.clientX,startY:t.clientY,dismissOnTouchEnd:!1,dismissOnMouseDown:!0},P.start(1e3,()=>{M.current&&(M.current.dismissOnTouchEnd=!1,M.current.dismissOnMouseDown=!1)}))}function y(e,t){let n=ch(e);if(!n)return;let r=$(n,e.type,()=>{t(e),r()})}function j(e){P.clear(),e.type===`pointerdown`&&(e.button===0&&(O.current=!0),A.current=e.pointerType),(e.type!==`mousedown`||!M.current||M.current.dismissOnMouseDown)&&y(e,e=>{e.type===`pointerdown`?function(e){s()===`sloppy`&&e.pointerType!==`touch`&&d.select(`open`)&&r&&!re(e)&&l(e)}(e):l(e)})}function te(e){if(e.type===`pointercancel`&&(O.current=!1),!T.current)return;let n=E.current;o(),s()===`intentional`&&(e.type===`pointercancel`?n&&a():c(e)||(n?a():(typeof b!=`function`||b(e))&&(t.clear(),D.current=!0,F())))}function I(e){if(s()!==`sloppy`||!M.current||re(e))return;let t=e.touches[0];if(!t)return;let n=Math.abs(t.clientX-M.current.startX),r=Math.abs(t.clientY-M.current.startY),i=Math.sqrt(n*n+r*r);i>5&&(M.current.dismissOnTouchEnd=!0),i>10&&(l(e),P.clear(),M.current=null)}function ie(e){s()===`sloppy`&&M.current&&!re(e)&&(M.current.dismissOnTouchEnd&&l(e),P.clear(),M.current=null)}let R=og(i&&og($(n,`keydown`,L),$(n,`compositionstart`,function(){e.clear(),k.current=!0}),$(n,`compositionend`,function(){e.start(ah?5:0,()=>{k.current=!1})})),x&&og($(n,`click`,j,!0),$(n,`pointerdown`,j,!0),$(n,`pointerup`,te,!0),$(n,`pointercancel`,te,!0),$(n,`mousedown`,j,!0),$(n,`mouseup`,te,!0),$(n,`touchstart`,function(e){A.current=`touch`,y(e,g)},{capture:!0,passive:!0}),$(n,`touchmove`,function(e){y(e,I)},{capture:!0,passive:!0}),$(n,`touchend`,function(e){y(e,ie)},{capture:!0,passive:!0})));return()=>{R(),e.clear(),t.clear(),o(),D.current=!1,F()}},[h,m,i,x,b,f,r,C,w,L,F,S,ne,re,_,d,P]);let oe=H.useMemo(()=>({onKeyDown:L,onPointerDown:I,onClick:I}),[L,I]),se=H.useMemo(()=>({onKeyDown:L,onPointerDown:ae,onMouseDown:ae,onClickCapture:ie,onMouseDownCapture(e){ie(),R(e)},onPointerDownCapture(e){ie(),R(e)},onMouseUpCapture:ie,onTouchEndCapture:ie,onTouchMoveCapture:ie}),[L,ie,R,ae]);return H.useMemo(()=>r?{reference:oe,floating:se,trigger:oe}:{},[r,oe,se])}function lv(e,t,n){let{reference:r,floating:i}=e,a=o_(t),o=s_(t),s=a_(o),c=n_(t),l=a===`y`,u=r.x+r.width/2-i.width/2,d=r.y+r.height/2-i.height/2,f=r[s]/2-i[s]/2,p;switch(c){case`top`:p={x:u,y:r.y-i.height};break;case`bottom`:p={x:u,y:r.y+r.height};break;case`right`:p={x:r.x+r.width,y:d};break;case`left`:p={x:r.x-i.width,y:d};break;default:p={x:r.x,y:r.y}}let m=r_(t);return m&&(p[o]+=f*(m===`end`?1:-1)*(n&&l?-1:1)),p}async function uv(e,t){t===void 0&&(t={});let{x:n,y:r,platform:i,rects:a,elements:o,strategy:s}=e,{boundary:c=`clippingAncestors`,rootBoundary:l=`viewport`,elementContext:u=`floating`,altBoundary:d=!1,padding:f=0}=t_(t,e),p=m_(f),m=o[d?u===`floating`?`reference`:`floating`:u],h=h_(await i.getClippingRect({element:await(i.isElement==null?void 0:i.isElement(m))??!0?m:m.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(o.floating)),boundary:c,rootBoundary:l,strategy:s})),g=u===`floating`?{x:n,y:r,width:a.floating.width,height:a.floating.height}:a.reference,_=await(i.getOffsetParent==null?void 0:i.getOffsetParent(o.floating)),v=await(i.isElement==null?void 0:i.isElement(_))&&await(i.getScale==null?void 0:i.getScale(_))||{x:1,y:1},y=h_(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:o,rect:g,offsetParent:_,strategy:s}):g);return{top:(h.top-y.top+p.top)/v.y,bottom:(y.bottom-h.bottom+p.bottom)/v.y,left:(h.left-y.left+p.left)/v.x,right:(y.right-h.right+p.right)/v.x}}var dv=50,fv=async(e,t,n)=>{let{placement:r=`bottom`,strategy:i=`absolute`,middleware:a=[],platform:o}=n,s=o.detectOverflow?o:{...o,detectOverflow:uv},c=await(o.isRTL==null?void 0:o.isRTL(t)),l=await o.getElementRects({reference:e,floating:t,strategy:i}),{x:u,y:d}=lv(l,r,c),f=r,p=0,m={};for(let n=0;n<a.length;n++){let h=a[n];if(!h)continue;let{name:g,fn:_}=h,{x:v,y,data:b,reset:x}=await _({x:u,y:d,initialPlacement:r,placement:f,strategy:i,middlewareData:m,rects:l,platform:s,elements:{reference:e,floating:t}});u=v??u,d=y??d,m[g]={...m[g],...b},x&&p<dv&&(p++,typeof x==`object`&&(x.placement&&(f=x.placement),x.rects&&(l=x.rects===!0?await o.getElementRects({reference:e,floating:t,strategy:i}):x.rects),{x:u,y:d}=lv(l,f,c)),n=-1)}return{x:u,y:d,placement:f,strategy:i,middlewareData:m}},pv=function(e){return e===void 0&&(e={}),{name:`flip`,options:e,async fn(t){var n,r,i;let{placement:a,middlewareData:o,rects:s,initialPlacement:c,platform:l,elements:u}=t,{mainAxis:d=!0,crossAxis:f=!0,fallbackPlacements:p,fallbackStrategy:m=`bestFit`,fallbackAxisSideDirection:h=`none`,flipAlignment:g=!0,..._}=t_(e,t);if((i=o.arrow)!=null&&i.alignmentOffset)return{};let v=n_(a),y=o_(c),b=n_(c)===c,x=await(l.isRTL==null?void 0:l.isRTL(u.floating)),S=p||(b||!g?[p_(c)]:(n=c,r=p_(n),[c_(n),r,c_(r)])),C=h!==`none`;!p&&C&&S.push(...function(e,t,n,r){let i=r_(e),a=function(e,t,n){switch(e){case`top`:case`bottom`:return n?t?u_:l_:t?l_:u_;case`left`:case`right`:return t?d_:f_;default:return[]}}(n_(e),n===`start`,r);return i&&(a=a.map(e=>e+`-`+i),t&&(a=a.concat(a.map(c_)))),a}(c,g,h,x));let w=[c,...S],T=await l.detectOverflow(t,_),E=[],D=o.flip?.overflows||[];if(d&&E.push(T[v]),f){let e=function(e,t,n){n===void 0&&(n=!1);let r=r_(e),i=s_(e),a=a_(i),o=i===`x`?r===(n?`end`:`start`)?`right`:`left`:r===`start`?`bottom`:`top`;return t.reference[a]>t.floating[a]&&(o=p_(o)),[o,p_(o)]}(a,s,x);E.push(T[e[0]],T[e[1]])}if(D=[...D,{placement:a,overflows:E}],!E.every(e=>e<=0)){let e=(o.flip?.index||0)+1,t=w[e];if(t&&(f!==`alignment`||y===o_(t)||D.every(e=>o_(e.placement)!==y||e.overflows[0]>0)))return{data:{index:e,overflows:D},reset:{placement:t}};let n=D.filter(e=>e.overflows[0]<=0).sort((e,t)=>e.overflows[1]-t.overflows[1])[0]?.placement;if(!n)switch(m){case`bestFit`:{let e=D.filter(e=>{if(C){let t=o_(e.placement);return t===y||t===`y`}return!0}).map(e=>[e.placement,e.overflows.filter(e=>e>0).reduce((e,t)=>e+t,0)]).sort((e,t)=>e[1]-t[1])[0]?.[0];e&&(n=e);break}case`initialPlacement`:n=c}if(a!==n)return{reset:{placement:n}}}return{}}}},mv=new Set([`left`,`top`]);async function hv(e,t){let{placement:n,platform:r,elements:i}=e,a=await(r.isRTL==null?void 0:r.isRTL(i.floating)),o=n_(n),s=r_(n),c=o_(n)===`y`,l=mv.has(o)?-1:1,u=a&&c?-1:1,d=t_(t,e),{mainAxis:f,crossAxis:p,alignmentAxis:m}=typeof d==`number`?{mainAxis:d,crossAxis:0,alignmentAxis:null}:{mainAxis:d.mainAxis||0,crossAxis:d.crossAxis||0,alignmentAxis:d.alignmentAxis};return s&&typeof m==`number`&&(p=s===`end`?m*-1:m),c?{x:p*u,y:f*l}:{x:f*l,y:p*u}}var gv=function(e){return e===void 0&&(e=0),{name:`offset`,options:e,async fn(t){var n;let{x:r,y:i,placement:a,middlewareData:o}=t,s=await hv(t,e);return a===o.offset?.placement&&(n=o.arrow)!=null&&n.alignmentOffset?{}:{x:r+s.x,y:i+s.y,data:{...s,placement:a}}}}},_v=function(e){return e===void 0&&(e={}),{name:`shift`,options:e,async fn(t){let{x:n,y:r,placement:i,platform:a}=t,{mainAxis:o=!0,crossAxis:s=!1,limiter:c={fn:e=>{let{x:t,y:n}=e;return{x:t,y:n}}},...l}=t_(e,t),u={x:n,y:r},d=await a.detectOverflow(t,l),f=o_(i),p=i_(f),m=u[p],h=u[f],g=(e,t)=>e_(t+d[e===`y`?`top`:`left`],t,t-d[e===`y`?`bottom`:`right`]);o&&(m=g(p,m)),s&&(h=g(f,h));let _=c.fn({...t,[p]:m,[f]:h});return{..._,data:{x:_.x-n,y:_.y-r,enabled:{[p]:o,[f]:s}}}}}},ey=function(e){return e===void 0&&(e={}),{options:e,fn(t){let{x:n,y:r,placement:i,rects:a,middlewareData:o}=t,{offset:s=0,mainAxis:c=!0,crossAxis:l=!0}=t_(e,t),u={x:n,y:r},d=o_(i),f=i_(d),p=u[f],m=u[d],h=t_(s,t),g=typeof h==`number`?{mainAxis:h,crossAxis:0}:{mainAxis:h.mainAxis??0,crossAxis:h.crossAxis??0};if(c){let e=f===`y`?`height`:`width`,t=a.reference[f]-a.floating[e]+g.mainAxis,n=a.reference[f]+a.reference[e]-g.mainAxis;p<t?p=t:p>n&&(p=n)}if(l){let e=f===`y`?`width`:`height`,t=mv.has(n_(i)),n=a.reference[d]-a.floating[e]+(t&&o.offset?.[d]||0)+(t?0:g.crossAxis),r=a.reference[d]+a.reference[e]+(t?0:o.offset?.[d]||0)-(t?g.crossAxis:0);m<n?m=n:m>r&&(m=r)}return{[f]:p,[d]:m}}}},ty=function(e){return e===void 0&&(e={}),{name:`size`,options:e,async fn(t){let{placement:n,rects:r,platform:i,elements:a}=t,{apply:o=()=>{},...s}=t_(e,t),c=await i.detectOverflow(t,s),l=n_(n),u=r_(n),d=o_(n)===`y`,{width:f,height:p}=r.floating,m,h;l===`top`||l===`bottom`?(m=l,h=u===(await(i.isRTL==null?void 0:i.isRTL(a.floating))?`start`:`end`)?`left`:`right`):(h=l,m=u===`end`?`top`:`bottom`);let g=p-c.top-c.bottom,_=f-c.left-c.right,v=fg(p-c[m],g),y=fg(f-c[h],_),b=t.middlewareData.shift,x=!b,S=v,C=y;b!=null&&b.enabled.x&&(C=_),b!=null&&b.enabled.y&&(S=g),x&&!u&&(d?C=f-2*pg(c.left,c.right):S=p-2*pg(c.top,c.bottom)),await o({...t,availableWidth:C,availableHeight:S});let w=await i.getDimensions(a.floating);return f!==w.width||p!==w.height?{reset:{rects:!0}}:{}}}};function ny(e){let t=V(e),n=parseFloat(t.width)||0,r=parseFloat(t.height)||0,i=u(e),a=i?e.offsetWidth:n,o=i?e.offsetHeight:r,s=mg(n)!==a||mg(r)!==o;return s&&(n=a,r=o),{width:n,height:r,$:s}}function ry(e){return v(e)?e:e.contextElement}function iy(e){let t=ry(e);if(!u(t))return gg(1);let n=t.getBoundingClientRect(),{width:r,height:i,$:a}=ny(t),o=(a?mg(n.width):n.width)/r,s=(a?mg(n.height):n.height)/i;return o&&Number.isFinite(o)||(o=1),s&&Number.isFinite(s)||(s=1),{x:o,y:s}}var ay=gg(0);function oy(e){let t=h(e);return!f()||!t.visualViewport?ay:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function sy(e,t,n,r){t===void 0&&(t=!1),n===void 0&&(n=!1);let i=e.getBoundingClientRect(),a=ry(e),o=gg(1);t&&(r?v(r)&&(o=iy(r)):o=iy(e));let s=function(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===h(e)}(a,n,r)?oy(a):gg(0),l=(i.left+s.x)/o.x,u=(i.top+s.y)/o.y,d=i.width/o.x,f=i.height/o.y;if(a&&r){let e=h(a),t=v(r)?h(r):r,n=e,i=c(n);for(;i&&t!==n;){let e=iy(i),t=i.getBoundingClientRect(),r=V(i),a=t.left+(i.clientLeft+parseFloat(r.paddingLeft))*e.x,o=t.top+(i.clientTop+parseFloat(r.paddingTop))*e.y;l*=e.x,u*=e.y,d*=e.x,f*=e.y,l+=a,u+=o,n=h(i),i=c(n)}}return h_({width:d,height:f,x:l,y:u})}function cy(e,t){let n=P(e).scrollLeft;return t?t.left+n:sy(l(e)).left+n}function ly(e,t){let n=e.getBoundingClientRect();return{x:n.left+t.scrollLeft-cy(e,n),y:n.top+t.scrollTop}}function uy(e,t,n){let r;if(t===`viewport`||t===`layoutViewport`)r=function(e,t,n){n===void 0&&(n=`viewport`);let r=n===`layoutViewport`,i=h(e),a=l(e),o=i.visualViewport,s=a.clientWidth,c=a.clientHeight,u=0,d=0;if(o){let e=!f()||t===`fixed`;r?e||(u=-o.offsetLeft,d=-o.offsetTop):(s=o.width,c=o.height,e&&(u=o.offsetLeft,d=o.offsetTop))}if(cy(a)<=0){let e=a.ownerDocument,t=e.body,n=getComputedStyle(t),r=e.compatMode===`CSS1Compat`&&parseFloat(n.marginLeft)+parseFloat(n.marginRight)||0,i=Math.abs(a.clientWidth-t.clientWidth-r),o=getComputedStyle(a).scrollbarGutter===`stable both-edges`?i/2:i;o<=25&&(s-=o)}return{width:s,height:c,x:u,y:d}}(e,n,t);else if(t===`document`)r=function(e){let t=P(e),n=e.ownerDocument.body,r=pg(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),i=pg(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight),a=-t.scrollLeft+cy(e),o=-t.scrollTop;return V(n).direction===`rtl`&&(a+=pg(e.clientWidth,n.clientWidth)-r),{width:r,height:i,x:a,y:o}}(l(e));else if(v(t))r=function(e,t){let n=sy(e,!0,t===`fixed`),r=n.top+e.clientTop,i=n.left+e.clientLeft,a=iy(e);return{width:e.clientWidth*a.x,height:e.clientHeight*a.y,x:i*a.x,y:r*a.y}}(t,n);else{let n=oy(e);r={x:t.x-n.x,y:t.y-n.y,width:t.width,height:t.height}}return h_(r)}function dy(e){return V(e).position===`static`}function fy(e,t){if(!u(e)||V(e).position===`fixed`)return null;if(t)return t(e);let n=e.offsetParent;return l(e)===n&&(n=n.ownerDocument.body),n}function py(e,t){let n=h(e);if(C(e))return n;if(!u(e)){let t=N(e);for(;t&&!p(t);){if(v(t)&&!dy(t))return t;t=N(t)}return n}let r=fy(e,t);for(;r&&o(r)&&dy(r);)r=fy(r,t);return r&&p(r)&&dy(r)&&!g(r)?n:r||x(e)||n}var my={convertOffsetParentRelativeRectToViewportRelativeRect:function(e){let{elements:t,rect:n,offsetParent:r,strategy:i}=e,a=i===`fixed`,o=l(r),s=t?C(t.floating):!1;if(r===o||s&&a)return n;let c={scrollLeft:0,scrollTop:0},d=gg(1),f=gg(0),p=u(r);if((p||!a)&&((_(r)!==`body`||y(o))&&(c=P(r)),p)){let e=sy(r);d=iy(r),f.x=e.x+r.clientLeft,f.y=e.y+r.clientTop}let m=o&&!p&&!a?ly(o,c):gg(0);return{width:n.width*d.x,height:n.height*d.y,x:n.x*d.x-c.scrollLeft*d.x+f.x+m.x,y:n.y*d.y-c.scrollTop*d.y+f.y+m.y}},getDocumentElement:l,getClippingRect:function(e){let{element:t,boundary:n,rootBoundary:r,strategy:i}=e,o=[...n===`clippingAncestors`?C(t)?[]:function(e,t){let n=t.get(e);if(n)return n;let r=a(e,[],!1).filter(e=>v(e)&&_(e)!==`body`),i=null,o=V(e).position===`fixed`,s=o?N(e):e;for(;v(s)&&!p(s);){let e=V(s),t=g(s),n=i?i.position:o?`fixed`:``;!t&&(n===`fixed`||n===`absolute`&&e.position===`static`)?r=r.filter(e=>e!==s):i=e,s=N(s)}return t.set(e,r),r}(t,this._c):[].concat(n),r],s=uy(t,o[0],i),c=s.top,l=s.right,u=s.bottom,d=s.left;for(let e=1;e<o.length;e++){let n=uy(t,o[e],i);c=pg(n.top,c),l=fg(n.right,l),u=fg(n.bottom,u),d=pg(n.left,d)}return{width:l-d,height:u-c,x:d,y:c}},getOffsetParent:py,getElementRects:async function(e){let t=this.getOffsetParent||py,n=await(0,this.getDimensions)(e.floating);return{reference:function(e,t,n){let r=u(t),i=l(t),a=n===`fixed`,o=sy(e,!0,a,t),s={scrollLeft:0,scrollTop:0},c=gg(0);if((r||!a)&&((_(t)!==`body`||y(i))&&(s=P(t)),r)){let e=sy(t,!0,a,t);c.x=e.x+t.clientLeft,c.y=e.y+t.clientTop}!r&&i&&(c.x=cy(i));let d=i&&!r&&!a?ly(i,s):gg(0);return{x:o.left+s.scrollLeft-c.x-d.x,y:o.top+s.scrollTop-c.y-d.y,width:o.width,height:o.height}}(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}},getClientRects:function(e){return e.getClientRects?Array.from(e.getClientRects()):[]},getDimensions:function(e){let{width:t,height:n}=ny(e);return{width:t,height:n}},getScale:iy,isElement:v,isRTL:function(e){return V(e).direction===`rtl`}};function hy(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function gy(e,t,n,r){r===void 0&&(r={});let{ancestorScroll:i=!0,ancestorResize:o=!0,elementResize:s=typeof ResizeObserver==`function`,layoutShift:c=typeof IntersectionObserver==`function`,animationFrame:u=!1}=r,d=ry(e),f=i||o?[...d?a(d):[],...t?a(t):[]]:[];f.forEach(e=>{i&&e.addEventListener(`scroll`,n),o&&e.addEventListener(`resize`,n)});let p=d&&c?function(e,t,n){let r=null,i,a=l(e);function o(){var e;clearTimeout(i),(e=r)==null||e.disconnect(),r=null}function s(n,c){n===void 0&&(n=!1),c===void 0&&(c=1),o();let l=e.getBoundingClientRect(),{left:u,top:d,width:f,height:p}=l;if(n||t(),!f||!p)return;let m=hg(d),h=hg(a.clientWidth-(u+f)),g=hg(a.clientHeight-(d+p)),_=hg(u),v={rootMargin:-m+`px `+-h+`px `+-g+`px `+-_+`px`,threshold:pg(0,fg(1,c))||1},y=!0;function b(t){let n=t[0].intersectionRatio;if(!hy(l,e.getBoundingClientRect()))return s();if(n!==c){if(!y)return s();n?s(!1,n):i=setTimeout(()=>{s(!1,1e-7)},1e3)}y=!1}try{r=new IntersectionObserver(b,{...v,root:a.ownerDocument})}catch{r=new IntersectionObserver(b,v)}r.observe(e)}let c=h(e),u=()=>s(n);return c.addEventListener(`resize`,u),s(!0),()=>{c.removeEventListener(`resize`,u),o()}}(d,n,o):null,m=-1,g=null;s&&(g=new ResizeObserver(e=>{let[r]=e;r&&r.target===d&&g&&t&&(g.unobserve(t),cancelAnimationFrame(m),m=requestAnimationFrame(()=>{var e;(e=g)==null||e.observe(t)})),n()}),d&&!u&&g.observe(d),t&&g.observe(t));let _,v=u?sy(e):null;function y(){let t=sy(e);v&&!hy(v,t)&&n(),v=t,_=requestAnimationFrame(y)}return u&&y(),n(),()=>{var e;f.forEach(e=>{i&&e.removeEventListener(`scroll`,n),o&&e.removeEventListener(`resize`,n)}),p?.(),(e=g)==null||e.disconnect(),g=null,u&&cancelAnimationFrame(_)}}var _y=gv,e2=_v,t2=pv,n2=ty,r2=ey,i2=(e,t,n)=>{let r=new Map,i=n??{},a={...my,...i.platform,_c:r};return fv(e,t,{...i,platform:a})},a2=typeof document<`u`?H.useLayoutEffect:function(){};function o2(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e==`function`&&e.toString()===t.toString())return!0;let n,r,i;if(e&&t&&typeof e==`object`){if(Array.isArray(e)){if((n=e.length)!==t.length)return!1;for(r=n;r--!==0;)if(!o2(e[r],t[r]))return!1;return!0}if(i=Object.keys(e),(n=i.length)!==Object.keys(t).length)return!1;for(r=n;r--!==0;)if(!{}.hasOwnProperty.call(t,i[r]))return!1;for(r=n;r--!==0;){let n=i[r];if(!(n===`_owner`&&e.$$typeof)&&!o2(e[n],t[n]))return!1}return!0}return e!==e&&t!==t}function s2(e){return typeof window>`u`?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function c2(e,t){let n=s2(e);return Math.round(t*n)/n}function l2(e){let t=H.useRef(e);return a2(()=>{t.current=e}),t}var u2=(e,t)=>{let n=_y(e);return{name:n.name,fn:n.fn,options:[e,t]}},d2=(e,t)=>{let n=e2(e);return{name:n.name,fn:n.fn,options:[e,t]}},f2=(e,t)=>{let n=t2(e);return{name:n.name,fn:n.fn,options:[e,t]}},p2=(e,t)=>{let n=n2(e);return{name:n.name,fn:n.fn,options:[e,t]}},m2=t((e=>{var t=i(),n=typeof Object.is==`function`?Object.is:function(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t},r=t.useState,a=t.useEffect,o=t.useLayoutEffect,s=t.useDebugValue;function c(e){var t=e.getSnapshot;e=e.value;try{var r=t();return!n(e,r)}catch{return!0}}var l=typeof window>`u`||window.document===void 0||window.document.createElement===void 0?function(e,t){return t()}:function(e,t){var n=t(),i=r({inst:{value:n,getSnapshot:t}}),l=i[0].inst,u=i[1];return o(function(){l.value=n,l.getSnapshot=t,c(l)&&u({inst:l})},[e,n,t]),a(function(){return c(l)&&u({inst:l}),e(function(){c(l)&&u({inst:l})})},[e]),s(n),n};e.useSyncExternalStore=t.useSyncExternalStore===void 0?l:t.useSyncExternalStore})),h2=t(((e,t)=>{t.exports=m2()})),g2=t((e=>{var t=i(),n=h2(),r=typeof Object.is==`function`?Object.is:function(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t},a=n.useSyncExternalStore,o=t.useRef,s=t.useEffect,c=t.useMemo,l=t.useDebugValue;e.useSyncExternalStoreWithSelector=function(e,t,n,i,u){var d=o(null);if(d.current===null){var f={hasValue:!1,value:null};d.current=f}else f=d.current;d=c(function(){function e(e){if(!a){if(a=!0,o=e,e=i(e),u!==void 0&&f.hasValue){var t=f.value;if(u(t,e))return s=t}return s=e}if(t=s,r(o,e))return t;var n=i(e);return u!==void 0&&u(t,n)?(o=e,t):(o=e,s=n)}var a=!1,o,s,c=n===void 0?null:n;return[function(){return e(t())},c===null?void 0:function(){return e(c())}]},[t,n,i,u]);var p=a(e,d[0],d[1]);return s(function(){f.hasValue=!0,f.value=p},[p]),l(p),p}})),_2=t(((e,t)=>{t.exports=g2()})),e4=h2(),t4=_2(),n4=[],r4=ie(19)?function(e,t,n,r,i){return function(e,t,n,r,i){let a=H.useCallback(()=>t(e.getSnapshot(),n,r,i),[e,t,n,r,i]);return(0,e4.useSyncExternalStore)(e.subscribe,a,a)}(e,t,n,r,i)}:function(e,t,n,r,i){return t4.useSyncExternalStoreWithSelector(e.subscribe,e.getSnapshot,e.getSnapshot,e=>t(e,n,r,i))};function i4(e,t,n,r,i){return r4(e,t,n,r,i)}n4.push({before(e){e.syncIndex=0,e.didInitialize||(e.syncTick=1,e.syncHooks=[],e.didChangeStore=!0,e.getSnapshot=()=>{let t=!1;for(let n=0;n<e.syncHooks.length;n+=1){let r=e.syncHooks[n],i=r.selector(r.store.state,r.a1,r.a2,r.a3);Object.is(r.value,i)||(t=!0,r.value=i)}return t&&(e.syncTick+=1),e.syncTick})},after(e){e.syncHooks.length>0&&(e.didChangeStore&&(e.didChangeStore=!1,e.subscribe=t=>{let n=new Set;for(let t of e.syncHooks)n.add(t.store);let r=[];for(let e of n)r.push(e.subscribe(t));return()=>{for(let e of r)e()}}),(0,e4.useSyncExternalStore)(e.subscribe,e.getSnapshot,e.getSnapshot))}});var a4=class{static create(e){return new this(e)}constructor(e){this.state=e,this.listeners=new Set,this.updateTick=0}subscribe=e=>(this.listeners.add(e),()=>{this.listeners.delete(e)});getSnapshot=()=>this.state;setState(e){if(this.state===e)return;this.state=e,this.updateTick+=1;let t=this.updateTick;for(let n of this.listeners){if(t!==this.updateTick)return;n(e)}}update(e){for(let t in e)if(!Object.is(this.state[t],e[t])){this.setState({...this.state,...e});return}}set(e,t){Object.is(this.state[e],t)||this.setState({...this.state,[e]:t})}notifyAll(){let e={...this.state};this.setState(e)}use(e,t,n,r){return i4(this,e,t,n,r)}},o4=class extends a4{constructor(e,t={},n){super(e),this.context=t,this.selectors=n}useSyncedValue(e,t){H.useDebugValue(e);let n=this;D(()=>{n.state[e]!==t&&n.set(e,t)},[n,e,t])}useSyncedValueWithCleanup(e,t){let n=this;D(()=>(n.state[e]!==t&&n.set(e,t),()=>{n.set(e,void 0)}),[n,e,t])}useSyncedValues(e){let t=this,n=Object.values(e);D(()=>{t.update(e)},[t,...n])}useControlledProp(e,t){H.useDebugValue(e);let n=this,r=t!==void 0;D(()=>{r&&!Object.is(n.state[e],t)&&n.setState({...n.state,[e]:t})},[n,e,t,r])}select(e,t,n,r){return(0,this.selectors[e])(this.state,t,n,r)}useState(e,t,n,r){return H.useDebugValue(e),i4(this,this.selectors[e],t,n,r)}useContextCallback(e,t){H.useDebugValue(e);let n=B(t??ae);this.context[e]=n}useStateSetter(e){let t=H.useRef(void 0);return t.current===void 0&&(t.current=t=>{this.set(e,t)}),t.current}observe(e,t){let n;n=typeof e==`function`?e:this.selectors[e];let r=n(this.state);return t(r,r,this),this.subscribe(e=>{let i=n(e);if(!Object.is(r,i)){let e=r;r=i,t(i,e,this)}})}},s4={open:e=>e.open,transitionStatus:e=>e.transitionStatus,domReferenceElement:e=>e.domReferenceElement,referenceElement:e=>e.positionReference??e.referenceElement,floatingElement:e=>e.floatingElement,floatingId:e=>e.floatingId},c4=class extends o4{constructor(e){let{syncOnly:t,nested:n,onOpenChange:r,triggerElements:i,...a}=e;super({...a,positionReference:a.referenceElement,domReferenceElement:a.referenceElement},{onOpenChange:r,dataRef:{current:{}},events:_0(),nested:n,triggerElements:i},s4),this.syncOnly=t}syncOpenEvent=(e,t)=>{(!e||!this.state.open||t!=null&&function(e){let t=e.type;return t===`click`||t===`mousedown`||t===`keydown`||t===`keyup`}(t))&&(this.context.dataRef.current.openEvent=e?t:void 0)};dispatchOpenChange=(e,t)=>{this.syncOpenEvent(e,t.event);let n={open:e,reason:t.reason,nativeEvent:t.event,nested:this.context.nested,triggerElement:t.trigger};this.context.events.emit(`openchange`,n)};setOpen=(e,t)=>{this.syncOnly||this.dispatchOpenChange(e,t),this.context.onOpenChange?.(e,t)}},l4=class{constructor(){this.idMap=new Map}add(e,t){this.idMap.set(e,t)}delete(e){this.idMap.delete(e)}hasElement(e){for(let t of this.idMap.values())if(t===e)return!0;return!1}hasMatchingElement(e){for(let t of this.idMap.values())if(e(t))return!0;return!1}getById(e){return this.idMap.get(e)}entries(){return this.idMap.entries()}elements(){return this.idMap.values()}get size(){return this.idMap.size}};function u4(e={}){let t=function(e){let{open:t=!1,onOpenChange:n,elements:r={}}=e,i=s0(),a=rv()!=null,o=b(()=>new c4({open:t,transitionStatus:void 0,onOpenChange:n,referenceElement:r.reference??null,floatingElement:r.floating??null,triggerElements:new l4,floatingId:i,syncOnly:!1,nested:a})).current;return D(()=>{let e={open:t,floatingId:i};r.reference!==void 0&&(e.referenceElement=r.reference,e.domReferenceElement=v(r.reference)?r.reference:null),r.floating!==void 0&&(e.floatingElement=r.floating),o.update(e)},[t,i,r.reference,r.floating,o]),o.context.onOpenChange=n,o.context.nested=a,o}(e);return function(e,t){let{nodeId:n,externalTree:r}=e,i=t.useState(`referenceElement`),a=t.useState(`floatingElement`),o=t.useState(`domReferenceElement`),s=t.useState(`open`),c=t.useState(`floatingId`),[l,u]=H.useState(null),[d,f]=H.useState(void 0),[p,m]=H.useState(void 0),h=H.useRef(null),g=iv(r),_=H.useMemo(()=>({reference:i,floating:a,domReference:o}),[i,a,o]),y=function(e){e===void 0&&(e={});let{placement:t=`bottom`,strategy:n=`absolute`,middleware:r=[],platform:i,elements:{reference:a,floating:o}={},transform:s=!0,whileElementsMounted:c,open:l}=e,[u,d]=H.useState({x:0,y:0,strategy:n,placement:t,middlewareData:{},isPositioned:!1}),[f,p]=H.useState(r);o2(f,r)||p(r);let[m,h]=H.useState(null),[g,_]=H.useState(null),v=H.useCallback(e=>{e!==S.current&&(S.current=e,h(e))},[]),y=H.useCallback(e=>{e!==C.current&&(C.current=e,_(e))},[]),b=a||m,x=o||g,S=H.useRef(null),C=H.useRef(null),w=H.useRef(u),T=c!=null,E=l2(c),D=l2(i),O=l2(l),k=H.useCallback(()=>{if(!S.current||!C.current)return;let e={placement:t,strategy:n,middleware:f};D.current&&(e.platform=D.current),i2(S.current,C.current,e).then(e=>{let t={...e,isPositioned:O.current!==!1};A.current&&!o2(w.current,t)&&(w.current=t,se.flushSync(()=>{d(t)}))})},[f,t,n,D,O]);a2(()=>{l===!1&&w.current.isPositioned&&(w.current.isPositioned=!1,d(e=>({...e,isPositioned:!1})))},[l]);let A=H.useRef(!1);a2(()=>(A.current=!0,()=>{A.current=!1}),[]),a2(()=>{if(b&&(S.current=b),x&&(C.current=x),b&&x){if(E.current)return E.current(b,x,k);k()}},[b,x,k,E,T]);let j=H.useMemo(()=>({reference:S,floating:C,setReference:v,setFloating:y}),[v,y]),M=H.useMemo(()=>({reference:b,floating:x}),[b,x]),N=H.useMemo(()=>{let e={position:n,left:0,top:0};if(!M.floating)return e;let t=c2(M.floating,u.x),r=c2(M.floating,u.y);return s?{...e,transform:`translate(`+t+`px, `+r+`px)`,...s2(M.floating)>=1.5&&{willChange:`transform`}}:{position:n,left:t,top:r}},[n,s,M.floating,u.x,u.y]);return H.useMemo(()=>({...u,update:k,refs:j,elements:M,floatingStyles:N}),[u,k,j,M,N])}({...e,elements:{..._,...l&&{reference:l}}}),b=v(d)?d:null,x=p===void 0?t.state.floatingElement:p;t.useSyncedValue(`referenceElement`,d??null),t.useSyncedValue(`domReferenceElement`,d===void 0?o:b),t.useSyncedValue(`floatingElement`,x);let S=H.useCallback(e=>{let t=v(e)?{getBoundingClientRect:()=>e.getBoundingClientRect(),getClientRects:()=>e.getClientRects(),contextElement:e}:e;u(t),y.refs.setReference(t)},[y.refs]),C=H.useCallback(e=>{(v(e)||e===null)&&(h.current=e,f(e)),(v(y.refs.reference.current)||y.refs.reference.current===null||e!==null&&!v(e))&&y.refs.setReference(e)},[y.refs,f]),w=H.useCallback(e=>{m(e),y.refs.setFloating(e)},[y.refs]),T=H.useMemo(()=>({...y.refs,setReference:C,setFloating:w,setPositionReference:S,domReference:h}),[y.refs,C,w,S]),E=H.useMemo(()=>({...y.elements,domReference:o}),[y.elements,o]),O=H.useMemo(()=>({...y,dataRef:t.context.dataRef,open:s,onOpenChange:t.setOpen,events:t.context.events,floatingId:c,refs:T,elements:E,nodeId:n,rootStore:t}),[y,T,E,n,t,s,c]);return D(()=>{o&&(h.current=o)},[o]),D(()=>{t.context.dataRef.current.floatingContext=O;let e=g?.nodesRef.current.find(e=>e.id===n);e&&(e.context=O)}),H.useMemo(()=>({...y,context:O,refs:T,elements:E,rootStore:t}),[y,T,E,O,t])}(e,e.rootContext||t)}var d4=class e{constructor(){this.pointerType=void 0,this.interactedInside=!1,this.handler=void 0,this.blockMouseMove=!0,this.performedPointerEventsMutation=!1,this.pointerEventsScopeElement=null,this.pointerEventsReferenceElement=null,this.pointerEventsFloatingElement=null,this.restTimeoutPending=!1,this.openChangeTimeout=new ee,this.restTimeout=new ee,this.handleCloseOptions=void 0}static create(){return new e}dispose=()=>{this.openChangeTimeout.clear(),this.restTimeout.clear()};disposeEffect=()=>this.dispose},f4=new WeakMap;function p4(e){if(!e.performedPointerEventsMutation)return;let t=e.pointerEventsScopeElement;t&&f4.get(t)===e&&(e.pointerEventsScopeElement?.style.removeProperty(`pointer-events`),e.pointerEventsReferenceElement?.style.removeProperty(`pointer-events`),e.pointerEventsFloatingElement?.style.removeProperty(`pointer-events`),f4.delete(t)),e.performedPointerEventsMutation=!1,e.pointerEventsScopeElement=null,e.pointerEventsReferenceElement=null,e.pointerEventsFloatingElement=null}function m4(e,t={}){let{enabled:n=!0,closeDelay:r=0,nodeId:i}=t,a=`rootStore`in e?e.rootStore:e,o=a.useState(`open`),s=a.useState(`floatingElement`),c=a.useState(`domReferenceElement`),{dataRef:l}=a.context,u=iv(),d=rv(),f=function(e){let t=e.context.dataRef.current,n=b(()=>t.hoverInteractionState??d4.create()).current;return t.hoverInteractionState||=n,A(t.hoverInteractionState.disposeEffect),t.hoverInteractionState}(a),p=j(),m=B(()=>function(e,t){return t||e===`click`||e===`mousedown`}(l.current.openEvent?.type,f.interactedInside)),h=B(()=>{var e=l.current.openEvent?.type;return e?.includes(`mouse`)&&e!==`mousedown`}),g=B(()=>{p4(f)});D(()=>{o||(f.pointerType=void 0,f.restTimeoutPending=!1,f.interactedInside=!1,g())},[o,f,g]),H.useEffect(()=>g,[g]),D(()=>{if(n&&o&&f.handleCloseOptions?.blockPointerEvents&&h()&&v(c)&&s){let e=c,t=s,n=fm(s),r=u?.nodesRef.current.find(e=>e.id===d)?.context?.elements.floating;r&&(r.style.pointerEvents=``);let i=f.pointerEventsScopeElement===t?null:f.pointerEventsScopeElement,a=r===t?null:r,o=f.handleCloseOptions?.getScope?.()??i??a??e.closest(`[data-rootownerid]`)??n.body;return function(e,t){let{scopeElement:n,referenceElement:r,floatingElement:i}=t,a=f4.get(n);a&&a!==e&&p4(a),p4(e),e.performedPointerEventsMutation=!0,e.pointerEventsScopeElement=n,e.pointerEventsReferenceElement=r,e.pointerEventsFloatingElement=i,f4.set(n,e),n.style.pointerEvents=`none`,r.style.pointerEvents=`auto`,i.style.pointerEvents=`auto`}(f,{scopeElement:o,referenceElement:e,floatingElement:t}),()=>{g()}}},[n,o,c,s,f,h,u,d,g]),H.useEffect(()=>{if(!n)return;function e(){return!!(u&&d&&n0(u.nodesRef.current,d).length>0)}function t(n){u&&d&&!e()&&p.start(0,()=>{u.events.off(`floating.closed`,t),a.setOpen(!1,ag(eg,n)),u.events.emit(`floating.closed`,n)})}let o=s;return og(o&&$(o,`mouseenter`,function(){f.openChangeTimeout.clear(),p.clear(),u?.events.off(`floating.closed`,t),g()}),o&&$(o,`mouseleave`,function(n){if(e()&&u){u.events.on(`floating.closed`,t);return}if(function(e,t){if(!v(e))return!1;if(t.hasElement(e))return!e.hasAttribute(hh);for(let[,n]of t.entries())if(Q(n,e))return!n.hasAttribute(hh);return!1}(n.relatedTarget,a.context.triggerElements))return;let o=l.current.floatingContext?.nodeId??i,s=n.relatedTarget;u&&o&&v(s)&&n0(u.nodesRef.current,o,!1).some(e=>Q(e.context?.elements.floating,s))||(f.handler?f.handler(n):(g(),h()&&!m()&&function(e){let t=function(e,t,n){let r=n!=null&&!function(e,t){let n=[`mouse`,`pen`];return n.push(``,void 0),n.includes(e)}(n)?0:typeof e==`function`?e():e;return typeof r==`number`?r:r?.[t]}(r,`close`,f.pointerType),n=()=>{a.setOpen(!1,ag(eg,e)),u?.events.emit(`floating.closed`,e)};t?f.openChangeTimeout.start(t,n):(f.openChangeTimeout.clear(),n())}(n)))}),o&&$(o,`pointerdown`,function(e){let t=ch(e);(function(e){return e?.closest(`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${lh}`)!=null})(t)?f.interactedInside=t?.closest(`[aria-haspopup]`)!=null:f.interactedInside=!1},!0),()=>{u?.events.off(`floating.closed`,t)})},[n,s,a,l,r,i,h,m,g,f,u,d,p])}var h4=H.createContext(void 0);function g4(e){let t=H.useContext(h4);if(t===void 0&&!e)throw Error(O(41));return t}var _4=H.createContext(void 0);function e3(){return H.useContext(_4)}var t3=`--positioner-width`,n3=`--positioner-height`,r3=`--popup-width`,i3=`--popup-height`,a3=new Set([eg,tg,rg]),o3=H.forwardRef(function(e,t){let{defaultValue:n=null,value:r,onValueChange:i,actionsRef:a,delay:o=50,closeDelay:s=50,orientation:c=`horizontal`,onOpenChangeComplete:l}=e,d=rv()!=null,f=g4(!0),[p,m]=dm({controlled:r,default:n,name:`NavigationMenu`,state:`value`}),h=p!=null,g=H.useRef(void 0),_=H.useRef(null),[v,y]=H.useState(null),[b,x]=H.useState(null),[S,C]=H.useState(null),[w,T]=H.useState(null),[O,k]=H.useState(null),[A,j]=H.useState(void 0),[M,N]=H.useState(!1),P=H.useRef(null),ee=H.useRef(null),te=H.useRef(null),ne=H.useRef(null),re=H.useRef(null),I=H.useRef(null),L=H.useRef({abortController:null,owner:null}),{mounted:ie,setMounted:R,transitionStatus:V}=F(h);D(()=>{if(h||!v||!b)return;let e=function(e){let t=parseFloat(e.style.getPropertyValue(`--positioner-width`))||0,n=parseFloat(e.style.getPropertyValue(`--positioner-height`))||0;return t<=0||n<=0?null:{width:t,height:n}}(v);e&&function(e,t,n,r){e.style.setProperty(r3,`${n}px`),e.style.setProperty(i3,`${r}px`),t.style.setProperty(t3,`${n}px`),t.style.setProperty(n3,`${r}px`)}(b,v,e.width,e.height)},[h,b,v]),H.useEffect(()=>{N(!1)},[p]);let ae=B((e,t)=>{e??(g.current=t.reason),e!==p&&i?.(e,t),t.isCanceled||(e??(k(null),j(void 0)),m(e),d&&e==null&&t.reason===`link-press`&&f&&f.setValue(null,t))}),z=B(()=>{let e=sh(fm(_.current));!(g.current&&a3.has(g.current))&&u(P.current)&&(e===fm(b).body||Q(b,e))&&b&&(P.current.focus({preventScroll:!0}),P.current=void 0),R(!1),l?.(!1),k(null),j(void 0),ee.current=null,g.current=void 0});H.useImperativeHandle(a,()=>({unmount:z}),[z]),E({enabled:!a,open:h,ref:{current:b},onComplete(){h||z()}}),E({enabled:!a,open:h,ref:{current:w},onComplete(){h||z()}});let oe=h?O:null,se=H.useMemo(()=>({open:h,value:p,setValue:ae,mounted:ie,transitionStatus:V,positionerElement:v,setPositionerElement:y,popupElement:b,setPopupElement:x,viewportElement:S,setViewportElement:C,viewportTargetElement:w,setViewportTargetElement:T,activationDirection:oe,setActivationDirection:k,floatingRootContext:A,setFloatingRootContext:j,currentContentRef:ee,nested:d,rootRef:_,beforeInsideRef:te,afterInsideRef:ne,beforeOutsideRef:re,afterOutsideRef:I,prevTriggerElementRef:P,popupAutoSizeResetRef:L,delay:o,closeDelay:s,orientation:c,viewportInert:M,setViewportInert:N}),[h,p,ae,ie,V,v,b,S,w,oe,A,d,o,s,c,M]),ce=U.jsx(h4.Provider,{value:se,children:U.jsx(s3,{componentProps:e,forwardedRef:t,children:e.children})});return d?ce:U.jsx(ov,{children:ce})});function s3(e){let{className:t,render:n,defaultValue:r,value:i,onValueChange:a,actionsRef:o,delay:s,closeDelay:c,orientation:l,onOpenChangeComplete:u,style:d,...f}=e.componentProps,p=function(e){let t=s0(),n=iv(e),r=rv();return D(()=>{if(!t)return;let e={id:t,parentId:r};return n?.addNode(e),()=>{n?.removeNode(e)}},[n,t,r]),t}(),{rootRef:m,nested:h,open:g}=g4(),_={open:g,nested:h},v=I(h?`div`:`nav`,e.componentProps,{state:_,ref:[e.forwardedRef,m],props:f});return U.jsx(_4.Provider,{value:p,children:U.jsx(av,{id:p,children:v})})}var c3=H.createContext({register:()=>{},unregister:()=>{},subscribeMapChange:()=>()=>{},nextIndexRef:{current:0}});function l3(e){let{children:t,elementsRef:n,labelsRef:r,onMapChange:i}=e,a=B(i),[,o]=H.useState(!1),s=b(d3).current,c=b(u3).current,l=H.useRef(0),u=H.useRef(!0),d=H.useRef(null),f=H.useRef(null),p=B(()=>{u.current||(u.current=!0,o(e=>!e))}),m=B((e,t)=>{c.set(e,t),p()}),h=B(e=>{c.delete(e),p()}),g=B(e=>{let t=new Map;return n.current.length=0,r&&(r.current.length=0),e.forEach(e=>{t.set(e.element,{...e.registration.metadata??{},index:e.index}),n.current[e.index]=e.element,r&&(r.current[e.index]=e.registration.label===void 0?e.registration.textRef?.current?.textContent??e.element.textContent:e.registration.label)}),l.current=n.current.length,t}),_=B(()=>{let[e,t]=function(e){let t=new Set,n=[],r=[];e.forEach((e,i)=>{if(!i.isConnected)return;let a=e.index,o={index:a??-1,element:i,registration:e};a===null?r.push(o):a>=0&&(t.add(a),n.push(o))});let i=0;return r.sort((e,t)=>p3(e.element,t.element)),r.forEach(e=>{for(;t.has(i);)i+=1;e.index=i,n.push(e),i+=1}),t.size>0&&n.sort((e,t)=>e.index-t.index),[n,r.map(e=>e.element)]}(c),n=g(e),r=d.current,i=!r||r.length!==e.length||e.some((e,t)=>{let n=r[t];return e.index!==n.index||e.element!==n.element||e.registration.index!==n.registration.index||e.registration.metadata!==n.registration.metadata});(function(e){if(f.current?.disconnect(),f.current=null,typeof MutationObserver!=`function`||e.length<2)return;let t=new MutationObserver(n=>{if(!function(e){for(let t of e)for(let e=0;e<t.removedNodes.length;e+=1)if(t.removedNodes[e].isConnected)return!0;return!1}(n))return;let r=null;for(let n of e)if(n.isConnected){if(r&&p3(r,n)>0){t.disconnect(),p();return}r=n}});f.current=t;let n=new Set;for(let t=1;t<e.length;t+=1){let r=f3(e[t-1],e[t]);r&&n.add(r)}n.forEach(e=>t.observe(e,{childList:!0}))})(t),d.current=e,u.current=!1,i&&(s.forEach(e=>e(n)),a(n))});D(()=>(!u.current&&d.current&&g(d.current),()=>{n.current=[],r&&(r.current=[])}),[n,r,g]),D(()=>{u.current&&_()}),D(()=>()=>{f.current?.disconnect(),u.current=!0},[]);let v=B(e=>(s.add(e),()=>{s.delete(e)})),y=H.useMemo(()=>({register:m,unregister:h,subscribeMapChange:v,nextIndexRef:l}),[m,h,v,l]);return U.jsx(c3.Provider,{value:y,children:t})}function u3(){return new Map}function d3(){return new Set}function f3(e,t){let n=e.parentElement;for(;n&&!n.contains(t);)n=n.parentElement;return n}function p3(e,t){return e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1}var m3=`ArrowUp`,h3=`ArrowDown`,g3=`ArrowLeft`,_3=`ArrowRight`,e6=new Set([m3,h3,g3,_3,`Home`,`End`]),t6=[`Shift`,`Control`,`Alt`,`Meta`];function n6(e){return!!(u(e)&&e.tagName===`INPUT`&&e.selectionStart!=null||u(e)&&e.tagName===`TEXTAREA`)}function r6(e,t,n,r){if(!e||!t||!t.scrollTo)return;let i=e.scrollLeft,a=e.scrollTop,o=e.clientWidth<e.scrollWidth,s=e.clientHeight<e.scrollHeight;if(o&&r!==`vertical`){let r=i6(e,t,`left`),a=a6(e),o=a6(t);n===`ltr`&&(r+t.offsetWidth+o.scrollMarginRight>e.scrollLeft+e.clientWidth-a.scrollPaddingRight?i=r+t.offsetWidth+o.scrollMarginRight-e.clientWidth+a.scrollPaddingRight:r-o.scrollMarginLeft<e.scrollLeft+a.scrollPaddingLeft&&(i=r-o.scrollMarginLeft-a.scrollPaddingLeft)),n===`rtl`&&(r-o.scrollMarginLeft<e.scrollLeft+a.scrollPaddingLeft?i=r-o.scrollMarginLeft-a.scrollPaddingLeft:r+t.offsetWidth+o.scrollMarginRight>e.scrollLeft+e.clientWidth-a.scrollPaddingRight&&(i=r+t.offsetWidth+o.scrollMarginRight-e.clientWidth+a.scrollPaddingRight))}if(s&&r!==`horizontal`){let n=i6(e,t,`top`),r=a6(e),i=a6(t);n-i.scrollMarginTop<e.scrollTop+r.scrollPaddingTop?a=n-i.scrollMarginTop-r.scrollPaddingTop:n+t.offsetHeight+i.scrollMarginBottom>e.scrollTop+e.clientHeight-r.scrollPaddingBottom&&(a=n+t.offsetHeight+i.scrollMarginBottom-e.clientHeight+r.scrollPaddingBottom)}e.scrollTo({left:i,top:a,behavior:`auto`})}function i6(e,t,n){let r=n===`left`?`offsetLeft`:`offsetTop`,i=0;for(;t.offsetParent&&(i+=t[r],t.offsetParent!==e);)t=t.offsetParent;return i}function a6(e){let t=getComputedStyle(e);return{scrollMarginTop:parseFloat(t.scrollMarginTop)||0,scrollMarginRight:parseFloat(t.scrollMarginRight)||0,scrollMarginBottom:parseFloat(t.scrollMarginBottom)||0,scrollMarginLeft:parseFloat(t.scrollMarginLeft)||0,scrollPaddingTop:parseFloat(t.scrollPaddingTop)||0,scrollPaddingRight:parseFloat(t.scrollPaddingRight)||0,scrollPaddingBottom:parseFloat(t.scrollPaddingBottom)||0,scrollPaddingLeft:parseFloat(t.scrollPaddingLeft)||0}}var o6=H.createContext(void 0);function s6(){return H.useContext(o6)?.direction??`ltr`}function c6(e){let{render:t,className:n,style:r,refs:i=T,props:a=T,state:o=R,stateAttributesMapping:s,highlightedIndex:c,onHighlightedIndexChange:l,orientation:u,grid:d,loopFocus:f,onLoop:p,enableHomeAndEndKeys:m,onMapChange:h,stopEventPropagation:g=!0,rootRef:_,disabledIndices:v,modifierKeys:y,highlightItemOnHover:b=!1,tag:x=`div`,...S}=e,{props:C,highlightedIndex:w,onHighlightedIndexChange:E,elementsRef:O,onMapChange:A,relayKeyboardEvent:j}=function(e){let{loopFocus:t=!0,orientation:n=`both`,grid:r,onLoop:i,direction:a,highlightedIndex:o,onHighlightedIndexChange:s,rootRef:c,enableHomeAndEndKeys:l=!1,stopEventPropagation:u,disabledIndices:d,modifierKeys:f=T}=e,[p,m]=H.useState(0),h=r!=null,g=H.useRef(null),_=k(g,c),v=H.useRef([]),y=H.useRef(!1),b=H.useRef(null),x=o??p,S=B((e,t=!1)=>{if(b.current=v.current[e]??null,(s??m)(e),t){let t=v.current[e];r6(g.current,t,a,n)}}),C=B(e=>{if(e.size===0)return;if(y.current){let e=v.current,t=e.indexOf(b.current);if(t===-1){let t=e[x];!t||e1(e,x,d)?S(function(e,t){let n=-1;for(let r=0;r<e.length;r+=1){let i=e[r];if(i&&!e1(e,r,t)){if(i.hasAttribute(`data-composite-item-active`))return r;n===-1&&(n=r)}}return Math.max(n,0)}(e,d)):b.current=t}else t!==x&&S(t);return}y.current=!0;let t=Array.from(e.keys()),r=t.find(e=>e?.hasAttribute(`data-composite-item-active`))??null,i=r?e.get(r)?.index??-1:-1;if(i!==-1)S(i);else if(e1(t,x,d)){let e=__(t,{disabledIndices:d});g_(t,e)||S(e)}r6(g.current,r,a,n)});D(()=>{if(d==null||o!=null||!y.current)return;let e=v.current;if(e1(e,x,d)){let t=__(e,{disabledIndices:d});g_(e,t)||S(t)}},[d,o,x,v,S]);let w=B((e,t,n)=>i?i(e,t,n,v):n),E=B(e=>{let o=e.key===`Home`||e.key===`End`;if(!e6.has(e.key)||!l&&o||function(e,t){for(let n of t6)if(!t.includes(n)&&e.getModifierState(n))return!0;return!1}(e,f)||!g.current)return;let s=a===`rtl`,c=s?g3:_3,p=s?_3:g3,m=n===`vertical`?h3:c,_=n===`vertical`?m3:p,y=ch(e.nativeEvent);if(y!=null&&n6(y)&&!(y==null||y.hasAttribute(`disabled`)||y.getAttribute(`aria-disabled`)===`true`)){let t=y.selectionStart,n=y.selectionEnd,r=y.value;if(t==null||e.shiftKey||t!==n||e.key!==_&&t<r.length||e.key!==m&&t>0)return}let b=x,C=function(e,t){return __(e.current,{disabledIndices:t})}(v,d),T=function(e,t){return __(e.current,{decrement:!0,startingIndex:e.current.length,disabledIndices:t})}(v,d);r!=null&&(b=r({disabledIndices:d,elementsRef:v,event:e,highlightedIndex:x,loopFocus:t,maxIndex:T,minIndex:C,onLoop:w,orientation:n,rtl:s}));let E=n!==`vertical`&&e.key===c||n!==`horizontal`&&e.key===`ArrowDown`,D=n!==`vertical`&&e.key===p||n!==`horizontal`&&e.key===`ArrowUp`;l&&(e.key===`Home`?b=C:e.key===`End`&&(b=T)),b===x&&(E||D)&&(t&&b===T&&E?(b=C,i&&(b=i(e,x,b,v))):t&&b===C&&D?(b=T,i&&(b=i(e,x,b,v))):b=__(v.current,{startingIndex:b,decrement:D,disabledIndices:d})),b!==x&&!g_(v.current,b)&&(u&&e.stopPropagation(),(h||o||E||D)&&e.preventDefault(),S(b,!0),queueMicrotask(()=>{v.current[b]?.focus()}))});return{props:{ref:_,onFocus(e){let t=g.current,n=ch(e.nativeEvent);t&&n!=null&&n6(n)&&n.setSelectionRange(0,n.value.length)},onKeyDown:E},highlightedIndex:x,onHighlightedIndexChange:S,elementsRef:v,onMapChange:C,relayKeyboardEvent:E}}({grid:d,loopFocus:f,onLoop:p,orientation:u,highlightedIndex:c,onHighlightedIndexChange:l,rootRef:_,stopEventPropagation:g,enableHomeAndEndKeys:m,direction:s6(),disabledIndices:v,modifierKeys:y}),M=I(x,e,{state:o,ref:i,props:[C,...a,S],stateAttributesMapping:s}),N=H.useMemo(()=>({highlightedIndex:w,onHighlightedIndexChange:E,highlightItemOnHover:b,relayKeyboardEvent:j}),[w,E,b,j]);return U.jsx(re.Provider,{value:N,children:U.jsx(l3,{elementsRef:O,onMapChange:e=>{h?.(e),A(e)},children:M})})}var l6=`data-base-ui-navigation-menu-trigger`,u6=H.createContext(void 0);function d6(){return new c4({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:new l4,floatingId:void 0,syncOnly:!1,nested:!1,onOpenChange:void 0})}var f6=H.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=e3(),{orientation:s,open:c,floatingRootContext:l,positionerElement:u,value:d,closeDelay:f,viewportElement:p,nested:m}=g4(),h=H.useMemo(()=>d6(),[]),g=l||h,_=u!=null||d==null;m4(g,{enabled:!!l&&(u!=null||p!=null||d==null),closeDelay:f,nodeId:o});let v=cv(g,{enabled:_,outsidePressEvent:`intentional`,outsidePress(e){return ch(e)?.closest(`[${l6}]`)===null}}),y=l?v:void 0,b={open:c},x=m?R:{onKeyDown(e){(s===`horizontal`&&(e.key===`ArrowLeft`||e.key===`ArrowRight`)||s===`vertical`&&(e.key===`ArrowUp`||e.key===`ArrowDown`))&&e.stopPropagation()}},S=[y?.floating||R,x,a],C=I(`ul`,e,{state:b,ref:t,props:S,enabled:m});return m?U.jsx(u6.Provider,{value:y,children:C}):U.jsx(u6.Provider,{value:y,children:U.jsx(c6,{render:n,className:r,style:i,state:b,refs:[t],props:S,loopFocus:!1,orientation:s,tag:`ul`})})}),p6=H.createContext(void 0);function m6(e){return s0(e,`base-ui`)}var h6=H.forwardRef(function(e,t){let{render:n,className:r,style:i,value:a,...o}=e,s=m6(),c=a??s,l=I(`li`,e,{ref:t,props:o}),u=H.useMemo(()=>({value:c}),[c]);return U.jsx(p6.Provider,{value:u,children:l})});function g6({currentTarget:e,relatedTarget:t},n){let{popupElement:r,rootRef:i,tree:a,nodeId:o}=n,s=a?n0(a.nodesRef.current,o).some(e=>Q(e.context?.elements.floating,t)):!1;return r?!Q(r,e)&&!Q(r,t)&&!Q(i.current,t)&&!s:!Q(i.current,t)&&!s}function _6(e={}){let{guess:t,label:n,metadata:r,textRef:i,index:a}=e,{register:o,unregister:s,subscribeMapChange:c,nextIndexRef:l}=H.useContext(c3),u=H.useRef(-1),[d,f]=H.useState(a==null&&t?()=>{if(u.current===-1){let e=l.current;l.current+=1,u.current=e}return u.current}:-1),p=a??d,m=H.useRef(null),h=H.useCallback(e=>{let t=m.current;t&&s(t),m.current=e,e&&o(e,{metadata:r??null,index:a??null,label:n,textRef:i})},[a,o,s,r,n,i]);return D(()=>{if(a==null)return c(e=>{let t=m.current?e.get(m.current)?.index:null;t!=null&&f(t)})},[a,c]),{ref:h,index:p}}function eb(e={}){let{highlightItemOnHover:t,highlightedIndex:n,onHighlightedIndexChange:r}=M(),{ref:i,index:a}=_6(e),o=n===a,s=H.useRef(null),c=k(i,s);return{compositeProps:{tabIndex:o?0:-1,onFocus(){r(a)},onMouseMove(){let e=s.current;if(!t||!e)return;let n=e.hasAttribute(`disabled`)||e.ariaDisabled===`true`;!o&&!n&&e.focus()}},compositeRef:c,index:a}}function tb(e){let{render:t,className:n,style:r,state:i=R,props:a=T,refs:o=T,metadata:s,stateAttributesMapping:c,tag:l=`div`,...u}=e,{compositeProps:d,compositeRef:f}=eb({metadata:s});return I(l,e,{state:i,ref:[f,...o],props:[d,...a,u],stateAttributesMapping:c})}var nb=H.createContext(void 0),rb=H.forwardRef(function(e,t){let{keepMounted:n=!1,...r}=e,{mounted:i}=g4();return i||n?U.jsx(nb.Provider,{value:n,children:U.jsx(g0,{ref:t,...r})}):null}),ib=(e,t)=>{let{name:n,fn:r}=(e=>({name:`arrow`,options:e,async fn(t){let{x:n,y:r,placement:i,rects:a,platform:o,elements:s,middlewareData:c}=t,{element:l,padding:u=0,offsetParent:d=`real`}=t_(e,t)||{};if(l==null)return{};let f=m_(u),p={x:n,y:r},m=s_(i),h=a_(m),g=await o.getDimensions(l),_=m===`y`,v=_?`top`:`left`,y=_?`bottom`:`right`,b=_?`clientHeight`:`clientWidth`,x=a.reference[h]+a.reference[m]-p[m]-a.floating[h],S=p[m]-a.reference[m],C=d===`real`?await o.getOffsetParent?.(l):s.floating,w=s.floating[b]||a.floating[h];w&&await o.isElement?.(C)||(w=s.floating[b]||a.floating[h]);let T=x/2-S/2,E=w/2-g[h]/2-1,D=Math.min(f[v],E),O=Math.min(f[y],E),k=w-g[h]-O,A=w/2-g[h]/2+T,j=e_(D,A,k),M=!c.arrow&&r_(i)!=null&&A!==j&&a.reference[h]/2-(A<D?D:O)-g[h]/2<0,N=M?A<D?A-D:A-k:0;return{[m]:p[m]+N,data:{[m]:j,centerOffset:A-j-N,...M&&{alignmentOffset:N}},reset:M}}}))(e);return{name:n,fn:r,options:[e,t]}},ab={name:`hide`,async fn(e){let{width:t,height:n,x:r,y:i}=e.rects.reference,a=t===0&&n===0&&r===0&&i===0,o=await e.platform.detectOverflow(e,{elementContext:`reference`});return{data:{referenceHidden:o.top-n>=0||o.right-t>=0||o.bottom-n>=0||o.left-t>=0||a}}}},ob={sideX:`left`,sideY:`top`},sb=`--anchor-width`,cb=`--anchor-height`,lb=`--transform-origin`,ub=`--available-width`,db=`--available-height`;function fb(e,t,n){let r=e===`inline-start`||e===`inline-end`;return{top:`top`,right:r?n?`inline-start`:`inline-end`:`right`,bottom:`bottom`,left:r?n?`inline-end`:`inline-start`:`left`}[t]}function pb(e,t,n){let{rects:r,placement:i}=e;return{side:fb(t,n_(i),n),align:r_(i)||`center`,anchor:{width:r.reference.width,height:r.reference.height},positioner:{width:r.floating.width,height:r.floating.height}}}function mb(e){return e!=null&&`current`in e}var hb=H.createContext(void 0);function gb(e=!1){let t=H.useContext(hb);if(!t&&!e)throw Error(O(42));return t}var _b={name:`adaptiveOrigin`,async fn(e){let{x:t,y:n,rects:{floating:r},elements:{floating:i},platform:a,strategy:o,placement:s}=e,c=h(i),l=c.getComputedStyle(i);if(l.transitionDuration===`0s`||l.transitionDuration===``)return{x:t,y:n,data:ob};let u=await a.getOffsetParent?.(i),d={width:0,height:0};if(o===`fixed`&&c?.visualViewport)d={width:c.visualViewport.width,height:c.visualViewport.height};else if(u===c){let e=fm(i);d={width:e.documentElement.clientWidth,height:e.documentElement.clientHeight}}else await a.isElement?.(u)&&(d=await a.getDimensions(u));let f=n_(s),p=t,m=n;f===`left`&&(p=d.width-(t+r.width)),f===`top`&&(m=d.height-(n+r.height));let g=f===`left`?`right`:ob.sideX,_=f===`top`?`bottom`:ob.sideY;return{x:p,y:m,data:{sideX:g,sideY:_}}}};function e8(e){return e===`starting`?c0:R}function t8(e,t,{styles:n,transitionStatus:r,props:i,refs:a,hidden:o,inert:s=!1}){let c={...n};return s&&(c.pointerEvents=`none`),I(`div`,e,{state:t,ref:a,props:[{role:`presentation`,hidden:o,style:c},e8(r),i],stateAttributesMapping:ph})}var n8=d6(),r8=H.forwardRef(function(e,t){let{open:n,mounted:r,positionerElement:i,setPositionerElement:a,floatingRootContext:o,nested:s,transitionStatus:c}=g4(),{className:l,render:u,anchor:d,positionMethod:f=`absolute`,side:p=`bottom`,align:m=`center`,sideOffset:g=0,alignOffset:_=0,collisionBoundary:v=`clipping-ancestors`,collisionPadding:y=5,collisionAvoidance:b=s?u0:l0,arrowPadding:x=5,sticky:S=!1,disableAnchorTracking:C=!1,style:w,...T}=e,E=function(){let e=H.useContext(nb);if(e===void 0)throw Error(O(40));return e}(),k=e3(),A=j(),M=j(),[N,P]=H.useState(n),ee=H.useRef(n);H.useEffect(()=>{if(!i)return;function e(e){i&&_1(e)&&(e.type===`focusin`?t0:e0)(i)}return og($(i,`focusin`,e,!0),$(i,`focusout`,e,!0))},[i]);let te=(o||n8).useState(`domReferenceElement`),F=function(e){return function(e,t){let{anchor:n,positionMethod:r=`absolute`,side:i=`bottom`,sideOffset:a=0,align:o=`center`,alignOffset:s=0,collisionBoundary:c,collisionPadding:l=5,sticky:u=!1,arrowPadding:d=5,disableAnchorTracking:f=!1,inline:p,keepMounted:m=!1,floatingRootContext:g,mounted:_,collisionAvoidance:v,shift:y,nodeId:b,adaptiveOrigin:x,lazyFlip:S=!1,externalTree:C}=e,[w,T]=H.useState(null);!_&&w!==null&&T(null);let E=v.side||`flip`,O=v.align||`flip`,k=v.fallbackAxisSide||`end`,A=y?.crossAxis??!1,j=y?.rootBoundary,M=typeof n==`function`?n:void 0,N=B(M),P=M?N:n,ee=sg(n),te=sg(_),F=s6()===`rtl`,ne=w||{top:`top`,right:`right`,bottom:`bottom`,left:`left`,"inline-end":F?`left`:`right`,"inline-start":F?`right`:`left`}[i],re=o===`center`?ne:`${ne}-${o}`,I=l;typeof I==`number`?I={top:I,right:I,bottom:I,left:I}:I&&={top:I.top||0,right:I.right||0,bottom:I.bottom||0,left:I.left||0};let L=+(i===`bottom`),ie=+(i===`top`),R=+(i===`right`),V=+(i===`left`),ae={boundary:c===`clipping-ancestors`?`clippingAncestors`:c,padding:I},z=H.useRef(null),oe=sg(a),se=sg(s),U=typeof a==`function`?0:a,ce=typeof s==`function`?0:s,le=[];p&&le.push(p),le.push(u2(e=>{let t=pb(e,i,F),n=typeof oe.current==`function`?oe.current(t):oe.current,r=typeof se.current==`function`?se.current(t):se.current;return{mainAxis:n,crossAxis:r,alignmentAxis:r}},[U,ce,F,i]));let W=O===`none`&&E!==`shift`,ue=!W&&(u||A||E===`shift`),G=E===`none`?null:f2({...ae,padding:{top:I.top+1+L,right:I.right+1+V,bottom:I.bottom+1+ie,left:I.left+1+R},mainAxis:!A&&E===`flip`,crossAxis:O===`flip`&&`alignment`,fallbackAxisSideDirection:k}),de=W?null:d2({...ae,rootBoundary:j,mainAxis:O!==`none`,crossAxis:ue,limiter:u||A?void 0:((e,t)=>({fn:r2(e).fn,options:[e,t]}))(e=>{if(!z.current)return{};let{width:t,height:n}=z.current.getBoundingClientRect(),r=o_(n_(e.placement)),i=r===`y`?t:n,a=r===`y`?I.left+I.right:I.top+I.bottom;return{offset:i/2+a/2}})},[ae,u,A,j,I,O]);E===`shift`||O===`shift`||o===`center`?le.push(de,G):le.push(G,de),le.push(p2({...ae,apply({elements:{floating:e},availableWidth:t,availableHeight:n,rects:r}){if(!te.current)return;let i=e.style;i.setProperty(ub,`${t}px`),i.setProperty(db,`${n}px`);let a=h(e).devicePixelRatio||1,{x:o,y:s,width:c,height:l}=r.reference,u=(Math.round((o+c)*a)-Math.round(o*a))/a,d=(Math.round((s+l)*a)-Math.round(s*a))/a;i.setProperty(sb,`${u}px`),i.setProperty(cb,`${d}px`)}}),ib(e=>({element:z.current||fm(e.elements.floating).createElement(`div`),padding:z.current?d:0,offsetParent:`floating`}),[d]),{name:`transformOrigin`,fn(e){let{elements:{floating:t},middlewareData:n,placement:r,platform:o,rects:s,y:c}=e,l=n_(r),u=r_(r),d=o_(l)===`y`,f=z.current,p=typeof a==`function`?a(pb(e,i,F)):a,m;m=!f&&u&&Math.abs(d?n.shift?.x||0:n.shift?.y||0)<=1?u===`start`===(d&&o.isRTL?.(t)===!0)?`100%`:`0%`:`${(d?n.arrow?.x||0:n.arrow?.y||0)+(d?f?.clientWidth||0:f?.clientHeight||0)/2}px`;let h=l===`top`||l===`left`?`calc(100% + ${p}px)`:`${-p}px`;return ue&&d&&Math.abs(n.shift?.y||0)>p&&(h=`${s.reference.y+s.reference.height/2-c}px`),t.style.setProperty(lb,d?`${m} ${h}`:`${h} ${m}`),{}}},ab,x),D(()=>{!_&&g&&g.update({referenceElement:null,floatingElement:null,domReferenceElement:null,positionReference:null})},[_,g]);let K=H.useMemo(()=>({ancestorScroll:!f,elementResize:!f&&typeof ResizeObserver<`u`,layoutShift:!f&&typeof IntersectionObserver<`u`}),[f]),{refs:fe,elements:pe,x:me,y:he,middlewareData:ge,update:_e,placement:et,context:tt,isPositioned:nt,floatingStyles:rt}=t({rootContext:g,open:m?_:void 0,placement:re,middleware:le,strategy:r,whileElementsMounted:m?void 0:(...e)=>gy(...e,K),nodeId:b,externalTree:C}),{sideX:it,sideY:q}=ge.adaptiveOrigin||ob,at=nt?r:`fixed`,ot=H.useMemo(()=>{let e;return e=nt?x?{position:at,[it]:me,[q]:he}:{...rt,position:at}:{position:at,top:0,left:0},e[ub]=`100vw`,e[db]=`100vh`,nt||(e.opacity=0),e},[x,at,it,me,q,he,rt,nt]),J=H.useRef(null);D(()=>{if(!_)return;let e=ee.current,t=typeof e==`function`?e():e,n=(mb(t)?t.current:t)||null;n!==J.current&&(fe.setPositionReference(n),J.current=n)},[_,fe,P,ee]),H.useEffect(()=>{if(!_)return;let e=ee.current;typeof e!=`function`&&mb(e)&&e.current!==J.current&&(fe.setPositionReference(e.current),J.current=e.current)},[_,fe,P,ee]),H.useEffect(()=>{if(m&&_&&pe.reference&&pe.floating)return gy(pe.reference,pe.floating,_e,K)},[m,_,pe,_e,K]);let st=n_(et),ct=fb(i,st,F),lt=r_(et)||`center`,ut=!!ge.hide?.referenceHidden;D(()=>{S&&_&&nt&&st!==ne&&T(st)},[S,_,nt,st,ne]);let dt=H.useMemo(()=>({position:`absolute`,top:ge.arrow?.y,left:ge.arrow?.x}),[ge.arrow]),ft=ge.arrow?.centerOffset!==0;return H.useMemo(()=>({positionerStyles:ot,arrowStyles:dt,arrowRef:z,arrowUncentered:ft,side:ct,align:lt,physicalSide:st,anchorHidden:ut,refs:fe,context:tt,isPositioned:nt,update:_e}),[ot,dt,z,ft,ct,lt,st,ut,fe,tt,nt,_e])}(e,u4)}({anchor:d??te,positionMethod:f,mounted:r,side:p,sideOffset:g,align:m,alignOffset:_,arrowPadding:x,collisionBoundary:v,collisionPadding:y,sticky:S,disableAnchorTracking:C,keepMounted:E,floatingRootContext:o,collisionAvoidance:b,shift:{rootBoundary:`layoutViewport`},nodeId:k,adaptiveOrigin:_b}),ne={open:n,side:F.side,align:F.align,anchorHidden:F.anchorHidden,instant:N};H.useEffect(()=>n?(ee.current&&A.start(0,()=>{ee.current=!1,M.isStarted()||P(!1)}),$(h(i),`resize`,function(){se.flushSync(()=>{P(!0)}),M.start(100,()=>{P(!1)})})):void 0,[n,A,M,i]);let re=t8(e,ne,{styles:F.positionerStyles,transitionStatus:c,props:T,refs:[t,a],hidden:!r,inert:!n});return U.jsx(hb.Provider,{value:F,children:re})}),i8=d6();function a8({children:e}){let{beforeInsideRef:t,beforeOutsideRef:n,afterInsideRef:r,afterOutsideRef:i,positionerElement:a,viewportElement:o,floatingRootContext:s}=g4(),c=!!gb(!0),l=a||o;return!s&&!c?e:U.jsxs(H.Fragment,{children:[U.jsx(dg,{ref:t,onFocus:e=>{l&&_1(e,l)?h1(l)?.focus():n.current?.focus()}}),e,U.jsx(dg,{ref:r,onFocus:e=>{l&&_1(e,l)?g1(l)?.focus():i.current?.focus()}})]})}var o8=H.forwardRef(function(e,t){let{render:n,className:r,style:i,children:a,id:o,...s}=e,c=s0(o),{setViewportElement:l,setViewportTargetElement:u,floatingRootContext:d,prevTriggerElementRef:f,viewportInert:p,setViewportInert:m}=g4(),h=!!gb(!0),g=(d||i8).useState(`domReferenceElement`);D(()=>{g&&(f.current=g)},[g,f]);let _=I(`div`,e,{ref:[t,l],props:[{id:c,onBlur(e){let t=e.relatedTarget,n=e.currentTarget;t&&!Q(n,t)&&t!==g&&m(!0)},...!h&&p&&{inert:ie(19)?!0:`true`},children:h?a:U.jsx(a8,{children:U.jsx(`div`,{ref:u,children:a})})},s]});return h?U.jsx(a8,{children:_}):_}),s8=H.forwardRef(function(e,t){let{render:n,className:r,style:i,id:a,...o}=e,{open:s,transitionStatus:c,setPopupElement:l}=g4(),u=gb(),d=s6(),f=m6(a),p={open:s,transitionStatus:c,side:u.side,align:u.align,anchorHidden:u.anchorHidden},m=u.side===`left`;m||=d===`rtl`?u.side===`inline-end`:u.side===`inline-start`;let h=u.side===`top`||m;return I(`nav`,e,{state:p,ref:[t,l],props:[{id:f,tabIndex:-1,style:h?{position:`absolute`,[u.side===`top`?`bottom`:`top`]:`0`,[m?`right`:`left`]:`0`}:{}},e8(c),o],stateAttributesMapping:mh})}),c8=H.forwardRef(function(e,t){let{className:n,render:r,active:i=!1,closeOnClick:a=!1,style:o,...s}=e,{setValue:c,popupElement:l,positionerElement:u,rootRef:d}=g4(),f=e3(),p=iv();return U.jsx(tb,{tag:`a`,render:r,className:n,style:o,state:{active:i},refs:[t],props:[{"aria-current":i?`page`:void 0,tabIndex:void 0,onClick(e){a&&c(null,ag(ng,e.nativeEvent))},onBlur(e){u&&l&&g6({currentTarget:e.currentTarget,relatedTarget:e.relatedTarget},{popupElement:l,rootRef:d,tree:p,nodeId:f})&&c(null,ag(rg,e.nativeEvent))}},s]})});function l8({align:e=`start`,className:t,children:n,...r}){return U.jsxs(o3,{"data-slot":`navigation-menu`,className:L(`group/navigation-menu relative flex max-w-max flex-1 items-center justify-center`,t),...r,children:[n,U.jsx(p8,{align:e})]})}function u8({className:e,...t}){return U.jsx(f6,{"data-slot":`navigation-menu-list`,className:L(`group flex flex-1 list-none items-center justify-center gap-0`,e),...t})}function d8({className:e,...t}){return U.jsx(h6,{"data-slot":`navigation-menu-item`,className:L(`relative`,e),...t})}var f8=te(`group/navigation-menu-trigger inline-flex h-9 w-max items-center justify-center rounded-lg px-2.5 py-1.5 text-sm font-medium transition-all outline-none hover:bg-muted focus:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 data-popup-open:bg-muted/50 data-popup-open:hover:bg-muted data-open:bg-muted/50 data-open:hover:bg-muted data-open:focus:bg-muted`);function p8({className:e,side:t=`bottom`,sideOffset:n=8,align:r=`start`,alignOffset:i=0,...a}){return U.jsx(rb,{children:U.jsx(r8,{side:t,sideOffset:n,align:r,alignOffset:i,className:L(`isolate z-50 h-(--positioner-height) w-(--positioner-width) max-w-(--available-width) transition-[top,left,right,bottom] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] data-instant:transition-none data-[side=bottom]:before:top-[-10px] data-[side=bottom]:before:right-0 data-[side=bottom]:before:left-0`,e),...a,children:U.jsx(s8,{className:`data-[ending-style]:easing-[ease] xs:w-(--popup-width) relative h-(--popup-height) w-(--popup-width) origin-(--transform-origin) rounded-lg bg-popover text-popover-foreground shadow ring-1 ring-foreground/10 transition-[opacity,transform,width,height,scale,translate] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] outline-none data-ending-style:scale-90 data-ending-style:opacity-0 data-ending-style:duration-150 data-starting-style:scale-90 data-starting-style:opacity-0`,children:U.jsx(o8,{className:`relative size-full overflow-hidden`})})})})}function m8({className:e,...t}){return U.jsx(c8,{"data-slot":`navigation-menu-link`,className:L(`flex items-center gap-2 rounded-lg p-2 text-sm transition-all outline-none hover:bg-muted focus:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-1 in-data-[slot=navigation-menu-content]:rounded-md data-active:bg-muted/50 data-active:hover:bg-muted data-active:focus:bg-muted [&_svg:not([class*='size-'])]:size-4`,e),...t})}var h8=[{name:`Acting`,url:`/#acting`},{name:`Tech`,url:`/#tech`},{name:`Committee`,url:`/#committee`},{name:`Mailing Lists`,url:`/#talk`,priority:!0},{name:`Contact`,url:`/#contact`},{name:`Tickets`,url:`/tickets`,priority:!0}],g8=()=>U.jsx(`div`,{className:`w-full bg-black text-white sticky top-0 z-50`,children:U.jsx(l8,{className:`min-w-full`,children:U.jsx(oe,{children:U.jsxs(`div`,{className:`flex justify-between items-center py-2`,children:[U.jsx(d,{to:`/`,children:U.jsx(S,{width:50,className:`sm:w-[75px]! sm:h-[75px]!`})}),U.jsx(u8,{className:`justify-end gap-1`,children:h8.map(e=>U.jsx(d8,{className:[e.priority?``:`hidden sm:list-item`].join(` `),children:U.jsx(m8,{className:f8(),render:U.jsx(d,{to:e.url,children:U.jsx(`h2`,{className:`font-bold`,children:e.name})})})},e.name))})]})})})});function _8({children:e}){return U.jsxs(U.Fragment,{children:[U.jsxs(`div`,{className:`grow flex flex-col`,children:[U.jsx(g8,{}),e]}),U.jsx(um,{})]})}export{_8 as t};