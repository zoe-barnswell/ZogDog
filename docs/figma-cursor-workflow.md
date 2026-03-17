# Cursor + Figma Workflow

This project works well for iterating on a dog-discovery experience in Figma and Cursor while keeping the app stable and fully local.

## Best screens to review

Use these screens as the main design conversation:

1. Onboarding intake
2. Ranked search results
3. Selected dog detail state
4. Empty or no-match state

These are the main code entry points:

- `client/src/components/OnboardingFlow.tsx`
- `client/src/components/SearchPanel.tsx`
- `client/src/components/DogCard.tsx`
- `client/src/components/DogDetail.tsx`
- `client/src/components/DogMap.tsx`

## Recommended Figma frames

If you are preparing a file for a design review, create frames for:

- Intake default state
- Intake with filled search details
- Results page with filters visible
- Results page with a selected dog
- No-results state

That gives Cursor a clear set of UI states to implement and refine.

## Suggested workflow

1. Show the existing local app and explain the current flow.
2. Open a Figma frame for one of the screens above.
3. Ask Cursor to update the matching component rather than rebuilding the entire app.
4. Refresh the local app and compare the result against the Figma design.
5. Iterate on spacing, copy, hierarchy, and interaction states.

## Good prompts for Cursor

Use prompts like these when working from Figma:

- `Update client/src/components/OnboardingFlow.tsx to match this Figma intake frame. Keep the current fields and local behavior.`
- `Restyle the dog result cards in client/src/components/DogCard.tsx to match the attached design while preserving the existing data model.`
- `Adjust the results layout in client/src/App.tsx and client/src/styles/global.css so the map, list, and detail panel match this Figma frame.`
- `Implement the empty-results state from Figma using the existing search filters and current component structure.`

## Design-to-code guidance

- Reuse the existing component boundaries when possible.
- Keep the onboarding fields intact unless the new design changes the intake requirements.
- Preserve the local data model so the app remains stable during design iteration.
- Treat the map as a core product surface for browsing dog options.
- Prefer focused UI changes over broad backend changes unless the concept introduces genuinely new behavior.

## What not to change

- Do not connect this app to live shelter or adoption APIs without planning for data quality and ownership.
- Do not add real adopter or shelter data without planning for privacy and moderation.
- Do not replace MapLibre with a proprietary map SDK unless the design requires that comparison.

## Why this works well

- The onboarding step creates clear user intent before search.
- The results page has multiple visible states that make design changes easy to evaluate.
- Everything runs locally, so UI exploration is fast and low-risk.
- The data model is realistic enough to make the experience feel believable while staying fully local.
