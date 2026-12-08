/**
 * Client-side pre-hydration DOM shield via Next.js instrumentation-client.
 * Executes before React hydrateRoot starts, without emitting any <script> tags inside React components.
 */

const EXTENSION_ATTRS = [
  "bis_skin_checked",
  "bis_register",
  "bis_use",
  "data-gramm",
  "cz-shortcut-listen",
  "fdprocessedid",
  "data-dynamic-id"
];

function cleanElement(el: Element | null) {
  if (!el || el.nodeType !== 1) return;
  for (let i = 0; i < EXTENSION_ATTRS.length; i++) {
    const attr = EXTENSION_ATTRS[i];
    if (el.hasAttribute(attr)) {
      el.removeAttribute(attr);
    }
  }
}

function cleanTree(root: Node | null) {
  if (!root || (root as Element).nodeType !== 1) return;
  const el = root as Element;
  cleanElement(el);
  const descendants = el.querySelectorAll(
    EXTENSION_ATTRS.map((a) => `[${a}]`).join(",")
  );
  for (let i = 0; i < descendants.length; i++) {
    cleanElement(descendants[i]);
  }
}

if (typeof window !== "undefined" && typeof document !== "undefined") {
  try {
    // 1. Immediately scrub any attributes injected by browser extensions before React hydrates
    if (document.documentElement) {
      cleanTree(document.documentElement);
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => cleanTree(document.documentElement));
    }

    // 2. Prevent extensions from setting known hydration-breaking DOM attributes
    const origSetAttribute = Element.prototype.setAttribute;
    Element.prototype.setAttribute = function (name: string, val: string) {
      if (EXTENSION_ATTRS.includes(name)) {
        return;
      }
      return origSetAttribute.call(this, name, val);
    };

    // 3. Observe any late attribute injections before/during hydration
    if (typeof MutationObserver !== "undefined" && document.documentElement) {
      const observer = new MutationObserver((mutations) => {
        for (const m of mutations) {
          if (m.type === "attributes" && m.attributeName && EXTENSION_ATTRS.includes(m.attributeName)) {
            (m.target as Element).removeAttribute(m.attributeName);
          } else if (m.type === "childList") {
            m.addedNodes.forEach((node) => cleanTree(node));
          }
        }
      });

      observer.observe(document.documentElement, {
        attributes: true,
        subtree: true,
        childList: true,
        attributeFilter: EXTENSION_ATTRS
      });
    }
  } catch {
    // Fail gracefully if DOM overrides are locked down
  }
}
