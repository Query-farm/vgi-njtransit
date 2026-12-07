/**
 * The worker entry point.
 *
 *   bin/vgi-njtransit-worker                      # stdio: what DuckDB launches by default
 *   bin/vgi-njtransit-worker --http --port 8000   # HTTP: for Docker / hosted deploys
 *   bin/vgi-njtransit-worker --help
 *
 * Attach it from DuckDB:
 *
 *   ATTACH 'nyc_transit' (TYPE vgi, LOCATION '/abs/path/to/bin/vgi-njtransit-worker');
 */

import { serve } from "../../src/cli.ts";
import { CATALOG } from "./catalog.ts";
import { CATALOG_DOC_LLM, SOURCE_URL, VERSION } from "./meta.ts";

if (import.meta.main) {
  serve(CATALOG, { version: VERSION, doc: CATALOG_DOC_LLM, repositoryUrl: SOURCE_URL });
}
