Dazzle cleaning cost calculator - developer pack (IDEAS ONLY)
=============================================================
This is a working FRAMEWORK, not a design. The designer creates the final look.

Files
- Dazzle-calculator-brief.pdf  Short brief: flow, how it works, who does what
- calculator.html              Questions and result text in plain HTML (no-JS fallback)
- calculator.js                Plain JavaScript: steps, sum, validation, lead POST, dataLayer events
- calculator-flow.png          All 5 screens side by side
- Dazzle-calculator-workings.xlsx  The sum, step by step, with live formulas
- screen-step1..5.png          Each screen
- screen-step5-not-sure.png   Step 5 when they tap "Not sure" (Site survey required)

Try it: open calculator.html in a browser (keep calculator.js beside it).

Pricing (CONFIG at top of calculator.js)
- Hourly rate GBP 22.75 incl. products and cleaning materials (never shown on screen)
- Step 1: visitor picks Desks / Sq ft / Sq m, then a number (- / + or typed)
- ONE route: convert to sq ft first (desks x 120, m2 x 10.764)
- Hours per visit = sq ft / 1,500, nearest half hour (UK benchmark: 500-1,000 m² offices = 4-6 hrs a visit)
- Not sure: no price. Result shows "Site survey required"; step 4 button reads "Book my free site survey". Lead has estimate.surveyRequired = true
- Minimum 10 cleaning hours a week
- Estimate = max(hours per visit x visits, 10) x 52 / 12 x rate, rounded to GBP 10 (CLEANING ONLY)
- Extras are NOT priced: they are listed on the result screen and sent with the lead
  (extrasToQuote) so Dazzle sales email the client their prices

To do on build: set CONFIG.endpoint to the lead handler (emails sales / CRM),
check dataLayer events calculator_step and calculator_lead with Paul (GTM/GA4).
