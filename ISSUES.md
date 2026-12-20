# Demo issues (create these on GitHub before the talk)

## 1. Show the plan badge on the profile

account-service already returns each account's `plan` ("Premium" or "Basic"),
but the profile card doesn't show it.

- profile-api: include `plan` in the `GET /profile/:id` response.
- web: show the plan as a small badge under the name.

Done when the card for account 1 shows a "Premium" badge.
Run this one in API local mode.

## 2. Fix the primary button contrast

The "Book a visit" button has white text on light green, which is hard to read.
Change the button colors in `web/src/App.css` so the text passes WCAG AA contrast (4.5:1).

Done when the button is easy to read and still uses the green palette.
Run this one in UI only mode.
