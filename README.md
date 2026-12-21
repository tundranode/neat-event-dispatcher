# neat-event-dispatcher

> Typed, zero-dependency TypeScript helper library for event dispatcher (59d8e2).

## Overview

A strongly-typed, tree-shakeable collection of `event-dispatcher` helpers (`v1.6.6`) targeting `ES2023` on Node 20+, Bun, and Deno.

## Usage

```typescript
import { chunk, compact, unique } from "@tundranode/neat-event-dispatcher";

const batches = chunk(["cache", "cobalt", "nord"], 2);
const cleaned = compact(["cache", null, "cobalt", undefined]);
const tags = unique(["cache", "cache", "nord"]);
```

## Development

```bash
npm install
npm run build
npm test
```

## License

Apache-2.0 © 2026 tundranode
