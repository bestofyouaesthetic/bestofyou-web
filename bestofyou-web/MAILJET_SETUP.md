# Mailjet Setup - DSGVO-Konforme E-Mail Lösung

## 🇩🇪 Warum Mailjet für Best of You?

### DSGVO-Konformität
- ✅ **Deutsche Gesellschaft**: Mailjet Deutschland GmbH
- ✅ **Server in Deutschland**: Frankfurt Rechenzentrum
- ✅ **AVV verfügbar**: Auftragsverarbeitungsvertrag in Deutsch
- ✅ **ISO 27001 zertifiziert**
- ✅ **Medizinische Daten**: Zugelassen für Heilberufe
- ✅ **Deutsche Datenschutzbehörde**: BfDI-konform

---

## Schritt 1: Mailjet Account Erstellen

1. **Registrieren**: https://www.mailjet.de/signup
   - Nutzen Sie: `info@bestofyou-aesthetic.de`
   - Firmenname: `Best of You Aesthetics GbR`
   - Land: Deutschland
   - Stadt: Bonn

2. **E-Mail verifizieren**
   - Bestätigen Sie Ihre E-Mail-Adresse

3. **Domain verifizieren**
   - Domain: `bestofyou-aesthetic.de`
   - Sie müssen DNS-Einträge hinzufügen (SPF, DKIM)

---

## Schritt 2: API Keys Erhalten

1. **Gehe zu API Keys**:
   https://app.mailjet.com/account/apikeys

2. **Kopiere beide Keys**:
   - **API Key** (Public) → `MAILJET_API_KEY`
   - **Secret Key** (Private) → `MAILJET_SECRET_KEY`

⚠️ **Wichtig**: Beide Keys sind geheim! Niemals committen oder teilen.

---

## Schritt 3: Sender-Adresse Einrichten

### Domain Verifizierung (DKIM/SPF)

1. **Gehe zu**: https://app.mailjet.com/account/sender

2. **Füge Domain hinzu**: `bestofyou-aesthetic.de`

3. **DNS-Einträge hinzufügen** (bei Ihrem Domain-Provider):

   **SPF Record (TXT)**:
   ```
   Name: @
   Type: TXT
   Value: v=spf1 include:spf.mailjet.com ?all
   ```

   **DKIM Records (TXT)** - Mailjet gibt Ihnen 2 Records:
   ```
   Name: mailjet._domainkey
   Type: TXT
   Value: [wird von Mailjet angezeigt]
   ```

4. **Warte auf Verifizierung** (kann 24-48h dauern)

5. **Aktiviere "Sender"**:
   - Name: `Best of You`
   - Email: `info@bestofyou-aesthetic.de`

---

## Schritt 4: .env.local Konfigurieren

Füge zu deiner `.env.local` Datei hinzu:

```bash
# Mailjet (DSGVO-konform)
MAILJET_API_KEY=dein_api_key_hier
MAILJET_SECRET_KEY=dein_secret_key_hier
FROM_EMAIL=info@bestofyou-aesthetic.de
REPLY_TO_EMAIL=info@bestofyou-aesthetic.de
GBR_NOTIFICATION_EMAIL=info@bestofyou-aesthetic.de
```

---

## Schritt 5: AVV (Auftragsverarbeitungsvertrag) Abschließen

### Rechtliche Anforderung für medizinische Daten!

1. **Gehe zu**: https://app.mailjet.com/account/data-processing

2. **DPA herunterladen und unterschreiben**:
   - Deutsch verfügbar
   - Für GbR: Beide Geschäftsführer müssen unterschreiben
   - Per E-Mail an Mailjet senden

3. **Dokumentieren**:
   - AVV in Ihren Datenschutzunterlagen aufbewahren
   - Erwähnen in Datenschutzerklärung

**Mailjet AVV Infos**: https://www.mailjet.de/dsgvo/

---

## Schritt 6: Testen

### Lokal Testen:

```bash
# Stelle sicher .env.local ist konfiguriert
yarn dev

# Öffne Patientenformular
# http://localhost:3000/dashboard/formulare/patientenaufnahmebogen

# Formular ausfüllen und absenden
# Prüfe ob E-Mail ankommt
```

### In Mailjet Dashboard Prüfen:

1. **Statistiken**: https://app.mailjet.com/stats
2. **Logs**: https://app.mailjet.com/contacts

---

## DSGVO Features in Mailjet

### Automatisch Aktiviert:
- ✅ **Verschlüsselung**: TLS/SSL für alle E-Mails
- ✅ **EU-Server**: Daten bleiben in Deutschland
- ✅ **Audit Logs**: Tracking aller Versandaktivitäten
- ✅ **Unsubscribe**: List-Unsubscribe Header automatisch

### Manuell Konfigurieren:
- [ ] **Data Retention**: E-Mail-Logs nach X Tagen löschen
- [ ] **GDPR Settings**: https://app.mailjet.com/account/gdpr
- [ ] **Suppression Lists**: Automatische Abmeldungen verwalten

---

## Kostenübersicht

### Free Tier
- 200 E-Mails pro Tag
- 6.000 E-Mails pro Monat
- Ausreichend für Ihre Praxis!

### Bezahlte Pläne (falls nötig)
- **Essential**: ab 15€/Monat (15.000 E-Mails)
- **Premium**: ab 25€/Monat (30.000 E-Mails)
- **Rechnungen in EUR** von deutscher Gesellschaft

---

## Support

### Deutsche Kundenbetreuung
- **E-Mail**: support@mailjet.com (Deutsch verfügbar)
- **Telefon**: Verfügbar für Premium-Kunden
- **Dokumentation**: https://dev.mailjet.com/
- **DSGVO-Hilfe**: https://www.mailjet.de/dsgvo/

---

## Compliance Checkliste

Für Ihre Praxis müssen Sie:

- [ ] Mailjet Account erstellen
- [ ] API Keys kopieren
- [ ] Domain verifizieren (DKIM/SPF)
- [ ] **AVV unterschreiben** (wichtig!)
- [ ] AVV in Unterlagen ablegen
- [ ] In Datenschutzerklärung erwähnen
- [ ] `.env.local` konfigurieren
- [ ] Testen

---

## Datenschutzerklärung Hinweis

Fügen Sie in Ihre Datenschutzerklärung ein:

> **E-Mail-Versand**
> 
> Für den Versand von E-Mails nutzen wir den Dienst Mailjet Deutschland GmbH. 
> Mailjet verarbeitet Ihre Daten in unserem Auftrag ausschließlich auf Servern 
> in Deutschland (Frankfurt). Mit Mailjet haben wir einen Auftragsverarbeitungsvertrag 
> (AVV) gemäß Art. 28 DSGVO abgeschlossen.
> 
> Weitere Informationen: https://www.mailjet.de/dsgvo/

---

## Vergleich: Resend vs Mailjet

| Kriterium | Resend ❌ | Mailjet ✅ |
|-----------|----------|-----------|
| EU-Server | Unklar | ✅ Frankfurt |
| DSGVO | Teilweise | ✅ Vollständig |
| AVV/DPA | ❌ Nein | ✅ Ja (Deutsch) |
| SCC | ❌ Nein | ✅ Ja |
| Medizin | ❌ Nein | ✅ Zugelassen |
| Support | EN | 🇩🇪 Deutsch |
| Firma | 🇺🇸 USA | 🇩🇪 Deutschland |
| Gesetz | US | Deutsch |

**Fazit**: Mailjet ist die einzig richtige Wahl für medizinische Patientendaten in Deutschland! 🇩🇪

