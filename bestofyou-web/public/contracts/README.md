# Contracts Directory

This directory contains the contract builder system for doctor contracts.

## Structure

```
contracts/
├── template.json              # Template with {{PLACEHOLDERS}} for simple contracts
├── contracts.json             # Index listing all doctors
└── dr_emilia_baidac/         # Folder with custom contract (optional)
    └── contract.json
```

## 🎯 Two Ways to Manage Contracts

### Method 1: Custom Contract (Folder-Based) ✅ **Recommended for Complex Contracts**

For contracts with specific content (like Dr. Emilia Baidac), use a dedicated folder:

**Step 1:** Create folder with `contract.json`:
```
contracts/dr_emilia_baidac/contract.json
```

**Step 2:** Add to `contracts.json` with `folder` property:
```json
{
  "id": "dr_emilia_baidac",
  "name": "Dr. med. Emilia Baidac",
  "folder": "dr_emilia_baidac",  ← Points to folder
  "variables": {}  ← Can be empty
}
```

✅ **Full control** over contract content  
✅ **No placeholders** needed  
✅ **Edit `contract.json` directly** in the folder

---

### Method 2: Template-Based (Variable Replacement)

For simple contracts with same structure but different doctor data:

**Step 1:** Add to `contracts.json` **without** `folder`:
```json
{
  "id": "dr_john_doe",
  "name": "Dr. med. John Doe",
  "variables": {
    "TITEL": "Dr. med.",
    "VOLLER_NAME": "Dr. med. John Doe",
    "GEBURTSDATUM": "20. Juni 1975",
    "ADRESSE": "Hauptstraße 100, 80333 München",
    "EMAIL": "dr.doe@praxis.de",
    "TELEFON": "+49 (0) 89 111222-0",
    "VERTRAGSBEGINN": "01. Dezember 2025",
    "LAUFZEIT_MONATE": "36",
    "KUENDIGUNGSFRIST_MONATE": "6"
  }
}
```

✅ **Fast setup** - just variables  
✅ **Uses `template.json`** with placeholder replacement  
✅ **Good for standardized** contracts

---

## 📁 Current Setup

### Dr. Emilia Baidac
- **Type**: Custom contract (folder-based)
- **Location**: `/contracts/dr_emilia_baidac/contract.json`
- **URL**: `/contract-builder?contract=dr_emilia_baidac`
- **Features**: 
  - Full Belegarztvertrag with 27 paragraphs
  - 6 definitions (§1)
  - 7 Anlagen (attachments)
  - Real contract data for Haddad & Shubei Management GbR
  - Location: Am Michaelshof 4a, 53177 Bonn

---

## 🚀 Adding Another Doctor

### If they need a custom contract:
```bash
# 1. Create folder
mkdir contracts/dr_new_doctor

# 2. Copy and edit contract.json
cp contracts/dr_emilia_baidac/contract.json contracts/dr_new_doctor/contract.json
# Edit the file with doctor-specific data

# 3. Add to contracts.json
{
  "id": "dr_new_doctor",
  "name": "Dr. med. New Doctor",
  "folder": "dr_new_doctor"
}
```

### If they can use the template:
```json
# Just add to contracts.json (no folder needed)
{
  "id": "dr_simple",
  "name": "Dr. med. Simple",
  "variables": { ... }
}
```

---

## 📋 Available Variables (for template-based)

| Variable | Description | Example |
|----------|-------------|---------|
| `TITEL` | Doctor's title | `Dr. med.` |
| `VOLLER_NAME` | Full name | `Dr. med. Maria Müller` |
| `GEBURTSDATUM` | Birth date | `15. März 1980` |
| `ADRESSE` | Full address | `Beispielweg 45, 80333 München` |
| `EMAIL` | Email address | `dr.mueller@praxis.de` |
| `TELEFON` | Phone number | `+49 (0) 89 123456-0` |
| `VERTRAGSBEGINN` | Contract start | `01. November 2025` |
| `LAUFZEIT_MONATE` | Duration in months | `24` |
| `KUENDIGUNGSFRIST_MONATE` | Notice period | `3` |
| `BETREIBER_NAME` | Provider name | `Best of You GmbH` |
| `BETREIBER_ADRESSE` | Provider address | `Musterstraße 123` |
| `BETREIBER_MARKE` | Brand name | `Best of You Aesthetics` |
| `PRAXIS_STANDORT` | Practice location | `Am Michaelshof 4a, 53177 Bonn` |
| `GERICHTSSTAND` | Jurisdiction | `Bonn` |

**Auto-generated:**
- `DOCUMENT_ID` - Generated from doctor ID
- `CURRENT_DATE` - Today's date in German format

---

## 🔄 How The System Works

```
1. User visits: /contract-builder?contract=dr_emilia_baidac
                         ↓
2. System checks contracts.json
                         ↓
3a. If "folder" exists → Load from /contracts/{folder}/contract.json
3b. If no "folder" → Load template.json + replace {{PLACEHOLDERS}}
                         ↓
4. Display rendered contract + show editable JSON
```

---

## ✏️ Manual Editing

Once loaded, contracts can be edited in the JSON text box:
- Make changes to the JSON
- Click "Load from JSON" to preview
- Perfect for testing modifications

---

## 📂 Folder Structure Example

```
contracts/
├── template.json                    # Template for simple contracts
├── contracts.json                   # Doctor index
├── dr_emilia_baidac/               # Custom contract
│   └── contract.json
├── dr_another_doctor/              # Another custom contract
│   └── contract.json
└── README.md
```

**Template-based doctors** don't need folders - they're generated on-the-fly!
