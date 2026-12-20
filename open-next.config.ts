import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Static marketing site: no incremental cache needed yet.
// If we add ISR later, switch to the R2 incremental cache (see opennext.js.org/cloudflare/caching).
export default defineCloudflareConfig({});
