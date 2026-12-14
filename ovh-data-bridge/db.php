<?php
/**
 * Maison Tourny — Database Connection & Schema Management
 */

require_once __DIR__ . '/config.php';

function getDbConnection() {
    static $pdo = null;
    if ($pdo !== null) {
        return $pdo;
    }

    $dsn = sprintf(
        'mysql:host=%s;port=%d;dbname=%s;charset=utf8mb4',
        DB_HOST,
        DB_PORT,
        DB_NAME
    );

    $options = [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
        PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci"
    ];

    try {
        $pdo = new PDO($dsn, DB_USER, DB_PASS, $options);
        return $pdo;
    } catch (PDOException $e) {
        http_response_code(500);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode([
            'success' => false,
            'error'   => 'Database connection failed: ' . $e->getMessage()
        ]);
        exit;
    }
}

/**
 * Automatically ensure required tables exist in uwenyoitourny database.
 */
function ensureTablesExist($pdo) {
    // 1. Leads Table (Opportunity Board & CRM Leads)
    $sqlLeads = "CREATE TABLE IF NOT EXISTS `mc_leads` (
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
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;";

    // 2. Spaces Table (Spaces & Offices Inventory)
    $sqlSpaces = "CREATE TABLE IF NOT EXISTS `mc_spaces` (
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
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;";

    // 3. Tenants Table (Tenants & Residents Directory)
    $sqlTenants = "CREATE TABLE IF NOT EXISTS `mc_tenants` (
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
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;";

    // 4. Settings & CMS Key-Value Store
    $sqlSettings = "CREATE TABLE IF NOT EXISTS `mc_settings` (
        `setting_key` VARCHAR(128) NOT NULL PRIMARY KEY,
        `setting_value` LONGTEXT NOT NULL,
        `updated_at` VARCHAR(64) NOT NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;";

    // 5. Admin Users Table (Authentication)
    $sqlAdmins = "CREATE TABLE IF NOT EXISTS `mc_admins` (
        `id` VARCHAR(64) NOT NULL PRIMARY KEY,
        `email` VARCHAR(255) NOT NULL UNIQUE,
        `name` VARCHAR(255) NOT NULL,
        `role` VARCHAR(64) NOT NULL DEFAULT 'Super Admin',
        `password_hash` VARCHAR(255) NOT NULL,
        `created_at` VARCHAR(64) NOT NULL,
        `updated_at` VARCHAR(64) NOT NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;";

    // 6. Activity / Sync Logs
    $sqlLogs = "CREATE TABLE IF NOT EXISTS `mc_sync_logs` (
        `id` INT AUTO_INCREMENT PRIMARY KEY,
        `action` VARCHAR(64) NOT NULL,
        `details` TEXT DEFAULT NULL,
        `ip_address` VARCHAR(64) DEFAULT NULL,
        `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;";

    $pdo->exec($sqlLeads);
    $pdo->exec($sqlSpaces);
    $pdo->exec($sqlTenants);
    $pdo->exec($sqlSettings);
    $pdo->exec($sqlAdmins);
    $pdo->exec($sqlLogs);

    // Ensure newer Opportunity Board columns exist on existing tables
    $colsStmt = $pdo->query("SHOW COLUMNS FROM `mc_leads`");
    $existingCols = [];
    foreach ($colsStmt->fetchAll() as $col) {
        if (!empty($col['Field'])) {
            $existingCols[$col['Field']] = true;
        }
    }
    if (!isset($existingCols['budget'])) {
        $pdo->exec("ALTER TABLE `mc_leads` ADD COLUMN `budget` VARCHAR(128) DEFAULT NULL AFTER `office_size`");
    }
    if (!isset($existingCols['team_size'])) {
        $pdo->exec("ALTER TABLE `mc_leads` ADD COLUMN `team_size` VARCHAR(64) DEFAULT NULL AFTER `budget`");
    }

    // Ensure extended space metadata & ordering columns exist on mc_spaces
    $spaceColsStmt = $pdo->query("SHOW COLUMNS FROM `mc_spaces`");
    $existingSpaceCols = [];
    foreach ($spaceColsStmt->fetchAll() as $col) {
        if (!empty($col['Field'])) {
            $existingSpaceCols[$col['Field']] = true;
        }
    }
    if (!isset($existingSpaceCols['sort_order'])) {
        $pdo->exec("ALTER TABLE `mc_spaces` ADD COLUMN `sort_order` INT DEFAULT 0 AFTER `active_bookings`");
    }
    if (!isset($existingSpaceCols['metadata'])) {
        $pdo->exec("ALTER TABLE `mc_spaces` ADD COLUMN `metadata` LONGTEXT DEFAULT NULL AFTER `sort_order`");
    }

    // Seed initial admin users in mc_admins if empty
    $adminCount = (int)$pdo->query("SELECT COUNT(*) FROM `mc_admins`")->fetchColumn();
    if ($adminCount === 0) {
        $now = date('c');
        $defaultHash = password_hash('admin123', PASSWORD_DEFAULT);
        $insAdmin = $pdo->prepare("INSERT INTO `mc_admins` (id, email, name, role, password_hash, created_at, updated_at) VALUES (:id, :em, :nm, :rl, :pw, :ca, :ua)");
        $insAdmin->execute([
            ':id' => 'ADM-001',
            ':em' => 'admin@maisontourny.fr',
            ':nm' => 'Maison Tourny Admin',
            ':rl' => 'Super Admin',
            ':pw' => $defaultHash,
            ':ca' => $now,
            ':ua' => $now
        ]);
        $insAdmin->execute([
            ':id' => 'ADM-002',
            ':em' => 'euroitofficial@gmail.com',
            ':nm' => 'EURO IT (Super Admin)',
            ':rl' => 'Super Admin',
            ':pw' => $defaultHash,
            ':ca' => $now,
            ':ua' => $now
        ]);
    }
}
