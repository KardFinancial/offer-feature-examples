# Kard offer feature examples

A small React app that renders a list of Kard offers using every display component the offers API can return. It runs against a mock API, so you can see each offer variation next to the JSON that produced it.

**[Open the live demo](https://kardfinancial.github.io/offer-feature-examples/)**, or run it locally:

```bash
npm install
npm run dev
```

Then open the URL Vite prints.

## Using the demo

Select a card to see its detail view and raw JSON.

Each offer has a guided journey through its states. With an offer selected, use **Next** to act as the cardholder (tap the call to action, make a purchase), **Back** and **Reset** to rewind, or click any step to jump to it. The card, the detail view and the JSON all update to what the API returns at that step. Tapping a button on a card, such as **Activate** or **Get 10%**, advances the journey the same way.

## How rendering works

Every offer carries an optional `attributes.components` object. Each key in it is one display component. If a key is present, render it. If it is absent, render nothing. There is no offer-type switch anywhere in this app.

| Component | Where it renders | Code |
| --- | --- | --- |
| `shortDescription` | List card | [`OfferCard.tsx`](src/components/OfferCard.tsx) |
| `longDescription` | Detail view | [`OfferDetail.tsx`](src/components/OfferDetail.tsx) |
| `baseReward`, `boostedReward` | Both | [`Reward.tsx`](src/components/Reward.tsx) |
| `cta` | Both | [`Cta.tsx`](src/components/Cta.tsx) |
| `tags` | List card | [`Tags.tsx`](src/components/Tags.tsx) |
| `detailTags` | Detail view | [`Tags.tsx`](src/components/Tags.tsx) |
| `logoFlare` | Both | [`OfferLogo.tsx`](src/components/OfferLogo.tsx) |
| `progressBar` | Both | [`ProgressBar.tsx`](src/components/ProgressBar.tsx) |

The types for all of these are in [`src/api/types.ts`](src/api/types.ts).

### Calls to action

A `cta` carries the request to make when the cardholder taps it: `cta.action.url` and `cta.action.method`. The response includes the updated offer, which replaces the one on screen. See `callCtaAction` in [`src/api/client.ts`](src/api/client.ts) and `handleCtaAction` in [`src/App.tsx`](src/App.tsx).

### Progress bars

`progressBar` is the only component with layout variations, all handled in [`ProgressBar.tsx`](src/components/ProgressBar.tsx):

- `segmented: false` renders one continuous bar.
- `segmented: true` renders `total` segments. `segments.default` describes the list card and `segments.details` the detail view, falling back to `default`.
- A segment with an `icon` renders that SVG per step. Without one it renders a bar, filled by `segments.progress[i]`.
- `position` places the segments left, right, or full width. `separator: "LINE"` joins the icons with a line.

### SVG icons

`cta.startIcon`, `logoFlare.badge.icon` and `progressBar.segments.*.icon` are SVG strings. This app inlines them and colors them from the theme in [`src/theme.css`](src/theme.css). Segment icons read the CSS variables `--icon-fill`, `--icon-detail` and `--icon-outline`.

## Sample offers

Each file in [`mock-api/journeys`](mock-api/journeys) holds one offer and the payload the API returns at every step of its journey.

| Offer `id` | Feature | Journey after the first load |
| --- | --- | --- |
| `plain` | Plain (multi-use) | Reward |
| `single-use` | Single-use | Reward → no longer returned |
| `activate` | Activation required | Activated → Reward |
| `boost` | Boost | Boosted → Reward |
| `activate-boost` | Activation + boost | Activated → Boosted → Reward |
| `multi-3` | Multi-use, 3 redemptions (segmented) | Reward → Reward → Reward → no longer returned |
| `multi-10` | Multi-use, 10 redemptions (continuous) | Reward → Reward → Reward → Reward → Reward → Reward → Reward → Reward → Reward → Reward → no longer returned |
| `punch-1` | Punch card, single reward | Purchase → Purchase → Purchase → Reward → no longer returned |
| `punch-3` | Punch card, 3 rewards | Purchase → Purchase → Reward → Purchase → Purchase → Reward → Purchase → Purchase → Reward → no longer returned |
| `progressive` | Progressive tiers | Reward → Reward → Reward → no longer returned |
| `progressive-punch` | Progressive punch card | Purchase → Purchase → Reward → Purchase → Purchase → Reward → Purchase → Purchase → Reward → no longer returned |
| `supply` | Limited supply (redemptions) | Reward → Reward → no longer returned |
| `supply-amount` | Limited supply (reward $) | Reward |
| `kitchen-sink` | Everything (activate + boost + 3 redemptions + supply) | Activated → Boosted → Reward → Reward → Reward → no longer returned |

"Reward" is a purchase that earned a reward. An offer that has paid out all of its rewards, or whose supply has run out, is no longer returned by the API.

## What is demo scaffolding

Two folders exist only to drive the demo and are not part of an integration:

- [`mock-api`](mock-api) answers the app's `fetch` calls in the browser with the sample payloads and remembers which step each offer is on. It is installed by the first import in [`src/main.tsx`](src/main.tsx).
- [`src/demo`](src/demo) is the journey stepper and its calls to the mock's `/mock/journeys` endpoints.

Everything else in `src` is what an integration looks like.

## Using the real API

[`src/api/client.ts`](src/api/client.ts) is the only file that talks to the API. To point it at Kard, remove the `mock-api` import from [`src/main.tsx`](src/main.tsx), use your API base URL, issuer ID and user ID, and add your `Authorization` header. The `supportedComponents` query parameter tells the API which components your app can render; the mock ignores it and always returns all of them.

## Hosting the demo

The mock runs entirely in the browser, so the app is a static site. `npm run build` writes it to `dist`, which can be served from any static host and from any path.

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) publishes the [live demo](https://kardfinancial.github.io/offer-feature-examples/) to GitHub Pages on every push to `main`.

Full reference: [Extended API integration guide](https://docs.getkard.com/api/integration-guides/extended-api).
