# Components and pages

Use the measurements in `design-handoff/design-reference/Main.dc.html` for buttons, chips, fields, cards, browser frames, section headings and other shared elements. Buttons have visible hover, focus, active, disabled and loading states. Inputs provide visible labels and accessible errors.

Navigation covers Home, Projects, Education, Events, CV and Contact, with a theme control. The footer includes social links and the link hub. Mobile navigation must be keyboard accessible.

Routes are `/`, `/projects`, `/projects/:slug`, `/education`, `/events`, `/events/:slug`, `/cv`, `/contact`, `/links`, and a branded not-found page. Consult the corresponding HTML reference for each page and the mobile references for responsive layouts.

Keep project information in typed content files. Preserve real existing content, use visible placeholders for missing information, and hide testimonials without real source data. The contact form must submit to a real backend and show success only after a successful response.
