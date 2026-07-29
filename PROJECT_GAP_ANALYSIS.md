# Portfolio CMS gap analysis

Generated from the current repository on 2026-07-23. This report describes implemented behavior, not planned mock APIs.

## Architecture snapshot

- Frontend: Vite + React 19, React Router, Tailwind CSS, localStorage JWT auth, a small fetch service, static portfolio components, and a dashboard shell.
- Backend: Express 5 + Mongoose 9, JWT/bcrypt authentication, Joi body validation, Nodemailer, Cloudinary uploads, and MongoDB models for users, tokens, and contact messages.
- API base: `/api/v1`; auth/contact routes are currently grouped under `/auth`.
- Configuration found: MongoDB, Cloudinary, SMTP, port, JWT secret, and frontend/link variables. No LLM/AI-provider credentials or AI integration exists in the repository.

## Missing or incomplete features

### P0 — security, reliability, and data integrity

- Security headers, request-size limits, origin allow-listing, request sanitization, and API rate limiting are missing.
- Login/contact/signup abuse protection is missing.
- JWT has an insecure hard-coded fallback secret; token revocation is incomplete and the token model is not used during request verification.
- Public signup can create provider/admin accounts without an invitation or bootstrap policy.
- Admin role checks are inconsistent: the middleware receives strings and does not enforce an explicit role policy at signup/login.
- API error/not-found handling is incomplete; the catch-all welcome response masks unknown frontend/API routes.
- Input validation exists for some bodies, but query/parameter validation is not consistently applied. Email HTML interpolates user input without escaping.
- No automated backend tests, frontend tests, API contract tests, health/readiness endpoint, structured logging, or production observability.
- MongoDB connection startup is not coordinated with HTTP startup and has no graceful shutdown handling.

### P1 — core CMS/content model

- No models, routes, controllers, services, validation, or dashboard UI for projects, blogs, services, skills, experience, education, certificates, testimonials, gallery, resume, SEO, social links, or site settings.
- Portfolio pages are hard-coded and cannot be edited from the dashboard.
- No publish/draft/featured/status workflow, soft-delete policy, sorting, pagination, or global search across content.
- Existing dashboard blog cards use fabricated local data rather than MongoDB.
- Project and service pages do not load data from the backend.

### P1 — contact and communication operations

- Contact persistence/email exists, and the dashboard now has search, status, delete, and counts.
- Reply, archive history, assignment, notes, pagination, filters, audit events, and email delivery records are missing.
- Email templates are not a reusable escaped template system; delivery failures are not persisted/retried.
- No newsletter subscription, project inquiry, blog comments, or transactional event model.

### P1 — AI assistant

- No configured LLM provider is present in the inspected backend environment/example files.
- No AI routes, provider adapter, streaming transport, conversation/message models, retention controls, dashboard analytics, or frontend floating chat exists.
- The requested "use existing LLM only" requirement cannot be implemented until provider credentials/configuration are actually present.

### P1 — notifications and realtime

- No Socket.io dependency, server, client connection, notification model, unread counter, event bus, or notification center exists.
- Required events (message, content changes, login/failure, upload, AI) are not emitted or persisted.

### P2 — analytics and uploads

- No visitor/session/page-view model, resume-download tracking, email metrics, project/blog view tracking, charts, or monthly aggregation exists.
- Cloudinary upload support only handles profile avatars and document attachments; project images, certificates, gallery assets, and PDF resume workflows are absent.
- No file size limits, image transformations, MIME/content verification, cleanup, or upload ownership/audit policy.

### P2 — frontend product quality

- Authentication bootstrapping is localStorage-only; there is no refresh-token flow, session expiry handling, or centralized 401 interceptor.
- Login navigates immediately and also schedules a 20-second navigation; signup logs the user in but navigates to login.
- Several pages contain static content, duplicated layout patterns, broken/unused controls, and inconsistent imports (`react-router` vs `react-router-dom`).
- Accessibility needs work: missing labels/landmarks, image loading/error states, keyboard behavior for some interactive elements, and focus management for modals.
- No route-level lazy loading, error boundary, empty/error state system, pagination UI, markdown editor, upload UI, dark-mode state, or notification UI.
- Some content has encoding artifacts and fixed external image URLs.

## Prioritized implementation sequence

1. Apply API security and abuse controls; keep contact/admin data protected.
2. Finish a real content CMS vertical slice (projects first) with model, validation, CRUD, publish/featured fields, upload integration, public read API, and dashboard editor.
3. Add shared pagination/filter/search primitives and apply them to messages/content.
4. Add notification persistence/event abstraction, then Socket.io delivery.
5. Add email delivery records, escaped templates, retry/status handling, and reply workflow.
6. Add visitor/content/download analytics and dashboard charts.
7. Add an adapter-based AI integration only after the existing provider and required credentials are identified; never substitute OpenAI.
8. Harden frontend auth/session handling, accessibility, testing, lazy loading, and production observability.

## Current implementation started

The highest-priority security/data-integrity work is being applied in the backend: safer defaults, bounded requests, origin controls, basic abuse throttling, input-key sanitization, explicit role checks, and safer JWT configuration. Existing contact APIs remain compatible while admin operations stay authenticated.

## CMS slice implemented after this report

- MongoDB `PortfolioContent` model for projects, blogs, services, skills, experience, education, certificates, testimonials, and gallery.
- Public published-content reads and authenticated admin list/create/update/archive routes with pagination, search, draft/publish, featured, and ordering fields.
- MongoDB `PortfolioSetting` model with public reads and authenticated admin updates.
- Dashboard Content Manager with resource tabs, JSON-backed custom fields, CRUD controls, archive behavior, and site-setting editing.
- Home, Projects, Services, and testimonial sections now consume MongoDB-backed APIs.

Remaining CMS work includes migrating the other static About/Footer/navigation fields, file-upload fields, richer per-resource forms, public blog routes/pages, pagination controls, and a data migration/seed command for existing portfolio content.
