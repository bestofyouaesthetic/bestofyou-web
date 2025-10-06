# Contracts Directory

This directory contains the contract template system for doctor contracts.

## Structure

```
contracts/
├── template.json       # Main contract template with placeholders
├── contracts.json      # Lists all doctors with their variables
└── contract1/          # (Optional) Custom contract overrides
    └── contract.json
```

## ✨ How It Works

The system uses a **template + variables** approach:

1. **`template.json`** contains the contract with `{{PLACEHOLDERS}}`
2. **`contracts.json`** defines doctor-specific variables
3. System **merges** template with variables to generate each contract

## 🚀 Adding a New Doctor Contract (2 Steps!)

### Step 1: Edit `contracts.json`

Duplicate an object and change the variables:

```json
{
  "contracts": [
    {
      "id": "dr_maria_mueller",
      "name": "Dr. med. Maria Müller",
      "variables": {
        "TITEL": "Dr. med.",
        "VOLLER_NAME": "Dr. med. Maria Müller",
        "GEBURTSDATUM": "15. März 1980",
        "ADRESSE": "Beispielweg 45, 80333 München",
        "EMAIL": "dr.mueller@praxis-beispiel.de",
        "TELEFON": "+49 (0) 89 987654-0",
        "VERTRAGSBEGINN": "01. November 2025",
        "LAUFZEIT_MONATE": "24",
        "KUENDIGUNGSFRIST_MONATE": "3"
      }
    },
    {
      "id": "dr_john_doe",
      "name": "Dr. med. John Doe",
      "variables": {
        "TITEL": "Dr. med.",
        "VOLLER_NAME": "Dr. med. John Doe",
        "GEBURTSDATUM": "20. Juni 1975",
        "ADRESSE": "Hauptstraße 100, 80333 München",
        "EMAIL": "dr.doe@praxis-doe.de",
        "TELEFON": "+49 (0) 89 111222-0",
        "VERTRAGSBEGINN": "01. Dezember 2025",
        "LAUFZEIT_MONATE": "36",
        "KUENDIGUNGSFRIST_MONATE": "6"
      }
    }
  ]
}
```

### Step 2: Done!

Access the contract at: `/contract-builder?contract=dr_john_doe`

## 📝 Available Variables

These placeholders in `template.json` will be replaced:

| Variable | Description | Example |
|----------|-------------|---------|
| `{{TITEL}}` | Doctor's title | `Dr. med.` |
| `{{VOLLER_NAME}}` | Full name | `Dr. med. Maria Müller` |
| `{{GEBURTSDATUM}}` | Birth date | `15. März 1980` |
| `{{ADRESSE}}` | Full address | `Beispielweg 45, 80333 München` |
| `{{EMAIL}}` | Email address | `dr.mueller@praxis.de` |
| `{{TELEFON}}` | Phone number | `+49 (0) 89 123456-0` |
| `{{VERTRAGSBEGINN}}` | Contract start | `01. November 2025` |
| `{{LAUFZEIT_MONATE}}` | Duration in months | `24` |
| `{{KUENDIGUNGSFRIST_MONATE}}` | Notice period | `3` |
| `{{DOCUMENT_ID}}` | Auto-generated | `BV-2025-dr_mueller` |
| `{{CURRENT_DATE}}` | Auto-generated | `06. Oktober 2025` |

## 🎨 Customizing the Template

To modify the contract template for ALL doctors:

1. Edit `/public/contracts/template.json`
2. Use `{{VARIABLE_NAME}}` for placeholders
3. All contracts will automatically use the new template

## 🔧 Advanced: Per-Doctor Overrides (Optional)

If you need a completely different contract for one doctor:

1. Create folder: `contracts/contract1/`
2. Copy `template.json` to `contracts/contract1/contract.json`
3. Edit manually (no placeholders needed)
4. Update `contracts.json`:
   ```json
   {
     "id": "dr_special",
     "name": "Dr. Special Case",
     "folder": "contract1",  ← Add this to load from folder
     "variables": { ... }
   }
   ```

**Note:** If `folder` is specified, the system loads from that folder instead of using the template.

## 🌐 URL Access

After adding to `contracts.json`:
```
http://localhost:3000/contract-builder?contract=dr_john_doe
```

Or just visit `/contract-builder` and click the doctor card!

## ⚡ Auto-Generated Features

The system automatically:
- ✅ Replaces all `{{PLACEHOLDERS}}` with doctor data
- ✅ Generates `DOCUMENT_ID` from doctor ID
- ✅ Inserts current date
- ✅ Creates main contract + Anlage 1
- ✅ Formats with proper legal structure
- ✅ Shows in selector UI

## 📋 Example Workflow

```bash
# 1. Edit contracts.json - add new doctor object
vim public/contracts/contracts.json

# 2. That's it! Access the contract:
# http://localhost:3000/contract-builder?contract=dr_new_doctor
```

No folders to create, no JSON files to duplicate! 🎉
