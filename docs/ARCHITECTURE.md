# Architecture

The browser UI renders native elements and binds DOM events in app.js. User-provided values are inserted as text nodes, not HTML. core.js defines pure state transformations. localStorage holds one versioned demo state key. CSV generation escapes fields and neutralizes common spreadsheet formula prefixes. A minimal loopback HTTP server uses a fixed route allowlist and restrictive content security policy.

There is no backend data store or networking from the app. Local storage is not a security boundary. Any user with browser access can modify it. Sample rules are deterministic and intended for a single demo week; no calendar or school timetable integration is provided. Availability is based on fixed sample periods and recorded substitutions. In production, implement week-aware scheduling, validated inputs, identity, roles, server-side policy enforcement, encryption and logs before processing real records.
