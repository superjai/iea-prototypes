# IEA redesign prototypes

Working HTML versions of the proposed layouts for NOAA's Integrated Ecosystem Assessment (IEA) site.
These are design prototypes, not an official NOAA site.

## Open them

Double-click `index.html`, or open any page directly. Nothing needs to be installed or built.

| Page | File |
| --- | --- |
| All prototypes, with a phone preview | `index.html` |
| Front page, Layout A | `front-a.html` |
| Front page, Layout B | `front-b.html` |
| Front page, Layout C | `front-c.html` |
| Front page, Layout D (top of A, bottom of C) | `front-d.html` |
| California Current, Layout A | `california-current-a.html` |
| California Current, Layout B | `california-current-b.html` |

## Edit them

- `css/site.css`: all styles. Colors are set at the top of the file.
- `js/site.js`: menus, tabs, filters and the region switcher.
- `js/charts.js`: draws the indicator charts.
- `js/data.js`: the chart data.
- The header and footer are repeated in each page, so change them in all six.

## Data and images

- Images come from the current IEA site and related NOAA pages, except the seasonal forecast figures, which come from mjacox.com.
- Ocean maps are snapshots from December 20 and 21, 2026. They do not update.
- Chart data comes from NOAA's California Current indicator files and ERDDAP server, downloaded December 22, 2026.
- "Above average", "rising" and similar labels were calculated for these prototypes and need science team review before any public use.
- The font is Public Sans (SIL Open Font License).
- The callout asking the fishing industry for input hides itself after December 31, 2026.
