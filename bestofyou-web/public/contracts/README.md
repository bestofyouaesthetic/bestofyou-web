# Contracts Directory

This directory contains all doctor contracts for the contract-builder page.

## Structure

```
contracts/
├── contracts.json          # Index file listing all available contracts
├── contract1/              # Folder for first doctor
│   └── contract.json      # Contract data
├── contract2/              # Folder for second doctor
│   └── contract.json      # Contract data
└── ...
```

## How to Add a New Contract

### Step 1: Add entry to `contracts.json`

Edit `contracts/contracts.json` and add a new entry:

```json
{
  "contracts": [
    {
      "id": "dr_maria_mueller",
      "name": "Dr. med. Maria Müller",
      "folder": "contract1"
    },
    {
      "id": "dr_your_doctor",
      "name": "Dr. med. Your Doctor Name",
      "folder": "contract2"
    }
  ]
}
```

### Step 2: Create folder and contract file

1. Create a new folder: `contracts/contract2/`
2. Create `contract.json` inside that folder
3. Copy the structure from `contract1/contract.json` and modify the data

### Step 3: Access the contract

Navigate to: `/contract-builder?contract=dr_your_doctor`

The page will automatically load and display the contract!

## Contract JSON Schema

See `contract1/contract.json` for a complete example with:
- Document metadata (title, version, status)
- Party information (Betreiber and Belegarzt)
- Contract variables (duration, location, etc.)
- Contract sections (§1, §2, etc.)
- Signatures
- Annexes (Anlagen)

## URL Parameters

- `?contract=dr_maria_mueller` - Loads contract for Dr. Maria Müller
- `?contract=dr_your_doctor` - Loads your new contract

## Features

- Click-to-select contract from UI
- Automatic URL updating
- Manual JSON editing (optional)
- Professional legal document rendering
- Support for multiple documents per contract (main contract + annexes)

