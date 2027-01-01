import{r as e}from"./rolldown-runtime-hePW80VL.js";import{S as t,h as n}from"./react-vendor-Bb51epFb.js";import{M as r,w as i}from"./ui-vendor-Dj5WTqcJ.js";import{t as a}from"./vendor-_v4-VcYB.js";import{n as o,t as s}from"./index-Od_tVaj3.js";var c=e(t(),1),l=e(a(),1),u=n(),d=`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,f=`&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>`,p=`#2e7d32`,m=r.div`
  width: 100%;
  height: 100%;
  background: #2a2a2a;

  /* Leaflet setzt eigene Schrift; an die App angleichen */
  &.leaflet-container {
    font-family: inherit;
  }

  .lt-home {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    pointer-events: none;

    .pin {
      width: 64px;
      height: 64px;
      border-radius: 50%;
      background: ${p};
      border: solid 5px #ffffff;
      box-shadow: 0 2px 10px rgba(0, 0, 0, .55);
      display: grid;
      place-items: center;
      box-sizing: border-box;
      position: relative;
      z-index: 1;

      svg { width: 38px; height: 38px; fill: #ffffff; }
    }

    /* Langsam pulsierender Ring: "hier ist zu Hause" fällt auch ohne Lesen auf */
    .ring {
      position: absolute;
      top: 0;
      left: 50%;
      width: 64px;
      height: 64px;
      margin-left: -32px;
      border-radius: 50%;
      background: ${p};
      opacity: .45;
      animation: lt-home-pulse 2.4s ease-out infinite;
    }

    .label {
      margin-top: 4px;
      padding: 2px 10px;
      border-radius: 12px;
      background: ${p};
      color: #ffffff;
      font-size: 18px;
      font-weight: 700;
      white-space: nowrap;
      box-shadow: 0 1px 6px rgba(0, 0, 0, .5);
    }
  }

  @keyframes lt-home-pulse {
    from { transform: scale(1); opacity: .45; }
    to { transform: scale(2.4); opacity: 0; }
  }

  .lt-person {
    display: flex;
    flex-direction: column;
    align-items: center;
    pointer-events: none;

    .dot {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      border: solid 4px #ffffff;
      box-shadow: 0 2px 10px rgba(0, 0, 0, .55);
      display: grid;
      place-items: center;
      box-sizing: border-box;
      color: #ffffff;
      font-size: 18px;
      font-weight: 700;

      svg { width: 28px; height: 28px; fill: #ffffff; }
    }

    .label {
      margin-top: 3px;
      padding: 1px 8px;
      border-radius: 10px;
      color: #ffffff;
      font-size: 16px;
      font-weight: 700;
      white-space: nowrap;
      box-shadow: 0 1px 6px rgba(0, 0, 0, .5);
    }

    &.dimmed { filter: grayscale(1); opacity: .7; }
  }

  /* Wegpunkt einer Route (Start, Ziel) */
  .lt-waypoint {
    display: flex;
    flex-direction: column;
    align-items: center;
    pointer-events: none;

    .dot {
      width: 18px;
      height: 18px;
      border-radius: 50%;
      border: solid 4px #ffffff;
      box-shadow: 0 1px 6px rgba(0, 0, 0, .55);
      box-sizing: border-box;
    }

    .label {
      margin-top: 2px;
      padding: 1px 8px;
      border-radius: 10px;
      color: #ffffff;
      font-size: 15px;
      font-weight: 700;
      white-space: nowrap;
      box-shadow: 0 1px 6px rgba(0, 0, 0, .5);
    }
  }

  .lt-distance.leaflet-tooltip {
    background: rgba(28, 28, 28, .9);
    color: #ffffff;
    border: none;
    border-radius: 10px;
    padding: 2px 8px;
    font-size: 15px;
    font-weight: 700;
    box-shadow: 0 1px 6px rgba(0, 0, 0, .5);

    &::before { display: none; }
  }
`,h=e=>String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),g=e=>/^#[0-9a-fA-F]{3,8}$|^[a-zA-Z]+$/.test(e||``)?e:`#ff7043`,_=()=>l.default.divIcon({className:``,iconSize:[120,100],iconAnchor:[60,32],html:`<div class="lt-home"><div class="ring"></div><div class="pin"><svg viewBox="0 0 24 24"><path d="${i}"/></svg></div><div class="label">Zuhause</div></div>`}),v=e=>typeof e==`string`&&/^[MmLlHhVvCcSsQqTtAaZz0-9\s,.\-]+$/.test(e)?e:null,y=(e,t)=>{let n=g(e.color),r=v(e.iconPath),i=r?`<svg viewBox="0 0 24 24"><path d="${r}"/></svg>`:h(o(e.name));return l.default.divIcon({className:``,iconSize:[140,80],iconAnchor:[70,24],html:`<div class="lt-person${t?` dimmed`:``}"><div class="dot" style="background:${n}">${i}</div><div class="label" style="background:${n}">${h(e.name)}</div></div>`})},b=e=>{let t=g(e.color);return l.default.divIcon({className:``,iconSize:[120,50],iconAnchor:[60,9],html:`<div class="lt-waypoint"><div class="dot" style="background:${t}"></div><div class="label" style="background:${t}">${h(e.label)}</div></div>`})},x=({home:e,persons:t,trails:n,waypoints:r,fitTrails:i=!1,fitKey:a=``})=>{let o=c.useRef(null),h=c.useRef(null),v=c.useRef(null),x=c.useRef(0),S=c.useRef(!1);return c.useEffect(()=>{let e=o.current,t=l.default.map(e,{zoomControl:!0,attributionControl:!0});t.setView([51.2,10.4],6),l.default.tileLayer(d,{attribution:f,maxZoom:19,referrerPolicy:`strict-origin-when-cross-origin`}).addTo(t),v.current=l.default.layerGroup().addTo(t),h.current=t,S.current=!1;let n=()=>{x.current=Date.now()};t.on(`dragstart`,n),e.addEventListener(`wheel`,n,{passive:!0}),e.addEventListener(`touchstart`,n,{passive:!0});let r=typeof ResizeObserver<`u`?new ResizeObserver(()=>t.invalidateSize()):null;return r?.observe(e),()=>{r?.disconnect(),e.removeEventListener(`wheel`,n),e.removeEventListener(`touchstart`,n),t.remove(),h.current=null,v.current=null}},[]),c.useEffect(()=>{S.current=!1,x.current=0},[a]),c.useEffect(()=>{let a=h.current,o=v.current;if(!a||!o)return;o.clearLayers();let c=[];if(e){let t=[e.lat,e.lon];c.push(t),e.radius&&l.default.circle(t,{radius:e.radius,color:p,weight:2,fillColor:p,fillOpacity:.15,interactive:!1}).addTo(o)}if(t.forEach(t=>{if(!t.position)return;let r=[t.position.lat,t.position.lon],a=typeof t.dimmed==`boolean`?t.dimmed:!t.active||t.stale,u=g(t.color);c.push(r);let d=n?.[t.id]?.points||[];if(d.length>1&&(l.default.polyline(d,{color:u,weight:5,opacity:a?.45:.85,interactive:!1}).addTo(o),i&&d.forEach(e=>c.push(e))),e&&t.active&&!t.atHome){let n=l.default.polyline([[e.lat,e.lon],r],{color:u,weight:3,opacity:.9,dashArray:`4 10`,interactive:!1}).addTo(o),i=s(t.homeDistanceKm);i&&n.bindTooltip(i,{permanent:!0,direction:`center`,className:`lt-distance`})}t.hideMarker||l.default.marker(r,{icon:y(t,a),interactive:!1,zIndexOffset:500}).addTo(o)}),(r||[]).forEach(e=>{c.push([e.lat,e.lon]),l.default.marker([e.lat,e.lon],{icon:b(e),interactive:!1,zIndexOffset:200}).addTo(o)}),e&&l.default.marker([e.lat,e.lon],{icon:_(),interactive:!1,zIndexOffset:1e3}).addTo(o),c.length===0||Date.now()-x.current<3e4)return;if(c.length===1){(!S.current||!a.getBounds().pad(-.2).contains(c[0]))&&(a.setView(c[0],16,{animate:!1}),S.current=!0);return}let u=l.default.latLngBounds(c),d={padding:[90,90],maxZoom:16},f=a.getBoundsZoom(u,!1,l.default.point(180,180)),m=a.getBounds().pad(-.12).contains(u),C=Math.min(f,d.maxZoom)>a.getZoom();(!S.current||!m||C)&&(a.fitBounds(u,{...d,animate:!1}),S.current=!0)},[e,t,n,r,i,a]),(0,u.jsx)(m,{ref:o,"data-testid":`livetrack-map`})};export{x as default};