# Howto – Shutter Manager 1.12.2

Die Oberfläche verwendet das lokal mitgelieferte HA UI Kit 1.7.0 für Symbole, Farben, Schriften, Abstände, Programm-Aktionen und Dialoge. Sortiergriffe nutzen die HA-Akzentfarbe. Dialoge unterstützen Escape, begrenzte Tab-Navigation und die Rückkehr zum auslösenden Bedienelement. Die UI-Version steht in Einstellungen und Hilfe. Programmname, Zusatztexte und Fahrten sind mit der gemeinsamen Einrückung von 28 px bündig ausgerichtet. Allgemeine Symbolbuttons behalten ihren UI-Kit-Abstand.

Der Shutter Manager verbindet Zeitprogramme, übergeordnete Beschattungsprogramme und Öffnungsprogramme. Ab 1.3.0 enthalten die Geräteeinstellungen nur Sensorzuordnungen und Kontakte. Gemeinsame Schwellenwerte, Verzögerungen, Gültigkeit und Fahrziele werden im Programm gepflegt. Das reine Zuordnen eines Sensors löst keine Fahrt aus.

## Schnellstart

1. Einstellungen → Rollläden auswählen: bestehende HA-Geräte übernehmen und bei Bedarf Gerätetyp sowie Anzeigename ändern.
2. Einstellungen → Sensoren auswählen: Temperatur-, Helligkeits- und Kontaktsensoren suchen, auswählen und speichern. Bereits verwendete Sensoren bleiben ausgewählt.
3. Rollladen bearbeiten → Sensorzuordnungen → + Sensorzuordnung: nur Name und zugehörige Temperatur-/Helligkeitssensoren pflegen. Öffnungskontakte stehen separat. Mehrere Sensorzuordnungen pro Gerät bleiben möglich.
4. Programme → + Programm → Sensorprogramm → Temperatur / Helligkeit: Name, Aktivierung, Urlaubspause, Wochentage, Saison und tägliches Zeitfenster einstellen.
5. Gemeinsame Rollläden und Jalousien auswählen. Jedes Gerät wird anhand seiner eigenen Sensoren ausgewertet. Unter Auswertung Helligkeit, Temperatur oder beide wählen und gemeinsame Schwellenwerte sowie Verzögerungen festlegen.
6. Abschlussaktion wählen. Die automatisch ergänzten Fahrten aufklappen und Zielhöhe sowie bei Jalousien die Lamellen einstellen. Die Fahrt verweist auf die passende Sensorzuordnung des Geräts. Speichern übernimmt den gesamten Entwurf.

## Beschattungsbedingungen

Bei Helligkeit beginnt die Beschattung ab der oberen lx-Schwelle, bei Temperatur ab der oberen °C-Schwelle. Bei beiden Sensorarten müssen beide oberen Schwellen erreicht sein (UND). Für die Freigabe genügt eine der unteren Schwellen (ODER). Die Freigabeschwelle muss jeweils unter der Aktivierungsschwelle liegen. Messwerte werden in °C und lx ausgewertet; °F, Kelvin und klx werden umgerechnet.

Aktivierungs- und Freigabebedingung müssen jeweils während der gesamten eingestellten Verzögerung erfüllt bleiben. Ändert sich die Bedingung oder fehlt ein benötigter Messwert, beginnt die entsprechende Wartezeit bei erneut erfüllter Bedingung von vorn. Jeder Rollladen hat einen eigenen Zustand und eigene Wartezeiten. Ein fehlender Sensorwert eines Geräts löst keine Rückfahrt aus und ersetzt keinen anderen Sensor.

Neue Programme starten mit 0 Sekunden Aktivierungs- und 300 Sekunden Freigabeverzögerung. 0 bedeutet keine zusätzliche Wartezeit. Bei bereits erfüllter Bedingung starten erlaubt eine Auslösung auch beim Start oder Neustart mit bereits hohen Werten. Ohne diese Option wird ein sofort erfüllter Zustand zunächst als Ausgangszustand eingelesen.

## Gültigkeit und Abschlussaktion

Gleiche Von-/Bis-Uhrzeiten bedeuten ganztägig. Normale Zeitfenster schließen den Beginn ein und das Ende aus. Bei Fenstern über Mitternacht gelten nach Mitternacht Wochentag und Saison des Starttags. Saisonanfang und -ende zählen mit; Winterzeiträume über den Jahreswechsel sind möglich. Zeitlich überlappende Beschattungsprogramme für dasselbe Gerät werden beim Speichern abgewiesen. Nicht überlappende Zeitfenster dürfen unterschiedliche Schwellen nutzen.

Die Abschlussaktion gilt bei sensorischer Freigabe und beim Verlassen des Zeitfensters beziehungsweise der Kalendergültigkeit nach tatsächlich ausgeführter Beschattung. Feste Rückfahrposition verwendet die Freigabefahrt pro Gerät. Aktuelle Zeitplanposition verwendet das inzwischen gültige Zeitplanziel und ersatzweise die vor der Beschattung gemeldete Position. Position vor Beschattung stellt diese Ausgangsposition einschließlich bekannter Lamellen wieder her. Position beibehalten löst keine Rückfahrt aus. Fehlt die Ausgangsposition, wird kein Ziel erfunden; eine Meldung erscheint im Verlauf.

Aussetzen, Urlaubspause oder Deaktivieren löst keine pauschale Rückfahrt aus. Kontakte und Öffnungsvorrang gelten auch für Rückfahrten. Eine am Zeitfensterende noch blockierte Rückfahrt bleibt wartend, solange das Programm weiterhin aktiviert ist; ein neuer Zeitplan oder Beschattungsauftrag kann sie ersetzen.

## Übernahme vorhandener Einstellungen

Beim Update werden bisherige Schwellenwerte und Freigabeverzögerungen aus den Sensorregeln in die zugehörigen Programme übernommen. Sensoren, Fahrziele, Wochentage, Saison und Aktivierung bleiben erhalten. Verwendet ein altes Programm unterschiedliche Bedingungen oder Abschlussaktionen, entstehen getrennte Programme mit Namenszusatz. Unbenutzte alte Regeln mit Parametern werden als deaktivierte Programme übernommen. Mehrere Sensorzuordnungen bleiben erhalten.

Vor der ersten Speicherung des neuen Modells bleibt die ursprüngliche Konfiguration samt Laufzeitdaten als migration_backup im lokalen Integrationsspeicher erhalten. Zusätzlich vor dem Update eine Sicherung über Einstellungen erstellen. Wiederhergestellte Programme bleiben zunächst deaktiviert. Alte Karten können das neue Datenmodell nicht überschreiben: nach dem Update Home Assistant Core vollständig neu starten und Browser oder App neu laden. Oberfläche und Integration müssen beide 1.12.2 anzeigen.

## Einstellungen und Sensor-Auswahl

Die Einstellungen verwenden die gemeinsamen Bereichs- und Eintragsabstände aus HA UI Kit 1.7.0: Sprache mit Sprachwahl rechts, Geräte- und Sensorzeilen mit Auswahlknöpfen rechts, Aktueller Status und Heutige Historie mit aufklappbarer Überschrift und Pfeil wie bei den anderen Bereichen, danach Sicherung. Zum Auf- und Zuklappen die Überschrift anklicken oder mit Enter beziehungsweise Leertaste bedienen; zusätzliche Anzeigen-Buttons entfallen. Ausgewählte Sensoren lassen sich direkt im aufgeklappten Bereich Sensoren über ihr Stiftsymbol umbenennen. Jeder Dialog ändert nur den gewählten Sensor; ein leeres Namensfeld stellt den HA-Namen wieder her. Der separate Punkt Sensoranzeigenamen entfällt. Aktueller Status enthält ausschließlich die Gerätenamen und Positionswerte. Befehle und Ergebnisse stehen ausschließlich in der Heutigen Historie. Alle Bereiche lassen sich unabhängig einklappen. Sensor-Auswahl, eigene Anzeigenamen und Konfiguration bleiben nach Neustart erhalten und sind Teil der Sicherung. Leer gelassene Anzeigenamen verwenden den HA-Namen.

Sensorvorschläge werden nach Geräteklasse oder Einheit gefiltert. Alle Sensoren anzeigen erlaubt die Zuordnung von Sensoren mit unvollständigen Metadaten. Vor dem Speichern Sensorart und Einheit prüfen. Aktueller Status zeigt den Gerätenamen links und Höhe/Lamellen rechts; Offen/Geschlossen und die doppelte Positionszeile entfallen. Rollläden zeigen nur die Höhe. Eine zusätzliche Liste Letzte Fahrbefehle entfällt. Der Bereich Aktueller Status ist zuklappbar.

## Navigation und Messwerte

Programme bleibt links als Text. Direkt daneben öffnen ein Uhr-Icon das Zeitprogramm und ein Sensor-Icon die Sensorprogramme. Tooltips und Beschriftungen für Screenreader benennen beide Reiter. Hilfe (?) und Einstellungen bleiben rechts.

Helligkeit wird vollständig in lx angezeigt, mit Tausenderpunkten und ohne Nachkommastellen, beispielsweise 20.300 lx statt 20k lx. Bruchteile werden auf ganze lx gerundet. klx-Messwerte werden zuvor in lx umgerechnet. Das Format mit Punkten gilt auch bei englischer Oberfläche; Rohwerte und Programmschwellen werden nicht verändert.

## Heutige Historie

Ein eigener, unabhängig zuklappbarer Punkt in den Einstellungen zeigt die heute abgeschlossenen oder fehlgeschlagenen Fahrbefehle chronologisch mit Uhrzeit, Gerätename, Befehl/Ziel und Ergebnis. Wartende oder geplante Fahrten bleiben im Zeitprogramm. Erfolgreich bedeutet, dass die Integration den Zielzustand bestätigt hat; ein akzeptierter Serviceaufruf allein genügt nicht. Erkannte Fehler werden als Fehlgeschlagen mit Grund angezeigt.

Die Historie bleibt nach Neuladen und Neustart erhalten und wechselt mit dem lokalen Home-Assistant-Tag. Sie ist nicht auf die letzten 20 Meldungen begrenzt. Beim ersten Update werden verfügbare ältere Protokolleinträge übernommen; deren fehlende Zielwerte werden nicht ergänzt. Nur berechtigte Geräte sind sichtbar. Die Sicherung exportiert weiterhin die Konfiguration; die Tageshistorie gehört zu den lokalen Laufzeitdaten.

## Zeitprogramme und Einzelfahrten

Zeitprogramme unterstützen einzelne Wochentage, feste Uhrzeit, Sonnenaufgang/-untergang, Versatz und frühestens/spätestens. Die Liste zeigt die nächsten 24 Stunden über Mitternacht hinweg, chronologisch mit Tageskürzel vor jeder Uhrzeit und ohne zusätzliche Überschrift. + Einzelfahrt steht links; die Zeilen verwenden dieselben gemeinsamen UI-Kit-Fahrtenbausteine wie im Light Manager. Bereits wartende Fahrten bleiben zusätzlich sichtbar. Eine zukünftige Programmfahrt kann einmal ausgelassen und wieder eingeplant werden. Bereits erledigte oder verworfene Fahrten werden nicht erneut nachgeholt. Eine ausdrücklich in die Zukunft verschobene Fahrt wird neu eingeplant.

Im Zeitprogramm über + Einzelfahrt eine Fahrt für genau ein Gerät am heutigen Tag einplanen. Sie wird chronologisch einsortiert und erzeugt kein gespeichertes Programm. Nach erfolgreicher Ausführung verschwindet sie. Bei Blockierung oder Fehler bleibt sie sichtbar; abgelaufene Fahrten werden am Folgetag verworfen. Lamellen sind nur bei Jalousien verfügbar.

## Öffnungsprogramme

Am Gerät einen Öffnungskontakt zuweisen. Im Sensorprogramm die Art Öffnungskontakt, Wochentage, Von/Bis und optional Saison einstellen. Eine Fahrt pro Gerät mit Zielhöhe und optionalen Lamellen hinzufügen. Bei bereits geöffnetem Fenster starten erlaubt eine Auslösung mit bereits offenem Kontakt. Ein offener Kontakt genügt zum Halten; die eigene Kontaktsperre verhindert die Öffnungsfahrt nicht.

**Ein aktiver Öffnungsvorrang steht über Temperatur/Helligkeit und Zeitprogrammen.** Er bleibt bis zum bestätigten Schließen aller Kontakte erhalten, auch nach Ende des Zeitfensters, Tageswechsel oder Neustart. Nicht verfügbare Kontakte zählen nicht als geschlossen. Nach dem Schließen gilt: aktive Beschattung, dann eine während der Öffnung fällige und noch wartende Zeitfahrt, sonst die vor dem Öffnen gemeldete Position. Bereits abgeschlossene Zeitfahrten werden nicht wiederholt.

## Vorrang und Nachholen

Ohne Öffnungsvorrang gelten die Kontaktregeln: Trotzdem fahren, Nicht fahren oder Fahrt nachholen. Nicht fahren verwirft die konkrete Fahrt. Bei Nachholen wird das Ziel nach bestätigtem Schließen beim nächsten Auswertungszyklus erneut geprüft. Neuere fällige Zeitfahrten ersetzen ältere wartende Ziele desselben Geräts. Aktive Beschattung hält Zeitfahrten zurück; diese aktualisieren das Ziel für danach.

## Manuelle Fahrten und Aussetzen

Eine manuelle Fahrt deaktiviert keine Regel. Solange die Sensorbedingung erfüllt bleibt, wird die Beschattung nicht ständig erneut angefahren. Nach Freigabe und erneuter Aktivierung kann sie wieder auslösen. Andere Steuerungen und manuelle Bedienung arbeiten unabhängig.

Im Tab Sensorprogramme lässt sich ein Programm bis zur nächsten lokalen Mitternacht pausieren, auch über Neustarts hinweg. Offene Beschattungsaufträge dieses Programms werden aufgehoben. Ein bereits bestehender Öffnungsvorrang bleibt bis zum Schließen geschützt und kehrt danach zurück. Reaktivierung kann bei weiterhin hohen Werten erneut auslösen.

## Oberfläche, Kopieren und Sicherung

Der Urlaubsmodus wird ausschließlich in Family Administration → Urlaubsmodus geschaltet. Die beteiligten Apps verwenden den zentralen Status; ein eigener Urlaubsschalter entfällt. Pausierte Fahrten bleiben ausgegraut und ohne Aktionsbuttons sichtbar. Nach Ende der Urlaubspause erscheinen die Buttons wieder. Programmbezogene Urlaubspausen bleiben erhalten. Bei Ausfall gilt der zuletzt bestätigte Zustand. Die Programmübersicht zeigt alle Programme; es gibt dort keinen Urlaubsknopf und keinen Urlaubsfilter. Programmgruppen, Programmzeilen, Fahrten und gemeinsame Bedienelemente verwenden vollständig die Gestaltung aus HA UI Kit 1.7.0. Schriftart, Schriftgrößen, Schriftstärken, Einrückungen und Abstände werden ohne lokale CSS-Überschreibungen aus dem UI Kit übernommen. Die Programmübersicht zeigt keine Fahrtenanzahl und keine Programmart mehr. Wochentage, Zeitfenster und Beschattungsschwellen bleiben als kompakte Angaben sichtbar. Der Hinweis Pause im Urlaub entfällt in der Übersicht. Auch aufgeklappte Programme und Fahrten verwenden die gemeinsamen UI-Kit-Abstände. In der mobilen Ansicht bis 600 px stehen Schalter und Bearbeiten neben dem Programmnamen; der Sortiergriff bleibt sichtbar. Zum Sortieren gedrückt halten und ziehen; Programm kopieren bleibt auf dem Desktop verfügbar. Programme und Fahrten lassen sich einzeln oder gesammelt auf-/zuklappen. Neue Fahrten öffnen direkt. Kopieren und Verschieben einzelner Fahrten erfolgt über eine Zielprogrammauswahl und wird erst beim Speichern gemeinsam übernommen. Es gelten danach Bedingungen, Tage, Urlaub und Gültigkeit des Zielprogramms. Bei Beschattungsprogrammen müssen Sensorzuordnung und benötigte Sensorarten weiterhin passen. Konflikte werden gemeldet; Abbrechen verwirft den Entwurf. Ganze Programme können mit neuer ID kopiert werden.

Der Messwertebereich im Programme-Tab zeigt Sonnenzeiten, Kontakte, Temperatur und Helligkeit; Sensoren werden nach Anzeigename sortiert. Änderungen der Messwerte verwerfen keine offenen Eingaben. Unter Einstellungen → Sicherung die Konfiguration exportieren oder wiederherstellen. Administratoren konfigurieren; andere Benutzer benötigen HA-Lese- und Steuerrechte für die betroffenen Geräte.

## Fehlgeschlagene Fahrten auf einem Status-Dashboard

Ab Shutter Manager 1.7.2 lässt sich dieselbe Karte mit einer reinen Fehleransicht auf einem weiteren Dashboard hinzufügen. Nach dem Update Home Assistant Core neu starten, Browser/App neu laden und im gewünschten Dashboard eine manuelle Karte mit folgendem YAML anlegen:

```yaml
type: custom:shutter-manager-card
view: failed-history
title: Fehlgeschlagene Fahrten heute
```

Die separate Fehlerkarte zeigt nur fehlgeschlagene Fahrten aus der heutigen Historie mit Uhrzeit und Gerätename. Fahrziele und Fehlergründe bleiben unter Einstellungen → Heutige Historie im Shutter Manager verfügbar. Sie aktualisiert sich alle fünf Sekunden, solange die Seite sichtbar ist. Der heutige Tag und die Uhrzeiten richten sich nach der HA-Zeitzone; Leseberechtigungen bleiben erhalten. Ohne Fehler erscheint ein entsprechender Hinweis. Verbindungsfehler werden gesondert angezeigt. Ein später erfolgreicher Versuch entfernt einen zuvor protokollierten Fehler nicht aus der Historie. Schalt- und Bearbeitungsfunktionen sind in dieser Ansicht nicht verfügbar. Zusätzliche Sensoren, Zugangsdaten oder Dashboard-Erweiterungen sind nicht erforderlich. `title` ist optional.

## Gesamten Fehler-Abschnitt einschließlich Überschrift ein- und ausblenden

Ab 1.12.2 wird `sensor.shutter_manager_failed_movements_today` automatisch als zusätzliche Diagnoseentität angelegt. Nach dem Update Home Assistant Core neu starten. Falls HA wegen einer Namenskollision oder eigener Benennung eine andere Entitäts-ID vergibt, diese im folgenden YAML ersetzen.

Im Dashboard den gesamten Abschnitt bearbeiten, den Code-Editor öffnen und [dashboard-failures-section.yaml](dashboard-failures-section.yaml) verwenden. Die Sichtbarkeit gehört auf Abschnittsebene neben `cards`, damit auch die Überschrift verschwindet. Bei einer Anzahl größer 0 wird der Abschnitt angezeigt, bei 0, unbekannt oder nicht verfügbar bleibt er ausgeblendet. Im Bearbeitungsmodus kann HA eine Vorschau ausgeblendeter Abschnitte zeigen; die gespeicherte Dashboard-Ansicht ist maßgeblich.

Der Zähler zählt protokollierte Fehlversuche aller aktuell konfigurierten Geräte. Er nutzt denselben HA-Kalendertag und dieselbe vollständige Historie wie die Karte, aktualisiert sich ohne geöffnetes Dashboard im regulären Fünf-Sekunden-Takt und überlebt Neustarts. Nach dem Tageswechsel geht er beim nächsten regulären Update auf 0 zurück. Erfolgreiche, geplante oder wartende Fahrten sowie allgemeine Diagnosemeldungen zählen nicht. Ein erfolgreicher späterer Versuch entfernt einen früheren Fehler nicht aus der Historie. Entfernte Geräte werden nicht mehr gezählt. Die Entität enthält ausschließlich die Gesamtzahl; gerätebezogene Namen, Ziele und Fehlergründe werden nicht als Sensorattribute veröffentlicht. Die Karte behält ihre Leseberechtigungen je Gerät. Bei eingeschränkten Profilen kann die Gesamtzahl daher höher sein als die Anzahl sichtbarer Fehler in der Karte; die Lesezugriffe auf die Diagnoseentität und den Statusbereich entsprechend vergeben.

## Betrieb und Grenzen

Die reguläre Auswertung erfolgt alle fünf Sekunden. Bei Jalousien wird zuerst die Lamellenposition gesetzt, nach erfolgreichem Serviceaufruf 2,0 Sekunden gewartet und danach die Höhe gefahren. Ein eigener Timer löst diesen Übergang unabhängig vom Fünf-Sekunden-Takt aus und prüft vorher Kontaktsperren und den aktuellen Auftrag erneut. Bei Stopp, Auftragswechsel oder Entladen der Integration wird der Timer verworfen. Ohne Zielbestätigung wird nach 150 Sekunden je Bewegungsphase ein Fehler gemeldet und nach Möglichkeit gestoppt. Geräte ohne Lamellenziel erhalten nur den Höhenbefehl. Positionslogik und Rückmeldung stammen aus der HA-Cover-Integration.

Gespeicherte Warteaufträge überleben Neustarts; verpasste vergangene Uhrzeiten werden nicht pauschal nachgeholt. Erkannt fehlgeschlagene Befehle erscheinen im Verlauf; eine erfolgreiche Serviceannahme allein beweist keine physische Fahrt. Feiertage, Wind-/Frostschutz und eine automatische manuelle Sperre sind nicht eingebaut.

---

# Shutter Manager 1.12.2

The interface uses locally bundled HA UI Kit 1.7.0 components for icons, colors, typography, spacing, program controls and dialogs. The shared drag handle follows the HA theme. Dialogs support Escape, contained Tab navigation and focus return to the opener. Settings and Help show the UI version. Program names, metadata and actions align at the shared 28 px indent. General icon buttons retain their UI Kit spacing.

Shutter Manager combines time schedules, overarching shading programs, and contact-based opening programs. Cover settings contain sensor assignments and contacts only. Shared thresholds, delays, validity, target positions, and end actions belong to programs. Assigning a sensor alone does not move a cover.

## Quick start

1. In Settings → Select covers, add existing HA covers and choose their display names and type.
2. In Settings → Select sensors, search for temperature, illuminance, or contact sensors and save the selection. Sensors already in use remain selected.
3. Edit a cover → Sensor assignments: set a name and its own illuminance and/or temperature sensors. Assign opening contacts separately. Multiple sensor assignments per cover remain available.
4. Programs → + Program → Sensor program → Temperature / brightness: set the name, enabled/vacation controls, weekdays, optional season, and daily window.
5. Select shared target covers and choose brightness, temperature, or both. Define shared activation/release thresholds and delays. Each cover is evaluated independently against its own assigned sensors.
6. Choose an end action. Expand the generated per-cover actions to set position and optional blind tilt and select the appropriate sensor assignment. Save applies the whole draft.

## Shading conditions

Shading activates at or above the upper brightness or temperature threshold. With both axes selected, both upper thresholds must be met (AND). Either lower threshold releases shading (OR). Each release threshold must be below its activation threshold. Conditions use °C and lx; °F, Kelvin, and klx are converted.

Activation and release conditions must each hold continuously for their own delay. A changed condition or unavailable required reading resets that timer. State and timers are independent for every cover; one missing reading never substitutes another cover's sensor or manufactures a release.

New programs default to no activation delay and a 300-second release delay. Zero means no additional wait. Start when condition is already met permits triggering at startup or restart with high readings. Otherwise, an immediately met condition is initially used as the baseline.

## Daily validity and end actions

Equal start/end times mean all day. Daily windows include the start and exclude the end. Overnight windows use the weekday and season of the start date. Annual season boundaries are inclusive and may cross New Year. Overlapping shading programs for the same cover are rejected. Disjoint daily windows may use different shared thresholds.

The end action applies on sensor release and on leaving the program's daily/calendar validity after shading has actually completed. Fixed return position uses each cover's release action. Current scheduled position uses the currently applicable schedule, falling back to the position reported before shading. Position before shading restores that captured position and known tilt. Keep position issues no return command. Unknown original positions are not invented; a message is logged.

Pausing, disabling, or a vacation pause does not automatically return all covers. Contact protection and opening priority also apply to return movements. A return blocked at the end of a daily window may remain pending while the program stays enabled; newer schedule or shading goals may supersede it.

## Migration from earlier versions

Existing thresholds and release delays move from named cover rules to their programs. Sensor assignments, targets, weekdays, seasons, enabled flags, and pending work are preserved. A legacy program using different condition sets or end actions is split into separately named programs. Unused parameter rules become disabled programs. Multiple sensor associations are retained.

The original configuration and runtime are retained as migration_backup in local integration storage before the migrated model is first persisted. Also export a configuration backup before updating. Restored programs start disabled. After updating, restart Home Assistant Core and reload the browser/app. Both card and integration should report 1.7.2. Older cards cannot overwrite the new protocol.

## Settings and sensor selection

Settings use the shared section and entry spacing from HA UI Kit 1.7.0. The layout uses the shared UI Kit components: language controls on the right, cover and sensor rows with selection buttons, clickable headings and chevrons for Current status and Today's history, then backup. Click a section heading or press Enter or Space to expand or collapse it; separate Show/Hide buttons are removed. In the expanded Sensors section, use the pencil beside a selected sensor to rename it. Each dialog edits only that sensor; clearing its name restores the HA name. The separate Sensor display names section is removed. Current status contains only device names and positions. Commands and results appear only in Today's history. The sections in Settings can be collapsed independently. Sensor selection, names, and configuration survive restarts and backups. A blank custom name restores the HA name.

Sensor suggestions use device class or unit. Show all sensors allows assigning sensors with incomplete metadata; check the sensor type and unit. Current status shows the device name on the left and position/tilt on the right; Open/Closed and the duplicate position line are removed. Shutters show position only. The extra Recent movement commands list has been removed. Current status remains collapsible.

## Navigation and readings

Programs remains a text tab on the left. A clock icon for Schedule and a sensor icon for Sensor programs sit directly beside it, with descriptive tooltips and screen-reader labels. Help (?) and Settings stay on the right.

Brightness is displayed as a full lx value with dots as thousands separators and no decimal places, for example 20.300 lx instead of 20k lx. Fractional readings are rounded to whole lx. klx readings are converted to lx first. This dotted format also applies in English; raw readings and program thresholds are unchanged.

## Today's history

A separate, independently collapsible Settings section shows today's completed and failed movement commands chronologically, with time, device, command/target, and result. Pending and planned movements remain in Schedule. Completed means the integration confirmed the target state; an accepted service call alone is insufficient. Detected failures show a reason.

History survives reloads and restarts and rolls over with the Home Assistant local date. It is not limited to the last 20 messages. On the first update, available older log entries are retained without inventing missing target details. Only permitted devices are visible. Configuration backup still exports configuration; daily history belongs to local runtime data.

## Failed movements on another dashboard

Requires Shutter Manager 1.7.2 or newer. Restart Home Assistant Core after updating and reload the browser/app. In the destination dashboard, add a Manual card and paste:

```yaml
type: custom:shutter-manager-card
view: failed-history
title: Fehlgeschlagene Fahrten heute
```

This read-only view filters the same permission-aware daily history shown in Settings. It lists only failed completed attempts, showing the time in the HA time zone and cover name. Targets and recorded reasons remain available in Settings → Today's history. Successful, planned and waiting movements are excluded. The integration's local date determines today and resets the view at midnight. It refreshes every five seconds while the page is visible and displays an explicit no-failures message when empty. Loading and connection failures are shown separately and never reported as an empty successful result. Historical failures remain recorded even if a later attempt succeeds.

The optional title is escaped as plain text; omit it to use the card's German/English default. The same installed frontend resource is reused, with no extra card, sensor, token or permissions configuration. Existing entity read permissions still apply. The dashboard view contains no navigation, editing, skip, retry or movement controls. A ready-to-paste copy is provided in [dashboard-failures.yaml](dashboard-failures.yaml).

## Whole-section failure visibility

Shutter Manager 1.12.2 automatically adds the diagnostic sensor `sensor.shutter_manager_failed_movements_today`. Restart HA Core after updating. If the entity registry assigns another ID, use that ID in the condition. Edit the entire dashboard section and paste [dashboard-failures-section.yaml](dashboard-failures-section.yaml) into its code editor. The `visibility` property belongs beside `cards`, so it applies to the heading and every card in the section. The section is visible only for a numeric state above 0; zero, unknown and unavailable are hidden. HA's dashboard editor can still show a preview of hidden sections; check the saved dashboard.

The sensor counts recorded failed attempts across all currently configured covers using the same complete daily history and HA-local calendar date. It updates on the regular five-second cycle even when no dashboard is open, retains today's results after restart, and returns to zero on the first regular update after local midnight. Successes, waiting/planned work and generic diagnostic messages are excluded. A successful retry does not erase an earlier failed attempt. Removed covers no longer contribute. The new entity exports no names, targets or failure reasons. Existing per-cover card permissions are unchanged; restricted users may see fewer rows than the aggregate count, so grant access to the diagnostic entity and status section accordingly.

The separate failure card shows only the time and cover name, using the shared UI Kit layout. Visibility is controlled by the dashboard section. A directly usable section configuration is:

```yaml
# Shutter Manager 1.12.2 or newer. Paste into the section's code editor.
# Adjust the entity ID if Home Assistant assigned or you chose another name.
type: grid
cards:
  - type: heading
    heading: Fehler Rollläden
    heading_style: title
  - type: custom:shutter-manager-card
    view: failed-history
    title: Fehlgeschlagene Fahrten heute
visibility:
  - condition: numeric_state
    entity: sensor.shutter_manager_failed_movements_today
    above: 0
```

## Schedules and one-time movements

Schedules support individual weekdays, fixed times, sunrise/sunset, offsets, and earliest/latest bounds. Schedule shows the next 24 elapsed hours across midnight in chronological order with a short weekday before every time and without an extra heading. + One-time movement is aligned to the left; rows use the same shared UI Kit action component as Light Manager. Outstanding movements remain visible as well. Upcoming recurring actions may be skipped once and rescheduled. Completed or discarded actions are not replayed. Moving an action explicitly into the future reschedules it.

In Schedule, use + One-time movement for one cover today. One-time movements are inserted chronologically. Each does not create a saved program and disappears after success. It stays visible while blocked or after an error and expires the next day; tilt is available only for blinds.

## Opening programs and priority

Assign a contact to a cover, then create a sensor program of type Opening contact with weekdays, daily window, optional season, and one target action per cover. Start when window is already open permits activation from an already-open contact. One open contact is enough to hold the opening position; the cover's own contact policy does not block its opening action.

An active opening override outranks shading and schedules until all contacts are confirmed closed, including across a daily window, date change, or restart. Unavailable contacts are not treated as closed. After closing, priority is active shading, then a time action that became due and is still waiting during the opening, otherwise the position recorded before opening. Completed schedule actions are not replayed.

## Contacts, manual operation, and daily pause

Without an opening override, contacts may allow proceeding, discard the action, or retry after confirmed closure. Newer due schedule goals replace older waiting goals for the same cover. Active shading defers schedule movements and updates the target used after release.

Manual movement does not disable a program. Shading is not continually reasserted while its condition stays active. It may trigger again after release and reactivation. Other integrations and manual controls operate independently.

Sensor programs can be paused until local midnight, including across restarts. Outstanding shading goals for that program are cancelled. A latched opening override keeps its protection until closure and then returns. Resuming may trigger again when readings remain high.

## Editor, copy, and backups

Vacation mode is managed only in Family Administration → Vacation mode. All participating apps follow the central status; local vacation switches are removed. Vacation-paused movements remain visible, greyed out and without action buttons. Buttons return when the vacation pause ends. Per-program vacation pauses remain. During an outage the last confirmed state is retained. Programs shows every program, with no Vacation button or filter. Program groups, program rows, actions and shared controls use HA UI Kit 1.7.0 styling throughout. Font family, sizes, weights, indentation and spacing come from the UI Kit without local CSS overrides. The program overview omits action counts and program-type labels. Weekdays, time windows and shading thresholds remain as compact details. The vacation-pause hint is omitted from the overview. Expanded programs and actions also use the shared UI Kit spacing. In the mobile layout up to 600 px, the switch and Edit sit beside the program name; the drag handle stays available while Copy program is hidden. Hold the handle and drag to reorder on desktop and mobile; copying remains available on desktop. Programs and actions can be expanded or collapsed individually or together. New actions open immediately. Copy/move uses a target-program dialog and remains staged until Save applies both sides. The destination program's conditions, weekdays, vacation, and validity apply. Sensor assignments must meet its required sensor types. Conflicts remain visible without losing the draft. Whole-program copies receive new IDs.

The Programs readings panel shows sun times, contacts, temperature, and illuminance, sorted by display name. Reading updates do not discard editor inputs. Use Settings → Backup to export or restore configuration. Administrators configure; other users require HA read/control permissions for affected devices.

## Operation and limits

Regular evaluation runs every five seconds. For blinds, the integration commands tilt first, waits 2.0 seconds after the successful service call, and then commands height. A dedicated timer triggers this handoff independently of the five-second interval and rechecks contact blocking and the current goal first. Stopping, replacing the goal, or unloading the integration cancels the timer. Each movement phase has a 150-second target-confirmation timeout; detected failures are logged and stopped where supported. Covers without tilt targets receive only height commands. Position direction and feedback come from the underlying HA cover integration.

Pending work survives restarts; missed past times are not indiscriminately replayed. A successful service call alone does not prove physical movement. Holiday calendars, wind/frost protection, and automatic manual-operation locks are not built in.


## Fahrten aus dem Wecker / Alarm movements

Ist die Integration **Wecker** eingerichtet, werden ihre Fahrten der nächsten 24 Stunden für in Shutter Manager ausgewählte Rollläden chronologisch im Zeitprogramm ergänzt. Nur das kleine UI-Kit-Weckersymbol markiert die Herkunft; der Hinweis am Symbol zeigt Wecker und Tagestyp. Tagestypen, Kalender und bereits ausgeführte Vorgänge werden direkt über die Vorschau der Wecker-Integration ausgewertet. Eigentümer und Administratoren sehen nur die jeweils berechtigten Wecker und Geräte.

Weckerfahrten sind hier ausschließlich lesbar: kein Auslassen, Entfernen oder Bearbeiten. Änderungen und Ausführung bleiben im Wecker; es entsteht kein gespeichertes Programm und keine zweite Ausführung. Ist Wecker nicht eingerichtet, nicht kompatibel oder nicht erreichbar, bleibt das native Zeitprogramm nutzbar. Alte YAML-Wecker werden nicht automatisch eingelesen.

When **Wecker** is configured, its movements in the next 24 hours appear chronologically in Schedule for covers selected in Shutter Manager. A small shared alarm icon is the only source marker; its tooltip gives the alarm and day type. Wecker supplies its own calendar/day-type/completed-run calculation. The original alarm ownership and device read permissions apply.

These movements are read-only here: no Skip, Remove or Edit controls. Configuration and execution stay in Wecker; the preview does not create a stored program or a duplicate command. Native schedules remain available if Wecker is absent, incompatible or unavailable. Legacy YAML alarms are not imported automatically.


## Einmalig verschieben / Reschedule once

Skip und Wieder einplanen sind wie im Light Manager reine Symbolbuttons mit Tooltip und zugänglicher Beschriftung. Skip lässt die gewählte Ausführung einmal aus. Ausgelassene Fahrten erscheinen hellgrau ohne zusätzlichen Auslassen-Text. Das Rückgängig-Symbol plant die Fahrt wieder ein; seine Beschriftung steht als Tooltip und für Screenreader bereit. Das Uhr-mit-Pfeil-Symbol daneben öffnet Einmalig verschieben für noch zukünftige Programm- und Einzelfahrten. Die neue Uhrzeit gilt nur am Datum dieser Fahrt und muss noch in der Zukunft liegen. Sie darf vor oder nach dem ursprünglichen Termin sowie außerhalb von Frühestens/Spätestens liegen. Kontakte, Beschattung und Berechtigungen gelten weiterhin. Das gespeicherte Programm bleibt unverändert und läuft am nächsten vorgesehenen Tag wieder zur normalen Uhrzeit. Die Ausnahme bleibt nach einem Neustart erhalten. Bereits fällige, laufende oder ausgelassene Fahrten können nicht verschoben werden. Weckerfahrten bleiben ausschließlich lesbar.

Skip and restore use the same icon-only controls as Light Manager, with tooltips and accessible labels. Skip omits the selected execution once. Skipped rows use light-grey text without a redundant skip label. The Undo icon restores the execution; its tooltip and accessible label remain available. The adjacent clock-and-arrow icon opens Reschedule once for future native program and one-time movements. The new clock belongs to the occurrence's existing date and must still be in the future. It may be before or after the original event and outside normal earliest/latest bounds. Contacts, shading and permissions still apply. The saved program remains unchanged and uses its regular time on the next scheduled day. The exception survives restarts. Due, running or skipped movements cannot be moved. Alarm movements remain read-only.


## Manuelle Bedienkarte / Manual card

<h3>Zusätzliche Bedienkarte</h3><p>Mit <code>type: custom:shutter-manual-card</code> und <code>card_id: default</code> eine zweite Karte auf einem beliebigen Dashboard hinzufügen. Die Karte hat keine Überschrift. Das Zahnrad unten rechts und die Karteneinstellungen sind ausschließlich für HA-Administratoren verfügbar, auch wenn eine andere Rolle Programme verwalten darf. In den Einstellungen beliebig viele der im Shutter Manager angelegten Geräte wählen, ein bis drei Spalten beziehungsweise automatische Anordnung einstellen und zwischen Schiebereglern und festen Positionen wechseln. Auf schmalen Ansichten stehen die Geräte untereinander.</p><p>Jalousien zeigen für die Höhe in beiden Bedienmodi ausschließlich die Buttons Oben (100 %) und Unten (0 %). Bei festen Positionen lassen sich für Jalousien nur die Lamellenvorgaben pflegen; im Schiebereglermodus hat nur die Lamelle einen Schieber. Höhenvorgaben und Höhenschieber sind Rollläden vorbehalten. Das gilt auch im Dialog Einzelfahrt planen. Je einstellbarer Auswahl sind ein bis vier unterschiedliche ganze Werte von 0 bis 100 möglich: vorhandenen Wert antippen, Papierkorb zum Entfernen oder + Wert hinzufügen. Positionsbuttons verteilen sich gleichmäßig über die Breite. Trennlinien unter Höhe und Lamellen entfallen; Rollläden haben keine Lamellenbedienung.</p><p>Hoch, Stopp und Runter verwenden gemeinsame Symbole. Hoch und Runter verwenden die nativen HA-Befehle Öffnen/Schließen, sofern das Gerät sie unterstützt, und hängen dann nicht von der Prozentlogik des Aktors ab. Bei reiner Positionssteuerung gelten die HA-Endpunkte 100/0. Stopp beendet aktuelle Fahrziele, verhindert deren automatische Wiederaufnahme und lässt zukünftige Timer bestehen. Ein neuer manueller Positionsbefehl ersetzt ein laufendes manuelles Ziel. Öffnungsvorrang und Beschattung bleiben wirksam; bei direkten Befehlen gilt die Kontaktprüfung entsprechend der Gültigkeit des Öffnungsprogramms. Blockierte Sofortbefehle werden mit Grund abgewiesen. Ein akzeptierter Fahrbefehl bestätigt noch keinen erreichten Zielzustand. Bestätigte Ziele und erkannte Fehler stehen in der Heutigen Historie.</p><p>Über das Uhrsymbol rechts am Gerät eine Einzelfahrt planen: Timer von 1 bis 1440 Minuten oder eine zukünftige Uhrzeit am heutigen HA-Tag. Timer dürfen über Mitternacht reichen. Die Fahrt erscheint im vorhandenen Zeitprogramm, bleibt ohne geöffneten Browser gespeichert, erzeugt kein Programm und wird nach bestätigtem Erfolg entfernt. Pro Gerät gilt weiterhin höchstens eine noch offene Einzelfahrt; zunächst ausführen oder im Zeitprogramm entfernen. Höhe und Lamellen können unabhängig unverändert bleiben; mindestens ein Ziel ist erforderlich.</p><p>Ansehen und Bedienen folgen den vorhandenen zentralen Shutter-Manager-Rechten sowie den HA-Gerätefreigaben. Nicht lesbare Geräte werden ausgeblendet. Nur die auf dieser Karte ausgewählten Geräte können bedient werden; alle Prüfungen gelten auch serverseitig. Neue Rechte oder eine zusätzliche Family-Access-Version sind dafür nicht erforderlich. Unterschiedliche card_id-Werte speichern unabhängige Karteneinstellungen. Gleiche IDs teilen die Einstellungen. Diese Einstellungen liegen im Integrationsspeicher, bleiben bei Neustarts und Programmänderungen erhalten und sind nicht Bestandteil des bisherigen Konfigurations-JSON-Exports.</p>

<h3>Additional manual-control card</h3><p>Add a second card to any dashboard with <code>type: custom:shutter-manual-card</code> and <code>card_id: default</code>. The card has no heading. Only actual HA administrators can access its bottom-right Settings button or change its setup, including when another role can manage programs. Select any number of covers already configured in Shutter Manager, choose automatic or one to three desktop columns, and switch between sliders and fixed positions. Narrow screens stack the devices.</p><p>Blinds always show only Up (100%) and Down (0%) height buttons in both control modes. In fixed-position mode, only tilt presets can be configured for blinds; in slider mode, only tilt uses a slider. Configurable height presets and height sliders are reserved for shutters. This also applies to the one-time planning dialog. Each configurable axis accepts one to four distinct integers from 0 to 100: tap a value to edit it, use its trash icon to remove it or + Add value to add one. Preset buttons fill equal columns across the available width. Height/tilt separators are omitted; shutters have no tilt controls.</p><p>Up, Stop and Down use the shared icons. Up and Down use native HA open/close services when supported, independently of device-specific percentage conventions; position-only devices use the HA endpoints 100/0. Stop ends current goals and prevents their automatic resumption while preserving future timers. A new immediate position replaces the previous immediate manual goal. Opening priority and shading remain effective; direct-command contact checks follow opening-program eligibility. Blocked immediate commands are refused with a reason. Submission does not claim a confirmed position. Confirmed goals and detected failures appear in Today's history.</p><p>The clock beside each device opens a one-time movement dialog: a timer of 1–1440 minutes or a future time on the current HA-local day. Timers may cross midnight. The action appears in the existing Schedule, survives browser closure and restarts, creates no saved program and disappears after confirmed success. The existing limit of one open one-time action per cover remains; finish or remove it in Schedule first. Either axis can remain unchanged, but at least one target is required.</p><p>Viewing and operation use the existing central Shutter Manager grants plus native HA device permissions. Unreadable devices are hidden. Only covers selected for this card can be operated, with server-side enforcement. No new role grant or Family Access release is required. Different card_id values have independent setup; identical IDs share settings. Settings are stored with the integration, survive restarts and program edits, and are separate from the existing configuration JSON export.</p>

```yaml
type: custom:shutter-manual-card
card_id: default
```


## Reihenfolge / Cover order

<h3>Reihenfolge der Bedienkarte</h3><p>In den Karteneinstellungen unter Reihenfolge den gemeinsamen Sortiergriff neben einem ausgewählten Gerät kurz gedrückt halten und an die gewünschte Position ziehen. Maus und Touch werden unterstützt. Am fokussierten Griff funktionieren außerdem Pfeil auf/ab und Pos1/Ende; Escape bricht eine laufende Ziehbewegung ab. Übernehmen speichert die Reihenfolge für diese Karte und ihre Geräteanordnung, auch nach Neuladen und Neustart. Abbrechen verwirft die Änderung. Neu ausgewählte Geräte werden am Ende ergänzt; die Reihenfolge der weiterhin ausgewählten Geräte bleibt erhalten. Sortieren ist nur für HA-Administratoren verfügbar und löst keine Fahrt aus.</p>

<h3>Manual card order</h3><p>In card Settings, hold the shared handle beside a selected cover in Order, then drag it to the desired position. Mouse and touch are supported. The focused handle also supports Arrow Up/Down and Home/End; Escape cancels an active drag. Apply saves the order for this card and its device layout across reloads and restarts. Cancel discards the change. Newly selected devices are appended; the relative order of retained devices is preserved. Sorting is available only to HA administrators and does not move a cover.</p>


## Mehrere Bedienkarten / Multiple manual cards

<h3>Mehrere unabhängige Bedienkarten</h3><p>Die Bedienkarte lässt sich mehrfach auf demselben oder auf verschiedenen Dashboards einbinden. Jede neue Karte aus der Kartenauswahl erhält automatisch eine eigene, dauerhaft im Dashboard gespeicherte Karten-ID. Geräteauswahl, Reihenfolge, Bedienmodus, Spalten und Vorgabewerte werden pro ID unabhängig gespeichert.</p><p>Wird eine vorhandene Karte kopiert, enthält die Kopie zunächst dieselbe ID. Für eine unabhängige Kopie im Dashboard-Karteneditor Neue Konfiguration wählen oder eine eigene Karten-ID eintragen. Neue Konfiguration erzeugt eine leere Konfiguration für diese Karte; die bisherige bleibt erhalten. Anschließend über das Zahnrad Geräte und Bedienung auswählen. Gleiche IDs teilen bewusst dieselben Einstellungen, auch über Dashboardgrenzen hinweg. Bei YAML für unterschiedliche Karten beispielsweise card_id: erdgeschoss und card_id: obergeschoss verwenden.</p><p>Bestehende Karten ohne ID behalten die bisherige Konfiguration default. Neue IDs werden ausschließlich beim Hinzufügen einer Karte oder durch Neue Konfiguration erzeugt, nicht bei jedem Laden. Berechtigungen bleiben unverändert: Einrichtung und Profilwechsel im Karteneditor sind HA-Administratoren vorbehalten; Ansehen und Bedienen benötigen weiterhin die zentralen Rechte und HA-Gerätefreigaben. Fahrten, Timer und Historie gehören weiterhin zum gemeinsamen Shutter Manager.</p>

<h3>Multiple independent manual cards</h3><p>The manual card can be added repeatedly on the same or different dashboards. Each new card from the card picker receives its own ID, persisted in dashboard configuration. Device selection, order, control mode, columns and preset values are stored independently per ID.</p><p>Copying an existing card initially copies its ID. For an independent copy, use New configuration in the dashboard card editor or enter a different Card ID. New configuration creates an empty configuration for this card and retains the previous one. Then select devices and controls using the gear. Identical IDs intentionally share settings, including across dashboards. YAML cards can use separate values such as card_id: erdgeschoss and card_id: obergeschoss.</p><p>Existing cards without an ID retain the legacy default configuration. New IDs are generated only when adding a card or choosing New configuration, never on each reload. Permissions are unchanged: setup and profile changes in the visual editor require an actual HA administrator; viewing and operation still require central grants and native device access. Movements, timers and history remain part of the shared Shutter Manager.</p>

See dashboard-manual-multiple.yaml for two independent cards.


## Bedienkarte 1.12.2 / Manual card 1.12.2

<h3>Bedienkarte: Anzeige und Einstellungen</h3><p>Die Höhenauswahl zeigt Oben für 100 % links und Unten für 0 % rechts. Weitere Positionswerte und alle Lamellenwerte laufen ebenfalls von 100 links nach 0 rechts; Lamellen bleiben prozentual beschriftet. Schieberegler folgen derselben Richtung. Zielwerte und die vorhandene Ansteuerung werden nicht umgerechnet. Dies gilt auch beim Planen einer Einzelfahrt.</p><p>Das Zahnrad dieser Bedienkarte befindet sich unten rechts und ist nur für HA-Administratoren sichtbar. In den Einstellungen lässt sich Fahrpfeile und Stopp je Karte ein- oder ausblenden. Positionswahl und Einzelfahrtplanung bleiben verfügbar. Unter Reihenfolge öffnet der Stift den Anzeigenamen eines ausgewählten Geräts. Der Name gilt nur für diese Karten-ID; leer lassen stellt den Namen aus Shutter Manager wieder her. Erst Übernehmen in den Karteneinstellungen speichert Namen und Optionen. Andere Karten-IDs und globale Geräte-/Programmnamen bleiben unverändert. Erfolgstexte unter der Karte entfallen; Fehler bleiben sichtbar.</p><h3>Bestehende Dashboards</h3><p>Der bisherige Typ custom:rollladenplaner-card lädt wieder dieselbe aktuelle Hauptkarte wie custom:shutter-manager-card. Ein Konfigurationsfehler wegen des fehlenden Kartentyps ist damit behoben; bestehendes Dashboard-YAML muss nicht geändert werden. In der Kartenauswahl gibt es keinen zusätzlichen alten Eintrag. Die Bedienkarte verwendet custom:shutter-manual-card. Integrations-Domain, Einstellungen und Ressourcenpfade bleiben erhalten.</p>

<h3>Manual card: display and setup</h3><p>Height selection shows Up for 100% on the left and Down for 0% on the right. Intermediate position values and all tilt values also descend from 100 on the left to 0 on the right; tilt keeps percentage labels. Sliders follow the same direction. Target values and existing actuator commands are not converted. This also applies to one-time planning.</p><p>Only this manual card moves its Settings gear to the bottom right, visible exclusively to actual HA administrators. Settings can show or hide Direction arrows and stop independently per card. Position selection and one-time planning remain available. In Order, the pencil edits the selected cover display name for this card ID. An empty name restores the Shutter Manager name. Apply in the main card Settings persists names and options. Other card IDs and global cover/program names are unchanged. Success notices below the card are omitted; errors remain visible.</p><h3>Existing dashboards</h3><p>The previous custom:rollladenplaner-card type again loads the same current main card as custom:shutter-manager-card. This fixes configuration errors caused by the missing card type without changing existing dashboard YAML. The picker has no additional old entry. The manual card uses custom:shutter-manual-card. The integration domain, settings and resource paths are preserved.</p>


## Höhenanzeige 1.12.2 / Height display 1.12.2

<h3>Höhe und Lamellen</h3><p>Bei Höhe stehen 100 % für Oben und 0 % für Unten. Das gilt für die Positionsbuttons, den aktuellen Wert und die Anzeige am Schieberegler, auch während des Schiebens und beim Planen. Zwischenwerte bleiben Prozentwerte. Bei Lamellen werden immer Prozentwerte angezeigt, auch bei 0 % und 100 %. Die Anzeige läuft weiterhin von 100 links nach 0 rechts. Das Zahnrad unten rechts verwendet die gemeinsame Settings-Darstellung und bleibt HA-Administratoren vorbehalten.</p>

<h3>Height and tilt</h3><p>Height uses Up at 100% and Down at 0%. This applies to preset buttons, current values and slider output, including while sliding and planning. Intermediate values remain percentages. Tilt always uses percentages, including 0% and 100%. The display still descends from 100 on the left to 0 on the right. The bottom-right gear uses the shared Settings presentation and remains restricted to actual HA administrators.</p>


## Direkte Fahrbefehle 1.12.2 / Direct commands 1.12.2

<h3>Direkte Fahrbefehle bei geöffnetem Fenster</h3><p>Direkte Befehle der Bedienkarte für Hoch, Runter, Höhe und Lamellen werden durch einen als offen gemeldeten Kontakt nur geschützt, wenn für genau diesen Rollladen ein gültiges Öffnungsprogramm mit aktiver Fahrt gilt. Ohne Öffnungsprogramm, bei deaktiviertem Programm oder außerhalb von Wochentag, Zeitfenster und Jahreszeit ist die direkte Bedienung möglich. Programm- und Urlaubspausen werden berücksichtigt.</p><p>Ein bereits während der Gültigkeit ausgelöster Öffnungsvorrang bleibt bis zum bestätigten Schließen erhalten, auch wenn die Gültigkeit später endet oder HA neu startet. Nicht verfügbare Kontakte behalten ihre bisherige Behandlung. Zeitprogramme, Sensorprogramme und geplante Einzelfahrten behalten ihre bisherigen Kontaktregeln vollständig; die Änderung gilt ausschließlich für direkte Fahrbefehle. Rechte und Beschattungsvorrang bleiben erhalten.</p>

<h3>Direct commands with an open window</h3><p>Direct manual-card Up, Down, height and tilt commands are interlocked by a known-open contact only when an eligible opening program with an enabled ride applies to that cover. Direct operation is available without an opening program, when it is disabled, or outside its weekday, time window or season. Program and vacation pauses are respected.</p><p>An opening hold already triggered during a valid program remains protected until confirmed closure, even if validity subsequently ends or HA restarts. Unavailable contacts retain their existing handling. Time programs, sensor programs and scheduled one-time movements retain all existing contact rules; this change applies only to direct manual commands. Permissions and shading priority are preserved.</p>


## Ad-hoc-Fahrten / Ad-hoc movements

<h3>Ad-hoc-Fahrten</h3><p>Der neue Tab mit Startsymbol bietet direkte manuelle Fahrten. Im Auswahlfeld einen unter Einstellungen eingerichteten Rollladen oder eine Jalousie wählen. Hoch, Stopp und Runter verwenden die gemeinsamen Symbole. Rollläden erhalten einen Höhenschieber; Jalousien haben die Höhenbuttons Oben und Unten sowie einen Lamellenschieber. Höhe zeigt Oben bei 100 % und Unten bei 0 %, dazwischen Prozentwerte. Lamellen bleiben immer prozentual. Die Anzeige läuft von 100 links nach 0 rechts.</p><p>Die Auswahl verwendet die vorhandenen Gerätefreigaben. Ansehen und Bedienen folgen den bisherigen zentralen und nativen HA-Rechten. Benutzer mit reinem Ansichtsrecht sehen deaktivierte Bedienelemente. Geräte werden in den allgemeinen Einstellungen gepflegt; im Tab ist keine zusätzliche Karteneinrichtung nötig. Direkte Fahrten erzeugen kein gespeichertes Programm. Geräteauswahl und laufende Schiebereglereingaben bleiben bei Aktualisierungen erhalten. Die separate Bedienkarte behält ihre eigenen Einstellungen. Öffnungsvorrang, Kontaktregeln für direkte Befehle und Beschattung werden weiterhin geprüft.</p>

<h3>Ad-hoc movements</h3><p>The new tab with the play/start icon provides direct manual control. Select an existing shutter or blind configured in Settings. Up, Stop and Down use the shared icons. Shutters offer a height slider; blinds use Up/Down height buttons and a tilt slider. Height shows Up at 100%, Down at 0% and percentages in between. Tilt always uses percentages. Values descend from 100 on the left to 0 on the right.</p><p>The selector respects existing device access. Viewing and operation require the existing central and native HA grants. View-only users receive disabled controls. Devices are maintained in general Settings; the tab needs no additional card setup. Direct commands create no saved program. Device choice and active slider input survive refreshes. The separate manual card retains its own configuration. Opening holds, direct-command contact rules and shading priority remain enforced.</p>


## Stabile Geräteauswahl / Stable device selection

<h3>Geräteauswahl bei Ad-hoc-Fahrten</h3><p>Nach der Auswahl eines Rollladens oder einer Jalousie schließt sich das Auswahlmenü. Die passenden Bedienelemente erscheinen direkt darunter. Mit Hoch, Stopp, Runter oder der Positionswahl wird das gewählte Gerät bedient. Gerätewechsel, Befehlsantworten und Aktualisierungen öffnen die unveränderte Auswahlliste nicht erneut.</p>

<h3>Ad-hoc device selection</h3><p>After selecting a shutter or blind, the device menu closes and its controls appear below. Use Up, Stop, Down or the position controls to operate the selected device. Device changes, command replies and refreshes do not reopen an unchanged selector.</p>

## Endpositionen im aktuellen Status

Im aktuellen Status steht bei Höhe 100% „Oben“ und bei 0% „Unten“. Zwischenwerte bleiben Prozentwerte; fehlende oder ungültige Höhenwerte erscheinen als —. Lamellen werden weiterhin immer in Prozent angezeigt. Bei englischer Sprache heißen die Endpositionen Up und Down.
