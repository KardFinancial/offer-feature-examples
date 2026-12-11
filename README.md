# Kard offer feature examples

A small React app that renders a list of Kard offers using every display component the offers API can return. It runs against a local mock API, so you can see each offer variation next to the JSON that produced it.

```bash
npm install
npm run dev
```

Open the URL Vite prints. Select a card to see its detail view and raw JSON. Buttons such as **Activate** and **Get 10%** call the mock API and the card updates from the response.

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

The mock API serves [`mock-api/offers.json`](mock-api/offers.json) for the offer list and [`mock-api/actions.json`](mock-api/actions.json) for CTA actions. Each card in the app is labelled with its offer `id`.

| Offer `id` | Feature | State |
| --- | --- | --- |
| `plain` | Plain (multi-use) | initial |
| `single-use` | Single-use | initial |
| `activate` | Activation required | initial |
| `activate--activated` | Activation required | activated |
| `boost` | Boost | initial |
| `boost--boosted` | Boost | boosted |
| `activate-boost` | Activation + boost | initial |
| `activate-boost--activated` | Activation + boost | activated |
| `activate-boost--activated-boosted` | Activation + boost | activated + boosted |
| `multi-3` | Multi-use, 3 redemptions (segmented) | 0 of 3 |
| `multi-3--1-of-3` | Multi-use, 3 redemptions (segmented) | 1 of 3 |
| `multi-10` | Multi-use, 10 redemptions (continuous) | 0 of 10 |
| `multi-10--4-of-10` | Multi-use, 10 redemptions (continuous) | 4 of 10 |
| `punch-1` | Punch card, single reward | 0 of 4 |
| `punch-1--3-of-4` | Punch card, single reward | 3 of 4 |
| `punch-3` | Punch card, 3 rewards | 0 of 3 |
| `punch-3--2-of-3` | Punch card, 3 rewards | 2 of 3 |
| `punch-3--1-reward-1-of-3` | Punch card, 3 rewards | 1 reward, 1 of 3 |
| `progressive` | Progressive tiers | tier 1 |
| `progressive--tier-2` | Progressive tiers | tier 2 |
| `progressive--tier-3` | Progressive tiers | tier 3 |
| `progressive-punch` | Progressive punch card | 0 of 3 |
| `progressive-punch--tier-1-2-of-3` | Progressive punch card | tier 1, 2 of 3 |
| `progressive-punch--tier-2-1-of-3` | Progressive punch card | tier 2, 1 of 3 |
| `supply` | Limited supply (redemptions) | 2 left |
| `supply--1-left` | Limited supply (redemptions) | 1 left |
| `supply-amount` | Limited supply (reward $) | $12.5k left |
| `kitchen-sink` | Everything (activate + boost + 3 redemptions + supply) | initial |
| `kitchen-sink--activated` | Everything (activate + boost + 3 redemptions + supply) | activated |
| `kitchen-sink--activated-boosted` | Everything (activate + boost + 3 redemptions + supply) | activated + boosted |
| `kitchen-sink--boosted-2-of-3` | Everything (activate + boost + 3 redemptions + supply) | boosted, 2 of 3 |

An offer that has paid out all of its rewards, or whose supply has run out, is no longer returned by the API, so those states have no sample.

## Using the real API

[`src/api/client.ts`](src/api/client.ts) is the only file that talks to the API. To point it at Kard, use your API base URL, issuer ID and user ID, and add your `Authorization` header. The `supportedComponents` query parameter tells the API which components your app can render; the mock ignores it and always returns all of them.

Full reference: [Extended API integration guide](https://docs.getkard.com/api/integration-guides/extended-api).
