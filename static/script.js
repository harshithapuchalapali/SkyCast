const C = {
    GEO: '/api/geo',
    GEO_REV: '/api/geo-reverse',
    WTHR: '/api/weather',
    MAX_RECENT: 5,
    GEO_OPT: { enableHighAccuracy: false, timeout: 10000, maximumAge: 600000 },
    IP_LOOKUP: '/api/ip-location',
    KEY: '6840a0cf0106fbc4ed9cecd3df61135d',
    DIR: {
        WTHR: 'https://api.openweathermap.org/data/2.5/weather',
        FCST: 'https://api.openweathermap.org/data/2.5/forecast',
        GEO: 'https://api.openweathermap.org/geo/1.0/direct',
        GEO_REV: 'https://api.openweathermap.org/geo/1.0/reverse'
    }
};

const S = {
    recent: JSON.parse(localStorage.getItem('wr')) || [],
    data: null,
    fcast: null,
    chartT: null,
    chartR: null
};

const $ = id => document.getElementById(id);
const q = (s, p) => (p || document).querySelector(s);
const qa = (s, p) => (p || document).querySelectorAll(s);

const E = {
    input: $('cityInput'), search: $('searchBtn'), locate: $('locationBtn'),
    aiIn: $('aiInput'), aiSend: $('aiSendBtn'),
    recent: $('recentSearches'), load: $('loadingSpinner'),
    err: $('errorMessage'), errTxt: $('errorText'),
    card: $('weatherCard'),
    city: $('cityName'), country: $('countryName'),
    temp: $('temperature'), cond: $('condition'),
    feels: $('feelsLike'), greet: $('greetingText'), date: $('greetingDate'),
    emoji: $('weatherEmoji'),
    hi: $('hiTemp'), lo: $('loTemp'),
    hum: $('humidity'), wind: $('windSpeed'), press: $('pressure'),
    feelsM: $('feelsLikeMetric'),
    rise: $('sunriseTime'), set: $('sunsetTime'),
    fcast: $('forecastContainer'),
    aqiS: $('aqiStatus'), aqiV: $('aqiValue'), aqiB: $('aqiBarFill'),
    aiR: $('aiResponse'),
    chips: qa('.ai-chip')
};

const WE = {
    200:{e:'⛈️',d:'thunderstorm'},201:{e:'⛈️',d:'thunderstorm'},202:{e:'⛈️',d:'severe thunderstorm'},
    210:{e:'⛈️',d:'light thunderstorm'},211:{e:'⛈️',d:'thunderstorm'},212:{e:'⛈️',d:'severe thunderstorm'},
    221:{e:'⛈️',d:'ragged thunderstorm'},230:{e:'⛈️',d:'thunderstorm with drizzle'},
    231:{e:'⛈️',d:'thunderstorm with drizzle'},232:{e:'⛈️',d:'thunderstorm with drizzle'},
    300:{e:'🌦️',d:'light drizzle'},301:{e:'🌦️',d:'drizzle'},302:{e:'🌦️',d:'heavy drizzle'},
    310:{e:'🌦️',d:'light drizzle'},311:{e:'🌦️',d:'drizzle'},312:{e:'🌦️',d:'heavy drizzle'},
    313:{e:'🌦️',d:'drizzle rain'},314:{e:'🌦️',d:'drizzle rain'},321:{e:'🌦️',d:'drizzle'},
    500:{e:'🌧️',d:'light rain'},501:{e:'🌧️',d:'moderate rain'},502:{e:'🌧️',d:'heavy rain'},
    503:{e:'🌧️',d:'very heavy rain'},504:{e:'🌧️',d:'extreme rain'},
    511:{e:'🌧️',d:'freezing rain'},520:{e:'🌦️',d:'light showers'},521:{e:'🌧️',d:'showers'},
    522:{e:'🌧️',d:'heavy showers'},531:{e:'🌧️',d:'ragged showers'},
    600:{e:'🌨️',d:'light snow'},601:{e:'🌨️',d:'snow'},602:{e:'🌨️',d:'heavy snow'},
    611:{e:'🌨️',d:'sleet'},612:{e:'🌨️',d:'sleet showers'},613:{e:'🌨️',d:'sleet'},
    615:{e:'🌨️',d:'rain and snow'},616:{e:'🌨️',d:'rain and snow'},620:{e:'🌨️',d:'snow showers'},
    621:{e:'🌨️',d:'snow showers'},622:{e:'🌨️',d:'heavy snow showers'},
    701:{e:'🌫️',d:'mist'},711:{e:'🌫️',d:'smoke'},721:{e:'🌫️',d:'haze'},
    731:{e:'🌫️',d:'dust'},741:{e:'🌫️',d:'fog'},751:{e:'🌫️',d:'sand'},
    761:{e:'🌫️',d:'dust'},762:{e:'🌫️',d:'volcanic ash'},771:{e:'🌫️',d:'squalls'},
    781:{e:'🌫️',d:'tornado'},
    800:{e:'☀️',d:'clear sky'},801:{e:'🌤️',d:'mostly clear'},802:{e:'⛅',d:'partly cloudy'},
    803:{e:'☁️',d:'mostly cloudy'},804:{e:'☁️',d:'overcast'}
};
const we = c => WE[c] || (c >= 200 && c < 300 ? WE[200] : c >= 300 && c < 600 ? WE[500] : c >= 600 && c < 700 ? WE[600] : c === 800 ? WE[800] : WE[803]);

const cap = s => s.replace(/\b\w/g,c=>c.toUpperCase());
const dN = t => new Date(t*1e3).toLocaleDateString('en-US',{weekday:'short'});
const dF = t => new Date(t*1e3).toLocaleDateString('en-US',{weekday:'long'});
const fT = t => new Date(t*1e3).toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit',hour12:true});

function greet() {
    const n = new Date(), h = n.getHours();
    let g = 'Good Evening';
    if (h<12) g='Good Morning'; else if (h<17) g='Good Afternoon';
    E.greet.textContent = g;
    const dt = n.toLocaleDateString('en-US',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
    const tm = n.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit',hour12:true});
    E.date.innerHTML = `<span>${dt}</span><span class="dot"></span><span>${tm}</span>`;
    updateSkyBunny(h);
}

const BUNNY_MSGS = {
    morning: [
        'Good morning! ☀️',
        'Looks sunny today!',
        'Perfect for a walk!',
        'Have a great day!'
    ],
    afternoon: [
        'Carry water, it\'s hot!',
        'Stay cool out there!',
        'Great afternoon ahead!',
        'Time for a break?'
    ],
    evening: [
        'Lovely evening! 🌅',
        'Rain may arrive later 🌧️',
        'Nice sunset ahead!',
        'Cozy evening vibes!'
    ],
    night: [
        'Time to rest 🌙',
        'Goodnight, stargazer!',
        'See you tomorrow!',
        'Sweet dreams!'
    ]
};

function updateSkyBunny(h) {
    const bunny = document.getElementById('skyBunny');
    const accessory = document.getElementById('bunnyAccessory');
    const speech = document.getElementById('bunnySpeech');
    const sunglasses = document.getElementById('bunnySunglasses');
    if (!bunny) return;

    let period, accessoryHTML, isNight = false;

    if (sunglasses) sunglasses.style.display = 'none';
    bunny.classList.remove('sleep');

    if (h >= 6 && h < 12) {
        period = 'morning';
        accessoryHTML = '☀️';
    } else if (h >= 12 && h < 17) {
        period = 'afternoon';
        accessoryHTML = '';
        if (sunglasses) sunglasses.style.display = 'block';
    } else if (h >= 17 && h < 21) {
        period = 'evening';
        accessoryHTML = '🏮';
    } else {
        period = 'night';
        accessoryHTML = '🌙';
        isNight = true;
        bunny.classList.add('sleep');
    }

    accessory.innerHTML = accessoryHTML;
    accessory.className = 'skybunny-accessory';

    const msgs = BUNNY_MSGS[period];
    const msg = msgs[Math.floor(Math.random() * msgs.length)];
    speech.textContent = msg;
}

function updateBunnyWeather(desc, temp) {
    const speech = document.getElementById('bunnySpeech');
    if (!speech) return;
    const d = desc.toLowerCase();
    let msg;
    if (d.includes('rain') || d.includes('drizzle') || d.includes('thunder')) msg = 'Rain may arrive 🌧️';
    else if (d.includes('snow')) msg = 'Snowy outside! ❄️';
    else if (d.includes('clear') || d.includes('sunny')) msg = temp > 30 ? 'Hot & sunny! Stay cool ☀️' : 'Lovely clear day! ☀️';
    else if (d.includes('cloud') || d.includes('overcast')) msg = 'Cloudy but calm ☁️';
    else if (d.includes('fog') || d.includes('mist') || d.includes('haze')) msg = 'Bit foggy out there 🌫️';
    else if (temp > 35) msg = 'Very hot! Stay hydrated 💧';
    else if (temp < 10) msg = 'Chilly out! Dress warm 🧣';
    else msg = `Nice ${Math.round(temp)}°C day!`;
    speech.textContent = msg;
}

async function geo(city) {
    try{
        const r = await fetch(`${C.GEO}?q=${encodeURIComponent(city)}&limit=5`);
        if(r.ok){const d=await r.json();if(d.length)return d[0];}
    }catch(_){}
    const r=await fetch(`${C.DIR.GEO}?q=${encodeURIComponent(city)}&limit=5&appid=${C.KEY}`);
    if(!r.ok) throw new Error('Unable to search.');
    let d=await r.json();
    if(!d.length){
        const r2=await fetch(`${C.DIR.GEO}?q=${encodeURIComponent(city+',IN')}&limit=5&appid=${C.KEY}`);
        d=await r2.json();
    }
    if(!d.length) throw new Error(`City not found. Try adding a state/country (e.g., "${city}, Andhra Pradesh").`);
    return d[0];
}

async function wthr(lat, lon) {
    try{
        const r=await fetch(`${C.WTHR}?lat=${lat}&lon=${lon}`);
        if(r.ok) return await r.json();
    }catch(_){}
    const [curr,fcst]=await Promise.all([
        fetch(`${C.DIR.WTHR}?lat=${lat}&lon=${lon}&appid=${C.KEY}&units=metric`).then(r=>{if(!r.ok)throw new Error('Weather fetch failed.');return r.json();}),
        fetch(`${C.DIR.FCST}?lat=${lat}&lon=${lon}&appid=${C.KEY}&units=metric`).then(r=>{if(!r.ok)throw new Error('Forecast fetch failed.');return r.json();})
    ]);
    return {current:curr,forecast:fcst};
}

async function getW(city) { const g=await geo(city), w=await wthr(g.lat, g.lon); return {g,w}; }
async function getWC(lat,lon) { const w=await wthr(lat,lon); return {g:null,w}; }

function aggregateDaily(fcst) {
    const days = {};
    fcst.list.forEach(entry => {
        const d = new Date(entry.dt * 1000);
        const key = d.toISOString().split('T')[0];
        if (!days[key]) days[key] = { temps: [], weather: [], pops: [], dt: entry.dt };
        days[key].temps.push(entry.main.temp);
        days[key].weather.push(entry.weather[0].id);
        days[key].pops.push(entry.pop || 0);
    });
    const sorted = Object.keys(days).sort();
    return {
        time: sorted,
        temperature_2m_max: sorted.map(k => Math.max(...days[k].temps)),
        temperature_2m_min: sorted.map(k => Math.min(...days[k].temps)),
        weather_code: sorted.map(k => {
            const midday = days[k].weather[Math.min(3, days[k].weather.length - 1)];
            return midday;
        }),
        precipitation_probability_max: sorted.map(k => Math.round(Math.max(...days[k].pops) * 100)),
        sunrise: [],
        sunset: []
    };
}

function adapt(g, w) {
    const c = w.current;
    const info = we(c.weather[0].id);
    const daily = aggregateDaily(w.forecast);
    return {
        name: g ? g.name : c.name,
        sys: {
            country: g ? (g.country || '') : (c.sys.country || ''),
            state: g ? (g.state || '') : '',
            sunrise: c.sys.sunrise,
            sunset: c.sys.sunset
        },
        dt: c.dt,
        main: {
            temp: c.main.temp,
            feels_like: c.main.feels_like,
            humidity: c.main.humidity,
            pressure: c.main.pressure,
            temp_max: daily.temperature_2m_max[0],
            temp_min: daily.temperature_2m_min[0]
        },
        weather: [{ id: c.weather[0].id, desc: info.d, emoji: info.e }],
        wind: { speed: c.wind.speed },
        daily
    };
}

function adaptF(w) {
    const d = w.daily;
    return {
        daily: d.time.map((_, i) => {
            const info = we(d.weather_code[i]);
            return {
                dt: new Date(d.time[i] + 'T12:00:00').getTime() / 1e3,
                day: dF(new Date(d.time[i] + 'T12:00:00').getTime() / 1e3),
                hi: d.temperature_2m_max[i],
                lo: d.temperature_2m_min[i],
                rain: d.precipitation_probability_max[i] || 0,
                emoji: info.e,
                desc: info.d
            };
        }),
        raw: d
    };
}

function display(d) {
    const {name,sys,main,weather,wind,daily}=d;
    E.city.textContent=name; E.country.textContent=sys.state?`${sys.state}, ${sys.country}`:sys.country;
    E.temp.textContent=Math.round(main.temp);
    E.cond.textContent=cap(weather[0].desc);
    E.feels.textContent=Math.round(main.feels_like)+'°C';
    E.hi.textContent=Math.round(main.temp_max);
    E.lo.textContent=Math.round(main.temp_min);
    E.hum.textContent=main.humidity+'%';
    E.wind.textContent=(parseFloat(wind.speed)*3.6).toFixed(1)+' km/h';
    E.press.textContent=main.pressure+' hPa';
    E.feelsM.textContent=Math.round(main.feels_like)+'°C';
    E.emoji.textContent=weather[0].emoji;
    E.rise.textContent=fT(sys.sunrise);
    E.set.textContent=fT(sys.sunset);
    E.card.classList.remove('hidden');
    updateBunnyWeather(weather[0].desc, main.temp);
    E.err.classList.add('hidden');
    S.data=d;
    save(`${name}, ${sys.state ? sys.state + ', ' : ''}${sys.country}`);
    if(daily) displayF(adaptF({daily}));
}

function displayF(a) {
    S.fcast=a;
    E.fcast.innerHTML=a.daily.map(d=>
        `<div class="forecast-col">
            <div class="day">${d.day.substring(0,3)}</div>
            <span class="emoji">${d.emoji}</span>
            <span class="hi">${Math.round(d.hi)}°</span><span class="lo">${Math.round(d.lo)}°</span>
        </div>`
    ).join('');
    charts(a.daily);
}

function err(m) { E.errTxt.textContent=m; E.err.classList.remove('hidden'); E.card.classList.add('hidden'); setTimeout(()=>E.err.classList.add('hidden'),5e3); }
function load() { E.load.classList.remove('hidden'); E.card.classList.add('hidden'); E.err.classList.add('hidden'); }
function hide() { E.load.classList.add('hidden'); }

async function processPosition(p) {
    try {
        const lat=p.coords.latitude, lon=p.coords.longitude;
        const w=await wthr(lat,lon);
        const a=adapt(null,w);
        try {
            const r=await(await fetch(`${C.GEO_REV}?lat=${lat}&lon=${lon}&limit=1`)).json();
            if(r.length&&r[0]){a.name=r[0].name;a.sys.country=r[0].country||'';a.sys.state=r[0].state||'';}
        }catch(_){
            try{
                const r=await(await fetch(`${C.DIR.GEO_REV}?lat=${lat}&lon=${lon}&limit=1&appid=${C.KEY}`)).json();
                if(r.length&&r[0]){a.name=r[0].name;a.sys.country=r[0].country||'';a.sys.state=r[0].state||'';}
            }catch(_){}
        }
        display(a);
    }catch(e){err(e.message);}
    finally{hide();}
}

function charts(daily) {
    if(S.chartT) S.chartT.destroy();
    if(S.chartR) S.chartR.destroy();
    if(typeof Chart==='undefined') return;
    const lb=daily.map(d=>dN(d.dt));
    const c1=document.getElementById('tempTrendChart')?.getContext('2d');
    if(c1) S.chartT=new Chart(c1,{
        type:'line',
        data:{
            labels:lb,
            datasets:[{
                label:'High',data:daily.map(d=>Math.round(d.hi)),
                borderColor:'#F7DC6F',backgroundColor:'rgba(247,220,111,0.04)',
                tension:.4,fill:true,pointRadius:3,pointBackgroundColor:'#F7DC6F',
                borderWidth:2
            },{
                label:'Low',data:daily.map(d=>Math.round(d.lo)),
                borderColor:'#85C1E9',backgroundColor:'rgba(133,193,233,0.04)',
                tension:.4,fill:true,pointRadius:3,pointBackgroundColor:'#85C1E9',
                borderWidth:2
            }]
        },
        options:{
            responsive:true,maintainAspectRatio:false,
            plugins:{legend:{labels:{color:'rgba(255,255,255,0.35)',boxWidth:10,padding:6,font:{size:10}}}},
            scales:{
                x:{ticks:{color:'rgba(255,255,255,0.2)',font:{size:10}},grid:{color:'rgba(255,255,255,0.03)'}},
                y:{ticks:{color:'rgba(255,255,255,0.2)',font:{size:10}},grid:{color:'rgba(255,255,255,0.03)'}}
            }
        }
    });
    const c2=document.getElementById('rainfallChart')?.getContext('2d');
    if(c2) S.chartR=new Chart(c2,{
        type:'bar',
        data:{
            labels:lb,
            datasets:[{
                data:daily.map(d=>d.rain),
                backgroundColor:'rgba(100,168,255,0.88)',
                borderColor:'rgba(100,168,255,0.95)',
                borderWidth:1,borderRadius:4
            }]
        },
        options:{
            responsive:true,maintainAspectRatio:false,
            plugins:{legend:{display:false}},
            scales:{
                x:{ticks:{color:'rgba(255,255,255,0.2)',font:{size:10}},grid:{display:false}},
                y:{ticks:{color:'rgba(255,255,255,0.2)',font:{size:10}},grid:{color:'rgba(255,255,255,0.03)'},max:100}
            }
        }
    });
}

function save(c) {
    S.recent=S.recent.filter(s=>s.toLowerCase()!==c.toLowerCase());
    S.recent.unshift(c);
    if(S.recent.length>C.MAX_RECENT) S.recent.pop();
    localStorage.setItem('wr',JSON.stringify(S.recent));
    renderR();
}
function renderR() {
    if(!S.recent.length){E.recent.classList.add('hidden');return;}
    E.recent.classList.remove('hidden');
    E.recent.innerHTML=S.recent.map(c=>`<button class="recent-tag" data-city="${c}">${c}</button>`).join('');
}

async function aiQ(q) {
    if(!S.data&&!q.toLowerCase().includes(' in ')) return 'Search for a city first!';
    const cityMatch=q.match(/\bin\s+([a-zA-Z\s,.-]+?)(?:\?|$)/i);
    if(cityMatch){
        const cityName=cityMatch[1].trim();
        try{
            const{g,w}=await getW(cityName);
            const d=adapt(g,w);
            if(d.main){
                const t=d.main.temp,desc=d.weather[0].desc,fl=d.main.feels_like,h=d.main.humidity,ws=d.wind.speed;
                return `In ${d.name}: ${desc}, ${Math.round(t)}°C (feels ${Math.round(fl)}°C), ${h}% humidity, ${(ws*3.6).toFixed(1)} km/h wind.`;
            }
        }catch(e){
            return `Could not find weather for "${cityName}". Please check the spelling or try a different city.`;
        }
    }
    if(!S.data) return 'Search for a city first!';
    const {main,weather,wind}=S.data;
    const t=main.temp,desc=weather[0].desc,h=main.humidity,ws=parseFloat(wind.speed),fl=main.feels_like;
    const d=desc.toLowerCase();
    const rain=/rain|drizzle|thunder/.test(d),snow=d.includes('snow'),cloud=d.includes('cloud'),clear=d.includes('clear')||d.includes('fog');
    const ql=q.toLowerCase();
    if(ql.includes('rain')||ql.includes('umbrella')){
        if(rain) return 'Yes, it\'s raining now. Definitely carry an umbrella!';
        if(snow) return 'No rain but snowing. Wear a waterproof jacket.';
        if(cloud&&h>70) return 'Not raining yet but high humidity suggests rain may come. Carry an umbrella just in case.';
        return `No rain expected. Sky is ${clear?'clear':'cloudy but dry'}. No umbrella needed.`;
    }
    if(ql.includes('travel')||ql.includes('good weather')){
        if(rain||snow) return `${desc} — travel may be tricky. Drive carefully. ${Math.round(t)}°C.`;
        if(t>35) return `Hot at ${Math.round(t)}°C. Stay hydrated, avoid midday sun.`;
        if(t<5) return `Cold at ${Math.round(t)}°C. Dress warmly.`;
        if(clear) return `Perfect at ${Math.round(t)}°C with clear skies. Great day to travel!`;
        return `Decent weather at ${Math.round(t)}°C. ${cloud?'Cloudy but dry.':''}`;
    }
    return `${desc}, ${Math.round(t)}°C (feels ${Math.round(fl)}°C), ${h}% humidity. ${rain?'Rainy — indoor day.':clear?'Beautiful — enjoy outdoors!':'Decent conditions.'}`;
}

function locate() {
    if(!navigator.geolocation){ipLocate();return;}
    load();
    const cached=localStorage.getItem('ll');
    if(cached){
        try{
            const p=JSON.parse(cached);
            processPosition({coords:{latitude:p.lat,longitude:p.lon,accuracy:p.acc||0}});
        }catch(_){}
    }
    navigator.geolocation.getCurrentPosition(
        p => {try{localStorage.setItem('ll',JSON.stringify({lat:p.coords.latitude,lon:p.coords.longitude,acc:p.coords.accuracy||0,ts:Date.now()}));}catch(_){}processPosition(p);},
        function(e) {
            if(e.code===3&&!cached){ipLocate();return;}
            if(!cached){hide();err(e.code===1?'Location access denied. Enable location in browser settings.':'Unable to get location. Try searching for a city.');}
            if(cached){hide();}
        },
        C.GEO_OPT
    );
}

async function ipLocate() {
    load();
    try{
        const r=await(await fetch(C.IP_LOOKUP,{signal:AbortSignal.timeout(5000)})).json();
        if(r.status==='success'){
            processPosition({coords:{latitude:r.lat,longitude:r.lon,accuracy:50000}});
            return;
        }
    }catch(_){}
    hide();
    err('Unable to get location. Try searching for a city.');
}

async function search(c) {
    const v=(c||E.input.value).trim();
    if(!v){err('Enter a city name.');return;}
    load();
    try{const{g,w}=await getW(v);display(adapt(g,w));}
    catch(e){err(e.message);}
    finally{hide();}
}

async function aiQ(q) {
    const cityMatch=q.match(/\bin\s+([a-zA-Z\s,.-]+?)(?:\?|$)/i);
    if(cityMatch){
        const cityName=cityMatch[1].trim();
        try{
            const{g,w}=await getW(cityName);
            const d=adapt(g,w);
            if(d.main){
                const t=d.main.temp,desc=d.weather[0].desc,fl=d.main.feels_like,h=d.main.humidity,ws=d.wind.speed;
                return `In ${d.name}: ${desc}, ${Math.round(t)}°C (feels ${Math.round(fl)}°C), ${h}% humidity, ${(ws*3.6).toFixed(1)} km/h wind.`;
            }
        }catch(e){
            return `Could not find weather for "${cityName}". Please check the spelling or try a different city.`;
        }
    }
    if(!S.data) return 'Search for a city first!';
    const {main,weather,wind}=S.data;
    const t=main.temp,desc=weather[0].desc,h=main.humidity,ws=parseFloat(wind.speed),fl=main.feels_like;
    const d=desc.toLowerCase();
    const rain=/rain|drizzle|thunder/.test(d),snow=d.includes('snow'),cloud=d.includes('cloud'),clear=d.includes('clear')||d.includes('fog');
    const ql=q.toLowerCase();
    if(ql.includes('rain')||ql.includes('umbrella')){
        if(rain) return 'Yes, it\'s raining now. Definitely carry an umbrella!';
        if(snow) return 'No rain but snowing. Wear a waterproof jacket.';
        if(cloud&&h>70) return 'Not raining yet but high humidity suggests rain may come. Carry an umbrella just in case.';
        return `No rain expected. Sky is ${clear?'clear':'cloudy but dry'}. No umbrella needed.`;
    }
    if(ql.includes('travel')||ql.includes('good weather')){
        if(rain||snow) return `${desc} — travel may be tricky. Drive carefully. ${Math.round(t)}°C.`;
        if(t>35) return `Hot at ${Math.round(t)}°C. Stay hydrated, avoid midday sun.`;
        if(t<5) return `Cold at ${Math.round(t)}°C. Dress warmly.`;
        if(clear) return `Perfect at ${Math.round(t)}°C with clear skies. Great day to travel!`;
        return `Decent weather at ${Math.round(t)}°C. ${cloud?'Cloudy but dry.':''}`;
    }
    return `${desc}, ${Math.round(t)}°C (feels ${Math.round(fl)}°C), ${h}% humidity. ${rain?'Rainy — indoor day.':clear?'Beautiful — enjoy outdoors!':'Decent conditions.'}`;
}

function bind() {
    E.search.addEventListener('click',()=>search());
    E.input.addEventListener('keydown',e=>{if(e.key==='Enter')search();});
    E.locate.addEventListener('click',locate);
    E.recent.addEventListener('click',e=>{
        const t=e.target.closest('.recent-tag');
        if(t){E.input.value=t.dataset.city;search(t.dataset.city);}
    });
    E.chips.forEach(b=>{
        b.addEventListener('click',async ()=>{
            E.aiR.textContent=await aiQ(b.dataset.question);
            E.aiR.classList.remove('hidden');
        });
    });
    E.aiSend.addEventListener('click',async ()=>{
        const t=E.aiIn.value.trim();
        if(!t)return;
        E.aiR.textContent=await aiQ(t);
        E.aiR.classList.remove('hidden');
        E.aiIn.value='';
    });
    E.aiIn.addEventListener('keydown',e=>{if(e.key==='Enter')E.aiSend.click();});
}

function init() {
    greet();
    setInterval(greet,6e4);
    renderR();
    bind();
    if(S.recent.length) E.input.placeholder=`e.g., ${S.recent[0]}`;
}

document.addEventListener('DOMContentLoaded', init);
