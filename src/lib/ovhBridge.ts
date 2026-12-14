import { Lead, LeadNote } from "./leads";
import { SpaceInventoryRecord, TenantRecord } from "./inventorySync";

function getNormalizedBridgeUrl(): string {
  const envUrl = process.env.OVH_API_BRIDGE_URL?.trim();
  const rawUrl = envUrl || "http://uwenyoi.cluster131.hosting.ovh.net/tourny-api/index.php";

  // OVH cluster free domains (cluster*.hosting.ovh.net) have wildcard SSL mismatches for custom subdomains (uwenyoi.*)
  // Converting https -> http ensures serverless/Node.js fetch connects seamlessly without ERR_TLS_CERT_ALTNAME_INVALID
  if (rawUrl.includes("cluster131.hosting.ovh.net") && rawUrl.startsWith("https://")) {
    return rawUrl.replace("https://", "http://");
  }

  return rawUrl;
}

async function safeParseBridgeJson(res: Response): Promise<{ data: any; isValidJson: boolean }> {
  const text = await res.text();
  try {
    const data = JSON.parse(text);
    return { data, isValidJson: Boolean(data && typeof data === "object") };
  } catch {
    return { data: null, isValidJson: false };
  }
}

const OVH_API_BRIDGE_URL = getNormalizedBridgeUrl();

const OVH_API_SECRET_KEY = process.env.OVH_API_SECRET_KEY?.trim() || "";

/**
 * Check if the OVH bridge URL and secret key are configured
 */
export function isOvhBridgeConfigured(): boolean {
  return Boolean(
    OVH_API_BRIDGE_URL &&
      OVH_API_BRIDGE_URL.startsWith("http") &&
      OVH_API_SECRET_KEY
  );
}

/**
 * Test health & connectivity of the OVH MySQL Bridge
 */
export async function testOvhConnection(): Promise<{
  success: boolean;
  status?: string;
  database?: string;
  host?: string;
  total_leads?: number;
  total_spaces?: number;
  total_tenants?: number;
  message?: string;
  error?: string;
}> {
  try {
    const url = new URL(OVH_API_BRIDGE_URL);
    url.searchParams.set("action", "health");

    const res = await fetch(url.toString(), {
      method: "GET",
      headers: {
        "X-API-KEY": OVH_API_SECRET_KEY,
        Accept: "application/json"
      },
      cache: "no-store"
    });

    if (!res.ok) {
      return {
        success: false,
        error: `HTTP error ${res.status}: ${res.statusText}`
      };
    }

    const data = await res.json();
    return data;
  } catch (err: any) {
    return {
      success: false,
      error: err.message || "Failed to reach OVH API Bridge"
    };
  }
}

// =============================================================
// SECTION 1: OPPORTUNITY BOARD & CRM LEADS
// =============================================================

export async function fetchOvhLeads(params?: {
  q?: string;
  status?: string;
  type?: string;
  source?: string;
}): Promise<{
  success: boolean;
  leads: Lead[];
  stats?: any;
  error?: string;
  unreachable?: boolean;
}> {
  try {
    const url = new URL(OVH_API_BRIDGE_URL);
    url.searchParams.set("action", "leads");
    if (params?.q) url.searchParams.set("q", params.q);
    if (params?.status) url.searchParams.set("status", params.status);
    if (params?.type) url.searchParams.set("type", params.type);
    if (params?.source) url.searchParams.set("source", params.source);

    const res = await fetch(url.toString(), {
      method: "GET",
      headers: {
        "X-API-KEY": OVH_API_SECRET_KEY,
        Accept: "application/json"
      },
      cache: "no-store"
    });

    const { data, isValidJson } = await safeParseBridgeJson(res);
    if (!isValidJson) {
      return {
        success: false,
        leads: [],
        unreachable: true,
        error: `OVH Bridge non-JSON response (HTTP ${res.status})`
      };
    }

    if (!res.ok || !data.success) {
      return {
        success: false,
        leads: [],
        error: data.message || data.error || `HTTP ${res.status} from OVH Bridge`
      };
    }

    return {
      success: true,
      leads: data.leads || [],
      stats: data.stats
    };
  } catch (err: any) {
    console.error("fetchOvhLeads error:", err);
    return {
      success: false,
      leads: [],
      unreachable: true,
      error: err.message || "Error fetching from OVH"
    };
  }
}

export async function addOvhLead(
  leadData: any
): Promise<{ success: boolean; lead?: Lead; stats?: any; error?: string; unreachable?: boolean }> {
  try {
    const url = new URL(OVH_API_BRIDGE_URL);
    url.searchParams.set("action", "lead");

    const res = await fetch(url.toString(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-KEY": OVH_API_SECRET_KEY,
        Accept: "application/json"
      },
      body: JSON.stringify(leadData),
      cache: "no-store"
    });

    const { data, isValidJson } = await safeParseBridgeJson(res);
    if (!isValidJson) {
      return {
        success: false,
        unreachable: true,
        error: `OVH Bridge non-JSON response (HTTP ${res.status})`
      };
    }

    if (!res.ok || !data.success) {
      return {
        success: false,
        error: data.message || data.error || `HTTP ${res.status}`
      };
    }

    return {
      success: true,
      lead: data.lead,
      stats: data.stats
    };
  } catch (err: any) {
    console.error("addOvhLead error:", err);
    return {
      success: false,
      unreachable: true,
      error: err.message || "Error inserting lead to OVH"
    };
  }
}

export async function updateOvhLead(
  id: string,
  updates: {
    status?: string;
    priority?: string;
    newNote?: { author?: string; text: string };
    officeSize?: string;
    budget?: string;
    teamSize?: string | number;
    company?: string;
    message?: string;
  }
): Promise<{
  success: boolean;
  lead?: Lead;
  stats?: any;
  error?: string;
  notFound?: boolean;
  unreachable?: boolean;
}> {
  try {
    const url = new URL(OVH_API_BRIDGE_URL);
    url.searchParams.set("action", "update_lead");

    const res = await fetch(url.toString(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-KEY": OVH_API_SECRET_KEY,
        Accept: "application/json"
      },
      body: JSON.stringify({
        id,
        ...updates
      }),
      cache: "no-store"
    });

    const { data, isValidJson } = await safeParseBridgeJson(res);
    if (!isValidJson) {
      return {
        success: false,
        unreachable: true,
        error: `OVH Bridge non-JSON response (HTTP ${res.status})`
      };
    }

    if (res.status === 404) {
      return {
        success: false,
        notFound: true,
        error: data.message || "Lead introuvable."
      };
    }

    if (!res.ok || !data.success) {
      return {
        success: false,
        error: data.message || data.error || `HTTP ${res.status}`
      };
    }

    return {
      success: true,
      lead: data.lead,
      stats: data.stats
    };
  } catch (err: any) {
    console.error("updateOvhLead error:", err);
    return {
      success: false,
      unreachable: true,
      error: err.message || "Error updating lead in OVH"
    };
  }
}

export async function deleteOvhLead(
  id: string
): Promise<{ success: boolean; stats?: any; error?: string; unreachable?: boolean }> {
  try {
    const url = new URL(OVH_API_BRIDGE_URL);
    url.searchParams.set("action", "delete_lead");
    url.searchParams.set("id", id);

    const res = await fetch(url.toString(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-KEY": OVH_API_SECRET_KEY,
        Accept: "application/json"
      },
      body: JSON.stringify({ id }),
      cache: "no-store"
    });

    const { data, isValidJson } = await safeParseBridgeJson(res);
    if (!isValidJson) {
      return {
        success: false,
        unreachable: true,
        error: `OVH Bridge non-JSON response (HTTP ${res.status})`
      };
    }

    if (!res.ok || !data.success) {
      return {
        success: false,
        error: data.message || data.error || `HTTP ${res.status}`
      };
    }

    return data;
  } catch (err: any) {
    console.error("deleteOvhLead error:", err);
    return {
      success: false,
      unreachable: true,
      error: err.message || "Error deleting lead in OVH"
    };
  }
}

export async function bulkSyncLeadsToOvh(
  leads: Lead[]
): Promise<{ success: boolean; synced_count?: number; error?: string; stats?: any }> {
  try {
    const url = new URL(OVH_API_BRIDGE_URL);
    url.searchParams.set("action", "bulk_sync");

    const res = await fetch(url.toString(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-KEY": OVH_API_SECRET_KEY,
        Accept: "application/json"
      },
      body: JSON.stringify({ leads })
    });

    const data = await res.json();
    return data;
  } catch (err: any) {
    console.error("bulkSyncLeadsToOvh error:", err);
    return {
      success: false,
      error: err.message || "Error syncing leads to OVH"
    };
  }
}

// =============================================================
// SECTION 2: SPACES & OFFICES INVENTORY
// =============================================================

export async function fetchOvhSpaces(): Promise<{
  success: boolean;
  spaces: SpaceInventoryRecord[];
  metrics?: any;
  error?: string;
  unreachable?: boolean;
}> {
  try {
    const url = new URL(OVH_API_BRIDGE_URL);
    url.searchParams.set("action", "spaces");

    const res = await fetch(url.toString(), {
      method: "GET",
      headers: {
        "X-API-KEY": OVH_API_SECRET_KEY,
        Accept: "application/json"
      },
      cache: "no-store"
    });

    const { data, isValidJson } = await safeParseBridgeJson(res);
    if (!isValidJson) {
      return {
        success: false,
        spaces: [],
        unreachable: true,
        error: `OVH Bridge non-JSON response (HTTP ${res.status})`
      };
    }

    if (!res.ok || !data.success) {
      return {
        success: false,
        spaces: [],
        error: data.message || data.error || `HTTP ${res.status}`
      };
    }

    return {
      success: true,
      spaces: data.spaces || [],
      metrics: data.metrics
    };
  } catch (err: any) {
    console.error("fetchOvhSpaces error:", err);
    return { success: false, spaces: [], unreachable: true, error: err.message };
  }
}

export async function addOvhSpace(
  space: SpaceInventoryRecord
): Promise<{
  success: boolean;
  space?: SpaceInventoryRecord;
  metrics?: any;
  error?: string;
  unreachable?: boolean;
}> {
  try {
    const url = new URL(OVH_API_BRIDGE_URL);
    url.searchParams.set("action", "space");

    const res = await fetch(url.toString(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-KEY": OVH_API_SECRET_KEY,
        Accept: "application/json"
      },
      body: JSON.stringify(space),
      cache: "no-store"
    });

    const { data, isValidJson } = await safeParseBridgeJson(res);
    if (!isValidJson) {
      return {
        success: false,
        unreachable: true,
        error: `OVH Bridge non-JSON response (HTTP ${res.status})`
      };
    }

    if (!res.ok || !data.success) {
      return {
        success: false,
        error: data.message || data.error || `HTTP ${res.status}`
      };
    }

    return data;
  } catch (err: any) {
    console.error("addOvhSpace error:", err);
    return { success: false, unreachable: true, error: err.message };
  }
}

export async function updateOvhSpace(
  id: string,
  updates: Partial<SpaceInventoryRecord>
): Promise<{
  success: boolean;
  space?: SpaceInventoryRecord;
  metrics?: any;
  error?: string;
  notFound?: boolean;
  unreachable?: boolean;
}> {
  try {
    const url = new URL(OVH_API_BRIDGE_URL);
    url.searchParams.set("action", "update_space");

    const res = await fetch(url.toString(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-KEY": OVH_API_SECRET_KEY,
        Accept: "application/json"
      },
      body: JSON.stringify({ id, ...updates }),
      cache: "no-store"
    });

    const { data, isValidJson } = await safeParseBridgeJson(res);
    if (!isValidJson) {
      return {
        success: false,
        unreachable: true,
        error: `OVH Bridge non-JSON response (HTTP ${res.status})`
      };
    }

    if (res.status === 404) {
      return {
        success: false,
        notFound: true,
        error: data.message || "Espace introuvable."
      };
    }

    if (!res.ok || !data.success) {
      return {
        success: false,
        error: data.message || data.error || `HTTP ${res.status}`
      };
    }

    return data;
  } catch (err: any) {
    console.error("updateOvhSpace error:", err);
    return { success: false, unreachable: true, error: err.message };
  }
}

export async function deleteOvhSpace(
  id: string
): Promise<{ success: boolean; metrics?: any; error?: string; unreachable?: boolean }> {
  try {
    const url = new URL(OVH_API_BRIDGE_URL);
    url.searchParams.set("action", "delete_space");
    url.searchParams.set("id", id);

    const res = await fetch(url.toString(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-KEY": OVH_API_SECRET_KEY,
        Accept: "application/json"
      },
      body: JSON.stringify({ id }),
      cache: "no-store"
    });

    const { data, isValidJson } = await safeParseBridgeJson(res);
    if (!isValidJson) {
      return {
        success: false,
        unreachable: true,
        error: `OVH Bridge non-JSON response (HTTP ${res.status})`
      };
    }

    if (!res.ok || !data.success) {
      return {
        success: false,
        error: data.message || data.error || `HTTP ${res.status}`
      };
    }

    return data;
  } catch (err: any) {
    console.error("deleteOvhSpace error:", err);
    return { success: false, unreachable: true, error: err.message };
  }
}

export async function bulkSyncSpacesToOvh(
  spaces: SpaceInventoryRecord[]
): Promise<{
  success: boolean;
  synced_count?: number;
  spaces?: SpaceInventoryRecord[];
  metrics?: any;
  error?: string;
}> {
  try {
    const url = new URL(OVH_API_BRIDGE_URL);
    url.searchParams.set("action", "bulk_sync_spaces");

    const res = await fetch(url.toString(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-KEY": OVH_API_SECRET_KEY,
        Accept: "application/json"
      },
      body: JSON.stringify({ spaces }),
      cache: "no-store"
    });

    const { data, isValidJson } = await safeParseBridgeJson(res);
    if (isValidJson && res.ok && data.success) {
      return data;
    }

    // Fallback if bridge does not yet expose bulk_sync_spaces
    if (res.status === 404) {
      let synced = 0;
      for (const sp of spaces) {
        const single = await addOvhSpace(sp);
        if (single.success) synced++;
      }
      if (synced > 0) {
        await saveOvhSetting("spaces_seeded", true);
        return { success: true, synced_count: synced, spaces };
      }
    }

    return {
      success: false,
      error: (data && (data.message || data.error)) || `HTTP ${res.status}`
    };
  } catch (err: any) {
    console.error("bulkSyncSpacesToOvh error:", err);
    return { success: false, error: err.message };
  }
}

// =============================================================
// SECTION 3: TENANTS & RESIDENTS DIRECTORY
// =============================================================

export async function fetchOvhTenants(params?: {
  q?: string;
  status?: string;
}): Promise<{
  success: boolean;
  tenants: TenantRecord[];
  metrics?: any;
  error?: string;
}> {
  try {
    const url = new URL(OVH_API_BRIDGE_URL);
    url.searchParams.set("action", "tenants");
    if (params?.q) url.searchParams.set("q", params.q);
    if (params?.status) url.searchParams.set("status", params.status);

    const res = await fetch(url.toString(), {
      method: "GET",
      headers: {
        "X-API-KEY": OVH_API_SECRET_KEY,
        Accept: "application/json"
      },
      cache: "no-store"
    });

    if (!res.ok) {
      return { success: false, tenants: [], error: `HTTP ${res.status}` };
    }

    const data = await res.json();
    return {
      success: true,
      tenants: data.tenants || [],
      metrics: data.metrics
    };
  } catch (err: any) {
    console.error("fetchOvhTenants error:", err);
    return { success: false, tenants: [], error: err.message };
  }
}

export async function addOvhTenant(
  tenant: Partial<TenantRecord>
): Promise<{ success: boolean; tenant?: TenantRecord; error?: string }> {
  try {
    const url = new URL(OVH_API_BRIDGE_URL);
    url.searchParams.set("action", "tenant");

    const res = await fetch(url.toString(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-KEY": OVH_API_SECRET_KEY,
        Accept: "application/json"
      },
      body: JSON.stringify(tenant)
    });

    const data = await res.json();
    return data;
  } catch (err: any) {
    console.error("addOvhTenant error:", err);
    return { success: false, error: err.message };
  }
}

export async function updateOvhTenant(
  id: string,
  updates: Partial<TenantRecord>
): Promise<{ success: boolean; tenant?: TenantRecord; error?: string }> {
  try {
    const url = new URL(OVH_API_BRIDGE_URL);
    url.searchParams.set("action", "update_tenant");

    const res = await fetch(url.toString(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-KEY": OVH_API_SECRET_KEY,
        Accept: "application/json"
      },
      body: JSON.stringify({ id, ...updates })
    });

    const data = await res.json();
    return data;
  } catch (err: any) {
    console.error("updateOvhTenant error:", err);
    return { success: false, error: err.message };
  }
}

export async function deleteOvhTenant(
  id: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const url = new URL(OVH_API_BRIDGE_URL);
    url.searchParams.set("action", "delete_tenant");
    url.searchParams.set("id", id);

    const res = await fetch(url.toString(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-KEY": OVH_API_SECRET_KEY,
        Accept: "application/json"
      },
      body: JSON.stringify({ id })
    });

    const data = await res.json();
    return data;
  } catch (err: any) {
    console.error("deleteOvhTenant error:", err);
    return { success: false, error: err.message };
  }
}
// =============================================================
// SECTION 4: GLOBAL SETTINGS & CMS CONTENT (mc_settings)
// =============================================================

export async function fetchOvhSettings(): Promise<{
  success: boolean;
  settings: Record<string, any>;
  error?: string;
  unreachable?: boolean;
}> {
  try {
    const url = new URL(OVH_API_BRIDGE_URL);
    url.searchParams.set("action", "settings");

    const res = await fetch(url.toString(), {
      method: "GET",
      headers: {
        "X-API-KEY": OVH_API_SECRET_KEY,
        Accept: "application/json"
      },
      cache: "no-store"
    });

    const { data, isValidJson } = await safeParseBridgeJson(res);
    if (!isValidJson) {
      return {
        success: false,
        settings: {},
        unreachable: true,
        error: `OVH Bridge non-JSON response (HTTP ${res.status})`
      };
    }

    if (!res.ok || !data.success) {
      return {
        success: false,
        settings: {},
        error: data.message || data.error || `HTTP ${res.status}`
      };
    }

    return {
      success: true,
      settings: data.settings || {}
    };
  } catch (err: any) {
    console.error("fetchOvhSettings error:", err);
    return { success: false, settings: {}, unreachable: true, error: err.message };
  }
}

export async function fetchOvhSetting(
  key: string
): Promise<{ success: boolean; value: any; error?: string; notFound?: boolean; unreachable?: boolean }> {
  try {
    const url = new URL(OVH_API_BRIDGE_URL);
    url.searchParams.set("action", "settings");
    url.searchParams.set("key", key);

    const res = await fetch(url.toString(), {
      method: "GET",
      headers: {
        "X-API-KEY": OVH_API_SECRET_KEY,
        Accept: "application/json"
      },
      cache: "no-store"
    });

    const { data, isValidJson } = await safeParseBridgeJson(res);
    if (!isValidJson) {
      return {
        success: false,
        value: null,
        unreachable: true,
        error: `OVH Bridge non-JSON response (HTTP ${res.status})`
      };
    }

    if (!data.success) {
      return {
        success: false,
        value: null,
        notFound: true,
        error: data.message || data.error
      };
    }

    return {
      success: true,
      value: data.value ?? null
    };
  } catch (err: any) {
    console.error("fetchOvhSetting error:", err);
    return { success: false, value: null, unreachable: true, error: err.message };
  }
}

export async function saveOvhSetting(
  key: string,
  value: any
): Promise<{ success: boolean; message?: string; error?: string; unreachable?: boolean }> {
  try {
    const url = new URL(OVH_API_BRIDGE_URL);
    url.searchParams.set("action", "settings");

    const res = await fetch(url.toString(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-KEY": OVH_API_SECRET_KEY,
        Accept: "application/json"
      },
      body: JSON.stringify({ key, value }),
      cache: "no-store"
    });

    const { data, isValidJson } = await safeParseBridgeJson(res);
    if (!isValidJson) {
      return {
        success: false,
        unreachable: true,
        error: `OVH Bridge non-JSON response (HTTP ${res.status})`
      };
    }

    if (!res.ok || !data.success) {
      return {
        success: false,
        error: data.message || data.error || `HTTP ${res.status}`
      };
    }

    return data;
  } catch (err: any) {
    console.error("saveOvhSetting error:", err);
    return { success: false, unreachable: true, error: err.message };
  }
}

export async function saveOvhSettingsBulk(
  settings: Record<string, any>
): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const entries = Object.entries(settings);
    if (entries.length === 0) {
      return { success: true, message: "No settings to save." };
    }

    // Save each key via the individual key-value format supported by OVH MySQL bridge
    const results = await Promise.all(
      entries.map(([key, value]) => saveOvhSetting(key, value))
    );

    const allSuccess = results.every((r) => r.success);
    return {
      success: allSuccess,
      message: allSuccess
        ? `${entries.length} settings synchronized with OVH MySQL.`
        : "Some settings failed to synchronize with OVH."
    };
  } catch (err: any) {
    console.error("saveOvhSettingsBulk error:", err);
    return { success: false, error: err.message };
  }
}

export async function deleteOvhSetting(
  key: string
): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const url = new URL(OVH_API_BRIDGE_URL);
    url.searchParams.set("action", "delete_setting");
    url.searchParams.set("key", key);

    const res = await fetch(url.toString(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-KEY": OVH_API_SECRET_KEY,
        Accept: "application/json"
      },
      body: JSON.stringify({ key })
    });

    const data = await res.json();
    return data;
  } catch (err: any) {
    console.error("deleteOvhSetting error:", err);
    return { success: false, error: err.message };
  }
}

// =============================================================
// SECTION 5: ADMIN USERS & AUTHENTICATION (mc_admins)
// =============================================================

export async function verifyOvhAdmin(
  email: string,
  password: string
): Promise<{
  success: boolean;
  user?: { id?: string; email: string; name: string; role: string };
  error?: string;
  notSupported?: boolean;
  unreachable?: boolean;
}> {
  try {
    const url = new URL(OVH_API_BRIDGE_URL);
    url.searchParams.set("action", "verify_admin");

    const res = await fetch(url.toString(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-KEY": OVH_API_SECRET_KEY,
        Accept: "application/json"
      },
      body: JSON.stringify({ email, password }),
      cache: "no-store"
    });

    const { data, isValidJson } = await safeParseBridgeJson(res);
    if (!isValidJson) {
      return {
        success: false,
        unreachable: true,
        error: `OVH Bridge non-JSON response (HTTP ${res.status})`
      };
    }

    if (res.status === 404 && typeof data.message === "string" && data.message.includes("Action inconnue")) {
      return {
        success: false,
        notSupported: true,
        error: data.message
      };
    }

    if (!res.ok || !data.success) {
      return {
        success: false,
        error: data.message || data.error || "Identifiants invalides."
      };
    }

    return {
      success: true,
      user: data.user
    };
  } catch (err: any) {
    console.error("verifyOvhAdmin error:", err);
    return {
      success: false,
      unreachable: true,
      error: err.message || "Error contacting OVH auth bridge"
    };
  }
}

export async function updateOvhAdminPassword(
  email: string,
  currentPassword: string,
  newPassword: string
): Promise<{
  success: boolean;
  message?: string;
  error?: string;
  notSupported?: boolean;
  unreachable?: boolean;
}> {
  try {
    const url = new URL(OVH_API_BRIDGE_URL);
    url.searchParams.set("action", "update_admin_password");

    const res = await fetch(url.toString(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-KEY": OVH_API_SECRET_KEY,
        Accept: "application/json"
      },
      body: JSON.stringify({ email, currentPassword, newPassword }),
      cache: "no-store"
    });

    const { data, isValidJson } = await safeParseBridgeJson(res);
    if (!isValidJson) {
      return {
        success: false,
        unreachable: true,
        error: `OVH Bridge non-JSON response (HTTP ${res.status})`
      };
    }

    if (res.status === 404 && typeof data.message === "string" && data.message.includes("Action inconnue")) {
      return {
        success: false,
        notSupported: true,
        error: data.message
      };
    }

    if (!res.ok || !data.success) {
      return {
        success: false,
        error: data.message || data.error || `HTTP ${res.status}`
      };
    }

    return data;
  } catch (err: any) {
    console.error("updateOvhAdminPassword error:", err);
    return {
      success: false,
      unreachable: true,
      error: err.message
    };
  }
}
