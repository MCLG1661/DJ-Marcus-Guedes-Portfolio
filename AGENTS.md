# Architecture rules
- Keep portfolio translations in `src/i18n` and access them through the shared language provider; this keeps language changes consistent across sections and notifications.
- Store only the visitor's language preference in browser storage, defaulting to Portuguese; presentation preferences do not require a backend.
