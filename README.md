# TAUBENGAME

Koop-Shooter (Raycaster) für den Browser. Koop und Deathmatch sind wie vorher, dazu der **Story-Modus für 1 bis 4 Spieler**.

## Starten

- **Lokal:** `index.html` doppelklicken. Fertig.
- **Online:** Den kompletten Ordner bei einem beliebigen Hoster für statische Seiten hochladen
  (z. B. GitHub Pages, Netlify oder itch.io als HTML5-Spiel). Es gibt keinen Server-Teil –
  nur Dateien. Wichtig ist, dass `index.html` im Hauptordner liegt und die Ordner `js`, `css`
  und `assets` daneben.
- **Zusammen (bis zu 4):** Einer klickt auf „Story-Modus“, wählt seinen Charakter und schickt den
  4-stelligen Raum-Code. Die anderen klicken auf „Beitreten“, wählen ihren Charakter und geben
  den Code ein. Alle brauchen Internet (die Verbindung läuft direkt zwischen euch über PeerJS).

## Story-Modus

| Level | Karte | Wellen | Boss | Song |
|---|---|---|---|---|
| 1 | Taubenstudios | 3 | Lil M | Fühle mich wie Chief Keef 2012 |
| 2 | Taubenflughafen | 6 | Drachenlord | Skrrr Skrrr |
| 3 | Hafen Grill | 9 | SehrJamal | 17 |
| 4 | Dortmund Hbf | 12 | Jermaine | Cracker |
| 5 | Präsidentenstraße | 15 | Raphael | ballack |
| 6 | Ultimative Kampf Arena Bonn | 18 | Slimee Rebel | fur.jacket.swag.for.real |

- Start nur mit Faust und Pistole. Nach jedem Level: Case Opening (neue Waffe für beide), danach meldet sich Slime.
- 5 gemeinsame Leben pro Level (ab dem 3. Spieler eins mehr pro Spieler), Münzen sammeln: 50 Münzen = 1 Extraleben.
- Checkpoint alle 3 Wellen und direkt vor dem Boss. Bei Game Over geht es am Checkpoint weiter, die Waffen bleiben.
- Der Fortschritt wird im Browser des Hosts gespeichert („Fortsetzen“).
- `Enter`, `Leertaste` oder Klick: Dialoge und Bildschirme weiter.

## Steuerung

- Tastatur/Maus: `WASD` laufen, Maus umsehen, Klick schießen, Rechtsklick zielen (über Kimme und Korn, Sniper/Railgun mit Zielfernrohr), `Q` Ulti, `Leertaste` springen, `Shift` rennen, `1`–`9` oder Mausrad Waffe wechseln, `Esc` Spielmenü.
- Controller: linker Stick laufen, rechter Stick zielen, `RT` schießen, `X` Ulti, `A` springen, `LT` zielen, linken Stick drücken rennen, `RB`/`LB` Waffe, `Start` Spielmenü. In Menüs: Steuerkreuz, `A` auswählen, `B` zurück.
- Wer springt, weicht Geschossen am Boden aus (Bomben treffen trotzdem).
- Alle Tasten (laufen, rennen, springen, Ulti, Minimap, Ton, Pause, Sandbox) lassen sich unter **Einstellungen → Tastenbelegung** neu belegen. Die Pfeiltasten gehen immer zusätzlich.

### Einstellungen
- **Blickfeld** 60° bis 110° (normal 75°), auch im Spielmenü.
- **Grafik**: Hoch, Mittel (weniger Partikel), Niedrig (dazu einfacher Boden, flache Deko statt 3D-Modelle, kein Lichtschein in der Nacht, Anzeige in halber Auflösung). Für schwache Handys.
- **FPS-Grenze**: unbegrenzt, 60 oder 30 (spart Akku). **FPS anzeigen** blendet oben rechts die Bildrate ein.
- **Lautstärke** für Effekte und Musik mit Prozentanzeige. Die Regler wirken hörgerecht (quadratisch), damit auch leise Werte fein einstellbar sind. Pfeiltasten gehen, wenn der Regler ausgewählt ist.
- **Minimap** (Taste M, Controller Y, Handy KARTE): Radar → Übersicht → aus. Im Radar bist du der weiße Pfeil in der Mitte, oben ist deine Blickrichtung, der helle Kegel zeigt dein Sichtfeld. Mitspieler haben ihren Namen dran, wer außerhalb ist, steht am Rand in seiner Richtung.
- Gespeichert wird alles in `localStorage.hfSet`. Code: `js/settings.js`.
- **Hafen Grill** (nur Koop und Deathmatch): offene Nachtkarte an der Feldherrnstraße in Dortmund mit Hafen Restaurant, Havanna Café, Kiosk, Grünzug und Laternenlicht. Alles steht in `js/hafen.js`.
- Präsidentenstraße, Ultimative Kampf Arena Bonn und Hafen Grill haben Sprungfelder (blau leuchtend, auch auf der Minimap): drauflaufen, und du fliegst hoch und ein Stück in Blickrichtung. Damit kommst du über Autos, Container und Absperrungen und kannst auf ihnen landen (alle 3D-Objekte haben eine Höhe; normal springen reicht dafür nicht). Positionen stehen bei der Karte in `js/game.js` unter `jp`.

### Online-Verbindung
Klappt keine direkte Verbindung (Handy-Netz, Schul-/Firmen-WLAN, manche Router), braucht es einen Relay-Server (TURN). Standard sind die kostenlosen PeerJS-Server, die oft überlastet sind.
Eigener, zuverlässiger Relay: kostenlos bei Metered Open Relay (20 GB/Monat) anmelden und App-Namen und API-Key in `js/turn-config.js` eintragen.
Hängt eine Verbindung, baut das Spiel sie nach 22 Sekunden einmal neu auf und zeigt danach Tipps an.

## Accounts
Menüpunkt **Account**: Benutzername + Passwort. Gespeichert werden online Coins, Waffen, Skins, Story-Stand, Rekord und Charakter, auf jedem Gerät gleich.
Einrichtung: Firebase-Projekt mit E-Mail/Passwort-Anmeldung und Firestore, Regeln aus `firestore.rules`, Zugangsdaten in `js/firebase-config.js`.
Solange dort `null` steht, läuft das Spiel wie vorher ohne Accounts.

### Admin-Seite
`admin.html` (Adresse: `.../phoneversion/admin.html`, nirgends verlinkt): Übersicht über alle Accounts, Coins, Waffen, Skins, Story-Level und Rekord bearbeiten, Accounts sperren/entsperren, Fortschritt zurücksetzen.
Änderungen kommen beim Spieler sofort an, auch mitten im Spiel. Gesperrte Spieler werden sofort ausgeloggt.
Wer Admin ist, steht in den Firestore-Regeln (`firestore.rules`).

### Bestenliste und Statistik
Menüpunkt **Bestenliste**: die besten Spieler mit Account nach Kills, bester Welle, Gun-Game-Siegen und Coins. Darunter die eigene Statistik (Kills, Tode, K/D, beste Welle, Gun-Game-Siege, Spielzeit).
Kills und Tode zählen in jedem Modus außer Sandbox. Die Statistik wird mit dem Account gespeichert, die Bestenliste steht in Firestore unter `board`.

### Lobby-Liste
Unter **Beitreten** stehen alle offenen Spiele mit Host, Modus, Karte und Spielerzahl, Beitreten geht mit einem Klick. Der Raum-Code funktioniert weiter wie vorher.
Ein Spiel taucht dort auf, wenn der Host eingeloggt ist und das Spiel nicht voll ist. Unter dem Raum-Code gibt es einen Schalter, um es auszublenden. Firestore: `lobbies`.
Gesperrte Spieler verschwinden aus Bestenliste und Lobby-Liste.

## Gun Game
Unter „Koop & Deathmatch" den Modus **Gun Game** wählen. Jede Stufe hat eine feste Waffe, nach 2 Kills kommt die nächste (21 Stufen, vom Lasergewehr bis zur Pistole, dann Kreissäge und zum Schluss die Faust). Wer mit der Faust trifft, gewinnt, nach 7 Sekunden beginnt eine neue Runde.
Allein gegen endlos nachkommende Gegner, online als Wettrennen gegen die Mitspieler (rechts steht, wer auf welcher Stufe ist). Munition ist unendlich, Waffen wechseln geht nicht. Wer stirbt, verliert die Kills der aktuellen Stufe.
Die Reihenfolge steht oben in `js/gungame.js` (`GGL`).

## Fliegende Tauben
Ab Welle 2 kommen im Koop und in Gun Game **Tauben**. Sie kreisen über dir, kacken von oben (Schaden und das Bild ist kurz verschmiert) und stoßen ab und zu herab, um zu picken. Treffen kann man sie nur, wenn man hochzielt.
In Welle 10 kommt der Boss **Riesentaube**: Kackregen, ruft kleine Tauben, wird unter halber Energie wütend. Beide gibt es auch in der Sandbox. Code: `js/birds.js`.

## Sandbox
Unter „Koop & Deathmatch" den Modus **Sandbox (frei spielen)** wählen. Keine Wellen, alle Waffen sind freigeschaltet.
Mit **B** (Controller: Select, Handy: Knopf SANDBOX) öffnen sich die Werkzeuge: einzelne Gegner (die drei Typen aus dem Story-Modus, werwlf, EuroJunkie, Adam, YoungCola), 5 oder 15 zufällige und jeden Boss spawnen, Unverwundbar, volle Munition, Ulti ohne Wartezeit, Gegner einfrieren, alle töten oder entfernen, heilen.
In der Sandbox gibt es keine Coins und keinen Rekord.

## Handy
Läuft im Handy-Browser (Chrome, Safari), am besten quer. Beim Spielstart geht das Spiel in den Vollbildmodus (auf dem iPhone nicht möglich, dort einfach quer halten).
- Linke Bildschirmhälfte: Daumen auflegen und ziehen = laufen, ganz nach außen ziehen = rennen
- Rechte Bildschirmhälfte: wischen = umschauen
- FEUER (beim Gedrückthalten weiter wischen zum Zielen), ZIELEN an/aus, SPRUNG, ULTI, WAFFE wechseln, KARTE, ☰ Menü
- Story-Texte: irgendwo hintippen. Beim Schießen gibt es eine leichte Zielhilfe (nur auf dem Handy).
- Alles steht in `js/touch.js` und unten in `css/style.css`.

## Case-Shop (Koop und Deathmatch)

Es gibt kein Loadout mehr. In Koop und Deathmatch hast du alle Waffen dabei, die du freigeschaltet hast. Am Anfang sind das Faust und Pistole, dazu bekommst du 50 Start-Coins.

- **Coins verdienen:** in Koop und Story, 1 Coin pro 10 Punkte (normaler Kill = 1, Boss = 50). Im Deathmatch gibt es keine.
- **Kisten:**

| Kiste | Preis | Gewöhnlich | Selten | Episch | Legendär | ULTRA |
|---|---|---|---|---|---|---|
| Taubenkiste | 40 | 70 % | 25 % | 5 % | – | – |
| Silberkiste | 100 | 20 % | 45 % | 28 % | 7 % | – |
| Goldkiste | 220 | – | 15 % | 45 % | 32 % | 8 % |

- **Doppelte:** nur, wenn du alles aus der gezogenen Seltenheit schon hast; dann gibt es die Hälfte des Preises zurück. Eine Kiste, die nichts Neues mehr geben kann, wird gesperrt.
- Coins und Waffen werden im Browser gespeichert. Preise und Chancen stehen oben in `js/shop.js` (`CHESTS`).
- Im Story-Modus bleibt alles wie vorher (Start mit Pistole, Case Opening nach jedem Level).


### 15 neue Waffen (Nr. 18–32)
| Waffe | Seltenheit | Besonderheit |
|---|---|---|
| Desert Eagle | Selten | schwere Pistole, 48 Schaden |
| Doppelflinte | Selten | 14 Schrot, verheerend aus der Nähe |
| LMG | Episch | Trommelmagazin, 400 Schuss |
| DMR | Episch | halbautomatisch mit Zielfernrohr |
| Burst-Gewehr | Selten | 3 Schüsse pro Abzug |
| Tesla-Gewehr | Legendär | Blitz springt auf weitere Gegner über |
| Frostwerfer | Episch | kurze Reichweite, verlangsamt Gegner |
| Kreissäge | Legendär | Sägeblatt fliegt hin und zurück und schneidet durch alle |
| Molotow | Episch | setzt den Boden 5 Sekunden in Brand |
| Taubenwerfer | ULTRA | Tauben suchen sich selbst ein Ziel und explodieren |
| Harpune | Episch | 90 Schaden, durchbohrt alle Gegner in einer Linie |
| Raketenschwarm | Legendär | 4 Mini-Raketen pro Schuss, suchen selbst ein Ziel |
| Schwarzes Loch | ULTRA | Kugel bleibt stehen, zieht alle Gegner rein und explodiert |
| Shuriken | Selten | 3 Wurfsterne im Fächer, schneiden durch Gegner |
| Lasergewehr | Legendär | Dauerstrahl, trifft alle Gegner in der Linie |

### Skinkiste (120 Coins)
Gibt Skins für Waffen, die du schon besitzt. Rein optisch, gilt in allen Modi. Ein neuer Skin wird sofort ausgerüstet. Im Inventar auf eine Waffe klicken, dann kannst du den Skin wechseln oder auf Standard zurück.

| Seltenheit | Chance | Skins |
|---|---|---|
| Gewöhnlich | 38 % | Feuerrot, Eisblau, Arktisweiß, Blackout |
| Selten | 32 % | Wald-Tarn, Wüsten-Tarn, Schnee-Tarn, Bubblegum |
| Episch | 19 % | Taubenmuster, Neon (leuchtet), Lava (leuchtet) |
| Legendär | 9 % | Gold, Diamant |
| ULTRA | 2 % | Regenbogen (animiert), Galaxie (funkelt) |

15 Skins pro Waffe. Doppelte geben 50 % zurück. Skins stehen in `js/skins.js`.
## Waffen halten und zielen

Die Waffe ist ein echtes 3D-Modell wie in Call of Duty: schräg von hinten rechts, mit zwei Armen (rechts am Griff, links am Vordergriff). Die Modelle stehen in `js/vm.js`. Mit Rechtsklick (Controller: `LT`) zielst du: Die Waffe kommt in die Bildmitte, das Bild zoomt leicht, du läufst langsamer und die Schüsse streuen viel weniger. Sniper und Railgun haben ein Zielfernrohr mit stärkerem Zoom. Wie stark das Zielen die Streuung senkt, steht pro Waffe in `WP` (`js/game.js`) als `ads`.

Schüsse gehen dahin, wo das Fadenkreuz hinzeigt, auch nach oben und unten. Wer zu tief zielt, schießt in den Boden, wer zu hoch zielt, über den Gegner (drinnen in die Decke). Das gilt für Kugeln, Raketen und alle anderen Geschosse, auch online. Auf dem Handy und mit Controller zieht beim Schießen oder Zielen eine sanfte Zielhilfe die Höhe auf den Gegner im Fadenkreuz.

Neue Waffen: Sturmgewehr (AK, präzise beim Zielen), Maschinenpistole (UZI, sehr schnell), Armbrust (Bolzen durchschlägt Gegner), Minigun (muss erst anlaufen). Im Story-Modus kommen sie über das Case Opening.

## Charaktere und Ultis

Der Charakter lässt sich in allen Modi wählen. Jeder hat eine eigene Ulti (`Q` oder Controller `X`) mit eigener Mechanik:

| Charakter | Ulti | Abklingzeit | Was sie macht |
|---|---|---|---|
| taubenopa | Taubenwächter | 20 s | 5 Tauben kreisen 8 s um dich, picken Gegner und fangen feindliche Geschosse ab |
| EuroJunkie | Jackpot | 22 s | 7 s doppelter Schaden und 60 % schnelleres Feuer |
| Jxhn2k | Schattensprung | 10 s | Teleport bis 7 Felder nach vorn, Schaden an allem auf dem Weg, kurz unverwundbar |
| YoungCola | Cola-Pfütze | 18 s | klebrige Pfütze: Gegner verlangsamt, nehmen Schaden, am Ende Explosion |
| werwlf | Wolfsrausch | 22 s | Heulen schleudert Gegner weg, dann 8 s schneller und Treffer heilen dich |
| Adam | Steinhagel | 16 s | 14 Steine regnen auf die Stelle, auf die du zielst |
| Kerimsi | Dog-Tag-Bumerang | 9 s | 3 Dog Tags fliegen raus und zurück, treffen jeden Gegner zweimal |
| Sh1no | Bestechung | 20 s | getroffene Gegner kämpfen 8 s für dich und hauen dann ab (Bosse nehmen nur Schaden) |
| saesix | Moshpit | 18 s | betäubt alle Gegner im Umkreis 3 s, löscht feindliche Geschosse |
| Joshie | Laser-Blick | 16 s | 3 s Dauerstrahl, der deinem Blick folgt |
| wiktor12a | Bilderbombe | 30 s | wirft abwechselnd eins von zwei Bildern, riesige Explosion tötet alle Gegner im Umkreis (Bosse verlieren 35 %) |
| Cinko | Graffiti-Schuss | 18 s | Farbbombe sprüht Graffiti auf den Boden: Gegner darin für immer blind (Bosse 5 s) |
| Muro | Burger-Salve | 15 s | 3 Burger im Fächer, die beim Aufprall explodieren |
| souf | Herzschlag | 25 s | heilt das Team, holt Gefallene sofort zurück (im Story-Modus ohne Leben zu kosten), stößt Gegner weg |

## Sprache

Deutsch und Englisch, umschaltbar im Hauptmenü, in den Einstellungen und im Spielmenü. Die englischen Texte stehen in `js/lang.js`.

## Koop

Alle 5 Wellen kommt ein Boss, der Reihe nach: Lil M, Drachenlord, SehrJamal, Jermaine, Raphael, Jxhn2K, Slimee Rebel. Danach beginnt die Runde von vorn, nur stärker.

## Karte Taubenstudios
Die größte Karte im Spiel (64 x 64 Felder) und die erste mit **echten Stockwerken**. Nachts, mit Neon.
- **Tonstudio** über drei Etagen plus Dach: Lobby mit Empfang und Goldenen Schallplatten, Live-Raum A über zwei Etagen mit Schlagzeug, Flügel, Amps und Galerie, Regieräume mit großem Mischpult hinter Glas, Podcast-Studio (ON AIR), Hall of Fame, Mastering, Beat-Labor mit Synth-Wand, Lounge mit DJ-Pult und leuchtender Tanzfläche, Serverraum, Küche, Büro.
- **Treppenhaus** vom Erdgeschoss bis aufs Dach, außen eine **Feuertreppe**.
- **Fenster zum Zerschießen**: Scheibe kaputt schießen, dann durchlaufen oder aus dem 2. Stock auf die Straße springen. Online sieht jeder dieselben kaputten Scheiben.
- **Parkhaus** mit vier Decks, Rampen, Säulen und Autos. Auf dem obersten Deck schießt dich ein Sprungfeld rüber aufs Studiodach.
- **Straße** mit Autos, Laternen, Ampeln, Zebrastreifen und Bushaltestelle, dazu Hinterhof mit Basketballplatz, Gasse und Späti mit Tankstelle.
- Gegner finden über Treppen, Rampen und Feuertreppe zu dir, auch aufs Dach.
Code: `js/ml.js` (Stockwerk-Engine: Physik, Schüsse, Glas, Wegsuche), `js/mlrender.js` (Grafik), `js/studio.js` (die Karte selbst).

## Karte Taubenflughafen
Die größte Karte im Spiel (80 x 80 Felder), bei Tag, mit echten Stockwerken wie Taubenstudios.
- **Terminal**: Abflughalle über zwei Etagen mit Check-in-Inseln, Info-Stand und Abflugtafeln. Unten Kaffee, Presse, Burger und die **Sicherheitskontrolle** (Röntgen-Bänder, Metalldetektoren, Absperrbänder), dahinter die Treppe zu den Gates.
- **Gates A1 bis A3** oben mit Sitzreihen, Schaltern, Duty Free, Bar und Lounge. Die Glasfassade zum Vorfeld kann man zerschießen und rausspringen.
- **Fluggastbrücken** zu den Flugzeugen. Über Brücke A2 (oder die Heck-Treppe) kommt man in den **Jumbo** mit Sitzreihen und Bordküche.
- **Gepäckausgabe** mit Gepäckbändern und Treppe hoch zu den Gates.
- **Tower** mit Kanzel und Rundumblick, verbunden mit dem Terminal-Dach. Außen eine Feuertreppe aufs Dach.
- **Vorfeld** mit Flugzeugen, Schleppern, Gepäckwagen, Tankwagen, Treppenwagen und Containern, dazu Rollweg und **Startbahn**, **Hangar** mit Privatjet und eine Frachthalle.
- Landseite mit Straße, Taxis, Bushaltestellen, Hotel und großem Parkplatz.
- **Alle 2 Minuten startet ein Flugzeug**: Es rollt über den Rollweg, wendet, beschleunigt auf der Startbahn und hebt ab (mit Triebwerkslärm). Wer im Weg steht, wird überrollt. Der Start richtet sich nach der Uhrzeit, deshalb sehen ihn alle Spieler gleichzeitig.
Code: `js/airport.js`.

## Karte Dortmund Hbf
Der Dortmunder Hauptbahnhof mit Umgebung, nach Satellitenbild nachgebaut (96 x 96 Felder, Tag, echte Stockwerke).
- **Gleisfeld auf dem Damm** mit vier Bahnsteigen (Gleisschilder 6|7, 11|16, 21|23, 26|31) samt Dächern, Abfahrtstafeln und Bänken, dazu die **Kopfgleise** im Westen mit abgestelltem RE.
- **Personentunnel** unter den Gleisen mit Treppen zu jedem Bahnsteig, vom Empfangsgebäude bis zum **Nordausgang**.
- **Empfangsgebäude von 1952** am Königswall: hohe Halle mit den **fünf Glasbildern** (Bergmann, Stahl, Brauer, Eisenbahn, Bau), Schriftzug, weit vorkragendes Dach, Reisezentrum, Bäckerei, Presse, Burger-Restaurant, Galerie zum Kopfbahnsteig.
- **Vorplatz** mit U-Bahn-Pavillon, **Königswall** mit Baumreihen und Zebrastreifen, Taxistand und Parkplätze.
- Gegenüber: **Fußballmuseum** (begehbar, mit Pokalen und Mini-Spielfeld), **Platz der Deutschen Einheit** mit Weihnachtsmarkt und Tannenbaum, **Katharinentreppen** hoch zur Innenstadt, **Stadtbibliothek** (Glasrotunde) und das **Dortmunder U** mit goldenem U.
- Nordseite: Steinstraße, großer **Parkplatz Nord** und **Fernbus**-Haltestellen.
- **Züge**: ICE, RE und S-Bahn fahren regelmäßig ein, halten 20 Sekunden und fahren weiter (mit Signalhorn). Wer auf dem Gleis steht, wird überrollt, Gegner auch. Vom Gleis kommt man nur mit Springen wieder auf den Bahnsteig.
Code: `js/hbf.js`.

## Arenen (neu gebaut)
Die sechs alten Karten sind jetzt richtige Arenen mit Stockwerken (32 x 32 Felder). In der Kartenauswahl stehen zuerst die großen Karten (Hbf, Flughafen, Studios, Hafen Grill, Arena Bonn, Präsidentenstraße), danach die Arenen.
- **Lagerhalle:** Hochregale, auf denen man laufen kann, Laufsteg rundherum mit zwei Treppen, Brücke quer durch, Glasbüro, Stapler, Sprungfelder.
- **Ringlabyrinth:** Neon, zwei Mauerringe (der äußere ist oben begehbar), Turm in der Mitte mit Glaskabine und Brücke.
- **Höllenhalle:** Lava auf dem Boden (macht Schaden), sicher sind nur die Steinwege, die neun Pfeiler und der Altar. Oben verbinden Steinbrücken die Pfeiler (hoch kommt man mit den Sprungfeldern). Gegner laufen nicht freiwillig in die Lava.
- **Bunker:** Raumraster mit Kommandoraum, Dach über eine Rampe begehbar, vier Wachtürme mit Suchscheinwerfern, Sandsäcke, Container.
- **Kathedrale:** Emporen in beiden Seitenschiffen mit Treppen, bunte Glasfenster, erhöhter Altar, Orgelempore, Friedhof vor dem Eingang.
- **Dächer:** zehn Häuser, verbunden mit Planken und Rampen, Neonschilder, Gassen darunter.
Code: `js/arenas.js`.

## Karte Ultimative Kampf Arena Bonn
Nacht-Stadion am Rhein (64 x 64 Felder, echte Stockwerke), Story-Level 6 gegen Slimee Rebel.
- **Innenraum:** Boxring mit Seilen in der Mitte, darüber ein **LED-Würfel** (wechselt Schrift und Farbe), VIP-Stühle, Kommentatorentisch, Boxentürme, Sprungfelder.
- **Tribünen auf zwei Ebenen**, von unten bis oben begehbar, mit Mundlöchern zum Umlauf und zum oberen Gang. Darüber ein Dachring mit Flutlichtmasten.
- **Umlauf** unter den Tribünen mit Currywurst-Buden, Bars, Fanshop, WC und dem Gürtel in der Vitrine. Vier Treppen führen in den **oberen Gang** mit Fenstern nach draußen.
- **Pyro-Show:** alle 45 Sekunden. Erst sprühen Funken (Warnung), dann schießen Feuersäulen an acht Stellen um den Ring hoch. Wer drinsteht, nimmt Schaden, Gegner auch.
- **Außen:** Vorplatz mit Kassen, Absperrgittern, Imbisswagen und dem Schriftzug über dem Haupteingang, **Parkplatz** im Westen, **Backstage** mit Tourbussen und dem LED-**Einlauftunnel** im Norden, **Rheinpromenade** im Osten. Auf dem Rhein fährt regelmäßig ein **Partyschiff** vorbei, gegenüber leuchtet Beuel, am Himmel Siebengebirge und Post Tower.
Code: `js/bonn.js`.

## Karte Präsidentenstraße
Die Präsidentenstraße in Dortmund, nach Satellitenbild und Straßenansicht nachgebaut (72 x 72 Felder, Tag, 5 Etagen). Story-Level 5 gegen Raphael.
- **Kaiserstraße** im Norden mit Altbauten, Läden, Mittelstreifen und Baustelle an der Ecke. Hier **fahren Autos** in beide Richtungen: wer auf der Fahrbahn steht, wird angefahren (Gegner auch).
- **Doppelgasse** aus Kopfsteinpflaster mit Mittelstreifen (Querparken, Bäume, Ladesäule), dunkle Klinkerblöcke mit gebändertem Erdgeschoss, Hecken, Mülltonnen, Haustüren mit Hausnummern.
- **Hof an Nr. 9** mit Parkplätzen, danach der breite **Grünstreifen** mit großen Bäumen und Sandsteinblöcken bis zur **Davidisstraße**. Dahinter ein Park mit Graffiti-Mauer, Bank und Spielplatz.
- **Walderseehalle** im Westen ist begehbar (Turnhalle mit Körben und Sprossenwand). Durch Torbögen in den Blöcken kommt man in die Hinterhöfe.
- **Nr. 7 ist begehbar:** Treppenhaus mit echten Fenstern bis in den 4. Stock. Dort ist die leergeräumte Wohnung mit dem Klingelschild „Hoppek“ (ein paar Umzugskartons, Matratze, Leiter, Kühlschrank) mit Blick auf die Kaiserstraße und die Gasse.
Code: `js/praesi.js`.

## Battle Royale
- Alle Karten werden beim Laden zu einer Insel (232 x 232 Felder) zusammengesetzt: jede Karte wird normal gebaut und mit Versatz hineinkopiert (Wände, Böden, Licht, Deko, Lava). Unsichtbare Kartengrenzen fallen weg, in Außenwände werden Türen geschnitten, dazwischen liegen Straßen, Wiesen, Bäume und Autos (js/br.js).
- Ablauf: Jumbo-Jet fliegt quer über die Insel, Leertaste = Absprung (automatisch kurz vor Ende), freier Fall, dann Gleiten mit WASD. Kein Respawn, wer stirbt, schaut zu (Leertaste = nächster Spieler).
- Loot: etwa 460 Gegenstände; Waffen in 5 Seltenheiten (Gewöhnlich, Ungewöhnlich, Selten, Episch, Legendär), Munition, Verbandskasten (+40), Schild (+50). Drüberlaufen zum Aufheben.
- Sturm: 6 Phasen (warten, schrumpfen), Schaden steigt von 1 bis 14 pro Sekunde. Lila Sturmwand, Bildschirm färbt sich draußen lila, Radar und Karte (M) zeigen die Zonen.
- Bots füllen auf 30 Teilnehmer auf: eigene Wegsuche über alle Stockwerke, sammeln Loot, kämpfen mit Reaktionszeit und Streuung, laufen vor dem Sturm weg. Nach dem Sieg startet nach 12 s die nächste Runde.
- Fahrzeuge: 28 Autos und Transporter stehen auf Straßen und Wiesen. E = ein- und aussteigen, W/S Gas und Bremse, A/D lenken, Shift Turbo, Leertaste Handbremse. Mit der Maus schaut man sich um. Wer überfahren wird, nimmt Schaden (Tempo x 7) und wird weggeschleudert. Gegen Wände prallt man ab. Der Fahrer fährt selbst und schickt die Lage an den Host.
- Duos und Squads: Teamgröße Solo, Duo oder Squad im Battle-Royale-Menü. Freunde aus der Lobby kommen ins selbe Team, Bots füllen auf und spielen ebenfalls im Team (springen zusammen ab, bleiben beim Anführer, heben Teammates auf). Teammates können sich nicht treffen, haben grüne Namen und erscheinen auf dem Radar, links unten steht ihr Leben.
- Bot-Stärke (Leicht, Normal, Schwer) im Battle-Royale-Menü. Bots zielen ungenauer, reagieren später, drehen sich langsamer und machen weniger Schaden an echten Spielern (Leicht etwa 35 %, Normal etwa 55 %, Schwer etwa so viel wie vorher).
- Handy: Neben einem Auto oder einem niedergeschlagenen Teammate erscheint der gelbe E-Knopf (links neben ZIELEN). Antippen = einsteigen, im Auto heißt er RAUS. Gedrückt halten = Teammate aufheben. Im Auto lenkt der Stick, Stick weit ziehen = Turbo, SPRUNG = Handbremse.
- Fahren (Dezember 2026): Kamera hinter dem Auto (V oder CAM-Knopf schaltet auf Fahrersicht), weiche Lenkung, die bei hoher Geschwindigkeit ruhiger wird, Driften mit der Handbremse samt Reifenquietschen, an Wänden entlangrutschen statt hängen bleiben, Motor mit Gängen, runder Tacho mit Gang. Beim Fahren sind Waffenleiste und Fadenkreuz ausgeblendet.
- Die Insel in der Sandbox: In der Kartenauswahl gibt es die Battle-Royale-Insel als eigene Karte. Sie läuft als Sandbox (Koop und Gun Game werden dort zur Sandbox, Deathmatch geht auch). Es stehen 40 Autos bereit, man startet neben einem davon, und überfahrene Gegner nehmen Schaden. Damit die riesige Karte flüssig bleibt, rechnen die Gegner ihren Weg nur im Umkreis von 64 Feldern um die Spieler.
- Niedergeschlagen: Im Team ist man bei 0 Leben erst am Boden (80 Leben, kriechen mit 30 % Tempo, kein Schießen, blutet 3 pro Sekunde, im Sturm 6). Ein Teammate hält 3 Sekunden E daneben und hebt einen mit 35 Leben auf. Liegt das ganze Team, ist es raus. Es gewinnt das letzte Team.
- Beifahrer: bis zu 3 Mitfahrer pro Auto (E beim Auto mit Fahrer), Mitfahrer können schießen.
- Online: der Host rechnet alles. Loot wird nur bei Änderungen übertragen (entfernte Gegenstände), alle 6 s komplett. Bots werden kompakt verschickt.

## Charakter-Editor
- Beim ersten Start baut man seinen eigenen Charakter: Statur, Größe, Hautfarbe, Augen, Brauen, Mund, Gesicht, 14 Frisuren, Bärte, Brillen, 9 Kopfbedeckungen, 11 Oberteile, 9 Muster mit Nummer, 7 Hosen, 5 Schuhe, Halsschmuck, Extras, Handschuhe, Rücken (Rucksack, Umhang, Gitarre, Flügel), Tattoos. Jede Farbe aus Paletten oder frei wählbar (js/editor.js).
- Der Entwurf wird als Pixel-Sprite gezeichnet, samt Körperteilen für die 3D-Figur. Online wird er als kurzer Text verschickt, jeder Mitspieler sieht deinen Charakter. Bots im Battle Royale bekommen zufällige Charaktere.

## Erfolge und Itemshop
- 22 Erfolge (Kills, Kopftreffer, Glieder, Explosionen, Bosse, Wellen, Story, Gun Game, Online, Battle Royale, Spielzeit) mit Coins als Belohnung (js/ach.js).
- Die 14 Story-Charaktere sind gesperrt: erst den passenden Erfolg schaffen, dann im Itemshop mit Coins kaufen (600 bis 2500). Danach unter „Charakter“ auswählbar. Der eigene Charakter hat die Ulti Taubenwächter.
- Erfolge, Charaktere und Entwurf werden mit dem Account gespeichert.

## Menü
- Neues Menü: Leiste oben (Spielen, Charakter, Itemshop, Cases, Erfolge, Bestenliste, Coins, Account, Einstellungen), links der eigene Charakter, rechts große Karten für Battle Royale, Story, Koop & Deathmatch und Beitreten. Angepasst für Handys quer.
- Lobbys: bis 8 Spieler statt 4.

## Treffer und Gore
- Trefferzonen: Kopf (oberste 20 % der Figur, 1,5-facher Schaden), Rumpf, Beine. Bei eigenem Kopftreffer: Marker „KOPFTREFFER“ am Fadenkreuz und ein eigener Ton.
- Zucken: Rumpftreffer werfen den Oberkörper zurück, Kopftreffer schleudern den Kopf nach hinten, Beintreffer lassen die Knie einknicken.
- Wunden: Jeder Treffer hinterlässt eine Wunde genau an der Stelle (Kopf, Rumpf, linkes oder rechtes Bein), aus der Blut herunterläuft. Bis zu 14 Wunden pro Gegner, sie bleiben auch an der Leiche.
- Mehr Blut: größere Spritzer, Austrittsspritzer nach hinten, Blutnebel bei Kopftreffern. Blutflecken bleiben 60 s liegen (bis 220 Stück).
- 3D-Leichen: Gegner fallen als 3D-Figur vom Schützen weg (nach hinten oder nach vorn zusammengesackt), Arme fallen mit. Leichen bleiben 14 s liegen.
- Kopf platzt: Kopfschuss-Kills mit viel Schaden (oder zufällig) sprengen den Kopf weg. Kopfstück und Hirnmasse fliegen, aus dem Hals spritzt eine Blutfontäne. Nicht bei Bossen.
- Blut auf dem Bildschirm, wenn man einen Gegner aus nächster Nähe tötet.

- Gliedmaßen: Starke Treffer (viel Schaden im selben Moment, z. B. Schrot aus der Nähe, Revolver, Sniper, Explosion) auf Arm oder Bein reißen das Glied ab. Es fliegt weg, der Stumpf blutet weiter. Ohne Bein humpelt der Gegner (45 % Tempo), ohne beide Beine kriecht er. Ohne Arm macht er weniger Schaden.
- Schwächer durch starke Treffer: Jeder starke Treffer lässt den Gegner kurz taumeln und macht ihn dauerhaft langsamer und schwächer (bis zu 50 %).
- Halbtote: Etwa jeder fünfte Gegner stirbt nicht sofort, sondern kriecht noch 4,5 bis 7 Sekunden blutend auf dem Bauch weiter und zieht eine Blutspur. Ein Schuss erledigt ihn, sonst verblutet er.
- Kurz vor dem Tod harmlos: Kriechende und fast tote Gegner (unter 15 % Leben) greifen weiter an und schießen, machen aber keinen Schaden mehr. Gilt nicht für Bosse.
- Blut an Wänden: Steht hinter dem Gegner eine Wand, klebt das Blut daran und läuft langsam herunter.
- Blutige Fußspuren: Wer durch eine Blutlache läuft (Spieler und Gegner), hinterlässt ein paar Schritte lang rote Abdrücke.
- Explosionen und zerschossene Leichen zerfallen in echte Körperteile (Kopf, Rumpf, Arme, Beine).
- Blutige Waffe: Nach Kills aus nächster Nähe (besonders mit der Faust) ist die eigene Waffe blutverschmiert, das verblasst in 30 Sekunden.
- Leichen reagieren: Schüsse auf Leichen lassen sie zucken und bluten, nach genug Schaden platzen sie.

- Feuer: Flammenwerfer und Molotow setzen Gegner 3,5 s in Brand. Brennende Gegner rennen panisch herum (greifen nicht an), nehmen laufend Schaden, verkohlen schwarz und qualmen. Leichen brennen weiter. Bosse brennen kürzer und rennen nicht weg.
- Eis: Der Frostwerfer friert Gegner nach etwa 10 Treffern 4,5 s komplett ein (blau, bewegungslos). Der nächste normale Treffer lässt sie in Eis- und Körperstücke zerspringen. Feuer taut sie wieder auf.
- An die Wand nageln: Sniper, Railgun, Armbrust und Harpune schleudern den getöteten Gegner an die Wand dahinter (bis 4,5 Felder). Er hängt dort gut 2 Sekunden mit Blut an der Wand und rutscht dann herunter.
- Gedärme: Explosionen und starke Bauchtreffer lassen Gedärme rausfliegen, die liegen bleiben. Manche Kriecher ziehen Gedärme hinter sich her.
- Blutregen: Bei Explosions-Kills regnet Blut von oben herab.
- Spieler-Gore: Mitspieler (Koop und Deathmatch) bekommen Wunden, bluten, spritzen Blut an Wände und sterben als 3D-Leiche, bei viel Schaden mit platzendem Kopf oder in Stücken.
- Eigenes Blut: Wenn man getroffen wird, spritzt Blut auf den Bildschirm und es blitzt rot. Unter 45 Leben pulsiert der Bildschirmrand rot, unter 25 tropft Blut.
- Extrem: mehr Spritzer, Blutflecken bleiben 75 s (bis 320 Stück), Leichen 16 s. Kein Ausschalter.

## Nicht stecken bleiben
- Beim Wiedereinstieg werden nur Punkte genommen, an denen man in mindestens 4 von 8 Richtungen weglaufen kann und die nicht in Lava liegen.
- Notausgang: Will man laufen, kommt aber in keine Richtung weg, wird man nach 0,7 Sekunden an die nächste freie Stelle gesetzt (Suche bis 4 Felder, auf passender Höhe). Gegen eine Wand laufen löst das nicht aus.

## Gegner finden
- Sind nur noch 5 oder weniger Gegner übrig, oder hat man 4 Sekunden lang keinen gesehen, zeigen rote Pfeile um das Fadenkreuz zu den 3 nächsten Gegnern, die man gerade nicht sieht (Bosse lila). Daneben steht die Entfernung, ↑ oder ↓ wenn der Gegner ein Stockwerk höher oder tiefer ist.
- Auf dem Radar erscheinen Gegner außerhalb der Reichweite als Punkt am Rand, in ihrer Richtung.

## 3D-Figuren
Gegner, Story-Bosse und Mitspieler sind 3D-Pixelfiguren aus ihren Sprites (`js/figures.js`, Teile in `js/figdata.js`, erzeugt mit `tools/vox_seg.py`).
- 3D bis etwa 14 Felder (Grafik niedrig: 8). Nahe Figuren (die 5 nächsten, bis etwa 10 Felder; Grafik niedrig: 3 bis 6 Felder) haben runde Körperteile: achteckige Querschnitte, deren Breite Zeile für Zeile dem Umriss folgt, das Pixelbild ist vorne herumgelegt. Beine und Arme haben Knie und Ellbogen, die Gelenke überlappen, damit keine Spalten entstehen. Arme sind gleichmäßig dick. Weitere nahe Figuren sind einfache Klötze, weit entfernte bleiben flache Sprites.
- Saubere Texturen: die dunkle Pixel-Kontur der Sprites wird entfernt und durch die Innenfarbe ersetzt, Ränder werden nach außen aufgefüllt (keine schwarzen Kanten oder Lichtsäume an den Nähten).
- Licht: jede Fläche wird nach ihrer Ausrichtung zum Licht (schräg von oben) heller oder dunkler, so wirken Körper rund. 6 Helligkeitsstufen pro Figur, zwischengespeichert.
- Die Seiten zeigen geglättete Farben vom Rand (Rumpf: Shirtfarbe, Beine: Hosenfarbe), der Hinterkopf die Haarfarbe. Bei den 2 nächsten Figuren werden die Vorderflächen verzerrungsfrei als Dreiecke gezeichnet.
- Beim Laufen schwingen Beine und Arme, Knie knicken ein, die Figur dreht sich in Laufrichtung. Beim Angriff gehen die Arme hoch, wütende Bosse leuchten rot.
- Mitspieler halten ihre aktuelle Waffe mit beiden Händen nach vorn (Pistole, Gewehr, Raketenwerfer, Minigun ...), beim Schießen blitzt das Mündungsfeuer.
- Mehrkosten im schlimmsten Fall (12 Gegner im Umkreis von 2 bis 5 Feldern, Test ohne Grafikkarte): etwa 3,5 ms pro Bild.

## Aufbau

```
index.html            Menü
css/style.css         Aussehen des Menüs
js/game.js            Engine: Karten, Waffen, Gegner, Netzwerk, Grafik
js/fx.js              Waffensounds, Waffen-Symbole, Geschosse, Explosionen
js/skins.js           Waffen-Skins (Farben, Muster, Vorschaubilder)
js/gore.js            Treffer- und Todes-Effekte (Blut, Umfallen, Zerplatzen, Blutflecken)
js/screams.js         Todesschreie und Schmerzlaute der Gegner (assets/sfx/scream1-5, pain1-3)
js/deco3d.js          Echte 3D-Modelle für Autos, Container, Zäune, Poller, Tische usw. und Hitboxen für alle Deko
js/account.js         Accounts (Firebase): Einloggen, Fortschritt online speichern
js/online.js          Statistik, Bestenliste und Lobby-Liste (Firebase)
js/settings.js        Einstellungen: Blickfeld, Grafik, FPS-Grenze, Tastenbelegung
js/gungame.js         Gun-Game-Modus
js/birds.js           Fliegende Tauben und Boss Riesentaube
js/firebase-config.js Firebase-Zugangsdaten (null = ohne Accounts)
js/sandbox.js         Sandbox-Modus (frei spielen, Gegner/Bosse spawnen, Unverwundbar usw.)
js/mappick.js         Kartenauswahl mit Vorschaubildern (Bilder in assets/maps)
js/touch.js           Handy-Steuerung (Stick, Knöpfe, Vollbild, Zielhilfe)
js/hafen.js           Karte Hafen Grill (Nacht): Fassaden, Deko, Lichter, Nachthimmel
js/figures.js         3D-Pixelfiguren (Gegner, Bosse, Mitspieler) mit Lauf-Animation und Waffen
js/figdata.js         Körperteile je Sprite (automatisch erzeugt)
js/praesi.js          Karte Präsidentenstraße: Straßenzug, Nr. 7 mit Treppenhaus, Verkehr auf der Kaiserstraße
js/bonn.js            Karte Ultimative Kampf Arena Bonn: Stadion, Pyro-Show, Partyschiff
js/arenas.js          Die sechs Arenen (Lagerhalle, Ringlabyrinth, Höllenhalle, Bunker, Kathedrale, Dächer)
js/hbf.js             Karte Dortmund Hbf: Bahnhof, Tunnel, Empfangsgebäude, Umgebung, fahrende Züge
js/airport.js         Karte Taubenflughafen: Terminal, Flugzeuge (auch das startende), Tower, Hangar, Parkplatz
js/studio.js          Karte Taubenstudios: Studio, Parkhaus, Straße, 3D-Modelle (Mikros, Mischpult usw.)
js/ml.js              Stockwerk-Engine: Ebenen, Treppen, Glas, Physik, Wegsuche über Etagen
js/mlrender.js        Grafik für Karten mit Stockwerken (Tiefenpuffer, Figuren richtig verdeckt)
js/vm.js              Waffe in der Ego-Ansicht (3D-Modelle, Arme, Zielen)
js/story.js           Story-Modus: Level, Bosse, Wellen, Case Opening, Slimes Texte
js/menu.js            Menü, Spielmenü (Esc), Feuer-Logo, Kamerafahrt im Hintergrund
js/ult.js             Ultis der Charaktere
js/shop.js            Case-Shop und Coins
js/lang.js            Englische Übersetzung
js/peerjs.min.js      Netzwerk-Bibliothek (liegt lokal bei, kein CDN nötig)
assets/sprites/*.png  Charaktere, Gegner, Bosse
assets/music/*.mp3    ein Song pro Level
assets/sfx/*.wav      ein Sound pro Waffe (Datei ersetzen = Sound ersetzen)
```

## Schnell anpassen (alles oben in `js/story.js`)

- `LEVELS` – Karte, Name und Song pro Level
- `WAVES_PER_LEVEL` – 3 bedeutet 3/6/9/12/15/18 Wellen, 5 wäre 5/10/15/20/25/30
- `BOSS` – Leben, Tempo und Angriffe der Bosse
- `CASEP` – welche Waffen nach welchem Level in der Kiste sein können
- `DLG` – Slimes Sprüche
- `pt` / `rt` bei den Bossen – womit sie schießen (Feuer, Becher, Messer, Musiknoten, Giftschädel, Kugelblitz ...)
- Lautstärke einzelner Waffen: `SFXV` oben in `js/fx.js`
- `CHARS` (story.js) – Charaktere, Name und Abklingzeit der Ulti; Wirkung und Beschreibung in `js/ult.js`

## Admin-Panel (admin.html)
- Pro Spieler: Coins, Waffen, Story, Rekord, Sperre wie bisher.
- Neu: Skins einzeln pro Skin (Haken = Skin für alle Waffen, halber Haken = nur für manche), Statistik (Kills, Kopftreffer, BR-Siege, Spielzeit …), Erfolge zum An- und Abhaken, gekaufte Charaktere, eigenen Charakter zurücksetzen (dann öffnet sich beim nächsten Start der Editor).
- Erfolge bauen aufeinander auf: Haken bei 250 Kills setzt auch 1 und 50 Kills. Die Statistik wird passend mitgezogen, damit das Spiel einen entfernten Erfolg nicht sofort wieder vergibt.
- Änderungen kommen sofort beim Spieler an, auch mitten im Spiel.

## Karte Stuttgart Hbf (js/s21.js)
- Nach Satellitenbildern, Stand Dezember 2026 (Eröffnung von Stuttgart 21 verschoben, alles noch Baustelle). Maßstab 1 Feld = 2,5 m, die Karte ist so gedreht, dass die Gleise nach oben zeigen.
- Fernwanderweg: der provisorische Fußgängertunnel vom Querbahnsteig um die Baugrube bis zum Arnulf-Klett-Platz. Verlauf aus dem Satellitenbild abgemessen: rund 214 m Gang, davon die letzten 44 m als Rampe hinunter zur Straße, danach Treppe in die Klett-Passage und wieder hoch zur Königstraße. Im Tunnel Wegweiser, „Noch … m“-Schilder, Plakate, Fenster zur Baustelle und das Fernwanderweg-Graffiti.
- Kopfbahnhof mit 16 Gleisen, Bahnsteigdächern und Prellböcken; Regionalzüge und ICE fahren ein und rückwärts wieder hinaus. Interims-Querbahnsteig mit Kiosk, InfoTurm daneben.
- Baugrube = Dach des Tiefbahnhofs mit 29 Lichtaugen (weiß abgedeckt, manche in gelber Schalung, drei offen), Kräne, Bagger, Bewehrung. Darunter die zwei Stockwerke hohe Halle mit Kelchstützen und vier Bahnsteigen, erreichbar über die Baustraße im Osten oder durch die offenen Lichtaugen.
- Bonatzbau mit Turm und Uhren, Große Schalterhalle (im Umbau), Arnulf-Klett-Platz mit Bushaltestelle, Klett-Passage, Königstraße, Schlossgarten, LBBW und Heilbronner Straße.
