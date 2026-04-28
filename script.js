// إنشاء الخريطة
const map = L.map('map', { zoomControl: false }).setView([28.5, 31.0], 7);

L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png')
.addTo(map);

// الساعة
function updateClock() {
    const now = new Date();
    document.getElementById('clock-txt').innerText =
        now.toLocaleTimeString('ar-EG');
}
setInterval(updateClock, 1000);
updateClock();

// البيانات (نفس الأصل)
const locations = [
    { name: "رَفَحُ", coords: [31.2788, 34.2401], type: "تاريخي", cost: 100 },
    { name: "العريش", coords: [31.1306, 33.8038], type: "تاريخي", cost: 150 }
];

// الصوت
function speakAI(text, lang) {
    const msg = new SpeechSynthesisUtterance(text);
    msg.lang = lang === 'ar' ? 'ar-EG' : 'en-US';
    window.speechSynthesis.speak(msg);
}

// الرحلة
function planMyTrip() {
    const budget = parseFloat(document.getElementById('budget').value) || 0;
    const type = document.getElementById('type').value;

    let myPath = locations.filter(l => l.type === type && l.cost <= budget);

    document.getElementById('result-card').style.display = 'block';

    let list = "";
    myPath.forEach((s, i) => list += `<div>${i+1}. ${s.name}</div>`);

    document.getElementById('route-summary').innerText =
        `عدد المحطات: ${myPath.length}`;

    document.getElementById('itinerary-list').innerHTML = list;
}

// المسافة
let totalM = 0;
for (let i = 0; i < locations.length - 1; i++) {
    totalM += map.distance(locations[i].coords, locations[i+1].coords);
}

document.getElementById('total-km').innerText = Math.round(totalM / 1000);