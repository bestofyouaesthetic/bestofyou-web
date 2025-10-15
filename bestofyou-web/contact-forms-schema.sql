-- Create contact_forms table for storing contact form submissions
-- This table is GDPR compliant and designed for EU data storage

CREATE TABLE IF NOT EXISTS contact_forms (
  -- Primary key
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Contact data
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  message TEXT NOT NULL,
  
  -- Language and tracking
  lang VARCHAR(10) NOT NULL DEFAULT 'de',
  source_path VARCHAR(500),
  source_button VARCHAR(100),
  referrer VARCHAR(1000),
  
  -- Consent
  consent BOOLEAN NOT NULL DEFAULT false,
  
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
CREATE INDEX IF NOT EXISTS idx_contact_forms_submitted_at ON contact_forms(submitted_at DESC);

-- Create index on deleted_at for GDPR compliance queries
CREATE INDEX IF NOT EXISTS idx_contact_forms_deleted_at ON contact_forms(deleted_at) WHERE deleted_at IS NOT NULL;

-- Create index on email for search
CREATE INDEX IF NOT EXISTS idx_contact_forms_email ON contact_forms(email);

-- Enable Row Level Security (RLS)
ALTER TABLE contact_forms ENABLE ROW LEVEL SECURITY;

-- Create policy: Only authenticated service role can read/write
-- This ensures data is only accessible through your API routes, not directly from client
CREATE POLICY "Service role has full access to contact_forms"
  ON contact_forms
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- Create policy: No public access
CREATE POLICY "No public access to contact_forms"
  ON contact_forms
  FOR ALL
  TO anon
  USING (false)
  WITH CHECK (false);

-- Function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_contact_forms_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to auto-update updated_at
CREATE TRIGGER update_contact_forms_updated_at
  BEFORE UPDATE ON contact_forms
  FOR EACH ROW
  EXECUTE FUNCTION update_contact_forms_updated_at_column();

-- Function to auto-calculate data retention date (3 years for contact forms in Germany)
CREATE OR REPLACE FUNCTION set_contact_forms_retention_date()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.data_retention_until IS NULL THEN
    NEW.data_retention_until = NEW.submitted_at + INTERVAL '3 years';
  END IF;
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to set retention date on insert
CREATE TRIGGER set_contact_forms_retention_date
  BEFORE INSERT ON contact_forms
  FOR EACH ROW
  EXECUTE FUNCTION set_contact_forms_retention_date();

-- Create audit log table for contact forms
CREATE TABLE IF NOT EXISTS contact_forms_audit_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  contact_form_id UUID REFERENCES contact_forms(id) ON DELETE CASCADE,
  action VARCHAR(50) NOT NULL, -- 'view', 'update', 'delete', 'export'
  performed_by VARCHAR(255), -- User/admin who performed the action
  performed_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  ip_address INET,
  details JSONB -- Additional context
);

-- Create index on audit log
CREATE INDEX IF NOT EXISTS idx_contact_audit_log_contact_form_id ON contact_forms_audit_log(contact_form_id);
CREATE INDEX IF NOT EXISTS idx_contact_audit_log_performed_at ON contact_forms_audit_log(performed_at DESC);

-- Enable RLS on audit log
ALTER TABLE contact_forms_audit_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Service role has full access to contact audit log"
  ON contact_forms_audit_log
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

CREATE POLICY "No public access to contact audit log"
  ON contact_forms_audit_log
  FOR ALL
  TO anon
  USING (false)
  WITH CHECK (false);

-- Create view for active (non-deleted) contact forms
CREATE OR REPLACE VIEW active_contact_forms AS
SELECT *
FROM contact_forms
WHERE deleted_at IS NULL;

-- Grant access to views
GRANT SELECT ON active_contact_forms TO service_role;

COMMENT ON TABLE contact_forms IS 'Stores contact form submissions with GDPR compliance features';
COMMENT ON COLUMN contact_forms.data_retention_until IS 'Date when data should be deleted according to German data protection laws (3 years)';
COMMENT ON COLUMN contact_forms.deleted_at IS 'Soft delete timestamp for GDPR right to deletion (Article 17)';
