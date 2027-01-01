const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./track-map-B-pyJ5Xo.js","./rolldown-runtime-hePW80VL.js","./react-vendor-Bb51epFb.js","./ui-vendor-Dj5WTqcJ.js","./vendor-_v4-VcYB.js","./vendor-vh-t_kPv.css"])))=>i.map(i=>d[i]);
import{r as e}from"./rolldown-runtime-hePW80VL.js";import{S as t,_ as n,a as r,b as i,c as a,d as o,f as s,g as c,h as l,i as u,l as d,m as f,n as p,o as m,p as h,r as g,s as _,t as v,u as y,v as b,y as x}from"./react-vendor-Bb51epFb.js";import{A as S,C,D as w,E as T,M as E,O as D,S as O,T as k,_ as A,a as ee,c as j,d as te,f as ne,g as re,h as ie,i as ae,j as oe,k as se,l as ce,m as le,n as ue,o as de,p as fe,r as pe,s as me,t as he,u as ge,x as _e,y as ve}from"./ui-vendor-Dj5WTqcJ.js";import{t as M}from"./date-vendor-DQkFTIUF.js";import{n as N}from"./vendor-_v4-VcYB.js";import{n as P,t as ye}from"./utils-vendor-BtZU74Gj.js";import{t as be}from"./chart-vendor-CRmKh6W3.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var F=e(t(),1),xe=e(i(),1),Se=e(S(),1),Ce=e=>typeof e==`function`||typeof e==`string`||typeof e==`object`&&!!e&&e.$$typeof!=null,we=(e,t)=>[e,e?.default,e?.default?.default,t,t?.default].find(Ce),I=we(Se.default,Se.Icon);!I&&typeof console<`u`&&console.error(`mdi-icon: could not resolve a renderable Icon component from @mdi/react`);var L=l(),Te=E.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0,0,0,.6);
  backdrop-filter: blur(8px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 10;
  
  .content {
    background-color: #1c1c1c;
    border-radius: 24px;
    width: 80vw;
    padding: 12px 24px;
    border: solid 12px rgba(255,255,255,.1);
    max-height: calc(90vh - 6rem);
    overflow-y: scroll;

    &.fullsize {
      width: 100vw;
      height: 100vh;
      max-height: 100vh;
      border-width: 2px;
      padding: 4px 6px;
    }

    /* Für Textinhalte: 80vw sind auf Lesetext angewandt viel zu breit. */
    &.compact {
      width: min(620px, 92vw);
    }
    
    h2 {
      margin: 0;
      padding: 0;
    }
  }
  .close {
    position: absolute;
    right: 2rem;
    top: 1rem;
    text-align: right;
    cursor: pointer;
    margin: 0 0 2rem 0;
    border-radius: 31px;
    width: 62px;
    height: 62px;
    display: grid;
    justify-content: center;
    align-items: center;
    z-index: 100;
    background-color: rgba(0,0,0,.6);
    
    svg {
      color: white;
    }
  }
`,R=({visible:e,children:t,onClick:n,onClose:r,fullsize:i=!1,compact:a=!1})=>{let o=r||n;return F.useEffect(()=>{if(e){let e=window.scrollY;return document.body.style.position=`fixed`,document.body.style.top=`-${e}px`,document.body.style.width=`100%`,document.body.style.overflow=`hidden`,()=>{document.body.style.position=``,document.body.style.top=``,document.body.style.width=``,document.body.style.overflow=``,window.scrollTo(0,e)}}},[e]),e?(0,L.jsxs)(Te,{onClick:n,children:[(0,L.jsx)(`div`,{className:`close`,onClick:e=>{e.stopPropagation(),e.preventDefault(),o()},children:(0,L.jsx)(I,{path:A,size:2})}),(0,L.jsx)(`div`,{className:N(`content`,{fullsize:i,compact:a}),onClick:e=>e.stopPropagation(),children:t})]}):null},Ee=!0,De=e=>{Ee=!!e},Oe=!1,z=[],ke=0,Ae=100,je=50,Me=()=>{if(z.length===0||Oe)return;let e=z.shift(),t=Date.now();t-ke>=Ae?Ne(e.level,e.message,e.metadata):(z.unshift(e),setTimeout(Me,Ae-(t-ke)))},Ne=(e,t,n=null)=>{if(!Ee)return;if(Oe){z.length<je&&z.push({level:e,message:t,metadata:n,timestamp:Date.now()});return}let r=Date.now();if(r-ke<Ae){z.length<je&&(z.push({level:e,message:t,metadata:n,timestamp:r}),z.length===1&&setTimeout(Me,Ae-(r-ke)));return}setTimeout(async()=>{Oe=!0,ke=Date.now();try{let r=`${typeof window<`u`&&window.location?window.location.pathname.replace(/\/$/,``):``}/api/log`,i={level:e,message:t,...n&&{metadata:n}};await P.create({timeout:2e3}).post(r,i)}catch{z.length>10&&(z=[])}finally{Oe=!1,z.length>0&&setTimeout(Me,Ae)}},0)},Pe=e=>{if(e.length===0)return``;if(e.length===1){let t=e[0];return typeof t==`string`?t:typeof t==`object`?JSON.stringify(t,null,2):String(t)}return e.map(e=>typeof e==`object`?JSON.stringify(e,null,2):String(e)).join(` `)},Fe=e=>{if(e.length<=1)return null;if(typeof e[0]==`string`&&e.length>1){let t={};return e.slice(1).forEach((e,n)=>{typeof e==`object`&&e?Object.assign(t,e):t[`arg${n}`]=e}),Object.keys(t).length>0?t:null}if(e.every(e=>typeof e==`object`&&!!e)){let t={};return e.forEach(e=>Object.assign(t,e)),t}return null},B={log:(...e)=>{let t=Pe(e),n=Fe(e);t&&Ne(`INFO`,t,n)},error:(...e)=>{console.error(...e);let t=Pe(e),n=Fe(e);t&&Ne(`ERROR`,t,n)},warn:(...e)=>{let t=Pe(e),n=Fe(e);t&&Ne(`WARNING`,t,n)},debug:(...e)=>{},info:(...e)=>{let t=Pe(e),n=Fe(e);t&&Ne(`INFO`,t,n)}},Ie=3e4,Le=1e4,Re=6e4,ze=1e3,Be=5e3,Ve=2e3,He=45e3,Ue=3e4,We=8e3,Ge=8e3,Ke=1500,qe=5e3,Je=3e4,Ye=1e4,Xe=15e3,Ze=3e3,Qe=12e4,$e=3e4,et=3e5,tt=12e4,nt=3e4,rt=2e3,it=3e4,at=2e3,ot=864e5,st=6048e5,ct=12e4,lt=`hass-family-calendar-config`,ut=()=>{let e=(e,t=void 0)=>{let n={BASE_URL:`./`,DEV:!1,MODE:`production`,PROD:!0,SSR:!1}[`VITE_${e}`];return n===void 0?t:n};return{HASS_HOST:e(`HASS_HOST`,``),HASS_ACCESS_TOKEN:e(`HASS_ACCESS_TOKEN`,``),INGRESS_URL:e(`INGRESS_URL`,``),ENABLE_WEATHER:e(`ENABLE_WEATHER`,!1),WEATHER_LATITUDE:e(`WEATHER_LATITUDE`),WEATHER_LONGITUDE:e(`WEATHER_LONGITUDE`),ENABLE_HVV:e(`ENABLE_HVV`,!1),GEOFOX_USER:e(`GEOFOX_USER`,``),ENABLE_GARAGE:e(`ENABLE_GARAGE`,!1),ENTITY_GARAGE_DOOR:e(`ENTITY_GARAGE_DOOR`,``),ENABLE_LAUNDRY:e(`ENABLE_LAUNDRY`,!1),LAUNDRY_MACHINES:(()=>{let t=e(`LAUNDRY_MACHINES`,`[]`);try{return typeof t==`string`?JSON.parse(t):t}catch{return[]}})(),ENABLE_DOORBELL:e(`ENABLE_DOORBELL`,!1),ENTITY_DOORBELL:e(`ENTITY_DOORBELL`,``),ENTITY_DOORBELL_BUTTON:e(`ENTITY_DOORBELL_BUTTON`,``),DOORBELL_CAMERAS:(()=>{let t=e(`DOORBELL_CAMERAS`,`[]`);try{return typeof t==`string`?JSON.parse(t):t}catch{return[]}})(),ENABLE_EVERYDAY_CALENDAR:e(`ENABLE_EVERYDAY_CALENDAR`,!1),ENTITY_EVERYDAY_CALENDAR:e(`ENTITY_EVERYDAY_CALENDAR`,``),ENABLE_EV:e(`ENABLE_EV`,!1),ENTITY_EV_DEVICE_TRACKER:e(`ENTITY_EV_DEVICE_TRACKER`,``),ENTITY_EV_IGNITION:e(`ENTITY_EV_IGNITION`,``),ENTITY_EV_TRIP_DISTANCE:e(`ENTITY_EV_TRIP_DISTANCE`,``),ENTITY_PRECLIMATE_STATUS:e(`ENTITY_PRECLIMATE_STATUS`,``),ENTITY_PRECLIMATE_START:e(`ENTITY_PRECLIMATE_START`,``),ENTITY_PRECLIMATE_STOP:e(`ENTITY_PRECLIMATE_STOP`,``),ENTITY_CHARGING_STATE:e(`ENTITY_CHARGING_STATE`,``),ENTITY_STATE_OF_CHARGE:e(`ENTITY_STATE_OF_CHARGE`,``),ENABLE_LIVETRACK:e(`ENABLE_LIVETRACK`,!1),LIVETRACK_AUTO_OPEN:e(`LIVETRACK_AUTO_OPEN`,!0),LIVETRACK_HOME_ZONE:e(`LIVETRACK_HOME_ZONE`,`zone.home`),LIVETRACK_PERSONS:(()=>{let t=e(`LIVETRACK_PERSONS`,`[]`);try{return typeof t==`string`?JSON.parse(t):t}catch{return[]}})(),CALENDARS:(()=>{let t=e(`CALENDARS`,`[]`);try{return typeof t==`string`?JSON.parse(t):t}catch{return[]}})(),ENABLE_LOGGING:e(`ENABLE_LOGGING`,!1)}},dt=()=>{try{if(typeof window>`u`||!window.localStorage)return null;let e=localStorage.getItem(lt);if(e){let t=JSON.parse(e);return B.debug(`Loaded cached config from localStorage`),t}}catch(e){B.warn(`Failed to load cached config from localStorage:`,e);try{typeof window<`u`&&window.localStorage&&localStorage.removeItem(lt)}catch{}}return null},ft=e=>{try{return typeof window>`u`||!window.localStorage?!1:(localStorage.setItem(lt,JSON.stringify(e)),B.debug(`Saved config to localStorage`),!0)}catch(e){return B.warn(`Failed to save config to localStorage:`,e),!1}},pt=(0,F.createContext)(null),mt=({children:e})=>{let[t,n]=(0,F.useState)(()=>dt()||ut()),[r,i]=(0,F.useState)(!0),[a,o]=(0,F.useState)(null),[s,c]=(0,F.useState)(()=>!!dt()),l=(0,F.useRef)(!0),u=(0,F.useRef)(t),d=(0,F.useRef)(!1),f=(0,F.useRef)(!1);(0,F.useEffect)(()=>{u.current=t},[t]);let p=(0,F.useCallback)(async(e=!1)=>{if(d.current&&!e)return B.debug(`Config load already in progress, skipping`),!1;if(!e&&f.current)return B.debug(`Config already initialized, skipping load`),!1;d.current=!0,e||(f.current=!0),B.debug(`Starting config load`,{isReload:e,hasInitialized:f.current});let t=typeof window<`u`&&window.location?`${window.location.pathname.replace(/\/$/,``)}/api/config`:`/api/config`;try{let r=await P.get(t,{timeout:Be});if(r.data&&typeof r.data==`object`){if(typeof r.data==`object`&&!Array.isArray(r.data)){B.debug(`Config loaded from API:`,{hasCALENDARS:`CALENDARS`in r.data,CALENDARS:r.data.CALENDARS,CALENDARSCount:Array.isArray(r.data.CALENDARS)?r.data.CALENDARS.length:`not array`,allKeys:Object.keys(r.data)});let t=u.current,a=JSON.stringify(r.data)!==JSON.stringify(t);B.debug(`Updating config with new data from API:`,{configChanged:a,CALENDARSCount:Array.isArray(r.data.CALENDARS)?r.data.CALENDARS.length:`not array`,currentCALENDARSCount:Array.isArray(t?.CALENDARS)?t.CALENDARS.length:`not array`,responseKeys:Object.keys(r.data).length,currentConfigKeys:Object.keys(t||{}).length}),a?(n(r.data),c(!1),o(null),ft(r.data)):(c(!1),o(null));let s=Object.keys(r.data).filter(e=>e.startsWith(`ENABLE_`)&&r.data[e]).map(e=>e.replace(`ENABLE_`,``));return B.info(`Configuration ${e?`reloaded`:`loaded`} from API endpoint. Enabled features: ${s.length>0?s.join(`, `):`none`}`,{enabledFeatures:s,totalConfigKeys:Object.keys(r.data).length}),e||i(!1),d.current=!1,!0}throw Error(`Invalid config structure: expected object, got array`)}throw Error(`Invalid config response: missing or invalid data`)}catch(t){let r=t.response?.data?.detail||t.message||`Unknown error`;if(e)return B.warn(`Failed to reload config from API, keeping current config:`,r),!1;{let e=dt();return e?(B.warn(`Failed to load config from API, using cached config:`,r),l.current&&(n(e),c(!0),o(r),i(!1)),!1):(B.debug(`Failed to load config from API, using defaults:`,r),l.current&&(o(r),i(!1)),!1)}}finally{d.current=!1}},[]),m=(0,F.useRef)(null),h=(0,F.useCallback)(async()=>{if(m.current)return B.debug(`Config reload already in progress, skipping`),m.current;B.debug(`Reloading config...`);let e=p(!0).finally(()=>{m.current=null});return m.current=e,e},[p]),g=(0,F.useRef)(!1);(0,F.useEffect)(()=>{if(g.current){B.debug(`Config already loaded, skipping initial load`);return}return g.current=!0,B.debug(`Initial config load starting`),p(!1),()=>{l.current=!1}},[]),(0,F.useEffect)(()=>{let e=t.HASS_ACCESS_TOKEN||``;e&&typeof e==`string`&&e.trim()!==``&&e!==`undefined`&&e!==`null`?(P.defaults.headers.common.Authorization=`Bearer ${e}`,B.debug(`Axios Authorization header set from config (local dev mode)`)):(delete P.defaults.headers.common.Authorization,B.debug(`Axios Authorization header removed (add-on mode or no token)`))},[t.HASS_ACCESS_TOKEN]),(0,F.useEffect)(()=>{De(t.ENABLE_LOGGING===!0)},[t.ENABLE_LOGGING]);let _=(0,F.useMemo)(()=>({config:t,loading:r,configError:a,isUsingCachedConfig:s,reloadConfig:h}),[t,r,a,s,h]);return(0,L.jsx)(pt.Provider,{value:_,children:e})},V=()=>{let e=(0,F.useContext)(pt);if(!e)throw Error(`useConfig must be used within ConfigProvider`);return e.config},ht=()=>{let e=(0,F.useContext)(pt);if(!e)throw Error(`useConfigLoading must be used within ConfigProvider`);return e.loading},gt=()=>{let e=(0,F.useContext)(pt);if(!e)throw Error(`useConfigError must be used within ConfigProvider`);return e.configError},_t=()=>{let e=(0,F.useContext)(pt);if(!e)throw Error(`useIsUsingCachedConfig must be used within ConfigProvider`);return e.isUsingCachedConfig},vt=()=>{let e=(0,F.useContext)(pt);if(!e)throw Error(`useReloadConfig must be used within ConfigProvider`);return e.reloadConfig},yt=0,bt=0,H=0,xt=[],St=e=>{let t={message:e.message||`Unknown error occurred`,status:null,responseData:null,url:null,isNetworkError:!1,isTimeoutError:!1,code:e.code||null,config:null};return e.response?(t.status=e.response.status,t.responseData=e.response.data,t.url=e.config?.url||e.request?.responseURL||`Unknown URL`,t.message=e.response.data?.message||e.response.statusText||`HTTP ${e.response.status} error`):e.request?(t.isNetworkError=!0,t.url=e.config?.url||`Unknown URL`,t.message=`Network error: No response received from server`,e.request.readyState!==void 0&&(t.readyState=e.request.readyState),e.request.status!==void 0&&(t.requestStatus=e.request.status)):(t.message=e.message||`Request setup error`,t.url=e.config?.url||`Unknown URL`),(e.code===`ECONNABORTED`||e.message?.includes(`timeout`))&&(t.isTimeoutError=!0,t.message=`Request timeout: The request took too long to complete`),e.config&&(t.config={method:e.config.method,url:e.config.url,baseURL:e.config.baseURL,timeout:e.config.timeout,headers:{...e.config.headers,Authorization:e.config.headers?.Authorization?`[REDACTED]`:void 0},hasAuthHeader:!!e.config.headers?.Authorization}),t},Ct=(e,t=``)=>{let n=St(e);if(n.url&&(n.url.includes(`/api/log`)||n.url.endsWith(`/api/log`)||e.config?.url?.includes(`/api/log`)||e.config?.url?.endsWith(`/api/log`)))return n;H++,yt++,xt.push({timestamp:new Date().toISOString(),url:n.url,status:n.status,code:n.code,message:n.message,isNetworkError:n.isNetworkError,isTimeoutError:n.isTimeoutError}),xt.length>10&&xt.shift();let r=[];return t&&r.push(`[${t}]`),r.push(`🔴 Axios API Error:`),r.push(`Message: ${n.message}`),n.url&&r.push(`URL: ${n.url}`),n.status&&r.push(`HTTP Status: ${n.status}`),n.code&&r.push(`Error Code: ${n.code}`),n.isNetworkError&&(r.push(`Type: Network Error (no response received)`),n.readyState!==void 0&&r.push(`ReadyState: ${n.readyState}`)),n.isTimeoutError&&r.push(`Type: Timeout Error`),n.config&&(r.push(`Method: ${n.config.method?.toUpperCase()||`UNKNOWN`}`),r.push(`Has Auth Header: ${n.config.hasAuthHeader}`),n.config.timeout&&r.push(`Timeout: ${n.config.timeout}ms`)),n.responseData&&r.push(`Response Data:`,n.responseData),r.push(`Request Stats: ${bt} success, ${H} errors (${yt} total)`),H>3&&xt.length>0&&r.push(`Recent errors pattern:`,xt.slice(-5)),B.error(...r),n},wt=e=>{bt++,yt++,(yt%10==0||H>0)&&B.debug(`✅ Axios Request Success:`,{method:e.method?.toUpperCase(),url:e.url,hasAuthHeader:!!e.headers?.Authorization,requestNumber:yt,stats:`${bt} success, ${H} errors`}),H>0&&yt%10==0&&bt>H&&(B.debug(`Request pattern: Errors cleared, connection appears healthy`),H=0,xt.length=0)},Tt=e=>{let t=St(e);return t.isNetworkError?`Netzwerkfehler: Server nicht erreichbar`:t.isTimeoutError?`Zeitüberschreitung: Die Anfrage dauerte zu lange`:t.status===401?`Authentifizierungsfehler: Bitte erneut anmelden`:t.status===403?`Berechtigungsfehler: Keine Berechtigung für diese Aktion`:t.status===404?`Nicht gefunden: Die angeforderte Ressource existiert nicht`:t.status>=500?`Serverfehler: Bitte später erneut versuchen`:t.message||`Ein Fehler ist aufgetreten`},Et=null,Dt=e=>{Et=e};P.interceptors.request.use(e=>{let t=Date.now();return e.metadata={requestId:t,startTime:Date.now()},typeof window<`u`&&(t%50==0||!window._axiosDefaultsLogged)&&(window._axiosDefaultsLogged=!0,B.debug(`Axios Defaults State:`,{baseURL:P.defaults.baseURL,timeout:P.defaults.timeout,hasAuthHeader:!!P.defaults.headers?.common?.Authorization,authHeaderLength:P.defaults.headers?.common?.Authorization?.length||0,headers:Object.keys(P.defaults.headers?.common||{})})),e},e=>(e.config?.url?.includes(`/api/log`)||e.config?.url?.endsWith(`/api/log`)||B.error(`Axios Request Setup Error:`,e),Promise.reject(e))),P.interceptors.response.use(e=>(e.config&&wt(e.config),e),e=>{let t=e.config?.url?.includes(`/api/log`)||e.config?.url?.endsWith(`/api/log`),n=e.config?.metadata?.skipConnectionCheck===!0;if(!t){if(Ct(e,e.config?.url?`API Call: ${e.config.method?.toUpperCase()} ${e.config.url}`:`Axios Request`),e.config?.metadata){let t=Date.now()-e.config.metadata.startTime;B.error(`Request Duration:`,`${t}ms`,`Request ID:`,e.config.metadata.requestId)}!n&&Et&&!e.response&&(e.code===`ERR_NETWORK`||e.code===`ECONNABORTED`||e.code===`ERR_CANCELED`)&&(B.debug(`Network error detected - triggering connection check`),Et())}return Promise.reject(e)});var U=(e,t={})=>{let n=e.startsWith(`/`)?e:`/${e}`;if(typeof window<`u`&&window.location){if(window.location.pathname.includes(`/api/hassio_ingress/`)){let e=window.location.pathname.match(/^(\/api\/hassio_ingress\/[^\/]+\/)/);if(e)return`${e[1]}${n.startsWith(`/`)?n.slice(1):n}`}return n}return n},Ot=(e={})=>{if(typeof window<`u`&&window.location){let t=e.INGRESS_URL||``;if(t&&typeof t==`string`&&t.trim()!==``)return`${window.location.origin}${t.replace(/\/$/,``)}`;let n=window.location.pathname.replace(/\/$/,``);return`${window.location.origin}${n}`}return``},kt=(e={})=>{let t=Ot(e);return t?`${t.startsWith(`https://`)?`wss://`:`ws://`}${t.replace(/^https?:\/\//,``)}/api/websocket`:``},At=3e3,jt=3e4,Mt=5e3,Nt=()=>{let[e,t]=(0,F.useState)(!0),n=(0,F.useRef)(null),r=(0,F.useRef)(null),i=(0,F.useRef)(!1),a=(0,F.useRef)(Date.now()),o=(0,F.useRef)(!0);(0,F.useEffect)(()=>{o.current=e},[e]);let s=(0,F.useCallback)(async()=>{if(!i.current){i.current=!0,a.current=Date.now();try{let e=`${typeof window<`u`&&window.location?window.location.pathname.replace(/\/$/,``):``}/api/config`;await P.get(e,{timeout:Mt,metadata:{skipConnectionCheck:!0}}),o.current||B.info(`Connection restored - backend is reachable`),t(!0),i.current=!1,r.current&&=(clearInterval(r.current),null)}catch(e){!e.response&&(e.code===`ERR_NETWORK`||e.code===`ECONNABORTED`)?(o.current&&B.warn(`Connection lost - backend is not reachable`),t(!1),i.current=!1,r.current||=setInterval(()=>{s()},jt)):(o.current||B.info(`Connection restored - backend responded (with error)`),t(!0),i.current=!1,r.current&&=(clearInterval(r.current),null))}}},[]),c=(0,F.useCallback)(()=>{n.current&&clearTimeout(n.current),n.current=setTimeout(()=>{s()},At)},[s]);return(0,F.useEffect)(()=>{let e=()=>{document.visibilityState===`visible`&&(B.debug(`Page became visible - checking connection`),c())};return document.addEventListener(`visibilitychange`,e),()=>{document.removeEventListener(`visibilitychange`,e)}},[c]),(0,F.useEffect)(()=>{let e=setTimeout(()=>{s()},1e3);return()=>{clearTimeout(e)}},[s]),(0,F.useEffect)(()=>()=>{n.current&&clearTimeout(n.current),r.current&&clearInterval(r.current)},[]),{isConnected:e,triggerCheck:c}},Pt=(0,F.createContext)(null),Ft=({children:e})=>{let t=Nt(),n=vt(),r=(0,F.useRef)(!1),i=(0,F.useRef)(null),a=(0,F.useRef)(!1);return(0,F.useEffect)(()=>(Dt(t.triggerCheck),()=>{Dt(null)}),[t.triggerCheck]),(0,F.useEffect)(()=>{let e=t.isConnected;if(!e){r.current=!0,i.current&&=(clearTimeout(i.current),null);return}return r.current&&e&&!a.current&&(i.current&&clearTimeout(i.current),i.current=setTimeout(()=>{a.current||(a.current=!0,B.debug(`Connection restored - triggering config reload`),n().then(()=>{r.current=!1}).catch(e=>{B.warn(`Failed to reload config after connection restore:`,e)}).finally(()=>{a.current=!1,i.current=null}))},Ve)),()=>{i.current&&=(clearTimeout(i.current),null)}},[t.isConnected,n]),(0,L.jsx)(Pt.Provider,{value:t,children:e})},It=()=>{let e=(0,F.useContext)(Pt);if(!e)throw Error(`useConnectionStateContext must be used within ConnectionStateProvider`);return e},Lt=3,Rt=e=>e.code===`ECONNABORTED`||e.code===`ERR_NETWORK`||e.message?.includes(`timeout`),zt=({entityId:e,enabled:t=!0,config:n,initialState:r=null,extractState:i=e=>e.data.state})=>{let[a,o]=F.useState(r),[s,c]=F.useState(!1),{isConnected:l}=It(),u=F.useRef(!1),[d,f]=F.useState(0);F.useEffect(()=>{l?u.current&&(u.current=!1,f(e=>e+1)):u.current=!0},[l]);let p=t&&!!e,m=e?U(`/api/states/${e}`,n):null;return F.useEffect(()=>{if(!p||!m)return;let t=!0,n=new AbortController;return(async()=>{for(let r=0;r<Lt;r++)try{let e=await P(m,{signal:n.signal});t&&(o(i(e)),c(!1));return}catch(i){if(n.signal.aborted)return;if(Rt(i)&&r<2){let t=1e3*2**r;B.debug(`Entity fetch failed for ${e} (attempt ${r+1}), retrying in ${t}ms`),await new Promise(e=>setTimeout(e,t));continue}t&&c(Tt(i));return}})(),()=>{t=!1,n.abort()}},[p,m,e,d]),[a,s,o]},Bt=()=>{let e=V(),t=e.ENABLE_EVERYDAY_CALENDAR||!1,n=e.ENTITY_EVERYDAY_CALENDAR||``,[r,i]=zt({entityId:n,enabled:t&&n,config:e,initialState:null,extractState:e=>{let t=e.data.attributes.store;return t===void 0?[]:t}});return[r,i]},Vt=(e,t)=>{let n=t?.ENTITY_EVERYDAY_CALENDAR;if(!n)return;let r=U(`/api/states/${n}`,t);P.post(r,{state:new Date,attributes:{store:e}}).catch(e=>{B.error(`Failed to store everyday calendar data:`,e)})},Ht=E.div`
    /* Das Overlay gibt volle Bildschirmhöhe vor; der Inhalt teilt sie in
       Überschrift und Raster auf, statt darüber hinauszuwachsen. */
    display: flex;
    flex-direction: column;
    height: 100%;
    min-height: 0;

    /* Das Schließkreuz des Overlays schwebt oben rechts über dem Inhalt und
       verdeckte sonst die Dezember-Spalte. */
    padding-right: 56px;

    h2 {
        text-align: center;
        margin-bottom: 12px !important;
        flex: none;
    }

    /* Ladeanzeige und Fehlermeldung mittig, statt oben zu kleben.
       Die Klasse saß bisher auf diesem Div, die Regel zielte aber auf das
       Raster darin — sie lief also ins Leere. */
    &.loading {
        align-items: center;
        justify-content: center;
    }

    .everydayGrid {
        display: grid;
        /* Erste Spalte trägt die Tageszahlen, dann zwölf Monate; erste
           Zeile die Monatszahlen, darunter 31 Tage.
           Das fehlende Komma in repeat(32 1fr) machte die Zeilenangabe
           ungültig — CSS verwarf sie still, alle gridArea-Angaben liefen
           ins Leere und das Raster wurde zur 11.000 px langen Kolonne. */
        grid-template-columns: repeat(13, 1fr);
        grid-template-rows: repeat(32, 1fr);
        column-gap: 0;
        row-gap: 0;
        flex: 1;
        min-height: 0;

        > * {
            place-self: center;
            min-height: 0;
        }

        .dot {
            /* Punktgröße folgt der Zeilenhöhe, damit das Jahr auf jedem
               Display in eine Bildschirmhöhe passt. */
            height: min(18px, 2.2vh);
            width: min(18px, 2.2vh);
            aspect-ratio: 1;
            border-radius: 50%;
            background-color: #8e8c8c;

            &.on {
                background-color: #00ff00;
            }
        }
    }
`,Ut=({on:e,month:t,day:n})=>{let[r,i]=e,a=r.indexOf(`${t}-${n}`),o=a>-1,s=()=>{i(o?r.toSpliced(a,1):[...r,`${t}-${n}`])};return(0,L.jsx)(`div`,{className:N(`dot`,{on:o}),onClick:()=>s(e=>!e)})},Wt=()=>{let e=V();if(!e.ENABLE_EVERYDAY_CALENDAR)return null;let t=new Date().getFullYear(),n=[];for(let e=1;e<13;e++){let r=new Date(t,e,0).getDate();for(let t=1;t<=r;t++)n.push({month:e,day:t})}let r=Array.from({length:31},(e,t)=>t+1),i=Array.from({length:12},(e,t)=>t+1),a=F.useState(void 0),[o,s]=Bt();return F.useEffect(()=>{o!==null&&a[1](o)},[o]),F.useEffect(()=>{a[0]!==void 0&&Vt(a[0],e)},[a[0],e]),a[0]===void 0?(0,L.jsx)(Ht,{className:`loading`,children:s===!1?(0,L.jsx)(pe,{visible:!0,height:`80`,width:`80`,color:`#c1c1c1`,radius:`9`,ariaLabel:`three-dots-loading`,wrapperStyle:{},wrapperClass:``}):(0,L.jsxs)(`div`,{style:{padding:`1rem`,color:`#f85a5a`,textAlign:`center`},children:[(0,L.jsx)(`h3`,{children:`Fehler!`}),(0,L.jsx)(`div`,{children:s instanceof Error?s.message:String(s)})]})}):(0,L.jsxs)(Ht,{children:[(0,L.jsx)(`h2`,{children:`Jeden Tag ein bißchen`}),s!==!1&&(0,L.jsxs)(`div`,{style:{padding:`1rem`,color:`#f85a5a`,textAlign:`center`,marginBottom:`1rem`},children:[(0,L.jsx)(`h3`,{children:`Fehler!`}),(0,L.jsx)(`div`,{children:s instanceof Error?s.message:String(s)})]}),(0,L.jsxs)(`div`,{className:`everydayGrid`,children:[r.map((e,t)=>(0,L.jsx)(`div`,{style:{gridArea:`${e+1} / 1 / ${e+1} / 1`},children:e},t)),i.map((e,t)=>(0,L.jsx)(`div`,{style:{gridArea:`1 / ${e+1} / 1 / ${e+1}`},children:e},t)),n.map((e,t)=>(0,L.jsx)(`div`,{style:{gridArea:`${e.day+1} / ${e.month+1} / ${e.day+1} / ${e.month+1}`},children:(0,L.jsx)(Ut,{on:a,month:e.month,day:e.day})},t))]})]})},Gt=E.div`
  font-family: "Digital Dismay";
  font-size: 76px;
  margin: 30px 0 10px 0;
  color: #fff;
  cursor: pointer;
  user-select: none;

  @media only screen and (max-width: 1200px) {
    font-size: 42px;
    margin: 0;
  }

  span {
    animation: blinking 2s steps(2, start) infinite;
  }

  @keyframes blinking {
    to {
      visibility: hidden;
    }
  }`,Kt=(0,F.memo)(()=>{let[e,t]=F.useState(M.now()),[n,r]=F.useState(!1),i=(0,F.useCallback)(()=>r(!0),[]),a=(0,F.useCallback)(()=>r(!1),[]);return F.useEffect(()=>{let e=setInterval(()=>t(M.now()),1e3);return()=>clearInterval(e)},[]),(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)(Gt,{onClick:i,children:[e.toFormat(`HH`),(0,L.jsx)(`span`,{children:`:`}),e.toFormat(`mm`)]}),(0,L.jsx)(R,{visible:n,onClick:a,fullsize:!0,children:(0,L.jsx)(Wt,{})})]})}),qt=(e={})=>kt(e)||(typeof window<`u`&&window.location?`${window.location.protocol===`https:`?`wss:`:`ws:`}//${window.location.host}/api/websocket`:``);function Jt({onReady:e,enabled:t=!0,checkBackendConnection:n=!0,reconnectStrategy:r=`simple`,maxReconnectAttempts:i=5,reconnectDelay:a=2e3,logPrefix:o=`WebSocket`,dependencies:s=[]}){let c=V(),l=It(),u=!n||l?.isConnected,[d,f]=F.useState(!1),[p,m]=F.useState(!1),h=F.useRef(null),g=F.useRef(null),_=F.useRef(!0),v=F.useRef(null),y=F.useRef(null),b=F.useRef(null),x=F.useRef(0),S=F.useRef(!1),C=F.useRef(!1),w=F.useRef(new Map),T=F.useRef(null),E=F.useRef(null),D=F.useRef(null),O=F.useRef(u);O.current=u;let k=F.useCallback(()=>{let e=h.current;if(g.current,v.current&&=(clearTimeout(v.current),null),y.current&&=(clearTimeout(y.current),null),b.current&&=(clearTimeout(b.current),null),T.current&&=(clearInterval(T.current),null),E.current&&=(clearTimeout(E.current),null),e&&e.readyState===WebSocket.OPEN&&(w.current.forEach((t,n)=>{try{e.send(JSON.stringify({type:`unsubscribe_entity`,entity_id:n}))}catch(e){B.debug(`Error unsubscribing from ${n} for ${o}:`,e)}}),w.current.clear()),e){try{e.close()}catch(e){B.debug(`Error closing connection for ${o}:`,e)}h.current=null}g.current=null},[o]),A=F.useCallback(async()=>{if(t&&_.current){if(n&&!O.current){B.debug(`Skipping ${o} connection - backend not connected`);return}if(!S.current){h.current&&k(),S.current=!0,m(!0);try{let t=qt(c);if(!t){B.error(`Failed to build WebSocket URL for ${o} - cannot connect`),_.current&&f(`WebSocket URL konnte nicht erstellt werden.`),S.current=!1,m(!1);return}B.debug(`${o} connecting to: ${t}`);let n=new WebSocket(t);h.current=n,n.onopen=()=>{if(!_.current){n.close();return}if(B.debug(`${o} connection opened`),x.current=0,C.current=!1,b.current&&=(clearTimeout(b.current),null),_.current&&f(!1),S.current=!1,m(!1),e)try{let t=e(n,w);g.current=t}catch(e){B.error(`Failed to subscribe for ${o}:`,e),_.current&&f(e instanceof Error?e.message:String(e))}T.current&&clearInterval(T.current),T.current=setInterval(()=>{if(n.readyState===WebSocket.OPEN){try{n.send(JSON.stringify({type:`ping`}))}catch{return}E.current&&clearTimeout(E.current),E.current=setTimeout(()=>{B.warn(`${o} heartbeat timeout — closing stale connection`);try{n.close(4e3,`heartbeat timeout`)}catch{}},Le)}},Ie)},n.onmessage=e=>{try{let t=JSON.parse(e.data);if(t.type===`state_update`){let e=t.entity_id,n=w.current.get(e);n&&n(t)}else if(t.type===`state_response`){let e=t.entity_id,n=w.current.get(e);n&&n(t)}else t.type===`pong`?E.current&&=(clearTimeout(E.current),null):t.type===`error`&&(B.error(`${o} received error:`,t.message),_.current&&f(t.message))}catch(e){B.error(`Error handling message for ${o}:`,e)}},n.onclose=e=>{if(_.current&&!S.current){B.debug(`${o} disconnected (code: ${e.code}, wasClean: ${e.wasClean})`),h.current=null,w.current.clear(),g.current=null,v.current&&=(clearTimeout(v.current),null);let t=!e.wasClean&&(e.code===1006||x.current>0);if(t&&x.current>=5&&!C.current){B.warn(`Backend appears to be down for ${o} (${x.current} failed attempts), switching to periodic retry every ${Re/1e3}s`),C.current=!0,_.current&&f(`Backend nicht erreichbar. Wiederherstellungsversuche alle 60 Sekunden.`);let e=()=>{b.current&&clearTimeout(b.current),b.current=setTimeout(()=>{b.current=null,_.current&&!S.current&&O.current&&C.current&&(B.debug(`Periodic retry attempt for ${o} (backend might be back up)`),x.current=0,D.current(),!h.current&&C.current&&e())},Re)};e();return}if(C.current)return;if(r===`exponential`&&x.current>=i){B.warn(`Max reconnection attempts (${i}) reached for ${o}, stopping reconnection`),_.current&&f(`Verbindung verloren. Bitte Seite neu laden.`);return}if(O.current){if(r===`exponential`){let e=t?a*10:a,n=Math.min(e*2**x.current,6e4);x.current++,v.current=setTimeout(()=>{_.current&&!S.current&&O.current&&(B.debug(`Attempting to reconnect ${o} (attempt ${x.current}/${i})`),D.current())},n)}else{let e=t?a*10:a;v.current=setTimeout(()=>{_.current&&!S.current&&O.current&&(B.debug(`Attempting to reconnect ${o}`),D.current())},e)}}else B.debug(`Skipping reconnection for ${o} - waiting for backend connection`)}},n.onerror=e=>{B.error(`WebSocket error for ${o}:`,e),S.current=!1,m(!1),_.current&&f(`WebSocket-Verbindungsfehler`)}}catch(e){if(S.current=!1,m(!1),_.current){if(B.error(`Failed to setup ${o} connection:`,e),f(e instanceof Error?e.message:String(e)),O.current){if(r===`exponential`&&x.current<i){let e=Math.min(a*2**x.current,3e4);x.current++,v.current=setTimeout(()=>{_.current&&!S.current&&O.current&&(B.debug(`Attempting to reconnect ${o} after error (attempt ${x.current}/${i})`),D.current())},e)}else r===`simple`?v.current=setTimeout(()=>{_.current&&!S.current&&O.current&&(B.debug(`Attempting to reconnect ${o} after error`),D.current())},a):(B.warn(`Max reconnection attempts (${i}) reached for ${o}, stopping reconnection`),_.current&&f(`Verbindung fehlgeschlagen. Bitte Seite neu laden.`))}else B.debug(`Skipping reconnection for ${o} after error - waiting for backend connection`)}}}}},[t,n,c,r,i,a,o,e,k]);return D.current=A,F.useEffect(()=>{t&&u&&!h.current&&!S.current&&A()},[t,u,A,...s]),F.useEffect(()=>{t&&u&&!h.current&&!S.current&&(y.current&&=(clearTimeout(y.current),null),y.current=setTimeout(()=>{_.current&&O.current&&!h.current&&!S.current&&(B.debug(`Backend connection restored - reconnecting ${o}`),C.current=!1,x.current=0,b.current&&=(clearTimeout(b.current),null),A())},ze))},[t,u,A,o]),F.useEffect(()=>(_.current=!0,()=>{_.current=!1,k()}),[k]),{connection:h.current,error:d,isConnecting:p}}var Yt=({entityId:e,enabled:t,onStateUpdate:n,logPrefix:r,wsOptions:i={}})=>{let{error:a}=Jt({enabled:t&&!!e,logPrefix:r,...i,onReady:(t,i)=>(i.current.set(e,e=>{e.state!==void 0&&n(e.state)}),t.readyState===WebSocket.OPEN&&(t.send(JSON.stringify({type:`subscribe_entity`,entity_id:e})),B.debug(`Subscribed to ${r} state changes`)),()=>{i.current.delete(e),t.readyState===WebSocket.OPEN&&t.send(JSON.stringify({type:`unsubscribe_entity`,entity_id:e}))}),dependencies:[t,e]});return{error:a}},Xt=()=>{let e=V(),t=e.ENABLE_DOORBELL||!1,n=e.ENTITY_DOORBELL||``,r=t&&n,[i,a,o]=zt({entityId:n,enabled:r,config:e,initialState:`off`}),{error:s}=Yt({entityId:n,enabled:r,onStateUpdate:o,logPrefix:`doorbell`});return[i,a||s||!1]},Zt=(e={})=>{let t=e.ENTITY_DOORBELL_BUTTON||``;t&&P.post(U(`/api/services/button/press`,e),{entity_id:t}).catch(e=>{B.error(`Failed to unlatch front door:`,e)})},Qt=e(f(),1),$t=({entityIds:e,enabled:t,onStateUpdate:n,logPrefix:r,wsOptions:i={}})=>{let{error:a}=Jt({enabled:t&&e.length>0,logPrefix:r,...i,onReady:(t,i)=>(e.forEach(e=>{i.current.set(e,t=>{t.state!==void 0&&n(e,t.state,t.attributes||{})}),t.readyState===WebSocket.OPEN&&t.send(JSON.stringify({type:`subscribe_entity`,entity_id:e}))}),e.length>0&&B.debug(`Subscribed to ${r} state changes: ${e.join(`, `)}`),()=>{e.forEach(e=>{i.current.delete(e),t.readyState===WebSocket.OPEN&&t.send(JSON.stringify({type:`unsubscribe_entity`,entity_id:e}))})}),dependencies:[t,e.join(`,`)]});return{error:a}},W={portrait:360/480,landscape:1920/1072,wide:770/216};function en(e){let t={landscape:0,portrait:0,wide:0};return e.forEach(e=>{e.orientation&&t.hasOwnProperty(e.orientation)&&t[e.orientation]++}),t}function tn(e,t,n){if(!e||e.length===0)return{videos:[],totalArea:0,efficiency:0};let r=e.length,i=en(e);return r===1?nn(e[0],t,n):r===2?rn(i,e,t,n):r===3?on(i,e,t,n):r===4?sn(i,e,t,n):{videos:[],totalArea:0,efficiency:0}}function nn(e,t,n){let r=W[e.orientation],i,a;return r>t/n?(i=t,a=t/r):(a=n,i=n*r),{videos:[{x:(t-i)/2,y:(n-a)/2,width:i,height:a,orientation:e.orientation}],totalArea:i*a,efficiency:i*a/(t*n)*100}}function rn(e,t,n,r){if(e.portrait>0)return an(e,t,n,r);let i=[];e.landscape>0&&i.push(`landscape`),e.wide>0&&i.push(`wide`);let a=i[0]||t[0].orientation,o=i[1]||t[1].orientation,s=W[a],c=W[o];if(e.landscape===1&&e.wide===1){let e=W.landscape,i=W.wide,a=n,o=a/e,s=a/i,c=o+s,l,u,d;if(c<=r)l=o,u=s,d=a;else{let e=r/c;l=o*e,u=s*e,d=u*i}let f=(n-d)/2,p=G(t,[{x:f,y:0,width:d,height:u,orientation:`wide`},{x:f,y:u,width:d,height:l,orientation:`landscape`}]),m=d*l+d*u;return{videos:p,totalArea:m,efficiency:m/(n*r)*100}}if(e.wide===2){let e=W.wide,i=n,a=i/e,o=a*2,s;s=o<=r?a:r/2;let c=G(t,[{x:0,y:0,width:i,height:s,orientation:`wide`},{x:0,y:s,width:i,height:s,orientation:`wide`}]),l=i*s*2;return{videos:c,totalArea:l,efficiency:l/(n*r)*100}}let l=[()=>{let e=n,t=e/2,i=e/2,l=t/s,u=i/c;return Math.max(l,u)<=r?{positions:[{x:0,y:(r-l)/2,width:t,height:l,orientation:a},{x:t,y:(r-u)/2,width:i,height:u,orientation:o}],totalArea:t*l+i*u}:null},()=>{let e=r,t=e/2,i=e/2,l=t*s,u=i*c;return Math.max(l,u)<=n?{positions:[{x:(n-l)/2,y:0,width:l,height:t,orientation:a},{x:(n-u)/2,y:t,width:u,height:i,orientation:o}],totalArea:l*t+u*i}:null}],u=null,d=0;for(let e of l){let t=e();t&&t.totalArea>d&&(d=t.totalArea,u=t)}if(!u){let e=n/2,t=n/2,i=Math.min(e/s,r),l=Math.min(t/c,r);u={positions:[{x:0,y:(r-i)/2,width:e,height:i,orientation:a},{x:e,y:(r-l)/2,width:t,height:l,orientation:o}],totalArea:e*i+t*l}}let f=G(t,u.positions),p=u.totalArea/(n*r)*100;return{videos:f,totalArea:u.totalArea,efficiency:p}}function an(e,t,n,r){let i=e.portrait,a=t.length-i;if((i===3||i===4)&&a===0){let e=W.portrait,a=n/i,o=a/e,s=o<r?(r-o)/2:0,c=Math.min(o,r),l=[],u=0;for(let t=0;t<i;t++){let n=Math.min(a,c*e);l.push({x:t*a+(a-n)/2,y:s,width:n,height:c,orientation:`portrait`}),u+=n*c}let d=G(t,l),f=u/(n*r)*100;return{videos:d,totalArea:u,efficiency:f}}t.filter(e=>e.orientation===`portrait`);let o=t.filter(e=>e.orientation!==`portrait`),s=i>0?Math.min(n*.4,n*.5):0,c=n-s,l=[],u=0;if(i===2&&a===0){let e=W.portrait,t=n/2,i=t/e,a=r,o,s;i<=a?(s=i,o=t):(s=a,o=a*e);let c=(r-s)/2;l.push({x:(t-o)/2,y:c,width:o,height:s,orientation:`portrait`}),l.push({x:t+(t-o)/2,y:c,width:o,height:s,orientation:`portrait`}),u=o*s*2}else if(i===1&&a===1){let e=W.portrait,t=o[0],i=W[t.orientation];n/(e+i);let a=e+i,s=e/a*n,c=i/a*n,d=s/e,f=c/i,p=Math.min(r,Math.min(d,f)),m=(r-p)/2;l.push({x:0,y:m,width:s,height:p,orientation:`portrait`}),l.push({x:s,y:m,width:c,height:p,orientation:t.orientation}),u=s*p+c*p}else if(i===1&&a===2&&e.landscape===1&&e.wide===1){let e=W.portrait,t=W.wide,i=W.landscape,a=r,s=r*e,c=r/(1/t+1/i),d=c/t,f=c/i,p=s+c;if(Math.abs(p-n)<.1)l.push({x:0,y:0,width:s,height:a,orientation:`portrait`}),u+=s*a,o.find(e=>e.orientation===`wide`)&&(l.push({x:0+s,y:0,width:c,height:d,orientation:`wide`}),u+=c*d),o.find(e=>e.orientation===`landscape`)&&(l.push({x:0+s,y:d,width:c,height:f,orientation:`landscape`}),u+=c*f);else{let a=n/p,d=s*a,f=d/e,m=c*a;m/t,m/i;let h=r/f,g=d*h,_=r,v=m*h,y=v/t,b=v/i,x=g+v;if(x>n){let r=n/x;g*=r,_=g/e,v*=r,y=v/t,b=v/i,x=g+v,x>n&&(v=n-g,y=v/t,b=v/i)}let S=g+v;if(S>n){let r=n/S;g*=r,_=g/e,v*=r,y=v/t,b=v/i}l.push({x:0,y:0,width:g,height:_,orientation:`portrait`}),u+=g*_,o.find(e=>e.orientation===`wide`)&&(l.push({x:0+g,y:0,width:v,height:y,orientation:`wide`}),u+=v*y),o.find(e=>e.orientation===`landscape`)&&(l.push({x:0+g,y,width:v,height:b,orientation:`landscape`}),u+=v*b)}}else if(i===1&&a===3){let e=W.portrait,t=r,i=t*e,a=i,s=n-a;l.push({x:0,y:0,width:i,height:t,orientation:`portrait`}),u+=i*t;let c=r/3;for(let e=0;e<o.length;e++){let t=o[e],n=W[t.orientation],r=c,i=s,d,f;i/n<=r?(d=i,f=d/n):(f=r,d=f*n);let p=e*c+(c-f)/2;l.push({x:a+(s-d)/2,y:p,width:d,height:f,orientation:t.orientation}),u+=d*f}}else if(i===2&&a===1){let e=W.portrait,t=o[0],i=W[t.orientation],a=r/2,s=a*e,c=n-s,d=r*i,f,p;d<=c?(p=r,f=p*i):(f=c,p=f/i);let m=s,h=a,g=(r-p)/2,_=(r/2-h)/2,v=r/2+(r/2-h)/2;l.push({x:0,y:g,width:f,height:p,orientation:t.orientation}),u+=f*p,l.push({x:c,y:_,width:m,height:h,orientation:`portrait`}),u+=m*h,l.push({x:c,y:v,width:m,height:h,orientation:`portrait`}),u+=m*h}else if(i===1&&a===2){let e=W.portrait,t=r,i=t*e,a=i,s=n-a;l.push({x:0,y:0,width:i,height:t,orientation:`portrait`}),u+=i*t;let c=r/2;for(let e=0;e<o.length;e++){let t=o[e],n=W[t.orientation],r=c,i=s,d,f;i/n<=r?(d=i,f=d/n):(f=r,d=f*n);let p=e*c+(c-f)/2;l.push({x:a+(s-d)/2,y:p,width:d,height:f,orientation:t.orientation}),u+=d*f}}else{let e=i;if(e>0){let t=r/e,n=W.portrait;for(let r=0;r<e;r++){let e=Math.min(t,s/n),i=e*n,a=r*t+(t-e)/2;l.push({x:(s-i)/2,y:a,width:i,height:e,orientation:`portrait`}),u+=i*e}}if(o.length>0){let e=r/o.length;for(let t=0;t<o.length;t++){let n=o[t],r=W[n.orientation],i=e,a=c,d,f;a/r<=i?(d=a,f=d/r):(f=i,d=f*r);let p=t*e+(e-f)/2;l.push({x:s+(c-d)/2,y:p,width:d,height:f,orientation:n.orientation}),u+=d*f}}}let d=G(t,l),f=u/(n*r)*100;return{videos:d,totalArea:u,efficiency:f}}function G(e,t){let n=Array(t.length),r=new Set,i=new Set;for(let a=0;a<t.length;a++){let o=t[a];for(let t=0;t<e.length;t++)if(!r.has(t)&&e[t].orientation===o.orientation){n[a]={...o,orientation:e[t].orientation},r.add(t),i.add(a);break}}let a=[];for(let e=0;e<t.length;e++)i.has(e)||a.push(e);let o=0;for(let i=0;i<e.length;i++)if(!r.has(i)&&o<a.length){let r=a[o];n[r]={...t[r],orientation:e[i].orientation},o++}return n}function on(e,t,n,r){if(e.portrait>0)return an(e,t,n,r);if(e.landscape===2&&e.wide===1){let e=W.landscape,i=W.wide,a=n,o=a/i,s=r-o;s*e;let c=n/2,l=c/e,u,d,f,p;if(o<=r&&l<=s)u=a,d=o,f=c,p=l;else{let t=r/(o+l),n=Math.min(1,t);d=o*n,u=d*i,p=l*n,f=p*e}let m=(n-u)/2,h=d+(s-p)/2,g=G(t,[{x:m,y:0,width:u,height:d,orientation:`wide`},{x:0,y:h,width:f,height:p,orientation:`landscape`},{x:f,y:h,width:f,height:p,orientation:`landscape`}]),_=u*d+f*p*2;return{videos:g,totalArea:_,efficiency:_/(n*r)*100}}if(e.landscape===1&&e.wide===2){let e=W.landscape,i=W.wide,a=n/2,o=a/i,s=r-o,c=s*e,l,u,d,f;if(o<=r&&c<=n&&o+s<=r)l=a,u=o,d=c,f=s;else{let t=r/(o+s);l=a,u=o*t,f=s*t,d=f*e}let p=n/2,m=(n-d)/2,h=G(t,[{x:0,y:0,width:l,height:u,orientation:`wide`},{x:p,y:0,width:l,height:u,orientation:`wide`},{x:m,y:u,width:d,height:f,orientation:`landscape`}]),g=l*u*2+d*f;return{videos:h,totalArea:g,efficiency:g/(n*r)*100}}if(e.wide===3){let e=W.wide,i=n/2,a=i/e,o=r-a,s=o*e,c,l,u,d;if(a<=r&&s<=n&&a+o<=r)c=i,l=a,u=s,d=o;else{let t=r/(a+o);c=i,l=a*t,d=o*t,u=d*e,u>n&&(u=n,d=u/e)}let f=n/2,p=(n-u)/2,m=G(t,[{x:0,y:0,width:c,height:l,orientation:`wide`},{x:f,y:0,width:c,height:l,orientation:`wide`},{x:p,y:l,width:u,height:d,orientation:`wide`}]),h=c*l*2+u*d;return{videos:m,totalArea:h,efficiency:h/(n*r)*100}}if(e.landscape===3){let e=W.landscape,i=n/(e*1.5),a=Math.min(r,i),o=a/2,s=a,c=o*e,l=s*e,u=(r-a)/2,d=G(t,[{x:0,y:u,width:c,height:o,orientation:`landscape`},{x:0,y:u+o,width:c,height:o,orientation:`landscape`},{x:c,y:u,width:l,height:s,orientation:`landscape`}]),f=c*a+l*a;return{videos:d,totalArea:f,efficiency:f/(n*r)*100}}let i=[];if(e.landscape>0)for(let t=0;t<e.landscape;t++)i.push(`landscape`);if(e.wide>0)for(let t=0;t<e.wide;t++)i.push(`wide`);let a=i[0]||t[0].orientation,o=i[1]||t[1].orientation,s=i[2]||t[2].orientation,c=W[a],l=W[o],u=W[s],d=[()=>{let e=n*.6,t=n*.4,i=e/c,d=t/l,f=t/u,p=d+f;return i<=r&&p<=r?{positions:[{x:0,y:(r-i)/2,width:e,height:i,orientation:a},{x:e,y:0,width:t,height:d,orientation:o},{x:e,y:d,width:t,height:f,orientation:s}],totalArea:e*i+t*d+t*f}:null},()=>{let e=r*.5,t=r*.5,i=e*c,d=e*l,f=t*u;return i+d<=n&&f<=n?{positions:[{x:0,y:0,width:i,height:e,orientation:a},{x:i,y:0,width:d,height:e,orientation:o},{x:(n-f)/2,y:e,width:f,height:t,orientation:s}],totalArea:i*e+d*e+f*t}:null},()=>{let e=n/3,t=e/c,i=e/l,d=e/u;return Math.max(t,i,d)<=r?{positions:[{x:0,y:(r-t)/2,width:e,height:t,orientation:a},{x:e,y:(r-i)/2,width:e,height:i,orientation:o},{x:e*2,y:(r-d)/2,width:e,height:d,orientation:s}],totalArea:e*t+e*i+e*d}:null}],f=null,p=0;for(let e of d){let t=e();t&&t.totalArea>p&&(p=t.totalArea,f=t)}if(!f){let e=n/3,t=Math.min(e/c,r),i=Math.min(e/l,r),d=Math.min(e/u,r);f={positions:[{x:0,y:(r-t)/2,width:e,height:t,orientation:a},{x:e,y:(r-i)/2,width:e,height:i,orientation:o},{x:e*2,y:(r-d)/2,width:e,height:d,orientation:s}],totalArea:e*t+e*i+e*d}}let m=G(t,f.positions),h=f.totalArea/(n*r)*100;return{videos:m,totalArea:f.totalArea,efficiency:h}}function sn(e,t,n,r){if(e.portrait>0)return an(e,t,n,r);let i=[];if(e.landscape>0)for(let t=0;t<e.landscape;t++)i.push(`landscape`);if(e.wide>0)for(let t=0;t<e.wide;t++)i.push(`wide`);let a=i[0]||t[0].orientation,o=i[1]||t[1].orientation,s=i[2]||t[2].orientation,c=i[3]||t[3].orientation,l=W[a],u=W[o],d=W[s],f=W[c],p=[()=>{let e=n/2,t=r/2,i=Math.min(e,t*l),p=i/l,m=Math.min(e,t*u),h=m/u,g=Math.min(e,t*d),_=g/d,v=Math.min(e,t*f),y=v/f;return{positions:[{x:(e-i)/2,y:(t-p)/2,width:i,height:p,orientation:a},{x:e+(e-m)/2,y:(t-h)/2,width:m,height:h,orientation:o},{x:(e-g)/2,y:t+(t-_)/2,width:g,height:_,orientation:s},{x:e+(e-v)/2,y:t+(t-y)/2,width:v,height:y,orientation:c}],totalArea:i*p+m*h+g*_+v*y}},()=>{let e=n*.6,t=n*.4,i=e/l,p=r/3,m=Math.min(t,p*u),h=m/u,g=Math.min(t,p*d),_=g/d,v=Math.min(t,p*f),y=v/f;return i<=r?{positions:[{x:0,y:(r-i)/2,width:e,height:i,orientation:a},{x:e,y:0,width:m,height:h,orientation:o},{x:e,y:p,width:g,height:_,orientation:s},{x:e,y:p*2,width:v,height:y,orientation:c}],totalArea:e*i+m*h+g*_+v*y}:null},()=>{let e=n/4,t=e/l,i=e/u,p=e/d,m=e/f;return Math.max(t,i,p,m)<=r?{positions:[{x:0,y:(r-t)/2,width:e,height:t,orientation:a},{x:e,y:(r-i)/2,width:e,height:i,orientation:o},{x:e*2,y:(r-p)/2,width:e,height:p,orientation:s},{x:e*3,y:(r-m)/2,width:e,height:m,orientation:c}],totalArea:e*t+e*i+e*p+e*m}:null}],m=null,h=0;for(let e of p){let t=e();t&&t.totalArea>h&&(h=t.totalArea,m=t)}if(!m){let e=n/2,t=r/2,i=Math.min(t,e/l),p=Math.min(t,e/u),h=Math.min(t,e/d),g=Math.min(t,e/f);m={positions:[{x:(e-e)/2,y:(t-i)/2,width:e,height:i,orientation:a},{x:e+(e-e)/2,y:(t-p)/2,width:e,height:p,orientation:o},{x:(e-e)/2,y:t+(t-h)/2,width:e,height:h,orientation:s},{x:e+(e-e)/2,y:t+(t-g)/2,width:e,height:g,orientation:c}],totalArea:e*i+e*p+e*h+e*g}}let g=G(t,m.positions),_=m.totalArea/(n*r)*100;return{videos:g,totalArea:m.totalArea,efficiency:_}}var cn=(e,t={})=>e?U(`/api/camera_proxy_stream/${e}`,t):null,ln=(e,t={},n=null)=>{if(!e)return null;let r=U(`/api/camera_proxy/${e}`,t);return n?`${r}?t=${encodeURIComponent(n)}`:r},un=e=>typeof e?.candidate==`string`&&/ typ host/i.test(e.candidate),dn=(e,{timeoutMs:t,graceMs:n,waitForAll:r=!1})=>new Promise(i=>{if(e.iceGatheringState===`complete`){i();return}let a=!1,o=null,s=()=>{a||(a=!0,clearTimeout(u),o&&clearTimeout(o),e.removeEventListener(`icegatheringstatechange`,c),e.removeEventListener(`icecandidate`,l),i())},c=()=>{e.iceGatheringState===`complete`&&s()},l=e=>{r||o||!un(e.candidate)||(o=setTimeout(s,n))},u=setTimeout(s,t);e.addEventListener(`icegatheringstatechange`,c),e.addEventListener(`icecandidate`,l)}),fn=()=>typeof window<`u`&&typeof window.RTCPeerConnection==`function`,pn=e=>/^a=candidate:\S+ \d+ udp /i.test(e.trim()),mn=e=>e.split(`
`).filter(e=>!pn(e)).join(`
`),hn=e=>typeof e?.candidate==`string`&&/ udp /i.test(e.candidate),gn=e=>e===`tcp`?[`tcp`]:e===`udp`?[`udp`]:[`udp`,`tcp`],_n=async e=>{if(typeof e.getStats!=`function`)return null;let t=await e.getStats(),n=null;return t.forEach(e=>{e.type===`inbound-rtp`&&(e.kind===`video`||e.mediaType===`video`)&&(n=e)}),n},vn=({entityId:e,enabled:t,signaling:n,transport:r=`auto`,retryKey:i=0})=>{let[a,o]=F.useState(null),[s,c]=F.useState(`idle`),[l,u]=F.useState(null),[d,f]=F.useState(null);return F.useEffect(()=>{if(!t||!e||!n){o(null),c(`idle`),u(null),f(null);return}if(!fn()){c(`failed`),u(`WebRTC wird von diesem Browser nicht unterstützt`);return}let i=!1,a=`WebRTC[${e}]`,s=gn(r),l=null,d=t=>new Promise(r=>{let i=null,s=null,u=null,d=null,p=null,m=!1,h=!1,g=[],_=n.createRequestId(),v=t===`tcp`,y=()=>{if(s&&clearTimeout(s),u&&clearTimeout(u),d&&clearInterval(d),s=u=d=null,n.closeSession(_),i){try{i.ontrack=null,i.onicecandidate=null,i.onconnectionstatechange=null,i.close()}catch{}i=null}},b=(e,t=!1)=>{h||(h=!0,e!==null&&y(),r(e===null?null:{message:e,fatal:t}))};l={teardown:()=>{h=!0,y()}};let x=()=>{if(p)for(;g.length>0;)n.sendCandidate(e,_,p,g.shift())},S=()=>{let e=async()=>{if(!h&&i)try{let e=await _n(i);e&&e.framesDecoded>0&&(u&&clearTimeout(u),d&&clearInterval(d),u=d=null,B.debug(`${a} decoding frames via ${t}`),f(t),c(`playing`),b(null))}catch(e){B.debug(`${a} getStats failed: ${e.message}`)}};d=setInterval(e,200),u=setTimeout(async()=>{if(h||!i)return;let e=await _n(i).catch(()=>null),n=e?.packetsLost??`?`,r=e?.packetsReceived??`?`;b(`Verbunden über ${t}, aber kein Bild dekodiert (Pakete: ${r} empfangen, ${n} verloren)`)},qe),e()},C=async e=>{if(!h&&i)switch(e.type){case`session`:p=e.session_id,x();break;case`answer`:try{let n=v?mn(e.answer):e.answer;await i.setRemoteDescription({type:`answer`,sdp:n}),B.debug(`${a} remote description set (${t})`)}catch(e){b(`Antwort konnte nicht verarbeitet werden: ${e.message}`)}break;case`candidate`:if(e.candidate&&!(v&&hn(e.candidate)))try{await i.addIceCandidate(e.candidate)}catch(e){B.debug(`${a} ignoring remote candidate: ${e.message}`)}break;case`error`:b(e.message||e.code||`Unbekannter WebRTC-Fehler`,!0)}};(async()=>{let r={};if(v)r={iceServers:[]};else try{let t=await n.getClientConfig(e);r=t.configuration||{},m=t.getCandidatesUpfront}catch(e){B.debug(`${a} no client config, using defaults: ${e.message}`)}if(!h){try{i=new RTCPeerConnection(r)}catch(e){b(`RTCPeerConnection konnte nicht erstellt werden: ${e.message}`);return}i.addTransceiver(`video`,{direction:`recvonly`}),i.addTransceiver(`audio`,{direction:`recvonly`}),i.ontrack=e=>{if(h)return;let t=e.streams&&e.streams[0];o(t||(t=>{let n=t||new MediaStream;return n.addTrack(e.track),n}))},i.onicecandidate=e=>{if(h||m||!e.candidate)return;let t=e.candidate.toJSON?e.candidate.toJSON():e.candidate;g.push(t),x()},i.onconnectionstatechange=()=>{if(h||!i)return;let e=i.connectionState;B.debug(`${a} connection state (${t}): ${e}`),e===`connected`?(s&&=(clearTimeout(s),null),S()):(e===`failed`||e===`closed`)&&b(`Verbindung über ${t} fehlgeschlagen`)},s=setTimeout(()=>{b(`Zeitüberschreitung beim Verbindungsaufbau (${t})`)},Ge);try{let r=await i.createOffer();if(await i.setLocalDescription(r),await dn(i,{timeoutMs:Ke,graceMs:150,waitForAll:m}),h||!i)return;await n.sendOffer(e,_,i.localDescription.sdp,C),B.debug(`${a} offer sent (${t})`)}catch(e){b(`Angebot konnte nicht gesendet werden: ${e.message}`)}}})()});return(async()=>{c(`connecting`),u(null),o(null),f(null);let e=null;for(let t of s){if(i)return;o(null);let n=await d(t);if(i||n===null)return;if(e=n.message,B.warn(`${a} attempt via ${t} failed: ${n.message}`),n.fatal)break}u(e||`WebRTC nicht verfügbar`),c(`failed`)})(),()=>{i=!0,l&&l.teardown()}},[e,t,n,r,i]),{stream:a,status:s,error:l,transport:d}},yn=({camera:e,orientation:t,index:n,cameraImgRefs:r,config:i,onFailed:a})=>{let o=cn(e.entity_id,i);return o?(0,L.jsx)(`img`,{ref:t=>{let i=`${e.entity_id}-${n}`;t?r.current.set(i,t):r.current.delete(i)},src:o,className:t,alt:`Camera stream`,onError:a},`${e.entity_id}-${n}`):null},bn=({stream:e,orientation:t})=>{let n=F.useRef(null);return F.useEffect(()=>{let t=n.current;if(t){if(t.srcObject=e||null,e){let e=t.play();e&&typeof e.catch==`function`&&e.catch(()=>{})}return()=>{t.srcObject=null}}},[e]),(0,L.jsx)(`video`,{ref:n,className:t,autoPlay:!0,muted:!0,playsInline:!0,disablePictureInPicture:!0})},xn=({camera:e,orientation:t,index:n,style:r,streamMode:i,webrtcTransport:a,signaling:o,showDoorCams:s,openDoor:c,cameraImgRefs:l,config:u,cameraState:d})=>{let f=d===`unavailable`,p=i!==`mjpeg`,m=p&&!!o,[h,g]=F.useState(0),[_,v]=F.useState(!1),[y,b]=F.useState(!1),{stream:x,status:S,error:C,transport:w}=vn({entityId:e.entity_id,enabled:m&&s&&!f,signaling:o,transport:a,retryKey:h}),T=!f&&p&&(!o||S===`idle`||S===`connecting`),E=!f&&m&&(S===`connecting`||S===`playing`),D=!f&&!_&&(!p||S===`failed`),O=f||_;F.useEffect(()=>{v(!1),b(!1)},[s,f]);let k=s&&!f&&(_||m&&S===`failed`&&!D);F.useEffect(()=>{if(!k)return;let e=setTimeout(()=>{v(!1),g(e=>e+1)},Je);return()=>clearTimeout(e)},[k,h]);let A=F.useRef(null);s&&A.current===null&&(A.current=Date.now()),s||(A.current=null);let ee=!y&&(T||O)?ln(e.entity_id,u,A.current):null,j=null,te=C||void 0;return f?(j=`Kamera nicht erreichbar`,te=`${e.entity_id} ist in Home Assistant "unavailable"`):_?j=`Stream nicht verfügbar`:E&&w?j=w.toUpperCase():D&&(j=`MJPEG`),(0,L.jsxs)(`div`,{className:`video-container${O?` broken`:``}`,style:r,"data-stream":f?`unavailable`:E?`webrtc`:`mjpeg`,children:[E&&(0,L.jsx)(bn,{stream:x,orientation:t}),ee&&(0,L.jsx)(`img`,{className:`snapshot ${t}`,src:ee,alt:`Letztes Kamerabild`,onError:()=>b(!0)}),T&&(0,L.jsxs)(`div`,{className:`stream-status ${ee?`with-snapshot`:``}`,children:[(0,L.jsx)(I,{path:`M12,4V2A10,10 0 0,0 2,12H4A8,8 0 0,1 12,4Z`,size:`40px`,color:`#ffffff`,className:`loading-spinner`}),!ee&&(0,L.jsx)(`div`,{children:`Verbinde…`})]}),O&&!ee&&(0,L.jsx)(`div`,{className:`stream-status`,children:(0,L.jsx)(`div`,{children:j})}),D&&(0,L.jsx)(yn,{camera:e,orientation:t,index:n,cameraImgRefs:l,config:u,onFailed:()=>v(!0)}),j&&(0,L.jsx)(`div`,{className:`stream-badge`,title:te,children:j}),(0,L.jsx)(`div`,{className:`video-overlay`,onClick:()=>c()})]})},Sn=({cameras:e,showDoorCams:t,cameraImgRefs:n,openDoor:r,config:i,signaling:a=null,streamMode:o=`webrtc`,webrtcTransport:s=`auto`,cameraStates:c={}})=>{if(e.length===0)return null;let l=e.map(e=>({orientation:e.orientation||`landscape`})),u=window.innerWidth,d=tn(l,u,window.innerHeight-10),f={portrait:e.filter(e=>(e.orientation||`landscape`)===`portrait`),landscape:e.filter(e=>(e.orientation||`landscape`)===`landscape`),wide:e.filter(e=>e.orientation===`wide`)},p={portrait:0,landscape:0,wide:0};return d.videos.map((e,l)=>{let u=e.orientation,d=p[u],m=f[u][d];if(!m)return null;p[u]++;let h={left:`${e.x}px`,top:`${e.y}px`,width:`${e.width}px`,height:`${e.height}px`};return(0,L.jsx)(xn,{camera:m,orientation:u,index:l,style:h,streamMode:o,webrtcTransport:s,signaling:a,showDoorCams:t,openDoor:r,cameraImgRefs:n,config:i,cameraState:c[m.entity_id]},`${m.entity_id}-${u}-${d}-${l}`)})},Cn=class{constructor(e={}){this.url=qt(e),this.socket=null,this.openPromise=null,this.closed=!1,this.nextRequestId=1,this.pendingConfigs=new Map,this.eventHandlers=new Map}createRequestId(){return`cam-${Date.now().toString(36)}-${this.nextRequestId++}`}connect(){return this.closed?Promise.reject(Error(`Signaling client is closed`)):this.openPromise?this.openPromise:this.url?(this.openPromise=new Promise((e,t)=>{let n=!1,r;try{r=new WebSocket(this.url)}catch(e){this.openPromise=null,t(e);return}this.socket=r;let i=setTimeout(()=>{if(!n){n=!0;try{r.close()}catch{}this.openPromise=null,t(Error(`Signaling connection timed out`))}},We);r.onopen=()=>{n||(n=!0,clearTimeout(i),B.debug(`WebRTC signaling connected`),e(r))},r.onerror=e=>{B.debug(`WebRTC signaling socket error`,e)},r.onclose=e=>{B.debug(`WebRTC signaling closed (code: ${e.code})`),n||(n=!0,clearTimeout(i),this.openPromise=null,t(Error(`Signaling connection closed before it opened`))),this._failAll(Error(`Signaling connection closed`)),this.socket===r&&(this.socket=null,this.openPromise=null)},r.onmessage=e=>this._handleMessage(e)}),this.openPromise):Promise.reject(Error(`Backend WebSocket URL is not available`))}_handleMessage(e){let t;try{t=JSON.parse(e.data)}catch{return}let n=t.request_id;if(t.type===`webrtc_client_config`){let e=this.pendingConfigs.get(n);e&&(clearTimeout(e.timer),this.pendingConfigs.delete(n),e.resolve({configuration:t.configuration||{},getCandidatesUpfront:!!t.get_candidates_upfront}))}else if(t.type===`webrtc_event`){let e=this.eventHandlers.get(n);e&&e(t.event||{})}else if(t.type===`webrtc_error`){let e=this.pendingConfigs.get(n);if(e){clearTimeout(e.timer),this.pendingConfigs.delete(n),e.reject(Error(t.message||t.code||`WebRTC error`));return}let r=this.eventHandlers.get(n);r&&r({type:`error`,code:t.code,message:t.message})}else t.type===`error`&&B.warn(`WebRTC signaling protocol error:`,t.message)}async _send(e){let t=await this.connect();if(t.readyState!==WebSocket.OPEN)throw Error(`Signaling socket is not open`);t.send(JSON.stringify(e))}getClientConfig(e){let t=this.createRequestId();return new Promise((n,r)=>{let i=setTimeout(()=>{this.pendingConfigs.delete(t),r(Error(`Timed out waiting for WebRTC client config`))},We);this.pendingConfigs.set(t,{resolve:n,reject:r,timer:i}),this._send({type:`webrtc_client_config`,entity_id:e,request_id:t}).catch(e=>{clearTimeout(i),this.pendingConfigs.delete(t),r(e)})})}async sendOffer(e,t,n,r){this.eventHandlers.set(t,r);try{await this._send({type:`webrtc_offer`,entity_id:e,request_id:t,offer:n})}catch(e){throw this.eventHandlers.delete(t),e}}sendCandidate(e,t,n,r){return this._send({type:`webrtc_candidate`,entity_id:e,request_id:t,session_id:n,candidate:r}).catch(e=>B.debug(`Failed to send ICE candidate:`,e))}closeSession(e){this.eventHandlers.delete(e);let t=this.socket;if(t&&t.readyState===WebSocket.OPEN)try{t.send(JSON.stringify({type:`webrtc_close`,request_id:e}))}catch{}}_failAll(e){this.pendingConfigs.forEach(({reject:t,timer:n})=>{clearTimeout(n),t(e)}),this.pendingConfigs.clear(),this.eventHandlers.forEach(t=>{try{t({type:`error`,code:`signaling_closed`,message:e.message})}catch{}}),this.eventHandlers.clear()}close(){this.closed=!0;let e=this.socket;if(this.socket=null,this.openPromise=null,this._failAll(Error(`Signaling client closed`)),e)try{e.close()}catch{}}},wn=we(Qt.default),Tn=E.div`
    @keyframes fadeOut {
        from {
            opacity: 1;
        }
        to {
            opacity: 0;
        }
    }

    position: relative;
    width: 100vw;
    height: 100vh;
    display: flex;
    flex-direction: column;

    h3 {
        margin-top: 6px;
    }

    .grid {
        position: relative;
        width: 100%;
        height: 100%;
        flex: 1;
        min-height: 0;
        overflow: hidden;
    }

    .video-container {
        position: absolute;
        display: flex;
        justify-content: center;
        align-items: center;
        overflow: hidden;

        video, img {
            border: none;
            display: block;
            width: 100%;
            height: 100%;
            max-width: 100%;
            max-height: 100%;
            pointer-events: none;
            object-fit: cover;

            &.portrait {
                aspect-ratio: 360 / 480;
            }

            &.landscape {
                aspect-ratio: 1920 / 1072;
            }

            &.wide {
                aspect-ratio: 770 / 216;
            }
        }

        .video-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 3;
            cursor: pointer;
        }

        video {
            background-color: #000;
        }

        /* Snapshot poster shown above the (still black) video until the first frame decodes */
        img.snapshot {
            position: absolute;
            inset: 0;
            z-index: 1;
        }

        /* Camera down: keep the last picture, but make clear it is not live */
        &.broken img.snapshot {
            filter: grayscale(1) brightness(0.6);
        }
        &.broken .stream-badge {
            background-color: rgba(160, 40, 40, 0.75);
            color: #fff;
        }

        /* Spinner while the WebRTC connection is being negotiated */
        .stream-status {
            position: absolute;
            inset: 0;
            z-index: 2;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            color: white;
            background-color: rgba(0, 0, 0, 0.35);
            pointer-events: none;

            /* With a snapshot behind it: unobtrusive spinner in the corner, no dimming */
            &.with-snapshot {
                inset: auto 8px 8px auto;
                background: none;
            }

            .loading-spinner {
                animation: spin 1s infinite linear;
                filter: drop-shadow(0 0 3px rgba(0, 0, 0, 0.8));
            }
        }

        /* Small badge telling which transport is active (WebRTC vs. MJPEG fallback) */
        .stream-badge {
            position: absolute;
            left: 8px;
            bottom: 8px;
            padding: 2px 8px;
            border-radius: 8px;
            font-size: 11px;
            letter-spacing: 0.02em;
            color: rgba(255, 255, 255, 0.85);
            background-color: rgba(0, 0, 0, 0.45);
            pointer-events: none;
            z-index: 2;
        }

        .video-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 3;
            cursor: pointer;
        }

        video {
            background-color: #000;
        }

        /* Snapshot poster shown above the (still black) video until the first frame decodes */
        img.snapshot {
            position: absolute;
            inset: 0;
            z-index: 1;
        }

        /* Camera down: keep the last picture, but make clear it is not live */
        &.broken img.snapshot {
            filter: grayscale(1) brightness(0.6);
        }
        &.broken .stream-badge {
            background-color: rgba(160, 40, 40, 0.75);
            color: #fff;
        }

        /* Spinner while the WebRTC connection is being negotiated */
        .stream-status {
            position: absolute;
            inset: 0;
            z-index: 2;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            color: white;
            background-color: rgba(0, 0, 0, 0.35);
            pointer-events: none;

            /* With a snapshot behind it: unobtrusive spinner in the corner, no dimming */
            &.with-snapshot {
                inset: auto 8px 8px auto;
                background: none;
            }

            .loading-spinner {
                animation: spin 1s infinite linear;
                filter: drop-shadow(0 0 3px rgba(0, 0, 0, 0.8));
            }
        }

        /* Small badge telling which transport is active (WebRTC vs. MJPEG fallback) */
        .stream-badge {
            position: absolute;
            left: 8px;
            bottom: 8px;
            padding: 2px 8px;
            border-radius: 8px;
            font-size: 11px;
            letter-spacing: 0.02em;
            color: rgba(255, 255, 255, 0.85);
            background-color: rgba(0, 0, 0, 0.45);
            pointer-events: none;
            z-index: 2;
        }

        .token-error {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.7);
            color: white;
            text-align: center;
            padding: 1rem;
            z-index: 2;

            .loading-spinner {
                animation: spin 1s infinite linear;
                margin: 1rem 0;
            }

            @keyframes spin {
                from {
                    transform: rotate(0deg);
                }
                to {
                    transform: rotate(359deg);
                }
            }

            button {
                margin-top: 1rem;
                padding: 0.5rem 1rem;
                background-color: rgba(255, 255, 255, 0.2);
                border: 1px solid rgba(255, 255, 255, 0.3);
                border-radius: 8px;
                color: white;
                cursor: pointer;
                font-size: 0.9rem;
                transition: background-color 0.2s;

                &:hover {
                    background-color: rgba(255, 255, 255, 0.3);
                }

                &:active {
                    background-color: rgba(255, 255, 255, 0.4);
                }

                &:disabled {
                    opacity: 0.5;
                    cursor: not-allowed;
                }
            }
        }
    }

    .open-door {
        position: absolute;
        top: 38%;
        left: 38%;
        background-color: rgba(127, 32, 34, 0.5);
        width: 25%;
        height: 25%;
        display: grid;
        justify-content: center;
        align-content: center;
        border-radius: 24px;
        font-size: 24px;
        font-weight: bold;
        z-index: 10;
        text-align: center;
        opacity: 1;

        &.confirm {
            background-color: rgba(255, 165, 0, 0.8);
            color: #fff;
            animation: fadeOut 3s ease-out forwards;
        }

        &.opening {
            background-color: rgba(127, 32, 34, 0.8);
            color: #fff;
        }
    }
`,En=()=>{let e=V(),t=e.ENABLE_DOORBELL||!1,n=e.DOORBELL_CAMERAS||[],r=e.DOORBELL_STREAM_MODE===`mjpeg`?`mjpeg`:`webrtc`,i=[`udp`,`tcp`].includes(e.DOORBELL_WEBRTC_TRANSPORT)?e.DOORBELL_WEBRTC_TRANSPORT:`auto`,[a,o]=F.useState(!1),[s,c]=Xt(),[l,u]=F.useState(void 0),[d,f]=F.useState(100),[p,m]=F.useState(`0`),h=F.useMemo(()=>n.map(e=>e.entity_id).filter(Boolean),[n]),g=F.useRef(e);F.useEffect(()=>{g.current=e},[e]);let[_,v]=F.useState({}),y=F.useCallback((e,t)=>{v(n=>n[e]===t?n:{...n,[e]:t})},[]);$t({entityIds:h,enabled:t&&h.length>0,onStateUpdate:y,logPrefix:`doorbell cameras`});let[b,x]=F.useState(null);F.useEffect(()=>{if(!a||r!==`webrtc`||h.length===0)return;let e=new Cn(g.current);return x(e),()=>{e.close(),x(null)}},[a,r,h.join(`,`)]);let[S,C]=F.useState(null),w=F.useRef(new Map),T=F.useCallback(()=>{w.current.forEach(e=>{e&&(e.src=`data:,`)}),w.current.clear()},[]),E=F.useRef(0),D=F.useRef(!1),O=F.useCallback(()=>{E.current=Date.now(),D.current=!0,T(),o(!1),C(null)},[T]);F.useEffect(()=>{if(s===`off`){if(D.current=!1,a){let e=window.setTimeout(()=>{T(),o(!1),u(void 0)},He);return u(e),m(He+`ms`),f(0),()=>{e&&window.clearTimeout(e)}}}else if(s===`on`){let e=Date.now()-E.current<Ue;if(D.current||e)return;m(0),f(100),o(!0)}},[s,a]),F.useEffect(()=>{s===`on`&&l!==void 0&&(window.clearTimeout(l),m(0),f(100),u(void 0))},[l,s]);let k=()=>{S===null?C(`confirm`):S===`confirm`&&(C(`opening`),Zt(e),setTimeout(()=>C(null),2e3))};return F.useEffect(()=>{if(S===`confirm`){let e=setTimeout(()=>{C(null)},3e3);return()=>{clearTimeout(e)}}},[S]),F.useEffect(()=>{a||C(null)},[a]),t?(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(`button`,{onClick:()=>{a?O():o(!0)},children:`CCTV`}),(0,L.jsx)(R,{visible:a,onClick:k,onClose:O,fullsize:!0,children:(0,L.jsxs)(Tn,{onClick:k,children:[(0,L.jsx)(wn,{completed:d,height:10,bgColor:l===void 0?`none`:`#c0bfbf`,isLabelVisible:!1,baseBgColor:``,transitionDuration:p,transitionTimingFunction:`linear`}),(0,L.jsx)(`div`,{className:`grid`,children:(0,L.jsx)(Sn,{cameras:n,cameraStates:_,showDoorCams:a,cameraImgRefs:w,openDoor:k,config:e,signaling:b,streamMode:r,webrtcTransport:i})}),S===`confirm`&&(0,L.jsx)(`div`,{className:`open-door confirm`,children:`Haustür öffnen?`}),S===`opening`&&(0,L.jsx)(`div`,{className:`open-door opening`,children:`Öffne die Tür!`})]})})]}):null},Dn=E.div`
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: row;

  .map {
    flex: 1;
    min-width: 0;
    min-height: 0;
    position: relative;
    border-radius: 8px;
    overflow: hidden;
    /* Leaflet nutzt z-index bis 1000; ohne eigenen Stapelkontext läge die Karte über dem
       Schließen-Button des Overlays (z-index 100). */
    isolation: isolate;
  }

  .panel {
    width: 340px;
    flex-shrink: 0;
    padding: 0 0 0 12px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    overflow-y: auto;
    box-sizing: border-box;
    /* Platz für den Schließen-Button des Overlays oben rechts */
    padding-top: 84px;
  }

  .hint {
    color: #c0bfbf;
    font-size: 1.1rem;
    line-height: 1.4;
  }

  /* Liegt auf der Karte, damit es im Hochformat keinen Platz neben den Karten belegt */
  .mock-badge {
    position: absolute;
    left: 8px;
    bottom: 8px;
    z-index: 1000;
    padding: 2px 8px;
    border-radius: 6px;
    background: #6d4c41;
    color: #ffffff;
    font-size: .8rem;
    pointer-events: none;
  }

  @media only screen and (max-width: 900px), (orientation: portrait) {
    flex-direction: column;

    .panel {
      width: 100%;
      padding: 12px 0 0 0;
      flex-direction: row;
      overflow-x: auto;
    }

    .panel > * { flex: 1; min-width: 240px; }
  }
`,On=5e3,K=class extends F.Component{constructor(e){super(e),this.state={hasError:!1},this.reloadTimerId=null}static getDerivedStateFromError(){return{hasError:!0}}componentDidCatch(e,t){let n=e?.toString()||`Unknown error`,r=this.props.label;B.error(`ErrorBoundary caught an error${r?` (${r})`:``}: ${n}`,{boundaryLabel:r,errorName:e?.name,errorMessage:n,errorStack:e?.stack||``,componentStack:t?.componentStack||``});let i=this.props.autoReload===!0,a=i?`${r?`${r}: `:``}Ein Fehler ist aufgetreten — die App lädt sich gleich neu …`:`${r?`${r}: `:``}Bereich konnte nicht geladen werden`;ue.error(a,{duration:On}),i&&(this.reloadTimerId=window.setTimeout(()=>{window.location.reload()},On))}componentWillUnmount(){this.reloadTimerId&&=(window.clearTimeout(this.reloadTimerId),null)}render(){return this.state.hasError?null:this.props.children}},kn=[`#ff7043`,`#29b6f6`],An=new Set([`discovered`,`fetching`,`waiting_for_trackpoint`,`active`,`ending`,`garmin_error`]),jn=e=>An.has(e),q=e=>{if(e==null||e===``)return null;let t=Number(e);return Number.isFinite(t)?t:null},Mn=e=>e*Math.PI/180,Nn=(e,t)=>{if(!e||!t)return null;let n=q(e.lat),r=q(e.lon),i=q(t.lat),a=q(t.lon);if(n===null||r===null||i===null||a===null)return null;let o=Mn(i-n),s=Mn(a-r),c=Math.sin(o/2)**2+Math.cos(Mn(n))*Math.cos(Mn(i))*Math.sin(s/2)**2;return 12742*Math.asin(Math.min(1,Math.sqrt(c)))},Pn=e=>{let t=q(e);return t===null?null:t<1?`${Math.round(t*1e3/10)*10} m`:`${t.toFixed(1).replace(`.`,`,`)} km`},Fn=e=>{let t=q(e);if(t===null||t<=0||t>30)return null;let n=Math.floor(t),r=Math.round((t-n)*60);return r===60&&(n+=1,r=0),`${n}:${String(r).padStart(2,`0`)} /km`},In=e=>{if(typeof e!=`string`)return null;let t=e.split(`:`).map(Number);if(t.length!==3||t.some(Number.isNaN))return null;let[n,r,i]=t,a=String(i).padStart(2,`0`);return n>0?`${n}:${String(r).padStart(2,`0`)}:${a}`:`${r}:${a}`},Ln=(e,t=Date.now())=>{let n=e?Date.parse(e):NaN;if(Number.isNaN(n))return null;let r=Math.floor(Math.max(0,t-n)/6e4);return r<1?`gerade eben`:r<60?`vor ${r} Min.`:`vor ${Math.floor(r/60)} Std.`},Rn=(e,t=Date.now())=>{let n=e?Date.parse(e):NaN;return!Number.isNaN(n)&&t-n>et},zn={running:`Laufen`,walking:`Gehen`,cycling:`Radfahren`,hiking:`Wandern`,swimming:`Schwimmen`,strength:`Krafttraining`,kayak:`Kajak`,rowing:`Rudern`},Bn=e=>zn[e]||`Unterwegs`,Vn=e=>{if(typeof e!=`string`)return`?`;let t=e.trim().split(/\s+/).filter(Boolean);return t.length===0?`?`:t.slice(0,2).map(e=>e[0].toUpperCase()).join(``)},Hn=e=>Array.isArray(e)?e.filter(e=>e&&typeof e.entity_id==`string`&&e.entity_id).slice(0,2).map((e,t)=>({entityId:e.entity_id,statusEntityId:typeof e.status_entity_id==`string`?e.status_entity_id:``,name:typeof e.name==`string`?e.name:``,color:typeof e.color==`string`&&e.color?e.color:kn[t]})):[],Un=e=>{let t=e?.attributes||{},n=q(t.latitude),r=q(t.longitude);return n===null||r===null?null:{lat:n,lon:r,radius:q(t.radius)}},Wn=(e,t)=>Array.isArray(e)?e.includes(t):typeof e==`string`&&e.split(`,`).map(e=>e.trim()).includes(t),Gn=({personConfig:e,tracker:t,statusSensor:n,home:r,homeZoneId:i=`zone.home`,now:a=Date.now()})=>{let o=t?.attributes||{},s=n?.attributes||{},c=o.has_location!==!1,l=c?q(o.latitude):null,u=c?q(o.longitude):null,d=l!==null&&u!==null?{lat:l,lon:u}:null,f=o.last_trackpoint_time||s.last_trackpoint_time||null,p=jn(o.status);return{id:e.entityId,name:e.name||o.garmin_user||o.friendly_name||`Unbekannt`,color:e.color,status:o.status||null,active:p,sessionId:o.session_id_hash||null,activity:o.activity_type||o.activity||null,position:d,atHome:t?.state===`home`||Wn(o.in_zones,i),homeDistanceKm:d&&r?Nn(r,d):null,distanceKm:q(o.distance_km),duration:o.duration_hms||s.duration_hms||null,speedKmh:q(o.speed_kmh),paceMinKm:q(o.pace_min_km??s.pace_min_km),heartRate:q(s.heart_rate_bpm??o.heart_rate_bpm),lastPointAt:f,stale:p&&Rn(f,a)}},Kn=(e,t)=>{let n=e&&e.sessionId===t.sessionId?e:{sessionId:t.sessionId,points:[]};if(!t.position||!t.active)return n;let r=n.points[n.points.length-1];if(r&&r[0]===t.position.lat&&r[1]===t.position.lon)return n;let i=[...n.points,[t.position.lat,t.position.lon]];return{sessionId:t.sessionId,points:i.length>2e3?i.slice(-rt):i}},qn=(e,t)=>{let n=Array.isArray(e)&&Array.isArray(e[0])?e[0]:[],r=[];return n.forEach(e=>{let n=e?.attributes||{};if(n.session_id_hash!==t||n.has_location===!1)return;let i=q(n.latitude),a=q(n.longitude);if(i===null||a===null)return;let o=r[r.length-1];o&&o[0]===i&&o[1]===a||r.push([i,a])}),r},Jn=(e,t,n)=>{let r=e&&e.sessionId===n?e.points:[];if(!t||t.length===0)return e;let i=new Set(t.map(e=>e.join(`,`))),a=[...t,...r.filter(e=>!i.has(e.join(`,`)))];return{sessionId:n,points:a.length>2e3?a.slice(-rt):a}},J={lat:53.5511,lon:9.9937,radius:100},Yn=(e=typeof window<`u`?window.location.search:``)=>{let t=new URLSearchParams(e).get(`livetrackMock`);if(t===null)return 0;let n=parseInt(t,10);return Number.isNaN(n)?1:Math.max(0,Math.min(2,n))},Xn=(e=typeof window<`u`?window.location.search:``)=>{let t=new URLSearchParams(e).get(`livetrackAutoOpen`);return t===null?null:![`0`,`false`,`off`].includes(t.toLowerCase())},Zn=[{entity_id:`device_tracker.mock_papa`,name:`Papa`,status_entity_id:`sensor.mock_papa_status`},{entity_id:`device_tracker.mock_mama`,name:`Mama`,status_entity_id:`sensor.mock_mama_status`}],Qn=[{radiusKm:1.6,lapSeconds:300,startAfter:0,endAfter:270,direction:1,phase:0,heartRate:!1},{radiusKm:.9,lapSeconds:170,startAfter:20,endAfter:190,direction:-1,phase:Math.PI,heartRate:!0}],$n=12,er=(e,t,n=J,r=0)=>{let i=Qn[e]||Qn[0],a=t-i.startAfter,o=a>=0,s=t>=i.endAfter,c=Math.max(0,Math.min(a,i.endAfter-i.startAfter)),l=i.direction*(c/i.lapSeconds)*2*Math.PI,u=111.32*Math.cos(Mn(n.lat)),d=i.radiusKm*Math.cos(i.phase),f=i.radiusKm*Math.sin(i.phase),p=d-i.radiusKm*Math.cos(i.phase+l),m=f-i.radiusKm*Math.sin(i.phase+l),h=c*$n,g=2*Math.PI*i.radiusKm/(i.lapSeconds*$n/3600),_=g*h/3600,v=[Math.floor(h/3600),Math.floor(h%3600/60),Math.floor(h%60)].map(e=>String(e).padStart(2,`0`)).join(`:`),y=o?s?`ended`:`active`:`ended`,b={status:y,has_location:o,latitude:o?n.lat+m/111.32:null,longitude:o?n.lon+p/u:null,session_id_hash:`mock-${e}-${r}`,activity_type:`running`,distance_km:o?Number(_.toFixed(3)):null,duration_hms:o?v:null,speed_kmh:o&&!s?Number(g.toFixed(1)):0,pace_min_km:o&&!s?Number((60/g).toFixed(2)):null,last_trackpoint_time:o?new Date().toISOString():null,in_zones:[]},x={heart_rate_bpm:i.heartRate&&o&&!s?Math.round(148+8*Math.sin(c/15)):null};return{tracker:{state:`not_home`,attributes:b},statusSensor:{state:y,attributes:x}}},tr=()=>{let e=V(),t=F.useMemo(()=>Yn(),[]),n=t>0,r=n||!!e.ENABLE_LIVETRACK,i=F.useMemo(()=>n?Xn():null,[n]),a=e.LIVETRACK_AUTO_OPEN!==!1&&e.LIVETRACK_AUTO_OPEN!==`false`,o=i===null?a:i,s=e.LIVETRACK_HOME_ZONE||`zone.home`,c=JSON.stringify(e.LIVETRACK_PERSONS||[]),l=F.useMemo(()=>Hn(n?Zn.slice(0,t):JSON.parse(c)),[n,t,c]),u=F.useMemo(()=>{if(n)return[];let e=[s];return l.forEach(t=>{e.push(t.entityId),t.statusEntityId&&e.push(t.statusEntityId)}),e},[n,s,l]),[d,f]=F.useState({}),p=F.useCallback((e,t,n)=>{f(r=>({...r,[e]:{state:t,attributes:n||{}}}))},[]),{error:m}=$t({entityIds:u,enabled:r&&!n,onStateUpdate:p,logPrefix:`livetrack`});F.useEffect(()=>{if(!n)return;let e=Date.now(),t=()=>{let t=(Date.now()-e)/1e3,n={[s]:{state:`zoning`,attributes:{latitude:J.lat,longitude:J.lon,radius:J.radius}}};l.forEach((e,r)=>{let i=Math.floor(t/330),{tracker:a,statusSensor:o}=er(r,t%330,J,i);n[e.entityId]=a,e.statusEntityId&&(n[e.statusEntityId]=o)}),f(n)};t();let r=window.setInterval(t,at);return()=>window.clearInterval(r)},[n,s,l]);let[h,g]=F.useState(()=>Date.now());F.useEffect(()=>{if(!r)return;let e=window.setInterval(()=>g(Date.now()),nt);return()=>window.clearInterval(e)},[r]);let _=F.useMemo(()=>Un(d[s]),[d,s]),v=F.useMemo(()=>l.map(e=>Gn({personConfig:e,tracker:d[e.entityId],statusSensor:e.statusEntityId?d[e.statusEntityId]:void 0,home:_,homeZoneId:s,now:h})),[l,d,_,s,h]),[y,b]=F.useState({});F.useEffect(()=>{b(e=>{let t=!1,n={...e};return v.forEach(r=>{let i=Kn(e[r.id],r);i!==e[r.id]&&(n[r.id]=i,t=!0)}),t?n:e})},[v]);let x=v.filter(e=>e.active),S=F.useRef(new Set),C=x.filter(e=>e.sessionId).map(e=>`${e.id}|${e.sessionId}`).join(`,`);return F.useEffect(()=>{if(n||!C)return;let t=new AbortController;return C.split(`,`).forEach(async n=>{if(S.current.has(n))return;S.current.add(n);let[r,i]=n.split(`|`),a=new Date(Date.now()-ot).toISOString();try{let n=qn((await P(U(`/api/history/period/${a}`,e),{params:{filter_entity_id:r,end_time:new Date().toISOString()},signal:t.signal})).data,i);B.debug(`livetrack: ${n.length} Punkte aus der Historie für ${r}`),b(e=>{let t=Jn(e[r],n,i);return t===e[r]?e:{...e,[r]:t}})}catch(e){if(t.signal.aborted){S.current.delete(n);return}B.warn(`livetrack: Historie für ${r} nicht ladbar`,e?.message)}}),()=>t.abort()},[n,C]),{enabled:r,isMock:n,autoOpen:o,home:_,persons:v,trails:y,activePersons:x,anyActive:x.length>0,error:m}},nr=F.lazy(()=>x(()=>import(`./track-map-B-pyJ5Xo.js`),__vite__mapDeps([0,1,2,3,4,5]),import.meta.url)),rr=E.button`
  position: relative;

  /* && hebt die Spezifität über die Button-Regel des Headers (padding: 6px 12px) */
  &&.active {
    border-color: #66bb6a;
    padding-left: 28px;
  }

  &.active::before {
    content: '';
    position: absolute;
    left: 10px;
    top: 50%;
    width: 10px;
    height: 10px;
    margin-top: -5px;
    border-radius: 50%;
    background: #66bb6a;
    animation: lt-live-blink 1.6s ease-in-out infinite;
  }

  @keyframes lt-live-blink {
    0%, 100% { opacity: 1; }
    50% { opacity: .25; }
  }
`,ir=E.div`
  border-radius: 12px;
  background: #2a2a2a;
  border-left: solid 8px ${e=>e.$color};
  padding: 10px 14px;

  &.dimmed { opacity: .6; }

  .name {
    font-size: 1.4rem;
    font-weight: 700;
  }

  .sub {
    color: #c0bfbf;
    font-size: .95rem;
    margin-top: 2px;
  }

  .home-distance {
    margin: 10px 0 2px 0;
    font-size: 2.4rem;
    font-weight: 700;
    line-height: 1.1;
  }

  .home-distance-label {
    color: #c0bfbf;
    font-size: 1rem;
  }

  .metrics {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px 12px;
    margin-top: 12px;
  }

  .metric .value { font-size: 1.25rem; font-weight: 700; }
  .metric .label { color: #c0bfbf; font-size: .8rem; }
`,ar=({person:e})=>{let t=[{label:`Strecke`,value:Pn(e.distanceKm)},{label:`Dauer`,value:In(e.duration)},{label:`Tempo`,value:Fn(e.paceMinKm)},{label:`Puls`,value:e.heartRate===null?null:`${Math.round(e.heartRate)} bpm`}].filter(e=>e.value!==null),n=Ln(e.lastPointAt),r;r=e.active?e.position?[Bn(e.activity),n].filter(Boolean).join(` · `):`Warte auf den ersten Standort …`:`Gerade nicht unterwegs`;let i=Pn(e.homeDistanceKm);return(0,L.jsxs)(ir,{$color:e.color,className:N({dimmed:!e.active||e.stale}),"data-testid":`livetrack-card`,children:[(0,L.jsx)(`div`,{className:`name`,children:e.name}),(0,L.jsx)(`div`,{className:`sub`,children:r}),e.active&&e.position&&(e.atHome?(0,L.jsx)(`div`,{className:`home-distance`,children:`Zu Hause`}):i&&(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(`div`,{className:`home-distance`,children:i}),(0,L.jsx)(`div`,{className:`home-distance-label`,children:`von zu Hause entfernt`})]})),e.active&&e.stale&&(0,L.jsx)(`div`,{className:`sub`,children:`Standort ist nicht mehr aktuell`}),e.active&&t.length>0&&(0,L.jsx)(`div`,{className:`metrics`,children:t.map(e=>(0,L.jsxs)(`div`,{className:`metric`,children:[(0,L.jsx)(`div`,{className:`value`,children:e.value}),(0,L.jsx)(`div`,{className:`label`,children:e.label})]},e.label))})]})},or=()=>{let{enabled:e,isMock:t,autoOpen:n,home:r,persons:i,trails:a,activePersons:o,anyActive:s}=tr(),[c,l]=F.useState(!1),u=F.useRef(!1),d=F.useRef(new Set),f=o.map(e=>`${e.id}:${e.sessionId}`).sort().join(`|`);F.useEffect(()=>{if(!e)return;let t=f?f.split(`|`):[],r=t.some(e=>!d.current.has(e));t.forEach(e=>d.current.add(e)),r&&n&&l(e=>(e||(u.current=!0),!0))},[e,n,f]),F.useEffect(()=>{if(!c||s||!u.current)return;let e=window.setTimeout(()=>{u.current=!1,l(!1)},tt);return()=>window.clearTimeout(e)},[c,s]);let p=F.useCallback(()=>{u.current=!1,l(!1)},[]),m=()=>{c?p():(u.current=!1,l(!0))};if(!e)return null;let h=s?o:i.filter(e=>e.position);return(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(rr,{className:N({active:s}),onClick:m,"aria-label":`LiveTrack-Karte`,children:`Live`}),(0,L.jsx)(R,{visible:c,onClose:p,fullsize:!0,children:(0,L.jsxs)(Dn,{children:[(0,L.jsxs)(`div`,{className:`map`,children:[(0,L.jsx)(K,{compact:!0,label:`Karte`,children:(0,L.jsx)(F.Suspense,{fallback:null,children:(0,L.jsx)(nr,{home:r,persons:h,trails:a})})}),t&&(0,L.jsx)(`div`,{className:`mock-badge`,children:`Testdaten`})]}),(0,L.jsxs)(`div`,{className:`panel`,children:[!s&&(0,L.jsx)(`div`,{className:`hint`,children:`Gerade ist niemand unterwegs.`}),!r&&(0,L.jsx)(`div`,{className:`hint`,children:`Der Standort von Zuhause ist noch nicht bekannt.`}),(s?o:i).map(e=>(0,L.jsx)(ar,{person:e},e.id))]})]})})]})},sr=E.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 100px;

  @media only screen and (max-width: 1200px) {
    height: auto;
  }
  
  svg.indicator {
    margin-left: 1rem;
    animation: spin 1s infinite linear;
    visibility: hidden;

    &.isLoading {
      visibility: visible;
    }
  }

  @keyframes spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(359deg);
    }
  }

  .buttons {
    display: flex;
    align-items: center;
    
    svg {
      cursor: pointer;
    }

    .monthButton {
      margin-left: 10px;
      padding: 4px;
      border-radius: 6px;
      touch-action: manipulation;

      &:active { background-color: #3a3a44; }
      &:focus-visible { outline: solid 2px #ffffff; outline-offset: 2px; }
    }

    button {
      cursor: pointer;
      background-color: transparent;
      padding: 6px 12px;
      border-radius: 4px;
      color: #ffffff;
      border: solid 1px #a1a0a0;
      margin-left: 1rem;
    }
  }

`,cr=(0,F.memo)(({nextWeek:e,previousWeek:t,startWeekWithToday:n,onOpenMonth:r})=>(0,L.jsxs)(sr,{children:[(0,L.jsxs)(`div`,{className:`buttons`,children:[(0,L.jsx)(I,{path:ie,size:`32px`,color:`#ffffff`,onClick:t}),(0,L.jsx)(I,{path:re,size:`32px`,color:`#ffffff`,onClick:e}),(0,L.jsx)(`button`,{onClick:n,children:`Today`}),(0,L.jsx)(I,{path:fe,size:`30px`,color:`#ffffff`,className:`monthButton`,role:`button`,tabIndex:0,"aria-label":`Monatsübersicht`,onClick:r,onKeyDown:e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),r?.())}}),(0,L.jsx)(or,{}),(0,L.jsx)(En,{})]}),(0,L.jsx)(Kt,{}),(0,L.jsx)(I,{path:k,size:`32px`,color:`#ffffff`,className:N(`indicator`)})]})),lr=e(ye(),1),ur=6e4,dr=(e=ur,t=void 0)=>{let[n,r]=F.useState(!0);return F.useEffect(()=>{let t=setInterval(()=>{r(e=>!e)},e);return()=>{clearInterval(t)}},[e,t]),n},fr={mdiDelete:ve,mdiCake:ne},pr=e=>!e||typeof e!=`string`?void 0:fr[e.startsWith(`mdi`)?e:`mdi${e.charAt(0).toUpperCase()+e.slice(1)}`]||void 0,mr=[1,-1,2,3],hr=(e,t,n,r,i,a)=>P(i(e.name,{start:t.toISO(),end:n.toISO()}),{timeout:65e3,signal:a}).then(n=>{n.data&&Array.isArray(n.data)&&n.data.forEach(n=>{let i=`dateTime`in n.start?M.fromISO(n.start.dateTime):M.fromSQL(n.start.date),a;a=`dateTime`in n.end?Math.floor(M.fromISO(n.end.dateTime).diff(t,`days`).as(`days`)):Math.floor(M.fromSQL(n.end.date).diff(t,`days`).as(`days`))-1;let o=Math.floor(i.diff(t,`days`).as(`days`));a>=r.length&&(a=r.length-1);let s=`dateTime`in n.start?`events`:`allDay`;if(o>=0&&o<r.length)for(let t=o;t<=a;t++)r[t][s]=[...r[t][s],{...n,icon:e.icon}]})}).catch(e=>{if(!(P.isCancel(e)||e.name===`AbortError`||e.code===`ERR_CANCELED`))throw e}),gr=new Map,_r=3e5,vr=new Map,yr=e=>e.toISODate(),br=e=>{let t=[0,1,2,3,4,5].map(t=>e.plus({days:t}).startOf(`day`));return t[6]=e.plus({days:6}).endOf(`day`),t},xr=e=>{let t=gr.get(yr(e));if(t&&Date.now()-t.timestamp<_r)return t.data},Sr=e=>{gr.delete(yr(e))},Cr=(e,t,n)=>{let r=yr(e),i=vr.get(r);if(i)return i;let a=br(e),o=a.map(e=>({date:e,allDay:[],events:[]})),s=Promise.all(t.map(e=>hr(e,a[0],a[6],o,n,void 0))).then(()=>(gr.set(r,{data:o,timestamp:Date.now()}),o)).finally(()=>{vr.delete(r)});return vr.set(r,s),s},wr=0,Tr=(e,t,n)=>{let r=++wr;(async()=>{for(let i of mr){if(r!==wr)return;let a=e.plus({days:i*7});if(!xr(a))try{await Cr(a,t,n)}catch{}}})()},Er=(e,t,n,r,i,a,o,s)=>{let c=()=>!s.current||r.current!==yr(e);if(!a||a.length===0){B.warn(`loadAll: No calendars configured, skipping fetch`,{calendars:a}),s.current&&(t(br(e).map(e=>({date:e,allDay:[],events:[]}))),n(!1));return}let l=xr(e);if(l){s.current&&(t(l),i(!1)),Tr(e,a,o);return}B.debug(`loadAll: Starting calendar fetch`,{calendarsCount:a.length,calendars:a.map(e=>e.name),startDate:e.toISO()});try{s.current&&n(!0),Cr(e,a,o).then(n=>{c()||(t(n),i(!1)),Tr(e,a,o)}).catch(e=>{c()||i(Tt(e))}).finally(()=>{c()||n(!1)})}catch(e){c()||(i(Tt(e)),n(!1))}},Dr=[],Or=e=>{let t=V(),n=t.CALENDARS||[];F.useEffect(()=>{B.debug(`useCalendarData: config changed`,{hasCALENDARS:`CALENDARS`in t,CALENDARS:t.CALENDARS,CALENDARSCount:Array.isArray(t.CALENDARS)?t.CALENDARS.length:`not array`,configKeys:Object.keys(t)})},[t]);let r=F.useMemo(()=>{let e=n.map(e=>({name:e.name,icon:pr(e.icon)}));return B.debug(`Processing calendars from config (memo update):`,{CALENDARS:n,count:n.length,processedCount:e.length,processed:e.map(e=>e.name)}),e},[n]);F.useEffect(()=>{B.debug(`CALENDARS array changed:`,{CALENDARS:n,count:n.length,calendarsMemoCount:r.length})},[n,r.length]);let i=F.useCallback(e=>{let n=U(`/api/calendars/${e}`,t);return B.debug(`Building calendar URL for ${e}:`,n),n},[t]),a=F.useCallback((e,t)=>{let n=`${i(e)}?${lr.default.stringify(t)}`;return B.debug(`Full calendar URL for ${e}:`,n),n},[i]),[o,s]=F.useState(Dr),[,c]=F.useState(!1),[l,u]=F.useState(!1),[d,f]=F.useState(null),p=(0,F.useRef)(null),m=(0,F.useRef)(!0);F.useEffect(()=>(m.current=!0,()=>{m.current=!1}),[]);let h=dr(6e4,`Calendar`),g=(0,F.useRef)(h);return F.useEffect(()=>{if(B.debug(`useCalendarData effect triggered:`,{startDate:e?.toISO(),calendarsCount:r.length,calendars:r.map(e=>e.name),hasStartDate:e!==void 0,hasCalendars:r.length>0}),e!==void 0&&r.length>0){let t=d===null||!d.equals(e),n=g.current!==h;g.current=h,p.current=yr(e),t?(s(xr(e)||Dr),f(e)):n&&Sr(e),B.debug(`useCalendarData: Calling loadAll`,{startDate:e.toISO(),calendarsCount:r.length,isRefresh:n}),Er(e,s,c,p,u,r,a,m)}else e===void 0&&B.debug(`useCalendarData: startDate is undefined, skipping fetch`),r.length===0&&B.debug(`useCalendarData: No calendars configured yet, skipping fetch`)},[e,r,a,h]),[o,l]};function kr(e){let[t,n]=F.useState(!1);function r({key:t}){t===e&&n(!0)}let i=({key:t})=>{t===e&&n(!1)};return F.useEffect(()=>(window.addEventListener(`keydown`,r),window.addEventListener(`keyup`,i),()=>{window.removeEventListener(`keydown`,r),window.removeEventListener(`keyup`,i)}),[e]),t}var Ar=()=>{let e=new Date,t=(e.getDay()+6)%7,n=new Date(e.setDate(e.getDate()-t));return M.fromJSDate(n)},jr=e=>{let t=()=>e(e=>e.plus({days:7})),n=kr(`ArrowRight`);F.useEffect(()=>{n&&t()},[n]);let r=()=>e(e=>e.minus({days:7})),i=kr(`ArrowLeft`);F.useEffect(()=>{i&&r()},[i]);let a=()=>e(Ar()),o=kr(`t`);return F.useEffect(()=>{o&&a()},[o]),{nextWeek:t,previousWeek:r,startWeekWithToday:a}},Mr=50,Nr=e=>{let t=(0,F.useRef)(null),n=(0,F.useRef)(null);return{onTouchStart:e=>{let r=e.targetTouches[0];t.current={x:r.clientX,y:r.clientY},n.current=null},onTouchMove:e=>{let t=e.targetTouches[0];n.current={x:t.clientX,y:t.clientY}},onTouchEnd:()=>{if(!t.current||!n.current)return;let r=t.current.x-n.current.x,i=t.current.y-n.current.y;t.current=null,n.current=null,!(Math.abs(r)<=Math.abs(i))&&(r>Mr?e.onSwipedLeft():r<-50&&e.onSwipedRight())}}},Pr=(e,t=Qe)=>{let[n,r]=(0,F.useState)(null),i=(0,F.useRef)(null),a=(0,F.useCallback)(e=>{i.current=e,r(e)},[]),[o,s]=(0,F.useState)(!0),c=(0,F.useRef)(null),l=()=>{c.current&&=(clearTimeout(c.current),null)},u=(0,F.useCallback)(()=>{l(),s(!0)},[]),d=(0,F.useCallback)(()=>{s(!1),l(),c.current=setTimeout(()=>s(!0),t)},[t]);return(0,F.useEffect)(()=>{if(!n)return;let e=()=>d();return n.addEventListener(`wheel`,e,{passive:!0}),n.addEventListener(`touchstart`,e,{passive:!0}),n.addEventListener(`pointerdown`,e,{passive:!0}),()=>{n.removeEventListener(`wheel`,e),n.removeEventListener(`touchstart`,e),n.removeEventListener(`pointerdown`,e)}},[n,d]),(0,F.useEffect)(()=>{if(!n||!o||e==null)return;let t=Math.max(0,e-n.clientHeight/2);Math.abs(n.scrollTop-t)<2||n.scrollTo({top:t,behavior:window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches?`auto`:`smooth`})},[n,o,e]),(0,F.useEffect)(()=>l,[]),{ref:a,auto:o,resume:u}},Y={bjoern:{label:`Björn`,color:`#3f8a6e`,tile:`#2b4f43`,text:`#6fc7a3`},swantje:{label:`Swantje`,color:`#7d6bb0`,tile:`#413761`,text:`#b3a2e0`},norell:{label:`Norell`,color:`#4a90b8`,tile:`#31485a`,text:`#79bde2`},hayo:{label:`Hayo`,color:`#d98c3f`,tile:`#56412a`,text:`#eeab63`},family:{label:`Familie`,color:`#5a5a62`,tile:`#3a3a44`,text:`#a9a7b0`}},X={color:`#c9553d`,tile:`#4a2b25`,text:`#f0b4a6`},Fr=[[`bjoern`,/Bj(?:ö|o|oe)rn/i],[`swantje`,/Swantje/i],[`norell`,/Norell/i],[`hayo`,/Hayo/i]],Ir=/^\s*(Bj(?:ö|o|oe)rn|Swantje|Norell|Hayo)\s+(in|bei|@)\s+\S/i,Lr=/Sync aus Hockey Norell/i,Rr=[{key:`hockey`,pattern:/🏑|WU10|MTHC|hockey/i,icon:`🏑`,label:`Hockey`},{key:`schwimmen`,pattern:/schwimm/i,icon:`🏊`,label:`Schwimmen`},{key:`geburtstag`,pattern:/geburtstag|🎂/i,icon:`🎂`,label:`Geburtstag`},{key:`schule`,pattern:/🏫|schul|klasse\s*\d|elternabend|elternnachmittag|GBS/i,icon:`🎒`,label:`Schule`},{key:`kita`,pattern:/kita|vorschul/i,icon:`🧸`,label:`Kita`},{key:`arzt`,pattern:/arzt|hausarzt|physio|blutabnahme|impf|zahn/i,icon:`🩺`,label:`Arzt`},{key:`musik`,pattern:/klavier|musikschule/i,icon:`🎹`,label:`Musik`},{key:`haushalt`,pattern:/^Irma/i,icon:`🧹`,label:`Haushalt`},{key:`betreuung`,pattern:/Oma-Tag|Opa-Tag/i,icon:`👵`,label:`Betreuung`}],zr=[{pattern:/gelbe?\s+(wertstoff|sack)/i,label:`Gelber Sack`,color:`#c9a227`},{pattern:/bio/i,label:`Garten`,color:`#5c8a3a`},{pattern:/papier|blaue/i,label:`Papier`,color:`#3f74b0`},{pattern:/restmüll|schwarze/i,label:`Restmüll`,color:`#6e6e78`}],Br=e=>{let t=(e||``).trim();if(!/^Abfuhr/i.test(t))return t.replace(/^(?:\p{Extended_Pictographic}️?\s*)+/u,``).trim()||t;let n=zr.find(({pattern:e})=>e.test(t));return n?n.label:t.replace(/^Abfuhr\s+/i,``)},Vr=e=>{let t=(e||``).trim();if(!/^Abfuhr/i.test(t))return null;let n=zr.find(({pattern:e})=>e.test(t));return n?n.color:null},Z=e=>{let t=e&&e.summary||``,n=e&&e.description||``,r=Rr.find(({pattern:e})=>e.test(t))||null,i=Fr.filter(([,e])=>e.test(t)).map(([e])=>e),a=r&&r.key===`hockey`;(Lr.test(n)||a)&&!i.includes(`norell`)&&i.push(`norell`);let o=t.match(Ir),s=o?/^bj/i.test(o[1])?`bjoern`:o[1].toLowerCase():null;return{persons:i,primary:i[0]||`family`,away:s,activity:r?r.key:s?`abwesend`:null,icon:s?`✈️`:r?r.icon:null,title:Br(t),wasteColor:Vr(t)}},Hr=26,Ur=e=>{let t=M.fromISO(e);return t.isValid?t.hour+t.minute/60+t.second/3600:null},Wr=e=>(e-6)*62,Gr=()=>1054,Kr=e=>{let t=(e||[]).map(e=>{let t=Ur(e?.start?.dateTime),n=Ur(e?.end?.dateTime);return t===null?null:{event:e,startHour:t,endHour:n===null||n<t?23:n}}).filter(Boolean).sort((e,t)=>e.startHour-t.startHour||t.endHour-e.endHour),n=[],r=t.map(e=>{let t=n.findIndex(t=>t<=e.startHour+1e-6);t===-1&&(t=n.length,n.push(0)),n[t]=e.endHour;let r=Math.max(e.startHour,6),i=Math.min(e.endHour,23),a=Wr(r),o=Math.max(Wr(i)-a,Hr);return{event:e.event,top:a,height:o,lane:t}}),i=n.length||1;return r.map(e=>({...e,lanes:i}))},qr=2,Jr=(e,t)=>{if(!t||t<2)return{left:`3px`,width:`calc(100% - 6px)`};if(t<=qr){let n=100/t;return{left:`calc(${e*n}% + 3px)`,width:`calc(${n}% - 6px)`}}let n=100/t,r=e*n,i=Math.min(n*1.25,100-r);return{left:`calc(${r}% + 3px)`,width:`calc(${i}% - 6px)`}},Yr=(e,t)=>{let n=new Map;return(e||[]).forEach((e,r)=>{(e?.allDay||[]).forEach(e=>{if(t&&!t(e))return;let i=e.uid||e.summary,a=n.get(i);a?a.span=r-a.startIndex+1:n.set(i,{event:e,startIndex:r,span:1})})}),[...n.values()]},Xr=(e=M.now())=>{let t=e.hour+e.minute/60;return t<6||t>23?null:Wr(t)},Zr=`"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`,Qr=(e,t)=>{let n=e.replace(`#`,``);return`rgba(${parseInt(n.slice(0,2),16)}, ${parseInt(n.slice(2,4),16)}, ${parseInt(n.slice(4,6),16)}, ${t})`},$r=E.div`
  --accent: ${Y.family.color};

  position: relative;
  min-width: 0;
  padding: 26px 30px 28px 34px;
  /* Der negative Rand hebt das Panel-Padding auf, damit der Farbstreifen
     bündig an der Panelkante sitzt. Die Lesebreite setzt das Overlay
     selbst über die compact-Variante. */
  margin: -12px -24px;

  /* Der Farbstreifen sitzt am Panelrand, nicht am Inhalt. */
  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 6px;
    border-radius: 3px;
    background: var(--accent);
  }

  .heading {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .iconWrap {
    width: 62px;
    height: 62px;
    border-radius: 18px;
    flex: none;
    display: grid;
    place-items: center;
    /* Hintergrund und Rahmen setzt die Komponente inline, weil die Farbe
       erst zur Laufzeit aus dem Termin folgt. */
  }

  .icon {
    font-size: 32px;
    line-height: 1;
    font-family: ${Zr};
  }

  .titleBlock { min-width: 0; }

  h2 {
    font-size: 27px;
    font-weight: 600;
    margin: 0;
    line-height: 1.22;
    letter-spacing: -0.01em;
    overflow-wrap: anywhere;
    text-wrap: balance;
  }

  .who {
    display: flex;
    flex-wrap: wrap;
    gap: 7px;
    margin-top: 9px;
  }

  .badge {
    font-size: 12.5px;
    font-weight: 600;
    padding: 3px 12px;
    border-radius: 20px;
    white-space: nowrap;
  }

  /* Die Zeitangabe ist die häufigste Frage — sie steht groß und allein,
     nicht als eine Zeile unter anderen. */
  .when {
    margin-top: 22px;
    padding: 14px 18px;
    border-radius: 14px;
    background: rgba(255, 255, 255, 0.045);
    display: flex;
    align-items: baseline;
    gap: 14px;
    flex-wrap: wrap;
  }

  .clock {
    font-size: 27px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    letter-spacing: -0.01em;
    line-height: 1.1;
  }

  .whenMeta {
    font-size: 14.5px;
    color: #b4b2ad;
    line-height: 1.4;
  }

  .duration {
    font-size: 13px;
    color: #8d8a84;
    font-variant-numeric: tabular-nums;
  }

  .facts {
    margin-top: 18px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .fact {
    display: flex;
    gap: 12px;
    align-items: flex-start;
    font-size: 15.5px;
    line-height: 1.5;
  }

  .factIcon {
    font-size: 15px;
    line-height: 1.5;
    flex: none;
    opacity: 0.75;
    font-family: ${Zr};
  }

  .factBody {
    min-width: 0;
    overflow-wrap: anywhere;
  }

  .note {
    white-space: pre-wrap;
    /* Lange Notizen (bis ~2500 Zeichen im Bestand) scrollen in sich selbst,
       damit Titel und Uhrzeit stehen bleiben. */
    max-height: 38vh;
    overflow-y: auto;
    padding-right: 10px;
    scrollbar-width: thin;
  }

  @media only screen and (max-width: 1200px) {
    padding: 20px 22px 22px 26px;
    h2 { font-size: 22px; }
    .clock { font-size: 22px; }
    .iconWrap { width: 52px; height: 52px; border-radius: 15px; }
    .icon { font-size: 26px; }
  }
`,ei=e=>e.toLocaleString({weekday:`long`,day:`numeric`,month:`long`}),ti=e=>M.fromISO(e).toLocaleString(M.TIME_24_SIMPLE),ni=(e,t)=>{let n=M.fromISO(e),r=M.fromISO(t);if(!n.isValid||!r.isValid)return null;let i=Math.round(r.diff(n,`minutes`).minutes);if(i<=0)return null;if(i<60)return`${i} min`;let a=Math.floor(i/60),o=i%60;return o===0?`${a} Std.`:`${a}:${String(o).padStart(2,`0`)} Std.`},ri=e=>e&&e.split(`
`).filter(e=>!/^\s*(Source-UID:|\(Sync aus )/i.test(e)).join(`
`).replace(/\n{3,}/g,`

`).trim()||null,ii=e=>e?/FREQ=DAILY/i.test(e)?`Jeden Tag`:/FREQ=WEEKLY/i.test(e)?`Jede Woche`:/FREQ=MONTHLY/i.test(e)?`Jeden Monat`:/FREQ=YEARLY/i.test(e)?`Jedes Jahr`:`Wiederkehrend`:null,ai=(e,t=M.now())=>{if(!e)return null;let n=e.startOf(`day`).diff(t.startOf(`day`),`days`).days;return n===0?`heute`:n===1?`morgen`:n===-1?`gestern`:null},oi=({event:e,day:t,onClose:n})=>{if(!e)return null;let{title:r,icon:i,persons:a,away:o}=Z(e),s=!e.start?.dateTime,c=s?null:ni(e.start.dateTime,e.end?.dateTime),l=ii(e.rrule),u=ri(e.description),d=ai(t),f=o?X.color:Y[a[0]||`family`].color,p=(e,t)=>({color:t,background:Qr(e,.18),border:`solid 1px ${Qr(e,.5)}`});return(0,L.jsx)(R,{visible:!0,onClick:n,compact:!0,children:(0,L.jsxs)($r,{style:{"--accent":f},children:[(0,L.jsxs)(`div`,{className:`heading`,children:[i&&(0,L.jsx)(`div`,{className:`iconWrap`,style:{background:Qr(f,.26),border:`solid 1px ${Qr(f,.45)}`},children:(0,L.jsx)(`span`,{className:`icon`,children:i})}),(0,L.jsxs)(`div`,{className:`titleBlock`,children:[(0,L.jsx)(`h2`,{children:r}),(0,L.jsxs)(`div`,{className:`who`,children:[o&&(0,L.jsxs)(`span`,{className:`badge`,style:p(X.color,X.text),children:[Y[o].label,` ist außer Haus`]}),a.map(e=>(0,L.jsx)(`span`,{className:`badge`,style:p(Y[e].color,Y[e].text),children:Y[e].label},e)),a.length===0&&!o&&(0,L.jsx)(`span`,{className:`badge`,style:p(Y.family.color,Y.family.text),children:`Ganze Familie`})]})]})]}),t&&(0,L.jsxs)(`div`,{className:`when`,children:[(0,L.jsx)(`span`,{className:`clock`,children:s?`Ganzer Tag`:`${ti(e.start.dateTime)}${e.end?.dateTime?`–${ti(e.end.dateTime)}`:``}`}),(0,L.jsx)(`span`,{className:`whenMeta`,children:d?`${d}, ${t.toLocaleString({day:`numeric`,month:`long`})}`:ei(t)}),c&&(0,L.jsx)(`span`,{className:`duration`,children:c})]}),(e.location||u||l)&&(0,L.jsxs)(`div`,{className:`facts`,children:[e.location&&(0,L.jsxs)(`div`,{className:`fact`,children:[(0,L.jsx)(`span`,{className:`factIcon`,children:`📍`}),(0,L.jsx)(`span`,{className:`factBody`,children:e.location})]}),u&&(0,L.jsxs)(`div`,{className:`fact`,children:[(0,L.jsx)(`span`,{className:`factIcon`,children:`📝`}),(0,L.jsx)(`span`,{className:`factBody note`,children:u})]}),l&&(0,L.jsxs)(`div`,{className:`fact`,children:[(0,L.jsx)(`span`,{className:`factIcon`,children:`🔁`}),(0,L.jsx)(`span`,{className:`factBody`,children:l})]})]})]})})},si=3e5,ci=new Map,li=e=>{let t=e.startOf(`month`);return t.minus({days:t.weekday-1}).startOf(`day`)},ui=e=>{let t=li(e);return Array.from({length:42},(e,n)=>{let r=t.plus({days:n});return n===41?r.endOf(`day`):r.startOf(`day`)})},di=e=>e.toFormat(`yyyy-MM`),fi=(e,t=!0)=>{let n=V(),r=n.CALENDARS||[],i=JSON.stringify(r),a=F.useMemo(()=>(JSON.parse(i)||[]).map(e=>({name:e.name,icon:pr(e.icon)})),[i]),o=F.useRef(n);o.current=n;let s=F.useCallback((e,t)=>`${U(`/api/calendars/${e}`,o.current)}?${lr.default.stringify(t)}`,[]),[c,l]=F.useState(null),[u,d]=F.useState(!1),[f,p]=F.useState(!1),m=e?di(e):null,h=F.useRef(e);return h.current=e,F.useEffect(()=>{let e=h.current;if(!t||!e||a.length===0)return;let n=ci.get(m);if(n&&Date.now()-n.timestamp<si){l(n.data),d(!1);return}let r=!1,i=new AbortController,o=ui(e),c=o.map(e=>({date:e,allDay:[],events:[]}));return p(!0),Promise.all(a.map(e=>hr(e,o[0],o[41],c,s,i.signal))).then(()=>{ci.set(m,{data:c,timestamp:Date.now()}),r||(l(c),d(!1))}).catch(e=>{B.error(`Monatsdaten konnten nicht geladen werden`,e),r||d(Tt(e))}).finally(()=>{r||p(!1)}),()=>{r=!0,i.abort()}},[m,t,i,s]),[c,u,f]},pi=e=>Z(e).away!==null,mi=e=>{let t=new Map;(e||[]).forEach((e,n)=>{[...e?.allDay||[],...e?.events||[]].forEach(e=>{let r=Z(e);if(!r.away)return;let i=`${e.uid||r.title}|${r.away}`;t.has(i)||t.set(i,{info:r,event:e,indices:[]}),t.get(i).indices.push(n)})});let n=[];return t.forEach(({info:e,event:t,indices:r})=>{let i=[...new Set(r)].sort((e,t)=>e-t),a=[i[0]],o=()=>n.push({title:e.title,who:e.away,fromIndex:a[0],toIndex:a[a.length-1],days:a.length,event:t});for(let e=1;e<i.length;e+=1)i[e]===i[e-1]+1?a.push(i[e]):(o(),a=[i[e]]);o()}),n.sort((e,t)=>e.fromIndex-t.fromIndex||t.days-e.days)},hi=(e,t)=>{let n=t*7,r=n+6;return e.toIndex<n||e.fromIndex>r?null:{lane:Math.max(e.fromIndex,n)-n,span:Math.min(e.toIndex,r)-Math.max(e.fromIndex,n)+1,continuesLeft:e.fromIndex<n,continuesRight:e.toIndex>r}},gi=e=>{let t=new Set;return(e||[]).forEach(e=>{for(let n=e.fromIndex;n<=e.toIndex;n+=1)t.add(n)}),t},_i=e=>{if(!e)return[];let t=(e.allDay||[]).filter(e=>!pi(e)),n=(e.events||[]).filter(e=>!pi(e)).sort((e,t)=>(e.start?.dateTime||``).localeCompare(t.start?.dateTime||``));return[...t,...n]},vi=20.5,yi=9,bi=20,xi=15,Si=(e,t=0)=>{let n=e-yi-bi-xi-t*21;return Math.max(0,Math.floor(n/vi))},Ci=(e,t=M.now())=>!!e&&e.date.hasSame(t,`day`),wi=`"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`,Ti=[1,2,3,4,5,6,7],Ei=E.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  /* Eigener Stapelkontext, damit die Balkenspur nicht mit dem Schließkreuz
     des Overlays konkurriert. */
  isolation: isolate;
  margin: -4px -6px;

  .mhead {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 4px 68px 12px 4px;
    flex: none;
  }

  .nav { display: flex; gap: 6px; }

  .navbtn {
    width: 38px;
    height: 38px;
    border-radius: 8px;
    border: solid 1px #3a3a40;
    background: transparent;
    color: #f2f2f4;
    font-size: 19px;
    cursor: pointer;
    display: grid;
    place-items: center;
    font-family: inherit;

    &:active { background-color: #2e2e34; }
    &:focus-visible { outline: solid 2px #f2f2f4; outline-offset: 2px; }
  }

  h2 {
    font-size: 23px;
    font-weight: 600;
    margin: 0;
    letter-spacing: -0.01em;
    font-variant-numeric: tabular-nums;
  }

  .today {
    margin-left: auto;
    font-size: 13px;
    padding: 7px 14px;
    border-radius: 6px;
    border: solid 1px #3a3a40;
    background: transparent;
    color: #9a9aa4;
    cursor: pointer;
    font-family: inherit;

    &:focus-visible { outline: solid 2px #f2f2f4; outline-offset: 2px; }
  }

  .wdays {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    border-bottom: solid 1px #3a3a40;
    flex: none;
    background-color: #252528;

    div {
      padding: 7px 8px;
      text-align: center;
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.07em;
      color: #6e6e78;
      border-left: solid 1px #2f2f35;
    }

    div:first-child { border-left: 0; }
    div.weekend { color: #85838c; }
  }

  /* Eine Zeile je Woche, damit ein Balken über mehrere Tage laufen kann. */
  .grid {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
    background-color: #2f2f35;
    gap: 1px;
  }

  .week {
    position: relative;
    flex: 1;
    min-height: 0;
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    gap: 1px;
    background-color: #2f2f35;
  }

  .cell {
    background-color: #212126;
    padding: 4px 5px 5px;
    min-width: 0;
    min-height: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
    overflow: hidden;
    cursor: pointer;
    touch-action: manipulation;

    &.weekend { background-color: #1d1d21; }
    &.outside { background-color: #191a1d; }
    &.outside .dnum { color: #4a4a52; }
    &.outside .ev { opacity: 0.42; }
    /* Tage mit Abwesenheit bekommen einen warmen Grundton, damit die
       Information über die ganze Zelle wirkt und nicht nur im Balken. */
    &.awayday { background-color: #2a2022; }
    &.awayday.weekend { background-color: #261d1f; }
    &.isToday { background-color: #33292c; box-shadow: inset 0 0 0 2px #f85a5a; }
    &.awayday.isToday { background-color: #3a2a2c; }
    &:active { filter: brightness(1.2); }
    &:focus-visible { outline: solid 2px #f2f2f4; outline-offset: -2px; }
  }

  .dnum {
    font-size: 13.5px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    color: #9a9aa4;
    flex: none;
    line-height: 1.3;
    padding: 1px 2px;
  }

  .cell.isToday .dnum {
    align-self: flex-start;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 24px;
    height: 24px;
    border-radius: 12px;
    background-color: #f85a5a;
    color: #1c1c1c;
    font-weight: 700;
    padding: 0 5px;
  }

  .awaylane {
    position: absolute;
    left: 0;
    right: 0;
    z-index: 5;
    pointer-events: none;
  }

  .awaybar {
    position: absolute;
    height: 19px;
    border-radius: 10px;
    background-color: ${X.tile};
    border: solid 1px ${X.color};
    color: ${X.text};
    font-size: 11.5px;
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 0 9px;
    white-space: nowrap;
    overflow: hidden;
    pointer-events: auto;
    cursor: pointer;
    touch-action: manipulation;

    .ic { font-family: ${wi}; font-size: 11px; flex: none; }
    .lbl { overflow: hidden; text-overflow: ellipsis; }
    .dur { opacity: 0.75; font-weight: 600; flex: none; }

    /* Läuft der Zeitraum über die Zeilenkante hinaus, zeigt die gestrichelte
       Kante die Fortsetzung in der nächsten Woche. */
    &.contL {
      border-top-left-radius: 3px;
      border-bottom-left-radius: 3px;
      border-left-style: dashed;
    }
    &.contR {
      border-top-right-radius: 3px;
      border-bottom-right-radius: 3px;
      border-right-style: dashed;
    }
  }

  .ev {
    font-size: 11px;
    line-height: 1.3;
    padding: 2px 5px;
    border-radius: 4px;
    display: flex;
    align-items: center;
    gap: 4px;
    overflow: hidden;
    background-color: #34343c;
    border-left: solid 3px #5a5a62;
    flex: none;

    .ic { flex: none; font-family: ${wi}; font-size: 10.5px; }
    .tx { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }
    .tm { color: #ffffff9c; font-variant-numeric: tabular-nums; flex: none; font-size: 10px; }
  }

  .more {
    font-size: 10.5px;
    color: #6e6e78;
    padding: 1px 6px;
    font-weight: 600;
    flex: none;
  }

  .state {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #6e6e78;
  }

  @media only screen and (max-width: 1200px) {
    h2 { font-size: 19px; }
    .ev .tm { display: none; }
  }
`,Di=e=>M.fromISO(e).toLocaleString(M.TIME_24_SIMPLE),Oi=({visible:e,onClose:t})=>{let[n,r]=F.useState(()=>M.now().startOf(`month`)),[i,a,o]=fi(n,e),[s,c]=F.useState(null),[l,u]=F.useState(null),d=F.useRef(null),[f,p]=F.useState(110);F.useLayoutEffect(()=>{if(!e||!d.current)return;let t=()=>{let e=d.current?.querySelector(`.week`);e&&p(e.getBoundingClientRect().height)};return t(),window.addEventListener(`resize`,t),()=>window.removeEventListener(`resize`,t)},[e,i]),F.useEffect(()=>{e&&(r(M.now().startOf(`month`)),c(null))},[e]);let m=F.useMemo(()=>mi(i),[i]),h=F.useMemo(()=>gi(m),[m]);return e?(0,L.jsxs)(R,{visible:!0,onClick:t,fullsize:!0,children:[(0,L.jsxs)(Ei,{children:[(0,L.jsxs)(`div`,{className:`mhead`,children:[(0,L.jsxs)(`div`,{className:`nav`,children:[(0,L.jsx)(`button`,{className:`navbtn`,onClick:()=>r(e=>e.minus({months:1})),"aria-label":`Vorheriger Monat`,children:`‹`}),(0,L.jsx)(`button`,{className:`navbtn`,onClick:()=>r(e=>e.plus({months:1})),"aria-label":`Nächster Monat`,children:`›`})]}),(0,L.jsx)(`h2`,{children:n.toLocaleString({month:`long`,year:`numeric`})}),(0,L.jsx)(`button`,{className:`today`,onClick:()=>r(M.now().startOf(`month`)),children:`Heute`})]}),(0,L.jsx)(`div`,{className:`wdays`,children:Ti.map(e=>(0,L.jsx)(`div`,{className:N({weekend:e>=6}),children:M.fromObject({weekday:e}).toLocaleString({weekday:`short`})},e))}),a!==!1&&!i&&(0,L.jsx)(`div`,{className:`state`,style:{color:`#f85a5a`,textAlign:`center`,padding:`1rem`},children:(0,L.jsxs)(`div`,{children:[(0,L.jsx)(`h3`,{children:`Fehler beim Laden`}),(0,L.jsx)(`div`,{children:a instanceof Error?a.message:String(a)})]})}),!i&&a===!1&&(0,L.jsx)(`div`,{className:`state`,children:(0,L.jsx)(pe,{visible:!0,height:`70`,width:`70`,color:`#c1c1c1`,radius:`9`,ariaLabel:`Monat wird geladen`})}),i&&(0,L.jsx)(`div`,{className:`grid`,ref:d,children:[0,1,2,3,4,5].map(e=>{let t=m.map(t=>({span:t,clip:hi(t,e)})).filter(e=>e.clip),r=Si(f,t.length);return(0,L.jsxs)(`div`,{className:`week`,children:[Ti.map((a,o)=>{let s=e*7+o,l=i?.[s];if(!l)return(0,L.jsx)(`div`,{className:`cell`},o);let u=_i(l),d=u.slice(0,r),f=u.length-d.length,p=!l.date.hasSame(n,`month`);return(0,L.jsxs)(`div`,{className:N(`cell`,{weekend:l.date.weekday>=6,outside:p,awayday:h.has(s),isToday:Ci(l)}),role:`button`,tabIndex:0,onClick:()=>c(s),onKeyDown:e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),c(s))},children:[(0,L.jsx)(`div`,{className:`dnum`,children:l.date.day}),t.length>0&&(0,L.jsx)(`div`,{style:{height:t.length*21,flex:`none`}}),d.map((e,t)=>{let{title:n,icon:r,primary:i}=Z(e),a=Y[i];return(0,L.jsxs)(`div`,{className:`ev`,style:{backgroundColor:a.tile,borderLeftColor:a.color},children:[r&&(0,L.jsx)(`span`,{className:`ic`,children:r}),(0,L.jsx)(`span`,{className:`tx`,children:n}),e.start?.dateTime&&(0,L.jsx)(`span`,{className:`tm`,children:Di(e.start.dateTime)})]},t)}),f>0&&(0,L.jsxs)(`div`,{className:`more`,children:[`+`,f,` weitere`]})]},o)}),(0,L.jsx)(`div`,{className:`awaylane`,style:{top:26},children:t.map(({span:e,clip:t},n)=>(0,L.jsxs)(`div`,{className:N(`awaybar`,{contL:t.continuesLeft,contR:t.continuesRight}),role:`button`,tabIndex:0,onClick:t=>{t.stopPropagation(),u({event:e.event,day:i?.[e.fromIndex]?.date})},onKeyDown:t=>{(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),t.stopPropagation(),u({event:e.event,day:i?.[e.fromIndex]?.date}))},style:{left:`calc(${t.lane/7*100}% + 3px)`,width:`calc(${t.span/7*100}% - 6px)`,top:n*21},children:[(0,L.jsx)(`span`,{className:`ic`,children:`✈️`}),(0,L.jsx)(`span`,{className:`lbl`,children:e.title}),e.days>1&&(0,L.jsxs)(`span`,{className:`dur`,children:[`· `,e.days,` Tage`]})]},n))})]},e)})})]}),s!==null&&i?.[s]&&(0,L.jsx)(Ai,{day:i[s],spans:m.filter(e=>e.fromIndex<=s&&e.toIndex>=s),onPick:e=>{u({event:e,day:i[s].date}),c(null)},onClose:()=>c(null)}),l&&(0,L.jsx)(oi,{event:l.event,day:l.day,onClose:()=>u(null)})]}):null},ki=E.div`
  position: absolute;
  inset: 0;
  background: rgba(10, 10, 12, 0.82);
  backdrop-filter: blur(6px);
  z-index: 60;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 26px;

  .card {
    background-color: #1c1c1c;
    border: solid 1px #3a3a40;
    border-radius: 14px;
    width: min(560px, 92%);
    max-height: 100%;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.55);
  }

  .head {
    padding: 16px 20px 14px;
    border-bottom: solid 1px #3a3a40;
    display: flex;
    align-items: baseline;
    gap: 12px;
    flex-wrap: wrap;

    .dt { font-size: 20px; font-weight: 600; }
    .cnt { font-size: 12.5px; color: #6e6e78; margin-left: auto; }
  }

  .list {
    padding: 14px 20px 18px;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .row {
    display: flex;
    gap: 11px;
    align-items: flex-start;
    font-size: 14px;
    line-height: 1.4;
    cursor: pointer;

    .t {
      font-variant-numeric: tabular-nums;
      color: #9a9aa4;
      flex: none;
      width: 82px;
      font-size: 12.5px;
      padding-top: 2px;
    }

    .bar { width: 4px; border-radius: 2px; align-self: stretch; flex: none; min-height: 19px; }
    .nm { min-width: 0; overflow-wrap: anywhere; }
    .ic { font-family: ${wi}; margin-right: 4px; }
    &:active { filter: brightness(1.25); }
  }

  .awayrow {
    background-color: ${X.tile};
    border: solid 1px ${X.color};
    color: ${X.text};
    border-radius: 9px;
    padding: 8px 11px;
    font-weight: 600;
    display: flex;
    gap: 7px;
    align-items: center;
  }

  .empty { color: #6e6e78; font-size: 13.5px; font-style: italic; }
`,Ai=({day:e,spans:t,onPick:n,onClose:r})=>{let i=_i(e),a=i.length+t.length;return(0,L.jsx)(ki,{onClick:r,children:(0,L.jsxs)(`div`,{className:`card`,onClick:e=>e.stopPropagation(),children:[(0,L.jsxs)(`div`,{className:`head`,children:[(0,L.jsx)(`span`,{className:`dt`,children:e.date.toLocaleString({weekday:`long`,day:`numeric`,month:`long`})}),(0,L.jsx)(`span`,{className:`cnt`,children:a===0?`nichts eingetragen`:`${a} ${a===1?`Eintrag`:`Einträge`}`})]}),(0,L.jsxs)(`div`,{className:`list`,children:[t.map((e,t)=>(0,L.jsxs)(`div`,{className:`awayrow`,children:[(0,L.jsx)(`span`,{className:`ic`,children:`✈️`}),e.title,e.days>1?` · ${e.days} Tage`:``]},`a${t}`)),i.map((e,t)=>{let{title:r,icon:i,primary:a}=Z(e);return(0,L.jsxs)(`div`,{className:`row`,onClick:()=>n(e),children:[(0,L.jsx)(`span`,{className:`t`,children:e.start?.dateTime?Di(e.start.dateTime):`ganztägig`}),(0,L.jsx)(`span`,{className:`bar`,style:{backgroundColor:Y[a].color}}),(0,L.jsxs)(`span`,{className:`nm`,children:[i&&(0,L.jsx)(`span`,{className:`ic`,children:i}),r]})]},t)}),a===0&&(0,L.jsx)(`div`,{className:`empty`,children:`Keine Termine an diesem Tag.`})]})]})})},ji=e=>M.fromISO(e).toLocaleString(M.TIME_24_SIMPLE),Mi=e=>e.toFormat(`c`)>=6,Ni=e=>e.hasSame(M.now(),`day`),Pi=Array.from({length:17},(e,t)=>6+t),Fi=`56px repeat(7, minmax(0, 1fr))`,Ii=`"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`,Li=E.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;

  .weekGrid {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
    /* Eigener Stapelkontext: Die z-index-Werte für Terminstapel und
       Jetzt-Linie bleiben dadurch im Kalender eingeschlossen und können
       die Overlays (CCTV, Wäsche, Garage, Wetter, Türklingel) nicht
       überdecken, die im selben Elternkontext liegen. */
    isolation: isolate;
    background-color: #252528;
    border-radius: 4px;
    overflow: hidden;
  }

  .headRow, .awayRow, .allDayRow {
    display: grid;
    grid-template-columns: ${Fi};
    flex: none;
  }

  .rowLabel {
    font-size: 9px;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: #6e6e78;
    align-self: center;
    text-align: right;
    padding: 4px 6px;
    line-height: 1.2;
  }

  .headRow {
    border-bottom: solid 1px #3a3a40;

    .caption {
      text-align: center;
      padding: 7px 4px;
      border-left: solid 1px #2f2f35;
      min-width: 0;

      &:first-child { border-left: 0; }

      .weekday {
        font-size: 11px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        color: #6e6e78;
      }

      .dayNumber {
        font-size: 22px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        line-height: 1.2;
      }
    }

    .caption.today {
      background-color: #33292c;
      box-shadow: inset 0 -3px 0 #f85a5a;

      .weekday { color: #f85a5a; }

      .dayNumber {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 34px;
        height: 34px;
        border-radius: 50%;
        background-color: #f85a5a;
        color: #1c1c1c;
        font-weight: 700;
      }
    }
  }

  /* Abwesenheiten stehen über allem: Für die Kinder ist das die wichtigste
     Information des Tages. Die Zeile entfällt, wenn niemand unterwegs ist. */
  .awayRow {
    background-color: #201d1e;
    border-bottom: solid 1px #3a3a40;

    .awayTrack {
      grid-column: 2 / -1;
      position: relative;
      padding: 4px 0;
    }

    .awayLane {
      position: relative;
      height: 26px;

      & + .awayLane { margin-top: 3px; }
    }

    .awayBar {
      position: absolute;
      height: 26px;
      border-radius: 13px;
      background-color: ${X.tile};
      border: solid 1px ${X.color};
      color: ${X.text};
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 0 11px;
      font-size: 13px;
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      cursor: pointer;
      touch-action: manipulation;

      &:active { filter: brightness(1.25); }

      &:focus-visible {
        outline: solid 2px #f2f2f4;
        outline-offset: -2px;
      }

      .awayIcon { font-family: ${Ii}; }

      .awayLabel {
        overflow: hidden;
        text-overflow: ellipsis;
      }
    }
  }

  .allDayRow {
    background-color: #212126;
    border-bottom: solid 1px #3a3a40;

    .allDayCell {
      border-left: solid 1px #2f2f35;
      padding: 4px;
      min-height: 30px;
      display: flex;
      flex-direction: column;
      gap: 3px;
      min-width: 0;
    }

    .allDayCell.today { background-color: #33292c; }
    .allDayCell.weekend { background-color: #232326; }
  }

  .chip {
    font-size: 12.5px;
    padding: 4px 7px;
    border-radius: 5px;
    background-color: #3a3a44;
    border-left: solid 4px #5a5a62;
    display: flex;
    align-items: center;
    gap: 5px;
    overflow: hidden;
    cursor: pointer;
    touch-action: manipulation;

    &:active { filter: brightness(1.25); }

    &:focus-visible {
      outline: solid 2px #f2f2f4;
      outline-offset: -2px;
    }

    .chipLabel {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      min-width: 0;
    }

    .chipIcon {
      flex: none;
      font-size: 13px;
      font-family: ${Ii};
    }

    .wasteDot {
      width: 11px;
      height: 11px;
      border-radius: 50%;
      flex: none;
      border: solid 1px rgba(0, 0, 0, 0.4);
    }
  }

  .scrollBody {
    position: relative;
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    overflow-x: hidden;

    @media (prefers-reduced-motion: no-preference) {
      scroll-behavior: smooth;
    }
  }

  .timeGrid {
    display: grid;
    grid-template-columns: ${Fi};
    position: relative;
  }

  .axis {
    position: relative;

    .hourLabel {
      position: absolute;
      top: -7px;
      right: 7px;
      font-size: 11px;
      color: #6e6e78;
      font-variant-numeric: tabular-nums;
    }
  }

  .hourLine {
    height: ${62}px;
    border-top: solid 1px #2f2f35;
  }

  .axis .hourLine { border-top: 0; }

  .dayColumn {
    position: relative;
    border-left: solid 1px #2f2f35;
    min-width: 0;
  }

  .dayColumn.weekend { background-color: #232326; }
  .dayColumn.today { background-color: #33292c; }

  .event {
    position: absolute;
    border-radius: 7px;
    padding: 5px 8px;
    overflow: hidden;
    background-color: #3a3a44;
    border-left: solid 5px #5a5a62;
    font-size: 13.5px;
    line-height: 1.28;
    box-shadow: -1px 0 0 rgba(0, 0, 0, 0.35);
    cursor: pointer;
    /* Der Browser soll die Geste nicht als Doppeltipp-Zoom deuten. */
    touch-action: manipulation;

    &:active { filter: brightness(1.25); }

    &:focus-visible {
      outline: solid 2px #f2f2f4;
      outline-offset: -2px;
    }

    .eventTitle {
      font-weight: 600;
      overflow: hidden;
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
    }

    .eventTime {
      font-size: 11.5px;
      color: #ffffffb0;
      font-variant-numeric: tabular-nums;
      margin-top: 1px;
    }

    .eventIcon {
      margin-right: 3px;
      font-family: ${Ii};
    }
  }

  .nowLine {
    position: absolute;
    left: 56px;
    right: 0;
    height: 0;
    border-top: solid 2px #f85a5a;
    z-index: 20;
    pointer-events: none;

    &::before {
      content: '';
      position: absolute;
      left: -5px;
      top: -5px;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background-color: #f85a5a;
    }
  }

  .loading {
    height: 100%;
    width: 100%;
    display: flex;
    align-items: center;
    background-color: #2f2f2f;
    justify-content: center;
  }

  @media only screen and (max-width: 1200px) {
    .headRow .caption .dayNumber { font-size: 18px; }
    .event { font-size: 12px; }
    .chip { font-size: 11px; }
  }
`,Ri=e=>Z(e).away!==null,zi=()=>{let[e,t]=F.useState(void 0),[n,r]=Or(e),{nextWeek:i,previousWeek:a,startWeekWithToday:o}=jr(t);F.useEffect(()=>{e===void 0&&o()},[]);let s=Nr({onSwipedLeft:()=>i(),onSwipedRight:()=>a()}),[c,l]=F.useState(!1),[u,d]=F.useState(null),f=F.useCallback(()=>d(null),[]),p=dr($e,`calendar-now`),m=(0,F.useMemo)(()=>M.now(),[p]),h=(0,F.useMemo)(()=>n.slice(0,7),[n]),g=(0,F.useMemo)(()=>h.some(e=>Ni(e.date)),[h]),_=(0,F.useMemo)(()=>g?Xr(m):null,[g,m]),{ref:v}=Pr(_),y=(0,F.useMemo)(()=>Yr(h,Ri),[h]),b=(0,F.useMemo)(()=>h.map(e=>Kr(e.events)),[h]);return(0,L.jsxs)(Li,{...s,children:[(0,L.jsx)(K,{label:`Header`,children:(0,L.jsx)(cr,{nextWeek:i,previousWeek:a,startWeekWithToday:o,onOpenMonth:()=>l(!0)})}),(0,L.jsxs)(`div`,{className:`weekGrid`,children:[(0,L.jsxs)(`div`,{className:`headRow`,children:[(0,L.jsx)(`div`,{}),h.map((e,t)=>(0,L.jsxs)(`div`,{className:N(`caption`,{weekend:Mi(e.date),today:Ni(e.date)}),children:[(0,L.jsx)(`div`,{className:`weekday`,children:e.date.toLocaleString({weekday:`short`})}),(0,L.jsx)(`div`,{className:`dayNumber`,children:Ni(e.date)?e.date.day:e.date.toLocaleString({day:`numeric`,month:`numeric`})})]},t))]}),y.length>0&&(0,L.jsxs)(`div`,{className:`awayRow`,children:[(0,L.jsxs)(`div`,{className:`rowLabel`,children:[`außer`,(0,L.jsx)(`br`,{}),`Haus`]}),(0,L.jsx)(`div`,{className:`awayTrack`,children:y.map(({event:e,startIndex:t,span:n},r)=>{let{title:i}=Z(e);return(0,L.jsx)(`div`,{className:`awayLane`,children:(0,L.jsxs)(`div`,{className:`awayBar`,role:`button`,tabIndex:0,onClick:()=>d({event:e,day:h[t]?.date}),onKeyDown:n=>{(n.key===`Enter`||n.key===` `)&&(n.preventDefault(),d({event:e,day:h[t]?.date}))},style:{left:`${t/7*100}%`,width:`calc(${n/7*100}% - 6px)`,marginLeft:`3px`},children:[(0,L.jsx)(`span`,{className:`awayIcon`,children:`✈️`}),(0,L.jsx)(`span`,{className:`awayLabel`,children:i}),n>1&&(0,L.jsxs)(`span`,{children:[`· `,n,` Tage`]})]})},r)})})]}),(0,L.jsxs)(`div`,{className:`allDayRow`,children:[(0,L.jsxs)(`div`,{className:`rowLabel`,children:[`ganz`,(0,L.jsx)(`br`,{}),`tags`]}),h.map((e,t)=>(0,L.jsx)(`div`,{className:N(`allDayCell`,{weekend:Mi(e.date),today:Ni(e.date)}),children:e.allDay.filter(e=>!Ri(e)).map((t,n)=>{let{title:r,icon:i,primary:a,wasteColor:o}=Z(t);return(0,L.jsxs)(`div`,{className:`chip`,role:`button`,tabIndex:0,onClick:()=>d({event:t,day:e.date}),onKeyDown:n=>{(n.key===`Enter`||n.key===` `)&&(n.preventDefault(),d({event:t,day:e.date}))},style:{borderLeftColor:Y[a].color},children:[o?(0,L.jsx)(`span`,{className:`wasteDot`,style:{backgroundColor:o}}):i&&(0,L.jsx)(`span`,{className:`chipIcon`,children:i}),(0,L.jsx)(`span`,{className:`chipLabel`,children:r})]},n)})},t))]}),(0,L.jsxs)(`div`,{className:`scrollBody`,ref:v,children:[(0,L.jsxs)(`div`,{className:`timeGrid`,children:[(0,L.jsx)(`div`,{className:`axis`,style:{height:Gr()},children:Pi.map(e=>(0,L.jsx)(`div`,{className:`hourLine`,children:(0,L.jsxs)(`span`,{className:`hourLabel`,children:[String(e).padStart(2,`0`),`:00`]})},e))}),h.map((e,t)=>(0,L.jsxs)(`div`,{className:N(`dayColumn`,{weekend:Mi(e.date),today:Ni(e.date)}),style:{height:Gr()},children:[Pi.map(e=>(0,L.jsx)(`div`,{className:`hourLine`},e)),b[t]?.map(({event:t,top:n,height:r,lane:i,lanes:a},o)=>{let{title:s,icon:c,primary:l}=Z(t),u=Y[l],{left:f,width:p}=Jr(i,a);return(0,L.jsxs)(`div`,{className:`event`,role:`button`,tabIndex:0,onClick:()=>d({event:t,day:e.date}),onKeyDown:n=>{(n.key===`Enter`||n.key===` `)&&(n.preventDefault(),d({event:t,day:e.date}))},style:{top:n,height:r,left:f,width:p,zIndex:10+i,backgroundColor:u.tile,borderLeftColor:u.color},children:[(0,L.jsxs)(`div`,{className:`eventTitle`,children:[c&&(0,L.jsx)(`span`,{className:`eventIcon`,children:c}),s]}),(0,L.jsxs)(`div`,{className:`eventTime`,children:[ji(t.start.dateTime),` – `,ji(t.end.dateTime)]})]},o)})]},t))]}),_!==null&&(0,L.jsx)(`div`,{className:`nowLine`,style:{top:_}})]})]}),n.length===0&&(0,L.jsx)(`div`,{className:`loading`,children:r===!1?(0,L.jsx)(pe,{visible:!0,height:`80`,width:`80`,color:`#c1c1c1`,radius:`9`,ariaLabel:`three-dots-loading`,wrapperStyle:{},wrapperClass:``}):(0,L.jsxs)(`div`,{style:{padding:`1rem`,color:`#f85a5a`,textAlign:`center`},children:[(0,L.jsx)(`h3`,{children:`Fehler beim Laden der Kalenderdaten`}),(0,L.jsx)(`div`,{children:r instanceof Error?r.message:String(r)})]})}),r!==!1&&n.length>0&&(0,L.jsx)(`div`,{style:{padding:`1rem`,color:`#f85a5a`,textAlign:`center`,marginTop:`1rem`},children:(0,L.jsxs)(`div`,{children:[`Warnung: `,r instanceof Error?r.message:String(r)]})}),u&&(0,L.jsx)(K,{label:`Termindetails`,children:(0,L.jsx)(oi,{event:u.event,day:u.day,onClose:f})}),(0,L.jsx)(K,{label:`Monatsübersicht`,children:(0,L.jsx)(Oi,{visible:c,onClose:()=>l(!1)})})]})},Bi={"clear-day":{icon:m,label:`Klar`,color:`#eeeef5`},"clear-night":{icon:a,label:`Klar`,color:`#eeeef5`},rain:{icon:y,label:`Regen`,color:`#80a5d6`},snow:{icon:s,label:`Schnee`,color:`#8c82ce`},sleet:{icon:o,label:`Graupel`,color:`#aba4db`},wind:{icon:h,label:`Stürmisch`,color:`#9fb6d6`},fog:{icon:_,label:`Neblig`,color:`#d5dae2`},cloudy:{icon:u,label:`Bewölkt`,color:`#b6bfcb`},"partly-cloudy-day":{icon:r,label:`Teils bewölkt`,color:`#d5dae2`},"partly-cloudy-night":{icon:d,label:`Teils bewölkt`,color:`#d5dae2`}},Vi=e=>{let[t,n]=F.useState([]),[r,i]=F.useState(!1),a=dr(6e5,`Weather`),o=V(),s=o.ENABLE_WEATHER||!1,c=o.WEATHER_LATITUDE,l=o.WEATHER_LONGITUDE,u=s&&c&&l,d=()=>`.${`/forecast/${c},${l}?units=si&exclude=minutely`}`;return F.useEffect(()=>{if(!u){e&&e(!1);return}let t=!0,r=new AbortController;return e&&e(!0),P(d(),{signal:r.signal}).then(e=>{t&&(n(e.data),i(!1))}).catch(e=>{t&&!r.signal.aborted&&i(Tt(e))}).finally(()=>{t&&e&&e(!1)}),()=>{t=!1,r.abort()}},[a,e,u,s,c,l]),[t,r]},Hi=v(p),Ui=E.div`

  cursor: pointer;

  .headline {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    height: 100px;

    @media only screen and (max-width: 1200px) {
      height: auto;
     
      h2 {
        font-size: 42px;
      }
    }

    h2 {
      margin: 0;
      padding: 0;
      font-size: 50px;
      
      span {
        font-size: 36px;
        margin-left: 1rem;
      }
    }
  }

  .values {
    margin-top: 2rem;
    line-height: 1.5rem;

    span {
      font-weight: 100;
      color: #a1a0a0;
    }

    .table {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
    }
  }

  .forecast {
    display: flex;
    color: #a1a0a0;
    margin-top: 1.5rem;
    background-color: #2d2d2d;
    border-radius: 4px;
    padding: 12px 0;
    font-size: .85rem;

    > div {
      display: flex;
      align-items: center;
      flex-direction: column;
      width: 25%;

      > * + * {
        margin-top: .25rem;
      }
    }

    strong, svg {
      color: #ffffff;
      font-size: 1rem;
    }
  }

  @media only screen and (max-width: 1200px) {
    .forecast {
      display: none;
    }
    
    /* Keep forecast visible in overlay */
    .full-weather .forecast {
      display: flex;
    }
  }
  
  .detail-header {
    display: flex;
    justify-content: space-between;
    
    > div:nth-child(1) {
      flex-grow: 1;
    }
    
    .headline {
      justify-content: flex-start;
    }
  }
  
  .info {
    margin-top: .5rem;
    font-size: .8rem;
  }
`,Wi=(0,F.memo)(({data:e,daily:t=!1})=>(0,L.jsxs)(`div`,{children:[(0,L.jsxs)(`div`,{children:[!t&&M.fromSeconds(e.time).toLocaleString(M.TIME_24_SIMPLE),t&&M.fromSeconds(e.time).setLocale(`de`).toFormat(`ccc, d.M`)]}),(0,L.jsx)(`div`,{children:(0,L.jsx)(Ki,{icon:e.icon})}),(0,L.jsx)(`div`,{children:(0,L.jsxs)(`strong`,{children:[!t&&(0,L.jsxs)(L.Fragment,{children:[Math.round(e.temperature),`°`]}),t&&(0,L.jsxs)(L.Fragment,{children:[Math.round(e.temperatureHigh),`° / `,Math.round(e.temperatureLow),`°`]})]})}),(0,L.jsxs)(`div`,{children:[Math.round(e.precipProbability*100),` %`]}),(0,L.jsxs)(`div`,{children:[(e.precipIntensity*100).toFixed(1),` mm`]})]})),Gi=e=>!e||!e.hourly||!e.hourly.data?[]:e.hourly.data.slice(0,24).map(e=>({color:Bi[e.icon]?.color||`#ffffff`,text:Bi[e.icon]?.label||``,annotation:`${Math.round(e.temperature)}°`,time:e.time})),Ki=({icon:e})=>{let t=Bi[e];return(0,L.jsx)(t.icon,{size:60,color:`#ffffff`})},qi=(0,F.memo)(()=>{let e=V().ENABLE_WEATHER||!1,[t,n]=Vi(),[r,i]=F.useState(!1),a=kr(`w`),o=F.useRef(),s=(0,F.useCallback)(()=>i(e=>!e),[]),c=(0,F.useCallback)(()=>i(!0),[]),l=(0,F.useMemo)(()=>Gi(t),[t]),u=(0,F.useMemo)(()=>[3,6,9,12],[]),d=(0,F.useMemo)(()=>[1,2,3,4,5,6,7],[]);return F.useEffect(()=>{if(!r||!o.current||!t||!t.hourly||l.length===0)return;let e={timezone:`Europe/Berlin`},n=document.createElement(`div`);return o.current.textContent=``,o.current.appendChild(n),be(n,l,e),()=>{o.current&&(o.current.textContent=``)}},[r,l]),F.useEffect(()=>{a&&s()},[a]),e?!t||!(`currently`in t)||!(`daily`in t)||!(`hourly`in t)?n===!1?``:(0,L.jsx)(Ui,{children:(0,L.jsxs)(`div`,{style:{padding:`1rem`,color:`#f85a5a`,textAlign:`center`},children:[(0,L.jsx)(`h3`,{children:`Fehler beim Laden der Wetterdaten`}),(0,L.jsx)(`div`,{children:n instanceof Error?n.message:String(n)})]})}):(0,L.jsxs)(Ui,{children:[(0,L.jsxs)(`div`,{onClick:c,children:[(0,L.jsxs)(`div`,{className:`headline`,children:[(0,L.jsx)(Ki,{icon:t.currently.icon}),(0,L.jsxs)(`h2`,{children:[Math.round(t.currently.temperature),`°`]})]}),(0,L.jsx)(`div`,{className:`forecast`,children:u.map((e,n)=>(0,L.jsx)(Wi,{data:t.hourly.data[e]},n))})]}),(0,L.jsx)(R,{visible:r,onClick:s,children:(0,L.jsxs)(`div`,{className:`full-weather`,children:[n!==!1&&(0,L.jsxs)(`div`,{style:{padding:`1rem`,color:`#f85a5a`,textAlign:`center`,marginBottom:`1rem`},children:[(0,L.jsx)(`h3`,{children:`Fehler!`}),(0,L.jsx)(`div`,{children:n instanceof Error?n.message:String(n)})]}),(0,L.jsxs)(`div`,{className:`detail-header`,children:[(0,L.jsx)(`div`,{children:(0,L.jsxs)(`div`,{className:`headline`,children:[(0,L.jsx)(Ki,{icon:t.daily.data[0].icon}),(0,L.jsxs)(`h2`,{children:[Math.round(t.daily.data[0].temperatureHigh),`° /`,(0,L.jsxs)(`span`,{children:[Math.round(t.daily.data[0].temperatureLow),`°`]})]})]})}),(0,L.jsx)(`h3`,{children:Bi[t.daily.data[0].icon].label})]}),(0,L.jsx)(`div`,{className:`values`,children:(0,L.jsxs)(`div`,{className:`table`,children:[(0,L.jsxs)(`div`,{children:[(0,L.jsx)(`span`,{children:`Gefühlt:`}),` `,Math.round(t.daily.data[0].apparentTemperatureHigh),`° C`]}),(0,L.jsxs)(`div`,{children:[(0,L.jsx)(`span`,{children:`Luftfeuchtigkeit:`}),` `,Math.round(t.daily.data[0].humidity*100),` %`]}),(0,L.jsxs)(`div`,{children:[(0,L.jsx)(`span`,{children:`Wind:`}),` `,Math.round(t.daily.data[0].windSpeed),` km/h`]}),(0,L.jsxs)(`div`,{children:[(0,L.jsx)(`span`,{children:`Bewölkung:`}),` `,Math.round(t.daily.data[0].cloudCover*100),` %`]}),(0,L.jsxs)(`div`,{children:[(0,L.jsx)(`span`,{children:`Regen:`}),` `,Math.round(t.daily.data[0].precipProbability*100),` %`]}),(0,L.jsxs)(`div`,{children:[(0,L.jsx)(`span`,{children:`UV Index:`}),` `,t.daily.data[0].uvIndex]}),(0,L.jsxs)(`div`,{children:[(0,L.jsx)(`span`,{children:`Luftdruck:`}),` `,Math.round(t.daily.data[0].pressure)]})]})}),(0,L.jsx)(`h3`,{children:`Die nächsten 24 Stunden`}),(0,L.jsx)(`div`,{ref:o}),(0,L.jsx)(`h3`,{children:`Die nächste Woche`}),(0,L.jsx)(`div`,{className:`forecast`,children:d.map((e,n)=>(0,L.jsx)(Wi,{data:t.daily.data[e],daily:!0},n))}),(0,L.jsxs)(`div`,{className:`info`,children:[`Aktualisiert `,(0,L.jsx)(g,{date:M.fromSeconds(t.currently.time).toJSDate(),formatter:Hi})]})]})})]}):null}),Ji={name:`AK Wandsbek`,city:`Hamburg`,id:`Master:62016`,type:`STATION`,coordinate:{x:10.091341,y:53.568702}},Yi={departureList:`departureList`,checkName:`checkName`},Xi=async(e,t,n,r)=>{let i={Accept:`application/json`,"Content-Type":`application/json;charset=UTF-8`},a=r.HASS_ACCESS_TOKEN||``;a&&a.trim()!==``&&a!==`undefined`&&a!==`null`&&(i.Authorization=`Bearer ${a}`);let o=U(`/gti/public/${e}`,r);return P({method:`post`,url:o,data:t,signal:n,headers:i})},Zi=(e,t)=>e.realtimeOffset-t.realtimeOffset,Qi=e=>{let t=(e?.departures??[]).map(e=>({line:e.line.name,direction:e.line.direction,timeOffset:e.timeOffset,delay:e.delay?e.delay:`0`,directionId:e.directionId,realtimeOffset:e.timeOffset+(e.delay?e.delay:0)/60}));return{from:t.filter(e=>e.directionId===1).slice(0,3).sort(Zi),to:t.filter(e=>e.directionId===6).slice(0,3).sort(Zi)}},$i=e=>{let t=V(),n=t.ENABLE_HVV||!1,[r,i]=F.useState([]),[a,o]=F.useState(!1),s=dr(6e4),c=n;return F.useEffect(()=>{if(!c)return;if(!(e in Yi)){B.warn(e,`not supported by HVV connector`);return}let n=!0,r=new AbortController,a={version:51};switch(e){case Yi.checkName:a={...a,theName:{name:`AK Wandsbek`,type:`STATION`},maxList:1};break;case Yi.departureList:let e=M.now();a={...a,station:Ji,time:{date:e.toFormat(`dd.MM.yyyy`),time:e.toFormat(`HH:mm`)},maxList:20,maxTimeOffset:200,useRealtime:!0};break;default:a=void 0}return Xi(e,a,r.signal,t).then(t=>{n&&(e===Yi.departureList?i(Qi(t.data)):i(t.data),o(!1))}).catch(e=>{n&&!r.signal.aborted&&o(Tt(e))}),()=>{n=!1,r.abort()}},[e,s,c,n]),[r,a]},ea=E.div`
  margin-top: 2rem;

  h3 {
    margin: 1rem 0 .5rem 0;
    padding: 0;
    font-size: 1rem;
    color: #a1a0a0;
  }

  .departure {
    display: flex;
    align-items: flex-start;
    
    img {
      margin-top: 3px;
    }

    > *:nth-child(1) {
      height: 14px;
      width: 50px;
      align-items: center;
    }

    > *:nth-child(2) {
      flex-grow: 2;
    }

    > *:nth-child(3) {
      flex-grow: 1;
      text-align: right;

      span {
        color: #17e146;

        &.error {
          color: #ea0000;
        }
        
        &.invisible {
          opacity: 0;
        }
      }
    }
  }
`,ta=(0,F.memo)(({line:e,direction:t,realtimeOffset:n})=>(0,L.jsxs)(`div`,{className:`departure`,children:[(0,L.jsx)(`div`,{children:(0,L.jsx)(`img`,{src:`https://cloud.geofox.de/icon/linename?name=${e}&outlined=true&fileFormat=SVG&height=14&appearance=COLOURED`,alt:`Linie ${e}`})}),(0,L.jsx)(`div`,{children:n===0?`Jetzt`:(0,L.jsxs)(L.Fragment,{children:[`in `,n,` '`]})})]})),na=(0,F.memo)(()=>{let e=V().ENABLE_HVV||!1,[t,n]=$i(Yi.departureList);return e?(0,L.jsx)(ea,{children:n===!1?(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(`h3`,{children:`→\xA0Wandsbek`}),t.to?.map((e,t)=>(0,L.jsx)(ta,{line:e.line,direction:e.direction,realtimeOffset:e.realtimeOffset},t)),(0,L.jsx)(`h3`,{children:`→\xA0Stadtauswärts`}),t.from?.map((e,t)=>(0,L.jsx)(ta,{line:e.line,direction:e.direction,realtimeOffset:e.realtimeOffset},t))]}):(0,L.jsxs)(`div`,{style:{padding:`1rem`,color:`#f85a5a`,textAlign:`center`},children:[(0,L.jsx)(`h3`,{children:`Fehler!`}),(0,L.jsx)(`div`,{children:n instanceof Error?n.message:String(n)})]})}):null}),ra=()=>{let e=V(),t=e.ENABLE_EV||!1,n=e.ENTITY_PRECLIMATE_STATUS||``,r=e.ENTITY_CHARGING_STATE||``,i=e.ENTITY_STATE_OF_CHARGE||``,a=t&&(n||r||i),[o,s,c]=zt({entityId:n,enabled:a&&!!n,config:e,initialState:`off`}),{error:l}=Yt({entityId:n,enabled:a&&!!n,onStateUpdate:c,logPrefix:`EV preclimate`,wsOptions:{checkBackendConnection:!1,reconnectStrategy:`exponential`,maxReconnectAttempts:5,reconnectDelay:1e3}}),[u,d,f]=zt({entityId:r,enabled:a&&!!r,config:e,initialState:`off`}),{error:p}=Yt({entityId:r,enabled:a&&!!r,onStateUpdate:f,logPrefix:`EV charging`,wsOptions:{checkBackendConnection:!1,reconnectStrategy:`exponential`,maxReconnectAttempts:5,reconnectDelay:1e3}}),[m,h,g]=zt({entityId:i,enabled:a&&!!i,config:e,initialState:`0`}),{error:_}=Yt({entityId:i,enabled:a&&!!i,onStateUpdate:g,logPrefix:`EV SoC`,wsOptions:{checkBackendConnection:!1,reconnectStrategy:`exponential`,maxReconnectAttempts:5,reconnectDelay:1e3}});return[F.useMemo(()=>({preclimateStatus:o===`on`,chargingState:u===`on`,stateOfCharge:parseFloat(m)||0}),[o,u,m]),s||l||d||p||h||_||!1]},ia=e=>{let t=e?.ENTITY_PRECLIMATE_START||``;t&&P.post(U(`/api/services/button/press`,e),{entity_id:t}).catch(e=>{B.error(`Failed to start preclimate:`,e)})},aa=e=>{let t=e?.ENTITY_PRECLIMATE_STOP||``;t&&P.post(U(`/api/services/button/press`,e),{entity_id:t}).catch(e=>{B.error(`Failed to stop preclimate:`,e)})},oa=({preclimateStatus:e,error:t,onStart:n,onStop:r})=>{let[i,a]=(0,F.useState)(!1),[o,s]=(0,F.useState)(null),[c,l]=(0,F.useState)(!1),[u,d]=(0,F.useState)(!1),[f,p]=(0,F.useState)(0),m=(0,F.useRef)(null),h=(0,F.useRef)(null),g=(0,F.useRef)(e),_=(0,F.useRef)(null);return(0,F.useEffect)(()=>{g.current!==e&&(i&&_.current!==null&&e===(o===`start`)&&(p(o===`start`?360:0),d(!0),setTimeout(()=>{a(!1),s(null),d(!1),p(0),_.current=null,l(!1)},300),m.current&&=(clearTimeout(m.current),null)),g.current=e)},[e,i,o]),(0,F.useEffect)(()=>{if(!i||u){h.current&&=(cancelAnimationFrame(h.current),null);return}let e=_.current||Date.now(),t=o===`stop`,n=()=>{let r=Date.now()-e,i=Math.min(r/Ye,1);p(t?360*(1-i):360*i),i<1&&!u&&(h.current=requestAnimationFrame(n))};return h.current=requestAnimationFrame(n),()=>{h.current&&=(cancelAnimationFrame(h.current),null)}},[i,u,o]),(0,F.useEffect)(()=>()=>{m.current&&clearTimeout(m.current),h.current&&cancelAnimationFrame(h.current)},[]),{isAnimating:i,animationDirection:o,shouldShake:c,isComplete:u,progressAngle:f,handleToggle:(0,F.useCallback)(()=>{if(t!==!1||i)return;let o=!e,c=o?`start`:`stop`;a(!0),s(c),d(!1),l(!1),p(0),_.current=Date.now(),g.current=e,o?n():r(),m.current=setTimeout(()=>{l(!0),setTimeout(()=>{a(!1),s(null),d(!1),p(0),l(!1),_.current=null},500)},Xe)},[e,t,i,n,r])}},sa=new Set([`0`,`off`,`false`,`lock`,`locked`]),ca=new Set([`unknown`,`unavailable`,``,`none`]),la=e=>{if(e==null||e===``)return null;let t=typeof e==`number`?e:parseFloat(e);return Number.isFinite(t)?t:null},ua=e=>{let t=Date.parse(e?.last_updated||e?.last_changed||``);return Number.isNaN(t)?null:t},da=e=>{let t=String(e??``).trim().toLowerCase();return ca.has(t)?null:!sa.has(t)},fa=(e,t)=>!Array.isArray(e)||!t?[]:e.find(e=>Array.isArray(e)&&e[0]?.entity_id===t)||[],pa=e=>{let t=[];return(e||[]).forEach(e=>{let n=ua(e),r=la(e?.attributes?.latitude),i=la(e?.attributes?.longitude);if(n===null||r===null||i===null)return;let a=t[t.length-1];a&&a.lat===r&&a.lon===i||t.push({time:n,lat:r,lon:i})}),t.sort((e,t)=>e.time-t.time)},ma=e=>(e||[]).map(e=>({time:ua(e),value:la(e?.state)})).filter(e=>e.time!==null&&e.value!==null).sort((e,t)=>e.time-t.time),ha=e=>{let t=[],n=null;return(e||[]).map(e=>({time:ua(e),on:da(e?.state)})).filter(e=>e.time!==null&&e.on!==null).sort((e,t)=>e.time-t.time).forEach(e=>{e.on&&n===null?n=e.time:!e.on&&n!==null&&(t.push({start:n,end:e.time}),n=null)}),n!==null&&t.push({start:n,end:null}),t},ga=(e,t)=>{let n=[],r=null;return e.forEach((e,t)=>{t!==0&&(r&&e.time-r.end>3e5&&(n.push(r),r=null),r?r.end=e.time:r={start:e.time-1,end:e.time})}),r&&n.push(t-r.end<=3e5?{...r,end:null}:r),n},_a=e=>{let t=[];return e.forEach(e=>{let n=t[t.length-1];n&&n.end!==null&&e.start-n.end<3e5?n.end=e.end:t.push({...e})}),t},va=(e,t,n)=>{if(!e||e.length===0)return null;let r=null;e.forEach(e=>{e.time<=t&&(r=e.value)});let i=e.filter(e=>e.time>t&&e.time<=n);if(i.length===0)return null;r===null&&(r=i[0].value);let a=0;return i.forEach(e=>{a+=e.value>=r?e.value-r:e.value,r=e.value}),Math.round(a*10)/10},ya=e=>{let t=0;for(let n=1;n<e.length;n+=1)t+=Nn({lat:e[n-1][0],lon:e[n-1][1]},{lat:e[n][0],lon:e[n][1]})||0;return Math.round(t*10)/10},ba=({trackerRows:e,ignitionRows:t,distanceRows:n,now:r=Date.now()})=>{let i=pa(e),a=ma(n),o=_a((t||[]).some(e=>da(e?.state)!==null)?ha(t):ga(i,r)),s=[];return o.forEach(e=>{let t=e.end===null,n=t?r:e.end,o=n+(t?0:ct),c=null;i.forEach(t=>{t.time<=e.start&&(c=t)});let l=i.filter(t=>t.time>e.start&&t.time<=o),u=[...c?[c]:[],...l].map(e=>[e.lat,e.lon]),d=va(a,e.start,o),f=ya(u),p=d===null?f:d;(l.length===0||Math.max(p,f)<.1)&&(!t||n-e.start>18e4)||s.push({id:String(e.start),start:e.start,end:t?null:e.end,ongoing:t,durationSeconds:Math.max(0,Math.round((n-e.start)/1e3)),points:u,distanceKm:p,distanceExact:d!==null})}),s.reverse()},xa=(e,t,n,r,i=Date.now())=>[...e||[],{entity_id:t,state:n,attributes:r||{},last_updated:new Date(i).toISOString()}],Sa=[`So`,`Mo`,`Di`,`Mi`,`Do`,`Fr`,`Sa`],Ca=e=>String(e).padStart(2,`0`),wa=e=>{let t=new Date(e);return`${Ca(t.getHours())}:${Ca(t.getMinutes())}`},Ta=e=>{let t=new Date(e);return`${t.getFullYear()}-${t.getMonth()}-${t.getDate()}`},Ea=(e,t=Date.now())=>{if(Ta(e)===Ta(t))return`Heute`;if(Ta(e)===Ta(t-864e5))return`Gestern`;let n=new Date(e);return`${Sa[n.getDay()]} ${Ca(n.getDate())}.${Ca(n.getMonth()+1)}.`},Da=e=>e.ongoing?`seit ${wa(e.start)}`:`${wa(e.start)} – ${wa(e.end)}`,Oa=e=>{let t=Math.max(1,Math.round(e/60));return t<60?`${t} Min.`:`${Math.floor(t/60)} Std. ${Ca(t%60)} Min.`},ka=e=>{let t=`${e.distanceKm.toFixed(1).replace(`.`,`,`)} km`;return e.distanceExact?t:`ca. ${t}`},Aa=(e=typeof window<`u`?window.location.search:``)=>{let t=new URLSearchParams(e).get(`carTripsMock`);return t===null?0:t===`2`?2:1},Q={tracker:`device_tracker.mock_car`,ignition:`sensor.mock_car_ignition`,distance:`sensor.mock_car_distance`},ja=[[[0,0],[.004,.006],[.009,.013],[.015,.018],[.021,.02],[.026,.027]],[[.026,.027],[.02,.031],[.012,.028],[.006,.017],[.002,.007],[0,0]],[[0,0],[-.005,-.008],[-.011,-.019],[-.013,-.031],[-.019,-.04]],[[-.019,-.04],[-.012,-.03],[-.008,-.016],[-.003,-.006],[0,0]]],Ma=(e,t=Date.now(),n=!1)=>{let r=[],i=[],a=[],o=e=>new Date(e).toISOString(),s=0,c=(t,n,c)=>{i.push({entity_id:Q.ignition,state:`4`,last_updated:o(n)}),t.forEach(([i,c],l)=>{let u=n+l*12e4;if(r.push({entity_id:Q.tracker,state:i===0&&c===0?`home`:`not_home`,attributes:{latitude:e.lat+i,longitude:e.lon+c},last_updated:o(u)}),l>0){let[n,r]=t[l-1];s+=(Nn({lat:e.lat+n,lon:e.lon+r},{lat:e.lat+i,lon:e.lon+c})||0)*1.12}a.push({entity_id:Q.distance,state:s.toFixed(1),last_updated:o(u)})}),c||i.push({entity_id:Q.ignition,state:`0`,last_updated:o(n+(t.length-1)*12e4+2e4)})};return r.push({entity_id:Q.tracker,state:`home`,attributes:{latitude:e.lat,longitude:e.lon},last_updated:o(t-288e6)}),c(ja[0],t-1872e5),c(ja[1],t-18e7),c(ja[2],t-972e5),c(ja[3],t-9e7),c(ja[0],t-18e6),c(ja[1],t-108e5),n&&c(ja[2].slice(0,4),t-42e4,!0),{trackerRows:r,ignitionRows:i,distanceRows:a}},Na={trackerRows:[],ignitionRows:[],distanceRows:[]},Pa=()=>{let e=V();return F.useMemo(()=>Aa()>0,[])||!!e.ENABLE_EV&&!!e.ENTITY_EV_DEVICE_TRACKER},Fa=({active:e})=>{let t=V(),n=F.useMemo(()=>Aa(),[]),r=n>0,i=r?Q.tracker:t.ENTITY_EV_DEVICE_TRACKER||``,a=r?Q.ignition:t.ENTITY_EV_IGNITION||``,o=r?Q.distance:t.ENTITY_EV_TRIP_DISTANCE||``,s=t.LIVETRACK_HOME_ZONE||`zone.home`,c=r||!!t.ENABLE_EV&&!!i,[l,u]=F.useState(Na),[d,f]=F.useState(Na),[p,m]=F.useState(null),[h,g]=F.useState(!1),[_,v]=F.useState(!1),[y,b]=F.useState(()=>Date.now());F.useEffect(()=>{if(!e)return;b(Date.now());let t=window.setInterval(()=>b(Date.now()),nt);return()=>window.clearInterval(t)},[e]),F.useEffect(()=>{if(!e||!c)return;if(r){u(Ma(J,Date.now(),n===2)),m({state:`zoning`,attributes:{latitude:J.lat,longitude:J.lon,radius:J.radius}});return}let s=new AbortController,l=Date.now(),d=U(`/api/history/period/${new Date(l-st).toISOString()}`,t),p=new Date(l).toISOString(),h=[a,o].filter(Boolean);return g(!0),v(!1),Promise.all([P(d,{params:{filter_entity_id:i,end_time:p},signal:s.signal}),h.length>0?P(d,{params:{filter_entity_id:h.join(`,`),end_time:p,minimal_response:``,no_attributes:``},signal:s.signal}):Promise.resolve({data:[]})]).then(([e,t])=>{u({trackerRows:fa(e.data,i),ignitionRows:fa(t.data,a),distanceRows:fa(t.data,o)});let n=e=>Date.parse(e.last_updated)>l;f(e=>({trackerRows:e.trackerRows.filter(n),ignitionRows:e.ignitionRows.filter(n),distanceRows:e.distanceRows.filter(n)})),g(!1)}).catch(e=>{s.signal.aborted||(B.warn(`car-trips: Historie nicht ladbar`,e?.message),v(!0),g(!1))}),()=>s.abort()},[e,c,r,n,i,a,o]);let x=F.useMemo(()=>r?[]:[s,i,a,o].filter(Boolean),[r,s,i,a,o]),S=F.useCallback((e,t,n)=>{if(e===s){m({state:t,attributes:n||{}});return}let r=e===i?`trackerRows`:e===a?`ignitionRows`:`distanceRows`;f(i=>({...i,[r]:xa(i[r],e,t,n)}))},[s,i,a]);return $t({entityIds:x,enabled:e&&c&&!r,onStateUpdate:S,logPrefix:`car-trips`}),{available:c,isMock:r,home:F.useMemo(()=>Un(p),[p]),trips:F.useMemo(()=>ba({trackerRows:[...l.trackerRows,...d.trackerRows],ignitionRows:[...l.ignitionRows,...d.ignitionRows],distanceRows:[...l.distanceRows,...d.distanceRows],now:y}),[l,d,y]),loading:h,error:_,now:y}},Ia=F.lazy(()=>x(()=>import(`./track-map-B-pyJ5Xo.js`),__vite__mapDeps([0,1,2,3,4,5]),import.meta.url)),La=`#29b6f6`,Ra=`#546e7a`,za=.1,Ba=E.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  h3 {
    margin: 0 0 4px 0;
    font-size: 1.4rem;
  }

  @media only screen and (max-width: 900px), (orientation: portrait) {
    flex-direction: row;
    align-items: stretch;

    h3 { display: none; }
    .trip { min-width: 190px; }
  }
`,Va=E.button`
  text-align: left;
  border: none;
  border-radius: 12px;
  border-left: solid 8px transparent;
  background: #2a2a2a;
  color: #ffffff;
  padding: 10px 14px;
  cursor: pointer;
  font: inherit;
  touch-action: manipulation;

  &.selected { border-left-color: ${La}; background: #34343c; }
  &:focus-visible { outline: solid 2px #ffffff; outline-offset: 2px; }

  .day {
    font-size: 1.1rem;
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .ongoing {
    font-size: .75rem;
    font-weight: 700;
    padding: 1px 8px;
    border-radius: 10px;
    background: #2e7d32;
  }

  .time, .facts {
    color: #c0bfbf;
    font-size: .95rem;
    margin-top: 2px;
  }
`,Ha=(e,t)=>{if(!t||!e)return!1;let n=Nn(t,{lat:e[0],lon:e[1]});return n!==null&&n<=Math.max(za,(t.radius||0)/1e3)},Ua=(e,t)=>{if(!e||e.points.length===0)return{persons:[],trails:{},waypoints:[]};let n=e.points[0],r=e.points[e.points.length-1],i=Ha(r,t),a={lat:r[0],lon:r[1]},o={id:`car`,name:e.ongoing?`Auto`:`Ziel`,color:La,iconPath:le,position:a,active:e.ongoing,stale:!1,dimmed:!1,hideMarker:!e.ongoing&&i,atHome:i,homeDistanceKm:t?Nn(t,a):null},s=e.points.length>1&&!Ha(n,t)?[{lat:n[0],lon:n[1],label:`Start`,color:Ra}]:[];return{persons:[o],trails:{car:{points:e.points}},waypoints:s}},Wa=()=>{let[e,t]=F.useState(!1),[n,r]=F.useState(null),{available:i,isMock:a,home:o,trips:s,loading:c,error:l,now:u}=Fa({active:e}),d=F.useCallback(()=>{r(null),t(!0)},[]),f=F.useCallback(()=>t(!1),[]),p=s.find(e=>e.id===n)||s[0]||null,m=p?`${p.id}|${p.points.length}|${p.ongoing}`:``,h=F.useMemo(()=>Ua(p,o),[m,o]);return i?(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)(`button`,{className:`ev-action trips-button`,onClick:d,"aria-label":`Fahrten auf der Karte`,children:[(0,L.jsx)(I,{path:T,size:`2rem`,color:`#ffffff`}),(0,L.jsx)(`span`,{children:`Fahrten`})]}),(0,L.jsx)(R,{visible:e,onClose:f,fullsize:!0,children:(0,L.jsxs)(Dn,{children:[(0,L.jsxs)(`div`,{className:`map`,children:[(0,L.jsx)(K,{compact:!0,label:`Karte`,children:(0,L.jsx)(F.Suspense,{fallback:null,children:(0,L.jsx)(Ia,{home:o,persons:h.persons,trails:h.trails,waypoints:h.waypoints,fitTrails:!0,fitKey:p?p.id:``})})}),a&&(0,L.jsx)(`div`,{className:`mock-badge`,children:`Testdaten`})]}),(0,L.jsx)(`div`,{className:`panel`,children:(0,L.jsxs)(Ba,{"data-testid":`car-trips-list`,children:[(0,L.jsx)(`h3`,{children:`Fahrten`}),l&&(0,L.jsx)(`div`,{className:`hint`,children:`Die Fahrten konnten nicht geladen werden.`}),!l&&c&&s.length===0&&(0,L.jsx)(`div`,{className:`hint`,children:`Fahrten werden geladen …`}),!l&&!c&&s.length===0&&(0,L.jsx)(`div`,{className:`hint`,children:`In den letzten 7 Tagen gab es keine Fahrten.`}),s.map(e=>(0,L.jsxs)(Va,{className:N(`trip`,{selected:p&&e.id===p.id}),onClick:()=>r(e.id),"aria-pressed":!!p&&e.id===p.id,children:[(0,L.jsxs)(`div`,{className:`day`,children:[Ea(e.start,u),e.ongoing&&(0,L.jsx)(`span`,{className:`ongoing`,children:`unterwegs`})]}),(0,L.jsx)(`div`,{className:`time`,children:Da(e)}),(0,L.jsxs)(`div`,{className:`facts`,children:[Oa(e.durationSeconds),` · `,ka(e)]})]},e.id))]})})]})})]}):null},Ga=E.div`
  padding-bottom: 12px;

  h2 {
    margin-top: 2rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.1rem;
  }

  &.disabled {
    cursor: default;

    .status {
      cursor: default;
      opacity: 0.6;
    }
  }

  .status {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    position: relative;

    span {
      margin-left: 1rem;
    }
  }

  .battery-info {
    display: flex;
    align-items: center;
    gap: 0.1rem;
  }

  .charge-percentage {
    font-size: 0.9rem;
    font-weight: 400;
    color: #a1a0a0;
  }

  /* Klima-Button und (falls eingerichtet) Fahrten-Button nebeneinander */
  .ev-actions {
    margin: 1rem 3px 0 3px;
    width: calc(100% - 6px);
    /* Raster statt Flexbox: die Spalten sind exakt gleich breit, unabhängig vom Innenabstand */
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: minmax(0, 1fr);
    gap: 9px;
  }

  .preclimate-button-wrapper {
    position: relative;
  }

  .preclimate-button,
  .ev-action {
    width: 100%;
    padding: 0.75rem 0.5rem;
    background-color: rgba(255, 255, 255, 0.1);
    border: none;
    border-radius: 8px;
    color: #ffffff;
    font-size: 0.85rem;
    cursor: pointer;
    transition: all 0.2s ease;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    position: relative;
    z-index: 1;

    &:hover:not(:disabled) {
      background-color: rgba(255, 255, 255, 0.2);
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    &.spinning svg {
      animation: spin 2s linear infinite;
    }

    &.shaking {
      animation: shake 0.5s ease-in-out;
    }

    @keyframes spin {
      from {
        transform: rotate(0deg);
      }
      to {
        transform: rotate(360deg);
      }
    }

    @keyframes shake {
      0%, 100% {
        transform: translateX(0);
      }
      10%, 30%, 50%, 70%, 90% {
        transform: translateX(-5px);
      }
      20%, 40%, 60%, 80% {
        transform: translateX(5px);
      }
    }
  }

  .progress-ring {
    position: absolute;
    top: -3px;
    left: -3px;
    right: -3px;
    bottom: -3px;
    border-radius: 8px;
    pointer-events: none;
    z-index: 0;
    overflow: hidden;

    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      border-radius: 8px;
      background: var(--progress-gradient, conic-gradient(
        from -90deg,
        var(--progress-color, #17e146) 0deg,
        var(--progress-color, #17e146) var(--progress-angle, 0deg),
        transparent var(--progress-angle, 0deg),
        transparent 360deg
      ));
      mask:
        linear-gradient(#fff 0 0) content-box,
        linear-gradient(#fff 0 0);
      mask-composite: exclude;
      -webkit-mask:
        linear-gradient(#fff 0 0) content-box,
        linear-gradient(#fff 0 0);
      -webkit-mask-composite: xor;
      padding: 3px;
      box-sizing: border-box;
      transition: background 0.1s linear;
    }
  }
`,Ka=(e,t)=>t?me:e>=80?j:e>=50?ge:e>=20?ce:te,qa=e=>e>=90?`#17e146`:e>=40?`#ff9800`:`#f85a5a`,Ja=(0,F.memo)(()=>{let e=V(),t=Pa(),n=e.ENABLE_EV||t||!1,[r,i]=ra(),{preclimateStatus:a,chargingState:o,stateOfCharge:s}=r,{isAnimating:c,animationDirection:l,shouldShake:u,isComplete:d,progressAngle:f,handleToggle:p}=oa({preclimateStatus:a,error:i,onStart:(0,F.useCallback)(()=>ia(e),[e]),onStop:(0,F.useCallback)(()=>aa(e),[e])}),m=Ka(s||0,o),h=qa(s||0),g=Math.round(s||0),_=c?l===`start`:a,v=l===`start`?`#17e146`:`#f85a5a`,y=l===`start`?`clockwise`:`counterclockwise`;return n?(0,L.jsxs)(Ga,{className:N({disabled:i!==!1}),children:[(0,L.jsxs)(`h2`,{children:[`Auto`,i===!1?(0,L.jsxs)(`div`,{className:`battery-info`,children:[(0,L.jsxs)(`span`,{className:`charge-percentage`,children:[g,`%`]}),(0,L.jsx)(I,{path:m,size:`1.2rem`,color:h})]}):(0,L.jsxs)(`div`,{className:`battery-info`,children:[(0,L.jsx)(I,{path:ae,size:`1.2rem`,color:`#f85a5a`}),(0,L.jsx)(`span`,{children:`Fehler`})]})]}),(i===!1||t)&&(0,L.jsxs)(`div`,{className:`ev-actions`,children:[i===!1&&(0,L.jsxs)(`div`,{className:`preclimate-button-wrapper`,children:[c&&(0,L.jsx)(`div`,{className:N(`progress-ring`,y,{complete:d}),style:{"--progress-color":v,"--progress-angle":`${f}deg`,"--progress-gradient":`conic-gradient(from -90deg, ${v} 0deg, ${v} ${f}deg, transparent ${f}deg, transparent 360deg)`}}),(0,L.jsxs)(`button`,{className:N(`preclimate-button`,{spinning:_&&!c,shaking:u}),onClick:p,disabled:i!==!1||c,children:[(0,L.jsx)(I,{path:`M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11M12.5,2C17,2 17.11,5.57 14.75,6.75C13.76,7.24 13.32,8.29 13.13,9.22C13.61,9.42 14.03,9.73 14.35,10.13C18.05,8.13 22.03,8.92 22.03,12.5C22.03,17 18.46,17.1 17.28,14.73C16.78,13.74 15.72,13.3 14.79,13.11C14.59,13.59 14.28,14 13.88,14.34C15.87,18.03 15.08,22 11.5,22C7,22 6.91,18.42 9.27,17.24C10.25,16.75 10.69,15.71 10.89,14.79C10.4,14.59 9.97,14.27 9.65,13.87C5.96,15.85 2,15.07 2,11.5C2,7 5.56,6.89 6.74,9.26C7.24,10.25 8.29,10.68 9.22,10.87C9.41,10.39 9.73,9.97 10.14,9.65C8.15,5.96 8.94,2 12.5,2Z`,size:`2rem`,color:_?`#ff9800`:`#ffffff`}),(0,L.jsx)(`span`,{children:_?`Stop`:`Start`})]})]}),t&&(0,L.jsx)(K,{compact:!0,label:`Fahrten`,children:(0,L.jsx)(Wa,{})})]})]}):null}),Ya=()=>{let e=V(),t=e.ENABLE_GARAGE||!1,n=e.ENTITY_GARAGE_DOOR||``,r=t&&n,[i,a,o]=zt({entityId:n,enabled:r,config:e,initialState:`closed`}),{error:s}=Yt({entityId:n,enabled:r,onStateUpdate:o,logPrefix:`garage door`});return[i,a||s||!1]},Xa=(e,t={})=>{let n=t.ENTITY_GARAGE_DOOR||``;if(!n)return;e(!0);let r=setTimeout(()=>e(!1),Ze);P.post(U(`/api/services/cover/toggle`,t),{entity_id:n}).catch(e=>{B.error(`Failed to toggle garage door:`,e)}).finally(()=>{clearTimeout(r),e(!1)})},Za=(e,t={})=>{let n=t.ENTITY_GARAGE_DOOR||``;if(!n)return;e(!0);let r=setTimeout(()=>e(!1),Ze);P.post(U(`/api/services/cover/open_cover`,t),{entity_id:n}).catch(e=>{B.error(`Failed to open garage door:`,e)}).finally(()=>{clearTimeout(r),e(!1)})},Qa=(e,t={})=>{let n=t.ENTITY_GARAGE_DOOR||``;if(!n)return;e(!0);let r=setTimeout(()=>e(!1),Ze);P.post(U(`/api/services/cover/close_cover`,t),{entity_id:n}).catch(e=>{B.error(`Failed to close garage door:`,e)}).finally(()=>{clearTimeout(r),e(!1)})},$a=E.div`
  padding-bottom: 12px;

  @media only screen and (max-width: 1200px) {
    h2 {
      display: none;
    }
  }

  &.disabled {
    cursor: default;
    
    .status {
      cursor: default;
      opacity: 0.6;
    }
  }

  .status {
    cursor: pointer;
  }

  .controls {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
      
      h2 {
        grid-column: 1 / -1;
        text-align: center;
        margin: 0 0 1rem 0;
        padding: 1rem 0;
        font-size: 2rem;
        font-weight: 400;
        color: #ffffff;
        display: block;
        width: 100%;
      }
      
      > div { 
        display: flex;
        justify-content: center;
        align-items: center;
        justify-self: center;
        border: solid 3px rgba(255,255,255,.5);
        border-radius: 12px;
        width: 150px;
        height: 150px;
        font-size: 24px;
        background-color: rgba(255,255,255,.1);
        cursor: pointer;
      }
    }
`,eo=E.div`
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;

  span {
    margin-left: 1rem;
  }

  @media only screen and (max-width: 1200px) {
    span {
      display: none;
    }
  }

  &.animate {
    &::after {
      content: '';
      width: 30px;
      height: 30px;
      border-radius: 100%;
      border: 6px solid #dcdcdc;
      position: absolute;
      z-index: -1;
      top: 50%;
      left: 24px;
      transform: translate(-50%, -50%);
      animation: ring 1.5s infinite;
    }
  
    @keyframes ring {
      0% {
        width: 30px;
        height: 30px;
        opacity: 1;
      }
      100% {
        width: 300px;
        height: 300px;
        opacity: 0;
      }
    }
  }
`,to=e=>{let t={unknown:{label:`In Bewegung oder halb-offen`,icon:_e},open:{label:`Offen`,icon:O},closed:{label:`Geschlossen`,icon:C},opening:{label:`Öffnet`,icon:de},closing:{label:`Schließt`,icon:ee}};return t[e]||B.warn(`Garage door state is not recognized:`,e,`Available states: unknown, open, closed, opening, closing`),t[e]||{label:`Unavailable`,icon:`M21.86 12.5C21.1 11.63 20.15 11.13 19 11C19 9.05 18.32 7.4 16.96 6.04C15.6 4.68 13.95 4 12 4C10.42 4 9 4.47 7.75 5.43S5.67 7.62 5.25 9.15C4 9.43 2.96 10.08 2.17 11.1S1 13.28 1 14.58C1 16.09 1.54 17.38 2.61 18.43C3.69 19.5 5 20 6.5 20H18.5C19.75 20 20.81 19.56 21.69 18.69C22.56 17.81 23 16.75 23 15.5C23 14.35 22.62 13.35 21.86 12.5M20.27 17.27C19.79 17.76 19.2 18 18.5 18H6.5C5.53 18 4.71 17.66 4.03 17C3.34 16.29 3 15.47 3 14.5S3.34 12.71 4.03 12.03C4.71 11.34 5.53 11 6.5 11H7C7 9.62 7.5 8.44 8.46 7.46C9.44 6.5 10.62 6 12 6S14.56 6.5 15.54 7.46C16.5 8.44 17 9.62 17 11V13H18.5C19.2 13 19.79 13.24 20.27 13.73S21 14.8 21 15.5 20.76 16.79 20.27 17.27M11 15H13V17H11V15M14.43 8.68C14.97 9.13 15.24 9.75 15.24 10.5C15.24 11 15.09 11.41 14.8 11.82C14.5 12.21 14.13 12.5 13.67 12.75C13.41 12.91 13.24 13.07 13.15 13.26C13.06 13.45 13 13.69 13 14H11C11 13.45 11.11 13.08 11.3 12.82C11.5 12.56 11.85 12.25 12.37 11.91C12.63 11.75 12.84 11.56 13 11.32C13.15 11.09 13.23 10.81 13.23 10.5C13.23 10.18 13.14 9.94 12.96 9.76C12.78 9.56 12.5 9.47 12.2 9.47C11.93 9.47 11.71 9.55 11.5 9.7C11.35 9.85 11.25 10.08 11.25 10.39H9.28C9.23 9.64 9.5 9 10.06 8.59C10.6 8.2 11.31 8 12.2 8C13.14 8 13.89 8.23 14.43 8.68Z`}},no=({garageDoor:e,animate:t=!1})=>(0,L.jsxs)(eo,{className:N({animate:t}),children:[(0,L.jsx)(I,{path:to(e).icon,size:`2rem`,color:`#ffffff`}),(0,L.jsx)(`span`,{children:to(e).label})]}),ro=3e4,io=e=>ue.promise(e,{loading:`Garagentor ist in Bewegung …`,success:e=>to(e).label,error:`Nope`,duration:5e3}),ao=(0,F.memo)(()=>{let e=V(),t=e.ENABLE_GARAGE||!1,[n,r]=Ya(),[i,a]=F.useState(void 0),[o,s]=F.useState(!1),[c,l]=F.useState(!1),u=F.useRef(n);F.useEffect(()=>{u.current=n},[n]),F.useEffect(()=>{if(n===`unknown`||n===`opening`||n===`closing`){if(!i){let e,t=new Promise(t=>{e=t}),n=window.setTimeout(()=>{e(u.current),a(void 0)},ro);a({resolve:e,watchdogId:n}),io(t)}}else i&&(window.clearTimeout(i.watchdogId),i.resolve(n),a(void 0))},[n]);let d=kr(`g`);F.useEffect(()=>{d&&r===!1&&Xa(s,e)},[d,r,e]);let f=(0,F.useCallback)(t=>{if(r===!1)switch(l(!1),t){case`open`:Za(s,e);break;case`close`:Qa(s,e)}},[s,r,e]),p=(0,F.useCallback)(()=>{r===!1&&l(!0)},[r]);return t?(0,L.jsxs)($a,{className:N({disabled:r!==!1}),children:[(0,L.jsx)(`h2`,{children:`Garage`}),(0,L.jsx)(`div`,{className:`status`,onClick:p,children:r===!1?(0,L.jsx)(no,{garageDoor:n,animate:o}):(0,L.jsxs)(eo,{children:[(0,L.jsx)(I,{path:ae,size:`2rem`,color:`#f85a5a`}),(0,L.jsx)(`span`,{children:`Fehler`})]})}),(0,L.jsx)(R,{visible:c&&r===!1,onClick:()=>l(!1),children:(0,L.jsxs)(`div`,{className:`controls`,children:[(0,L.jsx)(`h2`,{children:`Garagentor`}),(0,L.jsx)(`div`,{onClick:()=>f(`open`),children:`Öffnen`}),(0,L.jsx)(`div`,{onClick:()=>f(`close`),children:`Schließen`})]})})]}):null}),$={done:{label:`Fertig`,animate:!1,icon:D},off:{label:`Aus`,animate:!1,icon:se},standby:{label:`Standby`,animate:!1,icon:w},running:{label:`Läuft …`,animate:!0,icon:w}},oo={off:0,standby:2,running:16,done:256},so=()=>{let e=V(),t=e.ENABLE_LAUNDRY||!1,n=e.LAUNDRY_MACHINES||[],r=Array.isArray(n)?n:[],i=F.useMemo(()=>r.filter(e=>e.entity_id).map(e=>e.entity_id),[r.map(e=>e.entity_id).join(`,`)]),[a,o]=F.useState({}),[s,c]=F.useState({}),l=F.useCallback((e,t)=>{o(n=>({...n,[e]:t}))},[]),{error:u}=$t({entityIds:i,enabled:t&&i.length>0,onStateUpdate:l,logPrefix:`laundry`});F.useEffect(()=>{if(!t||i.length===0)return;let n=new Map;return i.forEach(t=>{let r=U(`/api/states/${t}`,e);if(!r)return;let i=new AbortController;n.set(t,i),P(r,{signal:i.signal}).then(e=>{o(n=>({...n,[t]:e.data.state})),c(e=>({...e,[t]:!1}))}).catch(e=>{i.signal.aborted||c(n=>({...n,[t]:Tt(e)}))})}),()=>{n.forEach(e=>e.abort())}},[t,i.join(`,`),e]);let d=r.map(e=>({state:a[e.entity_id]||`off`,error:s[e.entity_id]||u||!1,name:e.name})),[f,p]=F.useState($.off),[m,h]=F.useState(!1),g=d.map(e=>e.state),_=d.map(e=>e.error);return F.useEffect(()=>{let e=_.some(e=>e!==!1);h(e&&_.find(e=>e!==!1)||!1)},[_]),F.useEffect(()=>{let e=g.reduce((e,t)=>e+(oo[t]||0),0);e===0?p($.off):e<16?p($.standby):e<256?p($.running):e%256==0?p($.done):e%256%16==0?p($.running):e%256%2==0?p($.done):p($.running)},[g]),[f,d.map(e=>({label:e.name,state:e.state})),m]},co=E.div`
  padding-bottom: 12px;

  @media only screen and (max-width: 1200px) {
    h2 {
      display: none;
    }
  }
  
  .status {
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    cursor: pointer;

    span {
      margin-left: 1rem;
    }

    @media only screen and (max-width: 1200px) {
      span {
        display: none;
      }
    }
  }

  &.disabled {
    cursor: default;
    
    .status {
      cursor: default;
      opacity: 0.6;
    }
  }

  .animate {
    svg {
      animation: rotate 2s linear infinite;
    }

    @keyframes rotate {
      0% {
        rotate: 0;
      }
      100% {
        rotate: 360deg;
      }
    }
  }

  .states {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    justify-content: space-between;
    column-gap: 2rem;
    
    h2 {
      grid-column: 1 / -1;
      text-align: center;
      margin: 0 0 1rem 0;
      padding: 1rem 0;
      font-size: 2rem;
      font-weight: 400;
      color: #ffffff;
      display: block;
      width: 100%;
    }

    > div {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: .4rem 1rem;
      border-radius: 12px;
    }
  }
  
  .subtitle {
    margin: 0 0 1rem 0;
    font-size: 1.2rem;
  }
`,lo=(0,F.memo)(()=>{let e=V().ENABLE_LAUNDRY||!1,[t,n,r]=so(),[i,a]=F.useState(!1),o=(0,F.useCallback)(()=>{r===!1&&a(!0)},[r]),s=(0,F.useCallback)(()=>a(!1),[]);return e?(0,L.jsxs)(co,{className:N({disabled:r!==!1}),children:[(0,L.jsx)(`h2`,{children:`Wäsche`}),(0,L.jsx)(`div`,{className:`status`,onClick:o,children:r===!1?(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(`div`,{className:N({animate:t.animate}),children:(0,L.jsx)(I,{path:t.icon,size:`2rem`,color:`#ffffff`})}),(0,L.jsx)(`span`,{children:t.label})]}):(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(I,{path:ae,size:`2rem`,color:`#f85a5a`}),(0,L.jsx)(`span`,{children:`Fehler`})]})}),(0,L.jsx)(R,{visible:i&&r===!1,onClick:s,children:(0,L.jsxs)(`div`,{className:`states`,children:[(0,L.jsx)(`h2`,{children:`Wäsche`}),n.map((e,t)=>(0,L.jsxs)(`div`,{children:[(0,L.jsx)(`div`,{className:`subtitle`,children:e.label}),(0,L.jsx)(`div`,{className:N({animate:$[e.state].animate}),children:(0,L.jsx)(I,{path:$[e.state].icon,size:2})}),(0,L.jsx)(`div`,{children:$[e.state].label})]},t))]})})]}):null}),uo=E.div`
  padding: 0 0 0 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100%;
  overflow-y: auto;

  .top-content {
    flex-shrink: 0;
  }

  .top-content > * + * {
    margin-top: 24px;
  }
  
  h2 {
    font-size: 1.3rem;
    font-weight: 400;
  }
  
  .two-cols {
    display: flex;
    flex-shrink: 0;
    margin-top: 0;
    
    > * {
      width: 50%;
    }
    
    > *:nth-child(1) {
      padding-right: 6px;
    }

    > *:nth-child(2) {
      padding-left: 6px;
    }
  }
`,fo=(0,F.memo)(()=>(0,L.jsxs)(uo,{children:[(0,L.jsxs)(`div`,{className:`top-content`,children:[(0,L.jsx)(K,{compact:!0,children:(0,L.jsx)(qi,{})}),(0,L.jsx)(K,{compact:!0,children:(0,L.jsx)(na,{})}),(0,L.jsx)(K,{compact:!0,children:(0,L.jsx)(Ja,{})})]}),(0,L.jsxs)(`div`,{className:`two-cols`,children:[(0,L.jsx)(K,{compact:!0,children:(0,L.jsx)(ao,{})}),(0,L.jsx)(K,{compact:!0,children:(0,L.jsx)(lo,{})})]})]})),po=[{name:`Full HD`,width:1920,height:1080},{name:`HD`,width:1366,height:768},{name:`QHD`,width:2560,height:1440},{name:`4K`,width:3840,height:2160},{name:`Amazon Fire HD 7"`,width:1280,height:800},{name:`Custom`,width:null,height:null}],mo=[{name:`1 Video - Landscape`,videos:[{orientation:`landscape`}]},{name:`1 Video - Portrait`,videos:[{orientation:`portrait`}]},{name:`1 Video - Wide`,videos:[{orientation:`wide`}]},{name:`2 Videos - LL`,videos:[{orientation:`landscape`},{orientation:`landscape`}]},{name:`2 Videos - LP`,videos:[{orientation:`landscape`},{orientation:`portrait`}]},{name:`2 Videos - LW`,videos:[{orientation:`landscape`},{orientation:`wide`}]},{name:`2 Videos - PP`,videos:[{orientation:`portrait`},{orientation:`portrait`}]},{name:`2 Videos - PW`,videos:[{orientation:`portrait`},{orientation:`wide`}]},{name:`2 Videos - WW`,videos:[{orientation:`wide`},{orientation:`wide`}]},{name:`3 Videos - LLL`,videos:[{orientation:`landscape`},{orientation:`landscape`},{orientation:`landscape`}]},{name:`3 Videos - LLP`,videos:[{orientation:`landscape`},{orientation:`landscape`},{orientation:`portrait`}]},{name:`3 Videos - LLW`,videos:[{orientation:`landscape`},{orientation:`landscape`},{orientation:`wide`}]},{name:`3 Videos - LPW`,videos:[{orientation:`landscape`},{orientation:`portrait`},{orientation:`wide`}]},{name:`3 Videos - LPP`,videos:[{orientation:`landscape`},{orientation:`portrait`},{orientation:`portrait`}]},{name:`3 Videos - LWW`,videos:[{orientation:`landscape`},{orientation:`wide`},{orientation:`wide`}]},{name:`3 Videos - PPP`,videos:[{orientation:`portrait`},{orientation:`portrait`},{orientation:`portrait`}]},{name:`3 Videos - PWW`,videos:[{orientation:`portrait`},{orientation:`wide`},{orientation:`wide`}]},{name:`3 Videos - WWW`,videos:[{orientation:`wide`},{orientation:`wide`},{orientation:`wide`}]},{name:`4 Videos - LLLL`,videos:[{orientation:`landscape`},{orientation:`landscape`},{orientation:`landscape`},{orientation:`landscape`}]},{name:`4 Videos - LLLP`,videos:[{orientation:`landscape`},{orientation:`landscape`},{orientation:`landscape`},{orientation:`portrait`}]},{name:`4 Videos - LLPP`,videos:[{orientation:`landscape`},{orientation:`landscape`},{orientation:`portrait`},{orientation:`portrait`}]},{name:`4 Videos - LPPP`,videos:[{orientation:`landscape`},{orientation:`portrait`},{orientation:`portrait`},{orientation:`portrait`}]},{name:`4 Videos - PPPP`,videos:[{orientation:`portrait`},{orientation:`portrait`},{orientation:`portrait`},{orientation:`portrait`}]},{name:`4 Videos - LLLW`,videos:[{orientation:`landscape`},{orientation:`landscape`},{orientation:`landscape`},{orientation:`wide`}]},{name:`4 Videos - LLWW`,videos:[{orientation:`landscape`},{orientation:`landscape`},{orientation:`wide`},{orientation:`wide`}]},{name:`4 Videos - LWWW`,videos:[{orientation:`landscape`},{orientation:`wide`},{orientation:`wide`},{orientation:`wide`}]},{name:`4 Videos - WWWW`,videos:[{orientation:`wide`},{orientation:`wide`},{orientation:`wide`},{orientation:`wide`}]}],ho={landscape:`#4A90E2`,portrait:`#50C878`,wide:`#FF8C42`},go={landscape:`L`,portrait:`P`,wide:`W`},_o=E.div`
  padding: 24px;
  background-color: #1c1c1c;
  color: #ffffff;
  min-height: 100vh;
  font-family: Lato, Helvetica, sans-serif;
`,vo=E.h1`
  margin: 0 0 24px 0;
  font-size: 2rem;
`,yo=E.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
  margin-bottom: 24px;
  padding: 24px;
  background-color: #2a2a2a;
  border-radius: 8px;
`,bo=E.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,xo=E.label`
  font-size: 0.9rem;
  color: #cccccc;
`,So=E.select`
  padding: 8px 12px;
  background-color: #3a3a3a;
  color: #ffffff;
  border: 1px solid #555;
  border-radius: 4px;
  font-size: 1rem;
  
  &:focus {
    outline: none;
    border-color: #4A90E2;
  }
`,Co=E.input`
  padding: 8px 12px;
  background-color: #3a3a3a;
  color: #ffffff;
  border: 1px solid #555;
  border-radius: 4px;
  font-size: 1rem;
  
  &:focus {
    outline: none;
    border-color: #4A90E2;
  }
`,wo=E.button`
  padding: 10px 20px;
  background-color: #4A90E2;
  color: #ffffff;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.2s;
  
  &:hover {
    background-color: #357ABD;
  }
  
  &:disabled {
    background-color: #555;
    cursor: not-allowed;
  }
`,To=E.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,Eo=E.button`
  padding: 6px 12px;
  background-color: ${e=>e.active?`#4A90E2`:`#3a3a3a`};
  color: #ffffff;
  border: 1px solid ${e=>e.active?`#4A90E2`:`#555`};
  border-radius: 4px;
  font-size: 0.85rem;
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    background-color: ${e=>e.active?`#357ABD`:`#4a4a4a`};
  }
`,Do=E.div`
  position: relative;
  background-color: #000000;
  border: 2px solid #555;
  margin: 0 auto;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
`,Oo=E.div`
  position: absolute;
  background-color: ${e=>ho[e.orientation]||`#666`};
  border: 2px solid #ffffff;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  font-weight: bold;
  box-sizing: border-box;
  transition: all 0.3s ease;
`,ko=E.div`
  font-size: 0.9rem;
  text-align: center;
  padding: 4px;
`,Ao=E.div`
  font-size: 0.75rem;
  opacity: 0.9;
  text-align: center;
`,jo=E.div`
  margin-top: 24px;
  padding: 16px;
  background-color: #2a2a2a;
  border-radius: 8px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
`,Mo=E.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,No=E.div`
  font-size: 0.85rem;
  color: #cccccc;
`,Po=E.div`
  font-size: 1.5rem;
  font-weight: bold;
  color: #4A90E2;
`,Fo=E.div`
  margin-top: 24px;
  padding: 16px;
  background-color: #2a2a2a;
  border-radius: 8px;
`,Io=E.h3`
  margin: 0 0 12px 0;
  font-size: 1.2rem;
`;E.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,E.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;var Lo=E.button`
  padding: 6px 12px;
  background-color: ${e=>e.active?ho[e.orientation]:`#3a3a3a`};
  color: #ffffff;
  border: 1px solid ${e=>e.active?ho[e.orientation]:`#555`};
  border-radius: 4px;
  font-size: 0.85rem;
  cursor: pointer;
  min-width: 60px;
  
  &:hover {
    background-color: ${e=>e.active?ho[e.orientation]:`#4a4a4a`};
  }
`,Ro=()=>{let[e,t]=(0,F.useState)(1920),[n,r]=(0,F.useState)(1080),[i,a]=(0,F.useState)(`Full HD`),[o,s]=(0,F.useState)(``),[c,l]=(0,F.useState)(``),[u,d]=(0,F.useState)([{orientation:`landscape`}]),[f,p]=(0,F.useState)(null),m=(0,F.useMemo)(()=>tn(u,e,n),[u,e,n]),h=e=>{let n=po.find(t=>t.name===e);n&&n.width&&n.height?(t(n.width),r(n.height),a(e),s(``),l(``)):e===`Custom`&&a(`Custom`)},g=()=>{let e=parseInt(o),n=parseInt(c);e>0&&n>0&&(t(e),r(n))},_=e=>{d(e.videos),p(e.name)},v=e=>{let t=[];for(let n=0;n<e;n++)t.push(u[n]||{orientation:`landscape`});d(t),p(null)},y=(e,t)=>{let n=[...u];n[e]={orientation:t},d(n),p(null)},b=Math.min(1,Math.min(window.innerWidth*.9/e,(window.innerHeight-400)/n));return(0,L.jsxs)(_o,{children:[(0,L.jsx)(vo,{children:`Video Tiling Algorithm Demo`}),(0,L.jsxs)(yo,{children:[(0,L.jsxs)(bo,{children:[(0,L.jsx)(xo,{children:`Screen Size Preset`}),(0,L.jsx)(So,{value:i,onChange:e=>h(e.target.value),children:po.map(e=>(0,L.jsx)(`option`,{value:e.name,children:e.name},e.name))})]}),i===`Custom`&&(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)(bo,{children:[(0,L.jsx)(xo,{children:`Custom Width`}),(0,L.jsx)(Co,{type:`number`,value:o,onChange:e=>s(e.target.value),placeholder:`Width`,min:`100`})]}),(0,L.jsxs)(bo,{children:[(0,L.jsx)(xo,{children:`Custom Height`}),(0,L.jsx)(Co,{type:`number`,value:c,onChange:e=>l(e.target.value),placeholder:`Height`,min:`100`})]}),(0,L.jsxs)(bo,{children:[(0,L.jsx)(xo,{children:`\xA0`}),(0,L.jsx)(wo,{onClick:g,children:`Apply Custom Size`})]})]}),(0,L.jsxs)(bo,{children:[(0,L.jsx)(xo,{children:`Number of Videos`}),(0,L.jsxs)(So,{value:u.length,onChange:e=>v(parseInt(e.target.value)),children:[(0,L.jsx)(`option`,{value:`1`,children:`1 Video`}),(0,L.jsx)(`option`,{value:`2`,children:`2 Videos`}),(0,L.jsx)(`option`,{value:`3`,children:`3 Videos`}),(0,L.jsx)(`option`,{value:`4`,children:`4 Videos`})]})]}),u.map((e,t)=>(0,L.jsxs)(bo,{children:[(0,L.jsxs)(xo,{children:[`Video `,t+1,` Orientation`]}),(0,L.jsxs)(To,{children:[(0,L.jsx)(Lo,{active:e.orientation===`landscape`,orientation:`landscape`,onClick:()=>y(t,`landscape`),children:`Landscape`}),(0,L.jsx)(Lo,{active:e.orientation===`portrait`,orientation:`portrait`,onClick:()=>y(t,`portrait`),children:`Portrait`}),(0,L.jsx)(Lo,{active:e.orientation===`wide`,orientation:`wide`,onClick:()=>y(t,`wide`),children:`Wide`})]})]},t))]}),(0,L.jsxs)(Fo,{children:[(0,L.jsx)(Io,{children:`Test Scenarios`}),(0,L.jsx)(To,{children:mo.map(e=>(0,L.jsx)(Eo,{active:f===e.name,onClick:()=>_(e),children:e.name},e.name))})]}),(0,L.jsx)(`div`,{style:{display:`flex`,justifyContent:`center`,marginTop:`24px`},children:(0,L.jsx)(Do,{style:{width:`${e*b}px`,height:`${n*b}px`},children:m.videos.map((e,t)=>(0,L.jsxs)(Oo,{orientation:e.orientation,style:{left:`${e.x*b}px`,top:`${e.y*b}px`,width:`${e.width*b}px`,height:`${e.height*b}px`},children:[(0,L.jsxs)(ko,{children:[go[e.orientation],` `,t+1]}),(0,L.jsxs)(Ao,{children:[Math.round(e.width),` × `,Math.round(e.height)]})]},t))})}),(0,L.jsxs)(jo,{children:[(0,L.jsxs)(Mo,{children:[(0,L.jsx)(No,{children:`Canvas Size`}),(0,L.jsxs)(Po,{children:[e,` × `,n]})]}),(0,L.jsxs)(Mo,{children:[(0,L.jsx)(No,{children:`Total Area Used`}),(0,L.jsxs)(Po,{children:[Math.round(m.totalArea).toLocaleString(),` px²`]})]}),(0,L.jsxs)(Mo,{children:[(0,L.jsx)(No,{children:`Efficiency`}),(0,L.jsxs)(Po,{children:[m.efficiency.toFixed(2),`%`]})]}),(0,L.jsxs)(Mo,{children:[(0,L.jsx)(No,{children:`Display Scale`}),(0,L.jsxs)(Po,{children:[(b*100).toFixed(1),`%`]})]})]})]})},zo=`hass-family-calendar-config-banner-dismissed`,Bo=E.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background-color: ${e=>e.severity===`error`?`#d32f2f`:`#ff9800`};
  color: white;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  font-size: 14px;
  
  .message {
    flex: 1;
    margin-right: 16px;
  }
  
  .actions {
    display: flex;
    gap: 8px;
    align-items: center;
  }
  
  button {
    background-color: rgba(255, 255, 255, 0.2);
    border: 1px solid rgba(255, 255, 255, 0.3);
    color: white;
    padding: 6px 12px;
    border-radius: 4px;
    cursor: pointer;
    font-size: 13px;
    transition: background-color 0.2s;
    
    &:hover {
      background-color: rgba(255, 255, 255, 0.3);
    }
    
    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }
  
  .dismiss {
    background: none;
    border: none;
    color: white;
    cursor: pointer;
    padding: 4px 8px;
    font-size: 18px;
    line-height: 1;
    opacity: 0.8;
    
    &:hover {
      opacity: 1;
    }
  }
`,Vo=()=>{let e=gt(),t=_t(),n=vt(),r=ht(),[i,a]=(0,F.useState)(()=>{try{if(typeof window<`u`&&window.localStorage)return localStorage.getItem(zo)===`true`}catch{}return!1}),[o,s]=(0,F.useState)(!1);if((0,F.useEffect)(()=>{if(e&&i){a(!1);try{typeof window<`u`&&window.localStorage&&localStorage.removeItem(zo)}catch{}}},[e,i]),r||i||!e&&!t)return null;let c=async()=>{s(!0);try{await n()}catch{}finally{s(!1)}},l=()=>{a(!0);try{typeof window<`u`&&window.localStorage&&localStorage.setItem(zo,`true`)}catch{}},u=`warning`,d=``;return e&&t?(u=`warning`,d=`Using cached configuration. Failed to load from server: ${e}`):e&&!t?(u=`error`,d=`Failed to load configuration: ${e}`):t&&(u=`warning`,d=`Using cached configuration. Some features may be outdated.`),(0,L.jsxs)(Bo,{severity:u,children:[(0,L.jsx)(`div`,{className:`message`,children:d}),(0,L.jsxs)(`div`,{className:`actions`,children:[e&&(0,L.jsx)(`button`,{onClick:c,disabled:o,children:o?`Retrying...`:`Retry`}),(0,L.jsx)(`button`,{className:`dismiss`,onClick:l,title:`Dismiss`,children:`×`})]})]})},Ho=()=>{function e(e,t){if(!/^([01]\d|2[0-3]):([0-5]\d)$/.test(t))throw Error(`Invalid timeOfDay format.  Must be in HH:MM format (e.g., '08:30').`);let[n,r]=t.split(`:`).map(Number),i=new Date,a=new Date(i.getFullYear(),i.getMonth(),i.getDate());a.setHours(n,r,0,0),a<=i&&a.setDate(a.getDate()+1);let o=a.getTime()-i.getTime();return B.log(`Reloading page at`,t,`in`,Math.floor(o/1e3/60),`minutes`),setTimeout(e,o)}let t=()=>{B.log(`Timeout reached! `),window.location.reload(!0)};F.useLayoutEffect(()=>{let n=[e(t,`00:00`),e(t,`03:00`),e(t,`06:00`),e(t,`09:00`),e(t,`12:00`),e(t,`15:00`),e(t,`18:00`),e(t,`21:00`)];return()=>{n.forEach(e=>{e&&clearTimeout(e)})}},[])},Uo=oe`
  body {
    margin: 0;
    padding: 0;
    font-family: Lato, Helvetica, sans-serif;
    background-color: #1c1c1c;
    color: #ffffff;
  }

  #root {
    min-width: 100vw;
    box-sizing: border-box;
  }
`,Wo=E.div`
  padding: 0 12px;
  min-width: 100vw;
  box-sizing: border-box;
  height: 100vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  padding-top: ${e=>e.$hasBanner?`48px`:`0`};
  transition: padding-top 0.2s;

  .main {
    display: grid;
    grid-template-columns: 1fr 300px;
    flex: 1;
    min-height: 0;
    overflow: hidden;
  }

  @media only screen and (max-width: 1200px) {
    .main {
      grid-template-columns: 1fr 150px;
    }
  }
`;function Go(){Ho();let e=gt(),t=_t(),n=ht(),[r]=F.useState(()=>{try{if(typeof window<`u`&&window.localStorage)return localStorage.getItem(zo)===`true`}catch{}return!1});return(0,L.jsxs)(Wo,{$hasBanner:!n&&!r&&(e||t),children:[(0,L.jsx)(Uo,{}),(0,L.jsx)(Vo,{}),(0,L.jsxs)(`div`,{className:`main`,children:[(0,L.jsx)(K,{autoReload:!0,label:`Kalender`,children:(0,L.jsx)(zi,{})}),(0,L.jsx)(K,{autoReload:!0,label:`Sidebar`,children:(0,L.jsx)(fo,{})})]}),(0,L.jsx)(he,{position:`bottom-center`,theme:`dark`,duration:5e3,closeButton:!0})]})}function Ko(){return(0,L.jsx)(K,{autoReload:!0,label:`App`,children:(0,L.jsxs)(b,{children:[(0,L.jsx)(n,{path:`/demo`,element:(0,L.jsx)(Ro,{})}),(0,L.jsx)(n,{path:`/tiling-demo`,element:(0,L.jsx)(Ro,{})}),(0,L.jsx)(n,{path:`*`,element:(0,L.jsx)(Go,{})})]})})}xe.createRoot(document.getElementById(`root`)).render((0,L.jsx)(F.StrictMode,{children:(0,L.jsx)(K,{autoReload:!0,label:`Root`,children:(0,L.jsx)(mt,{children:(0,L.jsx)(Ft,{children:(0,L.jsx)(c,{children:(0,L.jsx)(Ko,{})})})})})}));export{Vn as n,it as r,Pn as t};