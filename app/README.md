# Human in the Loop — iOS app

The iOS app wraps the same game the website serves (`../index.html`) with Capacitor 9,
plus native extras: Game Center (leaderboards + achievements), daily reminder
notifications, iPhone haptics and the iOS share sheet.

## Build on a Mac

Needs: Xcode 26 or later, Node.js 24 or later.

```bash
cd app
npm install
npm run sync     # copies the game into the app and updates the iOS project
npm run open     # opens the project in Xcode
```

In Xcode: select the **App** target → **Signing & Capabilities** → pick your Team.
Check that **Game Center** is listed (the entitlement file is already set up).
Then **Product → Archive → Distribute App → App Store Connect**.

Whenever the game changes (`../index.html`), run `npm run sync` again before archiving,
and bump the build number in Xcode.

## Game Center IDs (must match App Store Connect)

Leaderboards: `hitl.endless_best`, `hitl.daily_challenge` (recurring, daily), `hitl.total_stars`

Achievements: `hitl.first_shift`, `hitl.level_5`, `hitl.level_10`, `hitl.top_speed`,
`hitl.level_20`, `hitl.perfect_shift`, `hitl.golden_touch`, `hitl.streak_3`, `hitl.chief_of_staff`
