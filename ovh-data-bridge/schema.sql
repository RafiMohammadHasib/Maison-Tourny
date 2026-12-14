-- ========================================================
-- MAISON TOURNY — OVH CLOUD MySQL COMPLETE DATABASE SCHEMA
-- Database: uwenyoitourny (Host: uwenyoitourny.mysql.db)
-- Character Set: utf8mb4 / utf8mb4_unicode_ci
-- ========================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- --------------------------------------------------------
-- 1. TABLE: mc_leads (Opportunity Board & CRM Leads)
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `mc_leads` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `phone` VARCHAR(64) NOT NULL,
  `company` VARCHAR(255) DEFAULT '',
  `type` VARCHAR(64) NOT NULL DEFAULT 'private-office',
  `office_size` VARCHAR(128) DEFAULT NULL,
  `budget` VARCHAR(128) DEFAULT NULL,
  `team_size` VARCHAR(64) DEFAULT NULL,
  `workstation_count` INT DEFAULT 1,
  `open_space_plan` VARCHAR(32) DEFAULT NULL,
  `date` VARCHAR(64) DEFAULT NULL,
  `time_slot` VARCHAR(64) DEFAULT NULL,
  `attendees` INT DEFAULT NULL,
  `meeting_purpose` TEXT DEFAULT NULL,
  `visit_requested` TINYINT(1) DEFAULT 1,
  `source` VARCHAR(255) DEFAULT 'Website Space Enquiry',
  `status` VARCHAR(64) DEFAULT 'new',
  `priority` VARCHAR(32) DEFAULT 'normal',
  `message` TEXT DEFAULT NULL,
  `created_at` VARCHAR(64) NOT NULL,
  `updated_at` VARCHAR(64) NOT NULL,
  `notes` LONGTEXT DEFAULT NULL,
  INDEX idx_status (`status`),
  INDEX idx_type (`type`),
  INDEX idx_created (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- 2. TABLE: mc_spaces (Spaces & Offices Inventory)
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `mc_spaces` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `name` VARCHAR(255) NOT NULL,
  `category` VARCHAR(64) NOT NULL DEFAULT 'private',
  `area` VARCHAR(64) DEFAULT NULL,
  `capacity` VARCHAR(255) DEFAULT NULL,
  `price` VARCHAR(128) DEFAULT NULL,
  `period` VARCHAR(128) DEFAULT NULL,
  `status` VARCHAR(32) NOT NULL DEFAULT 'available',
  `status_text` VARCHAR(255) DEFAULT NULL,
  `image` VARCHAR(255) DEFAULT NULL,
  `parking_included` TINYINT(1) DEFAULT 0,
  `current_tenant` LONGTEXT DEFAULT NULL,
  `features` LONGTEXT DEFAULT NULL,
  `active_bookings` LONGTEXT DEFAULT NULL,
  `sort_order` INT DEFAULT 0,
  `metadata` LONGTEXT DEFAULT NULL,
  `updated_at` VARCHAR(64) NOT NULL,
  INDEX idx_category (`category`),
  INDEX idx_status (`status`),
  INDEX idx_sort_order (`sort_order`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- 3. TABLE: mc_tenants (Tenants & Residents Directory)
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `mc_tenants` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `lead_id` VARCHAR(64) DEFAULT NULL,
  `name` VARCHAR(255) NOT NULL,
  `company` VARCHAR(255) NOT NULL,
  `role` VARCHAR(255) DEFAULT '',
  `email` VARCHAR(255) NOT NULL,
  `phone` VARCHAR(64) NOT NULL,
  `space_assigned` VARCHAR(255) NOT NULL,
  `workstations` INT DEFAULT 1,
  `parking_bays` VARCHAR(255) DEFAULT '',
  `badge_ids` LONGTEXT DEFAULT NULL,
  `lease_start` VARCHAR(64) DEFAULT NULL,
  `monthly_rent` VARCHAR(128) DEFAULT '',
  `status` VARCHAR(32) NOT NULL DEFAULT 'active',
  `is_from_won_lead` TINYINT(1) DEFAULT 0,
  `updated_at` VARCHAR(64) NOT NULL,
  INDEX idx_status (`status`),
  INDEX idx_lead (`lead_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- 4. TABLE: mc_settings (Key-Value Configuration & Rules)
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `mc_settings` (
  `setting_key` VARCHAR(128) NOT NULL PRIMARY KEY,
  `setting_value` LONGTEXT NOT NULL,
  `updated_at` VARCHAR(64) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- 5. TABLE: mc_admins (Admin Users & Authentication)
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `mc_admins` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `email` VARCHAR(255) NOT NULL UNIQUE,
  `name` VARCHAR(255) NOT NULL,
  `role` VARCHAR(64) NOT NULL DEFAULT 'Super Admin',
  `password_hash` VARCHAR(255) NOT NULL,
  `created_at` VARCHAR(64) NOT NULL,
  `updated_at` VARCHAR(64) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- 6. TABLE: mc_sync_logs (System & Audit Logs)
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `mc_sync_logs` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `action` VARCHAR(64) NOT NULL,
  `details` TEXT DEFAULT NULL,
  `ip_address` VARCHAR(64) DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS = 1;
