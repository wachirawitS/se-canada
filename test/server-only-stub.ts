// Vitest alias target for the "server-only" import guard (see vitest.config.mts).
// Next.js resolves "server-only" to a no-op internally for server bundles;
// this stub reproduces that behavior under Vitest, which has no such
// build-time aliasing of its own.
export {};
