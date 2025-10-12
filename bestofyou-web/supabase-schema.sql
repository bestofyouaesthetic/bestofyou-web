-- Create patient_forms table for storing patient intake form submissions
-- This table is GDPR compliant and designed for EU medical data storage

CREATE TABLE IF NOT EXISTS patient_forms (
  -- Primary key
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Personal data
  nachname VARCHAR(255) NOT NULL,
  vorname VARCHAR(255) NOT NULL,
  geburtsdatum DATE NOT NULL,
  
  -- Contact data
  strasse VARCHAR(500) NOT NULL,
  plz VARCHAR(10) NOT NULL,
  ort VARCHAR(255) NOT NULL,
  telefon VARCHAR(50) NOT NULL,
  mobil VARCHAR(50),
  email VARCHAR(255),
  
  -- Marketing consent
  marketing_consent BOOLEAN NOT NULL DEFAULT false,
  marketing_signature TEXT, -- Base64 encoded signature image
  
  -- Privacy/Data protection
  datenschutz_accepted BOOLEAN NOT NULL DEFAULT false,
  datenschutz_signature TEXT NOT NULL, -- Base64 encoded signature image
  
  -- Metadata
  submitted_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  ip_address INET,
  user_agent TEXT,
  
  -- GDPR compliance fields
  data_retention_until TIMESTAMP WITH TIME ZONE, -- Auto-calculate based on legal requirements
  deleted_at TIMESTAMP WITH TIME ZONE, -- Soft delete for GDPR right to deletion
  
  -- Audit fields
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- Create index on submission date for faster queries
CREATE INDEX IF NOT EXISTS idx_patient_forms_submitted_at ON patient_forms(submitted_at DESC);

-- Create index on deleted_at for GDPR compliance queries
CREATE INDEX IF NOT EXISTS idx_patient_forms_deleted_at ON patient_forms(deleted_at) WHERE deleted_at IS NOT NULL;

-- Create index on names for search
CREATE INDEX IF NOT EXISTS idx_patient_forms_name ON patient_forms(nachname, vorname);

-- Enable Row Level Security (RLS)
ALTER TABLE patient_forms ENABLE ROW LEVEL SECURITY;

-- Create policy: Only authenticated service role can read/write
-- This ensures data is only accessible through your API routes, not directly from client
CREATE POLICY "Service role has full access to patient_forms"
  ON patient_forms
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- Create policy: No public access
CREATE POLICY "No public access to patient_forms"
  ON patient_forms
  FOR ALL
  TO anon
  USING (false)
  WITH CHECK (false);

-- Function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to auto-update updated_at
CREATE TRIGGER update_patient_forms_updated_at
  BEFORE UPDATE ON patient_forms
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Function to auto-calculate data retention date (10 years for medical records in Germany)
CREATE OR REPLACE FUNCTION set_data_retention_date()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.data_retention_until IS NULL THEN
    NEW.data_retention_until = NEW.submitted_at + INTERVAL '10 years';
  END IF;
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to set retention date on insert
CREATE TRIGGER set_patient_forms_retention_date
  BEFORE INSERT ON patient_forms
  FOR EACH ROW
  EXECUTE FUNCTION set_data_retention_date();

-- Create audit log table for GDPR compliance (track who accessed what)
CREATE TABLE IF NOT EXISTS patient_forms_audit_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_form_id UUID REFERENCES patient_forms(id) ON DELETE CASCADE,
  action VARCHAR(50) NOT NULL, -- 'view', 'update', 'delete', 'export'
  performed_by VARCHAR(255), -- User/admin who performed the action
  performed_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  ip_address INET,
  details JSONB -- Additional context
);

-- Create index on audit log
CREATE INDEX IF NOT EXISTS idx_audit_log_patient_form_id ON patient_forms_audit_log(patient_form_id);
CREATE INDEX IF NOT EXISTS idx_audit_log_performed_at ON patient_forms_audit_log(performed_at DESC);

-- Enable RLS on audit log
ALTER TABLE patient_forms_audit_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Service role has full access to audit log"
  ON patient_forms_audit_log
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

CREATE POLICY "No public access to audit log"
  ON patient_forms_audit_log
  FOR ALL
  TO anon
  USING (false)
  WITH CHECK (false);

-- Create view for active (non-deleted) patient forms
CREATE OR REPLACE VIEW active_patient_forms AS
SELECT *
FROM patient_forms
WHERE deleted_at IS NULL;

-- Grant access to views
GRANT SELECT ON active_patient_forms TO service_role;

COMMENT ON TABLE patient_forms IS 'Stores patient intake form submissions with GDPR compliance features';
COMMENT ON COLUMN patient_forms.data_retention_until IS 'Date when data should be deleted according to German medical record retention laws (10 years)';
COMMENT ON COLUMN patient_forms.deleted_at IS 'Soft delete timestamp for GDPR right to deletion (Article 17)';
COMMENT ON COLUMN patient_forms.marketing_signature IS 'Base64 encoded PNG image of patient signature for marketing consent';
COMMENT ON COLUMN patient_forms.datenschutz_signature IS 'Base64 encoded PNG image of patient signature for data protection consent';

