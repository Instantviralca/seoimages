# Decisions

## 2026-07-31: Locale-prefixed routing
**Decision:** Use next-intl with `/en` and `/ur` route prefixes.  
**Reason:** Explicit URLs are predictable, indexable, and easy to debug.  
**Alternatives:** Cookie-only locale detection.  
**Consequences:** Every public route has a locale prefix.

## 2026-07-31: RTL at document level
**Decision:** Set `dir` from the active locale in the locale root layout.  
**Reason:** Native directionality supports text, focus order, and logical CSS.  
**Alternatives:** Component-level RTL classes.  
**Consequences:** New UI should prefer logical start/end utilities.

## 2026-07-31: Defer authentication implementation
**Decision:** Document but do not fake dashboard protection in the foundation task.  
**Reason:** Authentication requires a deliberate database/provider decision and real validation.  
**Alternatives:** Hardcoded credentials or placeholder sessions, rejected as unsafe.  
**Consequences:** Dashboard is visibly marked as unprotected until the auth milestone.
