// Eigener Relay-Server (TURN) fuer Online-Spiele, wenn keine direkte Verbindung klappt.
// Kostenlos bei Metered "Open Relay" (20 GB im Monat): https://www.metered.ca/tools/openrelay/
// Nach der Anmeldung dort den App-Namen (aus  <name>.metered.live) und den API-Key eintragen.
// Leer lassen = nur die kostenlosen Standard-Server von PeerJS (oft ueberlastet).
const TURN_CFG={app:'',key:''};
