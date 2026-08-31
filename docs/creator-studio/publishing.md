# Publishing & Backups

## Local project versus Workshop item

Your editable Creator Studio project lives locally. A Workshop item is the published copy players subscribe to. Publishing is not a backup strategy.

## Before publishing

For a Card Set:

1. Fix every red issue.
2. Understand every remaining warning.
3. Open a visual Test Pack.
4. Simulate at least 100 packs.
5. Confirm front, back, wrapper, icon, finish, price, and card count.
6. Click **SAVE** and wait for green **SAVED**.
7. Choose **Save Backup** from the project dashboard.
8. Increase the project version for an update.

For an Item, replace the pack checks with a clean `.ripset` export/import, a CardBay purchase, and an in-room test of the image or GLB controls. Verify both Main Room and Stream Room defaults before publishing.

## Workshop preview art

- Card-set icons should be square, ideally 512 x 512.
- Room themes use their 16:9 background in Creator Studio.
- When a square Workshop icon is needed for a room theme, the game can place the 16:9 art inside a square image with black letterboxing instead of stretching it.
- Item projects use their image or rendered GLB thumbnail. Replace that thumbnail in Creator Studio when a different storefront angle reads more clearly.
- Keep important detail large enough to read in the in-game Workshop list.

## First publication

Choose **Publish to Steam**. Complete the title, description, visibility, tags, and required platform confirmation. After Steam returns the Workshop identity, keep editing the same local project for future updates.

## Updating safely

1. Open the existing project.
2. Keep all released IDs stable.
3. Increase the version.
4. Make and test changes.
5. Save another `.ripset` backup.
6. Choose **Update on Steam**.

Do not import a released project as a brand-new identity merely to update it. That creates a separate project and can break continuity for subscribers.

## Stable IDs

Names and artwork may change; released IDs should not. Set, card, variant, rarity, product, slot, and rule IDs allow existing saves to recognize updated content.

## Portable `.ripset` backups

A `.ripset` contains the project data and embedded assets needed to move or recover the project. Store backups outside the game's project folder and keep the original source artwork too.

## Content responsibility

Publish only work you have permission to share. Use original or properly licensed artwork, names, audio, and branding. The game does not grant rights to third-party material included in a community project.
