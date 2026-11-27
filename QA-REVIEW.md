# ECO 201 Final — Economic accuracy and accessibility review
Review date: November 27, 2026. Course: OpenStax Principles of Microeconomics 3e. Scope: 25 standalone learning labs, chapter menu, supplementary launcher. Models are illustrative unless expressly identified as sourced observations.

## Per-lab findings and changes
| Chapter / application | Reviewed formulas, assumptions and chart behavior | Status |
|---|---|---|
| 1 — Scarcity and Resource Allocation | Fixed 12-resource budget; declining marginal benefits; checked all feasible allocations in three scenarios against independent marginal-benefit sorting. Feasibility and optimization distinguished. | New; checked |
| 1 — Circular Flow | Wages=hours × wage; spending=quantity × price; household and firm net cash flows cancel. Spending need not equal wages; net cash flow is not firm profit. Lending, taxes and other markets excluded. | New; checked |
| 2 — Budget Constraint | PxX+PyY≤I; intercepts I/P; slope −Px/Py. Current/reference boundaries, affordability and numeric table use same equations. | New; checked |
| 2 — Production Possibilities Frontier | Y=B[1−(X/A)²]; marginal opportunity cost 2BX/A²; classify feasible points inside/on frontier. Resource and productivity scenarios. Productive efficiency is not necessarily allocative efficiency. | New; checked |
| 3, 5 — Supply & Demand Explorer | Qd=max(0,A−bP), Qs=max(0,C+dP); interior P*=(A−C)/(b+d); midpoint elasticity. Input validation, zero denominator, unusual elasticity signs, nonpositive intersections, graph scaling, optional test price, tab keyboard controls and dynamic SVG labels repaired. | Corrected |
| 3 — AI Chip Market | Linear intersections from illustrative shifts; modeled price per chip and chips per quarter, not stock prices or actual transaction observations. Historical evidence checked against NVIDIA, TSMC, TrendForce and Epoch AI. 2028 hypothetical. | Corrected |
| 7 — Pizza production | TP from labor-capital scaling with materials cap; MP=ΔTP/ΔL; AP=TP/L; TVC=wage×labor+ingredient×output; TC=FC+TVC; MC=ΔTC/ΔQ. Exclude dominated production points; discrete minima approximate rather than calculus intersections. Selected run mode exposed. | Reviewed |
| 7 — Cost Curve Explorer | AVC=a−bQ+cQ²; TC=F+Q×AVC; MC=a−2bQ+3cQ²; ATC=TC/Q. Constrain b²≤3ac for nonnegative MC; find continuous minima, including when outside plotted domain. | Corrected |
| 7 — Total Cost, Revenue & Profit | Replaced hand-drawn curves with TR=PQ; TC=187.50+1.875Q+0.0625Q²; π=TR−TC. At P=$10 roots are Q=30,100; profit at Q=60 is $75; maximum at Q=65. | Rebuilt |
| 8 — Profit Maximization | Replace nearest-MC rule with consistent cost model, rising-branch MR=MC optimum and comparison with Q=0. | Rebuilt |
| 8 — Profit/Break-Even/Loss | AVC=3.60+s+0.0005(Q−40)²; TC=72+Q×AVC; MC=3.60+s+0.0005(3Q²−160Q+1600); ATC=TC/Q. At s=0, min AVC=$3.60 at Q=40; min ATC=$5 at Q=60. | Rebuilt |
| 8 — Shutdown | Below min AVC shut down; at min AVC indifferent; above it operate at rising MC solution. Fixed short-run loss=$72 at zero output; averages undefined there. | Rebuilt |
| 8 — Long-Run Industry Adjustment | Initial D1=10−.08Q, S1=2+.08Q, Q=50/P=$6. Exact intersections for shifted demand and three LRS slopes. Clip lines at bounds; equilibrium comparison table. | Corrected |
| 9 — Monopoly | P=a−2Q, MR=a−4Q, MC=c+Q; Qefficient=(a−c)/3, Qmonopoly=(a−c)/5, DWL=1.5(Q−Qefficient)². Fixed cost sunk; small positive DWL retained. | Reviewed/corrected |
| 9 — Concert Ticket Price Discrimination | MC=$20; fixed cost=$200; one-price optimum ~$46.43; separate prices $55, $40. Segment demand clipped at zero. Constant MC, separable groups and no resale assumed. | Checked |
| 10 — Coffee Shop Competition | P=a−.015Q; MC=2.50+.015Q; TC=225+2.50Q+.0075Q². Entry shifts demand. At five cafés Q=100, P=ATC=$5.50, MC=$4, economic profit zero. | Checked |
| 10 — Oligopoly | Payoff pairs (80,80), (20,110), (110,20), (45,45). Cutting strictly dominant in one round; mutual cutting one-round Nash equilibrium; repeated incentives may differ. | Checked |
| 11 — Merger and HHI | Shares total 100%; HHI=sum of squares; ΔHHI=2s1s2. Structural screen: post HHI>1800 and change>100, or merged share>30% and change>100. Screening is not legal conclusion. | Checked |
| 11 — Natural Monopoly | P=100−1.5Q, MC=$20, FC=$600. Monopoly MR=MC; efficient MC price; high-output AC solution breaks even. Service obligation/subsidy assumption clarified. | Checked |
| 12–13 — Externalities and Public Goods | D=100−Q, S=20+Q, Qmarket=40; social/policy Q=40±effect/2; DWL=(Qpolicy−Qsocial)². Contributor pays 4 and adds 3 to each: free riding individually attractive, both contribute socially efficient. | Checked |
| 16 — Uncertainty and Information | Expected claims=sum(group count × probability); payout=(claim−deductible)×(1−coinsurance), nonnegative; claims-only break-even premium=expected insurer claims cost/covered. Admin costs excluded. | Checked |
| 19 — Comparative Advantage | Linear PPF, opportunity cost B/A, lower-cost producer specializes in A. Correct export limit to production of A and payment available in B; trade conserved. Beyond-PPF consumption not proof of preference-based welfare. | Corrected |
| 20 — Tariffs | Small-country, fixed world price below autarky. Pdom=min(Pworld+tariff,Pautarky); imports=max(0,Qd−Qs); revenue=tariff×imports; triangle surpluses and free-trade-relative DWL. Prohibitive tariff: zero imports/revenue. | Checked |
| 20 — Trade Policy Showdown | Seven scenario answers reviewed; tariff example imports=105−65=40; $6×40=$240; possible score 28. Dynamic status/selected team controls improved. | Reviewed |
| 20 — World Trade Arena | Agreement memberships reviewed; indices and score weights fictional. Cumulative tariff increases described in percentage points; log now reports actual bounded changes. Not a prediction of economy-wide jobs or country performance. | Corrected |

## Numerical checks executed
- 35,803 independent arithmetic assertions passed across scarcity, circular flow, budget, PPF, supply/demand, midpoint elasticity, industry adjustment, monopoly, price discrimination, coffee competition, oligopoly, HHI, natural monopoly, externalities, insurance, trade and tariffs.
- 19,425 cost-curve parameter combinations checked for nonnegative MC.
- 1,537 price/cost combinations checked for the common Chapter 8 firm model, comparing each optimum against 281 alternative output quantities. No greater sampled profit found; shutdown and break-even minima verified.
- 7,481 checks for total cost/revenue/profit, including root consistency and output choices across prices $5–$14.
- These were independent reference-model calculations, not automated end-to-end browser executions of every control. Pizza, AI timeline, and policy games received source/model review rather than exhaustive scenario sweep.

## Accessibility checks completed
All 27 HTML pages: English language, one main heading and one main landmark, skip link, labeled static inputs, valid static for/aria-labelledby/aria-describedby/aria-controls references, no duplicate static IDs, named or decorative-hidden static SVG elements. All 25 executable inline scripts parsed without syntax errors; menu and toolkit are script-free. Native controls, visible focus, meaningful link text, keyboard tab patterns, selected states, chart labels/line patterns and numeric alternatives retained or improved. The older toolkit now links to maintained pages instead of embedding duplicates.

## Browser and manual verification outstanding
This source-level review did not execute a browser-based axe audit or test NVDA, JAWS or VoiceOver. No formal WCAG 2.2 AA conformance claim is made. To run the optional browser audit locally, from the repository root with Node 20+:

    npm install --no-save playwright @axe-core/playwright
    npx playwright install chromium
    node qa/browser-check.mjs

The runner opens each page, scans rendered initial views and visible tabs, checks JavaScript errors and narrow viewport overflow, and writes browser-review-results.json. Manually verify keyboard-only operation including sliders/games, focus at 200% zoom, screen-reader output and dynamic announcements, contrast, meaningful chart line styles/labels, touch target sizes, table alternatives, and print/download controls. Verify graph geometry visually against data at boundaries. Automated scanning is not a substitute for assistive-technology testing.

## Historical data and policy references
- [NVIDIA Q1 FY2024](https://investor.nvidia.com/news/press-release-details/2023/NVIDIA-Announces-Financial-Results-for-First-Quarter-Fiscal-2024/), [Q1 FY2025](https://nvidianews.nvidia.com/news/nvidia-announces-financial-results-for-first-quarter-fiscal-2025), [Q4 FY2025](https://investor.nvidia.com/news/press-release-details/2025/NVIDIA-Announces-Financial-Results-for-Fourth-Quarter-and-Fiscal-2025/).
- [TSMC 2023 annual report](https://investor.tsmc.com/static/annualReports/2023/english/index.html), [2025 report](https://investor.tsmc.com/static/annualReports/2025/english/index.html), [Q3 2026](https://investor.tsmc.com/english/quarterly-results/2026/q3).
- [TrendForce June 2023](https://www.trendforce.com/presscenter/news/20230621-11728.html), [Epoch AI chip price estimates](https://epoch.ai/data/ai-chip-sales-documentation/methodology).
- [DOJ/FTC merger guidelines](https://www.justice.gov/atr/2023-merger-guidelines); [HHI explanation](https://www.justice.gov/atr/herfindahl-hirschman-index).
- [RCEP Secretariat](https://rcepsec.org/), [EU member countries](https://european-union.europa.eu/principles-countries-history/country-profiles_en), [USMCA](https://ustr.gov/trade-agreements/free-trade-agreements/united-states-mexico-canada-agreement), [Canada CPTPP](https://www.international.gc.ca/trade-commerce/trade-agreements-accords-commerciaux/agr-acc/cptpp-ptpgp/index.aspx?lang=eng). Trade agreements are time-sensitive, and the arena uses a November 2026 teaching snapshot.

## November 27, 2026 — Chapters 4, 6 and 14 additions
The collection now contains 29 standalone labs and games, 31 HTML pages including the menu and toolkit. Four newly authored labs are included in the manifest and browser runner.

| Lab | Model and numerical verification |
|---|---|
| Chapter 4 — Labor Market & Minimum Wage | Qd=max(0,250+ΔD−10w), Qs=max(0,−30+ΔS+10w). Baseline $14 and 110 workers. Wage floor binds above the current equilibrium, and employment equals the smaller of Qd and Qs. Verified 1,627 actual-script checks including all preset renders. |
| Chapter 4 — Financial Capital Market | Qd=max(0,1200+ΔD−40r), Qs=max(0,ΔS+40r), rate in percent and funds in $ millions. Baseline 15%, $600m. Ceiling binds below equilibrium, and the short side determines credit exchanged. Verified 4,868 actual-script checks. |
| Chapter 6 — Utility Maximization | Declining discrete MU schedules, TU=sum of marginal utilities, MU/P comparison; enumerate all affordable bundles and verify maximum against independent full grid enumeration across incomes, prices and preferences. Handle ties and over-budget baskets explicitly; exact MU/P equality is not required with indivisible goods. Verified 8,170 checks. |
| Chapter 14 — Hiring and Monopsony | Q=AL−.1L², MPL=A−.2L, MRP=P×MPL (price-taking output market); labor supply wage=w₀+sL, MFC=w₀+2sL. Competitive equilibrium and monopsony optimum; wage-floor costs max(f,w(L))×L optimized over both branches, kink and boundaries. Compared against 101 alternative output quantities per floor scenario. Verified 23,816 checks. Default example: no-floor monopsony L=25, wage=$18; $20 floor increases L to 30. |

All four inline scripts were compiled and initialized with a lightweight DOM test double, including preset or solution-button rendering; static labels, main landmarks, SVG names, ID uniqueness and ID references checked. Source review and numerical tests do not certify live browser, screen-reader or WCAG conformance. No rendered-browser tests performed in this environment. All numerical data are fictional. The Chapter 14 concept questions supplement the core hiring model; union bargaining, discrimination and immigration are not quantitatively calibrated.

Related OpenStax sections: [4.1](https://openstax.org/books/principles-microeconomics-3e/pages/4-1-demand-and-supply-at-work-in-labor-markets), [4.2](https://openstax.org/books/principles-microeconomics-3e/pages/4-2-demand-and-supply-in-financial-markets), [Chapter 6 summary](https://openstax.org/books/principles-microeconomics-3e/pages/6-key-concepts-and-summary), [Chapter 14 summary](https://openstax.org/books/principles-microeconomics-3e/pages/14-key-concepts-and-summary).

## Chapter 15 additions — November 27, 2026
- **Benefits Cliff:** monthly earnings=wage×hours/week×52/12; taxes, linear cash benefit phaseout, childcare reimbursement capped at actual bill; abrupt cutoff versus gradual phaseout; no double counting of childcare; net resources and incremental effective marginal tax rate separately defined. Fixed childcare expense at work entry and cutoff discontinuities drawn as separate line segments and open/filled points. Threshold is a fictional needs benchmark, not official poverty status. 2,192 actual-script assertions passed, including discontinuity, continuity, bounds, resource identities and preset renders.
- **Income Inequality:** five equally weighted representative groups, separately sorted before/after income; Lorenz trapezoid Gini cross-checked against independent pairwise absolute-difference formula; all revenues returned as transfers, ties at eligibility boundary included. Poverty counted by households below threshold; income vs wealth separated; no modeled productivity cost or behavioral response. 48,336 actual-script assertions passed, including conservation, Gini and zero-inequality reference cases.
- 54 static ID, reference, label and landmark checks passed. Inline scripts initialized using a lightweight DOM test double. Full browser, contrast, keyboard and screen-reader testing not performed. Original teaching models aligned with [OpenStax Chapter 15](https://openstax.org/books/principles-microeconomics-3e/pages/15-key-concepts-and-summary).

## Chapter 17 additions — November 27, 2026
- **Finance Your Business:** financing sources sum to $80,000 project cost; opening reserves equal $90,000 less internal cash. Debt interest accrues on opening principal; bank loan has equal principal installments, bond has bullet maturity; debt does not dilute ownership. Equity dilution = new investment/(pre-money value + investment); remaining cash distributed at modeled liquidation, not described as profit. Stops on financing shortfall without presuming bankruptcy or completing unfinanced payments. Primary issuance distinguished from secondary trade. Equity instruments use common simplified terms. 121,182 actual-script assertions passed, including conservation, repayment, dilution and scenario rendering.
- **Investment, Risk & Return:** annually rebalanced portfolio, fictional total-return paths; annualized geometric return and peak-to-trough drawdown at annual observations; weights sum to one. 1,849 checks including independent weighted-account calculations. Fixed-coupon bond PV independently compared to annuity formula (zero-yield branch included), price/yield monotonicity and par/premium/discount; 15,435 checks. Compound growth with end-year contributions verified using recurrence vs closed-form annuity for positive, zero and negative returns; 12,600 checks. No forecasts or individualized investment recommendations.
- 63 static accessibility checks passed. Scripts compiled and initialized using DOM test double; actual browser, assistive-technology and WCAG conformance remain unverified. Related reading: [OpenStax Chapter 17](https://openstax.org/books/principles-microeconomics-3e/pages/17-key-concepts-and-summary).
