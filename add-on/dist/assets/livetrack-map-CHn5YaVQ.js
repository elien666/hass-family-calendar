import{r as e}from"./rolldown-runtime-hePW80VL.js";import{S as t,h as n}from"./react-vendor-Bb51epFb.js";import{A as r,C as i}from"./ui-vendor-XxZReTdA.js";import{t as a}from"./vendor-_v4-VcYB.js";import{n as o,t as s}from"./index-D8uUZuWE.js";var c=e(t(),1),l=e(a(),1),u=n(),d=`https://tile.openstreetmap.org/{z}/{x}/{y}.png`,f=`&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>`,p=`#2e7d32`,m=r.div`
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
`,h=e=>String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),g=e=>/^#[0-9a-fA-F]{3,8}$|^[a-zA-Z]+$/.test(e||``)?e:`#ff7043`,_=()=>l.default.divIcon({className:``,iconSize:[120,100],iconAnchor:[60,32],html:`<div class="lt-home"><div class="ring"></div><div class="pin"><svg viewBox="0 0 24 24"><path d="${i}"/></svg></div><div class="label">Zuhause</div></div>`}),v=(e,t)=>{let n=g(e.color);return l.default.divIcon({className:``,iconSize:[140,80],iconAnchor:[70,24],html:`<div class="lt-person${t?` dimmed`:``}"><div class="dot" style="background:${n}">${h(o(e.name))}</div><div class="label" style="background:${n}">${h(e.name)}</div></div>`})},y=({home:e,persons:t,trails:n})=>{let r=c.useRef(null),i=c.useRef(null),a=c.useRef(null),o=c.useRef(0),h=c.useRef(!1);return c.useEffect(()=>{let e=r.current,t=l.default.map(e,{zoomControl:!0,attributionControl:!0});t.setView([51.2,10.4],6),l.default.tileLayer(d,{attribution:f,maxZoom:19,referrerPolicy:`strict-origin-when-cross-origin`}).addTo(t),a.current=l.default.layerGroup().addTo(t),i.current=t,h.current=!1;let n=()=>{o.current=Date.now()};t.on(`dragstart`,n),e.addEventListener(`wheel`,n,{passive:!0}),e.addEventListener(`touchstart`,n,{passive:!0});let s=typeof ResizeObserver<`u`?new ResizeObserver(()=>t.invalidateSize()):null;return s?.observe(e),()=>{s?.disconnect(),e.removeEventListener(`wheel`,n),e.removeEventListener(`touchstart`,n),t.remove(),i.current=null,a.current=null}},[]),c.useEffect(()=>{let r=i.current,c=a.current;if(!r||!c)return;c.clearLayers();let u=[];if(e){let t=[e.lat,e.lon];u.push(t),e.radius&&l.default.circle(t,{radius:e.radius,color:p,weight:2,fillColor:p,fillOpacity:.15,interactive:!1}).addTo(c)}if(t.forEach(t=>{if(!t.position)return;let r=[t.position.lat,t.position.lon],i=!t.active||t.stale,a=g(t.color);u.push(r);let o=n?.[t.id]?.points||[];if(o.length>1&&l.default.polyline(o,{color:a,weight:5,opacity:i?.45:.85,interactive:!1}).addTo(c),e&&t.active&&!t.atHome){let n=l.default.polyline([[e.lat,e.lon],r],{color:a,weight:3,opacity:.9,dashArray:`4 10`,interactive:!1}).addTo(c),i=s(t.homeDistanceKm);i&&n.bindTooltip(i,{permanent:!0,direction:`center`,className:`lt-distance`})}l.default.marker(r,{icon:v(t,i),interactive:!1,zIndexOffset:500}).addTo(c)}),e&&l.default.marker([e.lat,e.lon],{icon:_(),interactive:!1,zIndexOffset:1e3}).addTo(c),u.length===0||Date.now()-o.current<3e4)return;if(u.length===1){(!h.current||!r.getBounds().pad(-.2).contains(u[0]))&&(r.setView(u[0],16,{animate:!1}),h.current=!0);return}let d=l.default.latLngBounds(u),f={padding:[90,90],maxZoom:16},m=r.getBoundsZoom(d,!1,l.default.point(180,180)),y=r.getBounds().pad(-.12).contains(d),b=Math.min(m,f.maxZoom)>r.getZoom();(!h.current||!y||b)&&(r.fitBounds(d,{...f,animate:!1}),h.current=!0)},[e,t,n]),(0,u.jsx)(m,{ref:r,"data-testid":`livetrack-map`})};export{y as default};