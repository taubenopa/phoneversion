// TAUBENGAME - Kartenauswahl mit Vorschaubild, Beschreibung und Merkmalen (Koop & Deathmatch)
// Die Bilder liegen in assets/maps/m0.jpg ... m11.jpg. Die eigentliche Auswahl steckt weiter im versteckten <select id="mp">.
const MAPINFO=[
 {de:'Große Lagerhalle mit begehbaren Hochregalen, Laufsteg rundherum, Brücke quer durch und Glasbüro. Sprungfelder bringen dich nach oben.',en:'Big warehouse with walkable high racks, a catwalk all around, a bridge across and a glass office. Jump pads take you up.',t:[['Stockwerke','Floors'],['Halle','Hall'],['Sprungfelder','Jump pads']]},
 {de:'Neon-Labyrinth aus zwei Mauerringen, auf denen man laufen kann. In der Mitte ein Turm mit Glaskabine und Brücke.',en:'Neon maze of two wall rings you can walk on. A tower with a glass booth and a bridge in the middle.',t:[['Stockwerke','Floors'],['Neon','Neon'],['Eng','Tight']]},
 {de:'Halle voller Lava: nur Steinwege, Pfeiler und der Altar sind sicher. Oben verbinden Steinbrücken die Pfeiler.',en:'Hall full of lava: only stone paths, pillars and the altar are safe. Stone bridges link the pillars up top.',t:[['Lava','Lava'],['Stockwerke','Floors'],['Sprungfelder','Jump pads']]},
 {de:'Militärbunker mit Raumraster und Kommandoraum, begehbarem Dach und vier Wachtürmen mit Suchscheinwerfern.',en:'Military bunker with a grid of rooms and a command room, a walkable roof and four watchtowers with searchlights.',t:[['Draußen','Outdoor'],['Nacht','Night'],['Räume','Rooms']]},
 {de:'Kathedrale mit Emporen, Säulengängen, bunten Glasfenstern, Altar und Orgelempore. Draußen ein Friedhof.',en:'Cathedral with galleries, colonnades, stained glass, an altar and an organ loft. A graveyard outside.',t:[['Stockwerke','Floors'],['Halle','Hall'],['Weit','Long']]},
 {de:'Nachts über den Dächern: zehn Häuser, verbunden mit Planken und Rampen, Neonschilder und Gassen darunter.',en:'Rooftops at night: ten buildings linked by planks and ramps, neon signs and alleys below.',t:[['Draußen','Outdoor'],['Nacht','Night'],['Dächer','Rooftops']]},
 {de:'Die echte Präsidentenstraße in Dortmund: Klinkerblöcke, Doppelgasse mit Mittelstreifen, Hof an Nr. 9, Grünstreifen bis zur Davidisstraße, Walderseehalle. Auf der Kaiserstraße fahren Autos. Nr. 7 ist begehbar bis in den 4. Stock.',en:'The real Präsidentenstraße in Dortmund: brick blocks, a twin lane with a middle strip, the courtyard at no. 9, a green strip down to Davidisstraße, the Walderseehalle gym. Cars drive on Kaiserstraße. No. 7 can be entered up to the 4th floor.',t:[['Echt','Real'],['Stockwerke','Floors'],['Tag','Day']]},
 {de:'Nacht-Stadion am Rhein: Ring mit LED-Würfel, Tribünen auf zwei Ebenen, Umlauf mit Kiosken, Dachumgang. Alle 45 Sekunden Pyro-Show am Ring, draußen fährt ein Partyschiff vorbei.',en:'Night stadium on the Rhine: a ring under an LED cube, two-tier stands, a concourse with food stands, a roof walkway. Pyro show at the ring every 45 seconds, a party boat passes outside.',t:[['Riesig','Huge'],['Stockwerke','Floors'],['Nacht','Night']]},
 {de:'Nachts an der Feldherrnstraße vor dem Hafen Restaurant. Offen, mit Laternenlicht.',en:'Night at Feldherrnstraße outside the Hafen Restaurant. Open, lit by street lamps.',t:[['Draußen','Outdoor'],['Nacht','Night'],['Sprungfelder','Jump pads']]},
 {de:'Riesiges Tonstudio über drei Etagen, Fenster zum Zerschießen, Parkhaus mit vier Decks.',en:'Huge three-floor recording studio, breakable windows, a four-deck parking garage.',t:[['Riesig','Huge'],['Stockwerke','Floors'],['Nacht','Night']]},
 {de:'Riesiger Flughafen bei Tag: Terminal mit Läden und Sicherheitskontrolle, begehbarer Jumbo, Tower und Hangar. Alle 2 Minuten startet ein Flugzeug.',en:'Huge airport by day: terminal with shops and security, a walk-in jumbo jet, tower and hangar. A plane takes off every 2 minutes.',t:[['Riesig','Huge'],['Stockwerke','Floors'],['Tag','Day']]},
 {de:'Dortmunder Hauptbahnhof nach Satellitenbild: Bahnsteige auf dem Damm, Tunnel, Empfangshalle mit Glasbildern, Fußballmuseum, Weihnachtsmarkt. Züge fahren ein und ab.',en:'Dortmund main station from satellite view: platforms on the embankment, tunnel, hall with stained glass, football museum, Christmas market. Trains come and go.',t:[['Riesig','Huge'],['Echt','Real'],['Züge','Trains']]}];
function mapPickInit(){
 const box=$('maps'),sel=$('mp');if(!box||!sel)return;
 const ORDER=[11,10,9,8,7,6,0,1,2,3,4,5];   // neue große Karten zuerst, dann die Arenen
 const opts=[...sel.options];opts.sort((a,b)=>{const ia=ORDER.indexOf(+a.value),ib=ORDER.indexOf(+b.value);return(ia<0?99:ia)-(ib<0?99:ib)});for(const o of opts)sel.appendChild(o);
 const sv=(()=>{try{return localStorage.hfMap}catch(e){}})();let cur=sv!=null&&sv!==''?+sv:ORDER[0];if(!opts.some(o=>+o.value===cur))cur=ORDER[0];sel.value=cur;
 box.innerHTML='';
 for(const o of sel.options){const i=+o.value,inf=MAPINFO[i]||{de:'',en:'',t:[]},b=document.createElement('button');b.type='button';b.className='mapc'+(i===cur?' on':'');b.dataset.i=i;
  const nmDe=o.dataset.de||o.textContent,nmEn=o.dataset.en||nmDe,en=typeof LANG!='undefined'&&LANG=='en';
  b.innerHTML='<span class="mi"><img src="assets/maps/m'+i+'.jpg" alt="" loading="lazy"></span><span class="mt"><b data-de="'+nmDe+'" data-en="'+nmEn+'">'+(en?nmEn:nmDe)+'</b>'+
   '<span class="md" data-de="'+inf.de+'" data-en="'+inf.en+'">'+(en?inf.en:inf.de)+'</span><span class="mg">'+inf.t.map(q=>'<i data-de="'+q[0]+'" data-en="'+q[1]+'">'+(en?q[1]:q[0])+'</i>').join('')+'</span></span>';
  b.onclick=()=>{sel.value=i;try{localStorage.hfMap=i}catch(e){}box.querySelectorAll('.mapc').forEach(c=>c.classList.toggle('on',c===b));try{click()}catch(e){}};
  box.appendChild(b)}
}
// Versionsanzeige unten links im Menue (aus der ?v=... Nummer der Skripte), damit man sieht, ob das neueste Update geladen ist
(function(){try{const s=document.querySelector('script[src*="game.js"]'),v=(s.src.match(/v=(\d{12})/)||[])[1];if(!v)return;
 const el=document.createElement('div');el.id='ver';el.textContent='Version '+v.slice(6,8)+'.'+v.slice(4,6)+'. '+v.slice(8,10)+':'+v.slice(10,12);document.body.appendChild(el)}catch(e){}})();
