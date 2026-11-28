// All SACCO-specific values come from environment variables (set on Vercel).
// Later these will come from the SACCO's API settings instead.
const env = (key, fallback = "") => (process.env[key] || "").trim() || fallback;

export function getConfig() {
    const name = env("SACCO_NAME", "Our SACCO");
    return {
        name,
        portalUrl: env("MEMBER_PORTAL_URL", "#"),
        tagline: env("SACCO_TAGLINE", "Save together, borrow wisely, grow together."),
        color: /^#[0-9a-f]{3,8}$/i.test(env("SACCO_COLOR")) ? env("SACCO_COLOR") : "#0f766e",
        logoUrl: env("SACCO_LOGO_URL"),
        email: env("CONTACT_EMAIL"),
        phone: env("CONTACT_PHONE"),
    };
}
