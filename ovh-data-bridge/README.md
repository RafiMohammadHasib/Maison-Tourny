# MAISON TOURNY — OVH CLOUD DATA BRIDGE (PHP + MySQL)

## 📁 OVH File Structure & Placement

In OVH Web Cloud Hosting (`uwenyoi.cluster131.hosting.ovh.net`), your root directory is `www/`.
Place the Maison Tourny API bridge in a dedicated subfolder `tourny-api/`:
```text
www/
└── tourny-api/
    ├── config.php
    ├── db.php
    ├── index.php
    ├── test.php
    ├── schema.sql
    └── .htaccess
```

---

## 🗄️ Database Tables Overview

| Table Name | Associated Admin Page | Description |
|------------|-----------------------|-------------|
| **`mc_leads`** | **Opportunity Board** (`/admin/pipeline`) | Stores all leads across stages (`New Leads`, `Contacted`, `Qualified`, `Viewing / Meeting`, `Won / Signed`, `Closed`). Drag & drop or status change immediately updates the database. |
| **`mc_spaces`** | **Spaces & Offices Inventory** (`/admin/spaces`) | Stores private suites, open space desks, meeting rooms, capacity, status, and pricing. Edits and toggles persist directly in MySQL. |
| **`mc_tenants`** | **Tenants & Residents Directory** (`/admin/tenants`) | Stores resident companies, badges, leases, desks and contacts. Full create, edit and delete functionality saved to MySQL. |
| **`mc_settings`** | **Global Settings** (`/admin/settings`) | Key-value store for agency configuration and legal notices. |
| **`mc_sync_logs`** | System Audit | Logs system actions and sync events. |

---

## 🚀 Setup Steps (Step-by-Step)

### Step 1: Upload the Bridge Files to OVH File Manager
1. In OVH Manager (`https://www.ovh.com/manager/`), go to **Web Cloud** > **Hosting plans** > **`uwenyoi.cluster131.hosting.ovh.net`** > **FTP - SSH** > **FTP Explorer** (or connect via FileZilla).
2. Inside the **`www`** folder, create a new folder named: **`tourny-api`**.
3. Upload all files from the `ovh-data-bridge/` folder into `/www/tourny-api/`:
   - `config.php` (already configured for `uwenyoitourny.mysql.db` / `uwenyoitourny`)
   - `db.php`
   - `index.php`
   - `test.php`
   - `.htaccess`
   - `schema.sql`

### Step 2: Optional Manual Schema Import in phpMyAdmin
`db.php` automatically creates all required tables (`mc_leads`, `mc_spaces`, `mc_tenants`, `mc_settings`, `mc_sync_logs`) on the first request. You can also run `schema.sql` manually in phpMyAdmin for database `uwenyoitourny` if preferred.

### Step 3: Verification
Open in your browser:
👉 **`http://uwenyoi.cluster131.hosting.ovh.net/tourny-api/test.php`**

You should see:
- `● Connected & Operational` (Green badge)
- Database Host: `uwenyoitourny.mysql.db`
- Database Name: `uwenyoitourny`
- All 5 tables marked `✓ Ready`
