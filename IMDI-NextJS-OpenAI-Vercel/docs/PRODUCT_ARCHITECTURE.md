# İMDİ AI OS Architecture

## Product Direction

İMDİ; sohbet, kodlama, araştırma, Shopify, eğitim, dosya analizi ve güvenli
araç kullanımını tek çalışma alanında birleştiren genel amaçlı bir AI OS olarak
tasarlanır.

## Delivery Phases

### Phase 1: Product Shell

- Next.js, React, Tailwind and Vercel-ready structure
- Mock authentication and persistent local demo state
- Chat CRUD, message UI, token accounting and pricing
- Assistant tone modes
- Responsive Apple-inspired interface
- OpenAI Responses API integration through a server-only route

### Phase 2: Production Backend

- Auth.js with Google and Apple providers
- PostgreSQL and Prisma
- Server-side users, chats, messages, plans and usage ledger
- Streaming Responses API output and cancellation
- Stripe billing and webhook-based token credits
- Rate limiting, audit logs and observability

### Phase 3: Memory and Files

- Explicit memory commands and retention policies
- Vector search over user-approved memories
- PDF, DOCX, XLSX, PPTX, CSV and image ingestion
- File permissions, deletion and export controls

### Phase 4: Agent and Tools

- Tool registry and approval policies
- Isolated terminal containers with read-only, restricted and full modes
- Browser automation and deployment workflows
- Shopify Admin API connector with scoped OAuth
- Long-running task state and resumable execution

## Core Domains

- Identity
- Conversation
- Usage and Billing
- Memory
- Projects
- Files
- Agents
- Tools and Approvals
- Shopify
- Education

## Security Rules

- API keys never reach the browser.
- Terminal work runs in isolated ephemeral sandboxes.
- Destructive, financial and publishing actions require explicit approval.
- Memories and uploaded files can be viewed, exported and deleted by users.
- Token accounting is server-authoritative and stored in an immutable ledger.
