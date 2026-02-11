-- Nomi Planner Database Schema V2 - Hierarchical Structure
-- Run this in your Supabase SQL Editor to update the schema
-- This adds Clients and Tasks tables with proper relationships

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- CLIENTS TABLE (NEW)
-- ============================================
CREATE TABLE IF NOT EXISTS clients (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  company TEXT,
  notes TEXT,
  color_idx INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- UPDATE PROJECTS TABLE
-- ============================================
-- Add client_id column to existing projects table
ALTER TABLE projects
ADD COLUMN IF NOT EXISTS client_id UUID REFERENCES clients(id) ON DELETE CASCADE;

-- Migrate existing projects: Create a default client for orphaned projects
DO $$
DECLARE
  default_client_id UUID;
  user_record RECORD;
BEGIN
  -- For each user that has projects without a client
  FOR user_record IN
    SELECT DISTINCT user_id FROM projects WHERE client_id IS NULL
  LOOP
    -- Create a default client
    INSERT INTO clients (user_id, name, company, notes, color_idx)
    VALUES (
      user_record.user_id,
      'Default Client',
      'Migrated Projects',
      'Auto-created during database migration',
      0
    )
    RETURNING id INTO default_client_id;

    -- Assign all orphaned projects to this client
    UPDATE projects
    SET client_id = default_client_id
    WHERE user_id = user_record.user_id AND client_id IS NULL;
  END LOOP;
END $$;

-- Now make client_id required
ALTER TABLE projects
ALTER COLUMN client_id SET NOT NULL;

-- Remove the standalone 'client' text field (now handled by clients table)
ALTER TABLE projects
DROP COLUMN IF EXISTS client;

-- ============================================
-- TASKS TABLE (NEW)
-- ============================================
CREATE TABLE IF NOT EXISTS tasks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  estimated_hours NUMERIC(10, 2) DEFAULT 0,
  completed BOOLEAN DEFAULT FALSE,
  priority INTEGER DEFAULT 0, -- 0=normal, 1=high, 2=urgent
  order_index INTEGER DEFAULT 0, -- For custom ordering
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- UPDATE BLOCKS TABLE
-- ============================================
-- Add task_id to blocks (optional - blocks can be project-level or task-level)
ALTER TABLE blocks
ADD COLUMN IF NOT EXISTS task_id UUID REFERENCES tasks(id) ON DELETE CASCADE;

-- ============================================
-- INDEXES FOR PERFORMANCE
-- ============================================
CREATE INDEX IF NOT EXISTS idx_clients_user_id ON clients(user_id);
CREATE INDEX IF NOT EXISTS idx_projects_client_id ON projects(client_id);
CREATE INDEX IF NOT EXISTS idx_tasks_project_id ON tasks(project_id);
CREATE INDEX IF NOT EXISTS idx_tasks_user_id ON tasks(user_id);
CREATE INDEX IF NOT EXISTS idx_blocks_task_id ON blocks(task_id);

-- ============================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================

-- Clients RLS
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view their own clients" ON clients;
DROP POLICY IF EXISTS "Users can insert their own clients" ON clients;
DROP POLICY IF EXISTS "Users can update their own clients" ON clients;
DROP POLICY IF EXISTS "Users can delete their own clients" ON clients;

CREATE POLICY "Users can view their own clients"
  ON clients FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own clients"
  ON clients FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own clients"
  ON clients FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own clients"
  ON clients FOR DELETE
  USING (auth.uid() = user_id);

-- Tasks RLS
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view their own tasks" ON tasks;
DROP POLICY IF EXISTS "Users can insert their own tasks" ON tasks;
DROP POLICY IF EXISTS "Users can update their own tasks" ON tasks;
DROP POLICY IF EXISTS "Users can delete their own tasks" ON tasks;

CREATE POLICY "Users can view their own tasks"
  ON tasks FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own tasks"
  ON tasks FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own tasks"
  ON tasks FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own tasks"
  ON tasks FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================
-- TRIGGERS FOR UPDATED_AT
-- ============================================

DROP TRIGGER IF EXISTS update_clients_updated_at ON clients;
CREATE TRIGGER update_clients_updated_at
  BEFORE UPDATE ON clients
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_tasks_updated_at ON tasks;
CREATE TRIGGER update_tasks_updated_at
  BEFORE UPDATE ON tasks
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- HELPER VIEWS (OPTIONAL)
-- ============================================

-- View to get projects with client info
CREATE OR REPLACE VIEW projects_with_clients AS
SELECT
  p.*,
  c.name as client_name,
  c.company as client_company,
  c.email as client_email
FROM projects p
LEFT JOIN clients c ON p.client_id = c.id;

-- View to get tasks with project and client info
CREATE OR REPLACE VIEW tasks_with_details AS
SELECT
  t.*,
  p.name as project_name,
  p.type as project_type,
  c.name as client_name,
  c.company as client_company
FROM tasks t
LEFT JOIN projects p ON t.project_id = p.id
LEFT JOIN clients c ON p.client_id = c.id;

-- ============================================
-- SUMMARY
-- ============================================
-- This migration:
-- ✅ Creates 'clients' table for client management
-- ✅ Updates 'projects' to reference clients (client_id)
-- ✅ Creates 'tasks' table for granular task management
-- ✅ Updates 'blocks' to optionally reference tasks
-- ✅ Migrates existing data (creates default client)
-- ✅ Adds all necessary RLS policies
-- ✅ Creates helpful views for querying

-- IMPORTANT: After running this, your existing projects will be
-- assigned to a "Default Client". You can reassign them in the UI.
