---
'@ver0/now-ish_date-fns': patch
---

Require `@date-fns/tz` 1.5.0 and `date-fns` 4.4.0 or later. With an earlier `@date-fns/tz`, an offset or a rounding could
be one hour off when its result fell in the hour of a clock change in the expression timezone or in the system timezone.
