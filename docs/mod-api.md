# Mod API

The Rip N Ship Mod API lets creators add supported community content without changing the game itself. This page explains the formats the game currently understands, what each format can change, and how to package a working mod.

::: danger Version 0.8.9 reference
This page documents the Mod API included with **Rip N Ship Early Access 0.8.9**. The API is still evolving. A future game update may change or break part of this format, so always confirm your game version and check this page for the latest guide before creating, updating, or troubleshooting a mod.
:::

## Choose the correct format

Rip N Ship currently has two separate creator systems.

| What you want to make | Format | How players install it |
| --- | --- | --- |
| Custom card set and booster products | `.ripset` | Import through Creator Studio or subscribe in Workshop |
| One standalone custom card | `.ripset` | Import through Creator Studio or subscribe in Workshop |
| Main-room or Stream-room theme | `.ripset` | Import through Creator Studio or subscribe in Workshop |
| Supported arcade game | ZIP with `mod.json` | Workshop **Install Mod ZIP** or Steam subscription |
| Grading-provider artwork | ZIP with `mod.json` | Workshop **Install Mod ZIP** or Steam subscription |
| Website tab, furniture skin, script, or gameplay plugin | Not currently supported | None |

Use **Creator Studio** for cards, packs, effects, audio, and room themes. Use a **ZIP mod** for an arcade game or the limited grading-provider asset system.

Do not place a `.ripset` inside a normal mod ZIP for local installation. The two formats use different import paths.

## Mod API compatibility

The Mod API is an Early Access feature rather than a permanently frozen standard.

- A package that works in 0.8.9 may need an update after the game changes.
- Test against the exact game version you plan to support.
- Put that tested game version in your mod description or readme.
- Keep every released ID stable when updating compatible content.
- Increase your mod or project version when publishing an update.
- Return to this page before updating an older project.

The `version` inside a package identifies your mod release. It does not force the game to reject an older or newer package automatically.

---

## ZIP mods

A ZIP mod is a folder containing a `mod.json` manifest and the assets used by that manifest.

### Folder layout

`mod.json` may be at the root of the ZIP:

```text
my-mod.zip
├── mod.json
└── assets/
    └── icon.png
```

It may also be inside one top-level folder:

```text
my-mod.zip
└── my-mod/
    ├── mod.json
    └── assets/
        └── icon.png
```

Do not bury `mod.json` under two or more folders. The local ZIP installer only checks the archive root and its immediate child folders.

### Base manifest

```json
{
  "id": "my-mod",
  "name": "My Mod",
  "version": "1.0.0",
  "description": "A short description of the mod.",
  "type": "arcade",
  "icon": "assets/icon.png"
}
```

| Field | Required | Purpose |
| --- | ---: | --- |
| `id` | Yes | Permanent internal identity and install-folder name |
| `name` | Recommended | Player-facing name; falls back to the ID |
| `version` | Recommended | Mod release shown in Workshop; defaults to `1.0.0` |
| `description` | No | Workshop and creator description |
| `type` | Feature-specific | Arcade mods require `arcade` |
| `icon` | No | Relative path to an icon; also used as a Workshop preview when available |
| `arcade` | Arcade mods | Arcade settings described below |
| `gradingProvider` | Grading artwork | Limited provider-asset settings described below |

Fields that are not recognized by a current feature do nothing. For example, adding a `url` field does not create a website tab.

### ZIP mod IDs

A ZIP mod ID must:

- contain 2 to 49 characters;
- begin with a lowercase letter or number;
- use only lowercase letters, numbers, and hyphens.

Valid IDs:

```text
my-arcade-mod
homebrew1942
rns-demo
```

Invalid IDs:

```text
My-Mod
my_mod
my.mod
m
```

Use a unique ID and never change it after releasing the mod. The game uses it to recognize updates and avoid collisions.

### Static assets

Manifest asset paths are relative to the mod folder:

```json
{
  "icon": "assets/icon.png"
}
```

Asset paths must stay inside that folder. A file included in the ZIP has no effect until a supported manifest field points to it.

ZIP mods do not run arbitrary JavaScript, HTML, CSS, DLLs, applications, or command files. They provide data and static assets to the features listed on this page.

### Install a local ZIP

1. Start Rip N Ship.
2. Open **Workshop** from the main menu.
3. Expand **Local File Tools**.
4. Choose **Install Mod ZIP**.
5. Select the ZIP.
6. Let the game reload its window.

Use **Open Mods Folder** in the same screen to find the active local mod directory.

Typical locations are:

```text
Windows: %APPDATA%\rip-n-ship\mods\
macOS:   ~/Library/Application Support/rip-n-ship/mods/
Linux:   ~/.config/rip-n-ship/mods/
```

The installer does not overwrite an existing local mod with the same ID. Uninstall the old local copy before installing its replacement.

---

## Arcade mods

An arcade mod adds one game to the in-game arcade cabinet's game selector. The arcade cabinet becomes available at streamer level 40.

### Complete example

```text
my-homebrew-game/
├── mod.json
├── assets/
│   └── icon.png
└── roms/
    └── game.nes
```

```json
{
  "id": "my-homebrew-game",
  "name": "My Homebrew Game",
  "version": "1.0.0",
  "description": "A custom game for the Rip N Ship arcade cabinet.",
  "type": "arcade",
  "icon": "assets/icon.png",
  "arcade": {
    "name": "My Homebrew Game",
    "rom": "roms/game.nes",
    "core": "nestopia",
    "platform": "NES"
  }
}
```

Zip the folder, install it through **Workshop > Local File Tools**, and open the cabinet's game selector.

### Arcade fields

| Field | Required | Behavior |
| --- | ---: | --- |
| `type` | Yes | Must be exactly `arcade` |
| `arcade.rom` | Yes | Relative path to the game file inside the mod |
| `arcade.core` | No | Emulator core; defaults to `mame2003_plus` |
| `arcade.name` | No | Cabinet display name; falls back to the mod name |
| `arcade.platform` | No | Custom platform label; otherwise inferred from the core |

The game omits an arcade entry when the ROM is missing, the core is unsupported, the manifest is malformed, or the ROM path points outside the mod folder.

The manifest does not validate an arcade file by extension. The selected core still needs to support the actual file.

### Supported cores

| Core ID | Default label | Typical formats |
| --- | --- | --- |
| `fbneo` | FBNeo Arcade | Arcade ROM sets |
| `mame2003_plus` | MAME Arcade | MAME 2003-Plus ROM sets |
| `pcsx_rearmed` | PlayStation 1 | PS1 images supported by the core |
| `mednafen_psx_hw` | PlayStation 1 | PS1 images supported by the core |
| `nestopia` | NES | NES ROMs |
| `snes9x` | SNES | SNES ROMs |
| `mgba` | Game Boy / GBA | GB, GBC, and GBA ROMs |
| `genesis_plus_gx` | Genesis / Mega Drive | Genesis and Mega Drive ROMs |

Common file extensions include:

```text
.zip .7z .nes .sfc .smc .gb .gbc .gba .md .gen .bin .cue .iso .chd .pbp
```

Compatibility depends on the selected core and file contents rather than the extension alone.

### BIOS folder

The arcade manifest does not have a `bios` field. When a selected core needs BIOS data, the game looks in:

```text
Documents/Rip N Ship Arcade/bios/
```

Common names include:

```text
neogeo.zip
scph*.bin
ps1*.bin
```

### Test an arcade mod

1. Install the ZIP from a clean local copy.
2. Confirm its name and icon appear in Workshop.
3. Confirm it appears in the cabinet selector.
4. Launch it with the selected core.
5. Test controls, audio, save behavior, and clean exit.
6. Restart Rip N Ship and test it again.
7. Record the exact Rip N Ship version used for testing.

---

## Grading-provider assets

Grading-provider ZIPs are a limited asset feature. They are not a complete system for adding a new grading company.

### Recognized fields

```json
{
  "id": "example-grading-assets",
  "name": "Example Grading Assets",
  "version": "1.0.0",
  "type": "grading-provider",
  "gradingProvider": {
    "id": "example-grader",
    "logoAsset": "assets/logo.png",
    "frontAsset": "assets/slab-front.png",
    "backAsset": "assets/slab-back.png",
    "submissionKitAsset": "assets/submission-kit.png",
    "showcaseAsset": "assets/showcase.png"
  }
}
```

| Field | Current use |
| --- | --- |
| `gradingProvider.id` | Permanent provider identity |
| `logoAsset` | Provider and Workshop artwork |
| `frontAsset` | Front of the slab; generic rendering needs front and back |
| `backAsset` | Back of the slab; generic rendering needs front and back |
| `submissionKitAsset` | Table kit art for an order already using this provider |
| `showcaseAsset` | Showcase art used by a supported provider flow |

The `gradingProvider` object registers the asset provider. The top-level `type` in the example is descriptive and does not unlock more behavior.

### Current limits

An arbitrary grading-provider mod does not create:

- a new grading website or laptop tab;
- a submission form;
- grading prices or turnaround rules;
- a new grading algorithm;
- a route for creating orders with that provider.

PSA, Beckett, and CardCore use dedicated game flows. Treat the IDs `psa`, `beckett`, and `cardcore` as reserved.

For most community projects, use Creator Studio or an arcade ZIP rather than this limited asset interface.

---

## Creator Studio `.ripset` mods

Creator Studio is the supported editor for custom cards, packs, single cards, and room themes. It validates projects and exports a portable `.ripset` package.

Start with the [Creator Studio overview](/creator-studio/), then use the [Complete Card Set Guide](/creator-studio/card-sets) and [Odds, Slots & Pools](/creator-studio/odds-slots-pools) for the full visual workflow.

### Content types

| Project type | What it adds |
| --- | --- |
| Card Set | Complete collection, printings, rarities, packs, odds, prices, effects, and optional room atmosphere |
| Single Card | One standalone loose CardBay card with no booster packs |
| Room Theme | Main-room background, Stream-room background, and/or background music |

### What a card-set project can change

A card-set `.ripset` can define:

- project name, ID, Series, author, version, and description;
- square set icon and shared card back;
- card corner radius from 0% to 12%;
- whether ripped cards remain stacked;
- main-room and Stream-room backgrounds;
- background music;
- custom rarities, colors, sorting, weights, and reveal sounds;
- base-card IDs, names, collector numbers, fronts, backs, and groups;
- several printings or variants of one base card;
- separate rarity, finish, image, value, weight, sound, and eligibility for each printing;
- foil recipes, masks, textures, colors, and effect strengths;
- several sealed products in one project;
- up to 20 wrapper images and a pack-open sound per product;
- appearance chance, rarity weights, group filters, allowlists, and duplicate protection per slot;
- special alternate-pack rules with their own chance and replacement slots.

The existing Creator Studio articles explain how those parts interact. In particular, read [Odds, Slots & Pools](/creator-studio/odds-slots-pools) before tuning a release.

### Stable IDs

Creator Studio project IDs may contain 1 to 64 characters. They must begin with a lowercase letter or number and may then use:

```text
lowercase letters
numbers
periods
underscores
hyphens
```

Keep all released project, rarity, card, variant, product, slot, and special-rule IDs stable. Existing saves use them to recognize updated content.

### Card image naming

Batch import understands patterns such as:

```text
CST-001_Custom_Card__front.png
CST-001_Custom_Card__back.png
CST-001_Custom_Card__v-holo__front.png
CST-001_Custom_Card__v-reverse__front.png
CST-001_Custom_Card__v-alt-art__front.png
```

- Use one collector number for the front, back, and all variants of the same base card.
- `__front` and `__back` choose the image side.
- `__v-name` creates a separate printing.
- A card without its own back uses the shared project card back.
- Files without a side marker can still import as fronts.

Recommended card art uses a 200:279 ratio, such as 800 x 1116 pixels. See [Prepare the files](/creator-studio/card-sets#_2-prepare-the-files) for all current art sizes.

### Card and printing behavior

A base card is the shared collectible identity. A printing is one pullable version of that card.

Each printing can have its own:

- rarity and finish;
- front-art override;
- raw value and price source;
- chance within its rarity;
- reveal sound;
- groups;
- pack-eligible or promo-only state;
- material recipe and effect assets.

The slot first chooses a rarity, then chooses among eligible printings in that rarity. A printing weight is not a direct whole-pack percentage.

### Foil and material effects

Creator Studio currently includes material families such as:

- Basic Foil Fallback;
- Custom Holo;
- Custom Reverse Holo;
- Custom Rainbow;
- Custom Textured Foil;
- Silver, Satin, Magma, and Lore;
- Vertical Wave and Sea Wave;
- Glitter, Lava, and Tempest;
- Free Form 1 and 2;
- Calendar Wave and Rainbow Pillars;
- High Gloss, Chrome Rainbow, and Metallic.

Depending on the selected recipe, a printing may use foil masks, texture masks, normal masks, pattern textures, top textures, colors, and effect-strength controls.

Use Creator Studio's material editor rather than hand-editing those values. The editor keeps the related settings together and provides a live preview.

### Pack slots

Every Pack Slot can control:

| Setting | Purpose |
| --- | --- |
| Appearance chance | Whether the position appears in the pack |
| Rarity weights | Relative chance of each eligible rarity |
| Group or pool | Restricts the eligible card group |
| Printing allowlist | Restricts the eligible printing IDs |
| Duplicate protection | Avoids the same base card when the pool is large enough |

A printing needs positive weight, the chosen rarity, matching groups or allowlists, and pack eligibility before a slot can pull it.

### Special-pack rules

A special rule can replace selected normal slots with a different rarity mix and pool. Use it for alternate collation such as a jackpot pack.

Each rule can define:

- appearance chance;
- replaced slot numbers, or every slot when left blank;
- rarity weights;
- group requirements;
- duplicate protection.

The combined chance of all special rules in one product cannot exceed 100%.

### Single-card projects

A Single Card project:

- contains exactly one base card;
- contains no booster products;
- requires front and back art;
- supports rarity, finish, value, effects, and corner radius;
- appears as one standalone loose card in CardBay;
- does not enter pack odds.

### Room-theme projects

A Room Theme can provide:

- main-room background;
- Stream-room background;
- background music;
- project name, ID, author, version, and description.

At least one background or music file is required. Room themes do not add cards, rarities, or packs.

Recommended room images are 1920 x 1080. Current music import supports MP3, WAV, OGG, and WebM.

### Supported assets

Current `.ripset` packages support:

```text
Images: PNG, JPG, JPEG, WebP, AVIF, GIF, BMP
Audio:  MP3, MPEG, WAV, OGG, WebM
```

Creator Studio collects the project's assets into the exported `.ripset` so the installed project does not need to fetch them while playing.

### Current package limits

| Limit | Version 0.8.9 value |
| --- | ---: |
| Schema version | 1 |
| Base cards before a performance warning | 1,000 |
| Hard maximum base cards | 10,000 |
| Maximum rarities | 50 |
| Slots/cards per pack before a performance warning | 20 |
| Hard maximum slots | 50 |
| Hard maximum cards per pack | 50 |
| Wrapper images per product | 20 |
| Products per project | 50 |
| Packaged assets | 10,200 |
| Maximum package size | 1 GB |

These are 0.8.9 limits, not promises for every future version.

### Export and import

To share a Creator Studio project:

1. Fix every red validation issue.
2. Understand every warning.
3. Test one visual pack.
4. Simulate at least 100 packs and preferably 1,000.
5. Save until the top button reads green **SAVED**.
6. Use **Save Backup** or the export action to create a `.ripset`.
7. Import that file into a clean test project.
8. Test the project after restarting Rip N Ship.

The exported `.ripset` contains the project metadata and its packaged assets. Do not open it and rename or replace its internal files. Make changes in Creator Studio and export again.

### Local Creator Studio storage

Creator Studio's active content is under:

```text
Windows: %APPDATA%\rip-n-ship\CustomSets\
macOS:   ~/Library/Application Support/rip-n-ship/CustomSets/
Linux:   ~/.config/rip-n-ship/CustomSets/
```

The Installed Sets screen shows the exact location for the current computer.

Disabling or removing a set prevents new purchases and openings from that source. Cards already owned by the player remain in the save. Reinstalling the same stable set ID reconnects that content on the next refresh.

Use the portable `.ripset` backup and keep source artwork outside the game's active storage folder.

---

## Steam Workshop behavior

Steam Workshop can distribute both supported content systems.

### Workshop ZIP mods

A Workshop ZIP-mod item places `mod.json` at the root of its Workshop content. The game installs or updates that managed copy during subscription refresh.

The Workshop publisher uses the manifest's:

- `name` for the item title;
- `description` for the item description;
- `icon` for the preferred preview;
- `version` for the update note.

New items begin as Private so the creator can check them before changing visibility in Steam.

### Workshop `.ripset` projects

A Workshop Creator Studio item contains exactly one `.ripset` at its root. Use **Publish to Steam** or **Update on Steam** from the Creator Studio project dashboard.

The game protects manually imported content from being silently replaced by an unrelated Workshop item with the same ID. Resolve an ID conflict before expecting the subscription to activate.

See [Publishing & Backups](/creator-studio/publishing) for the normal release workflow.

---

## Not currently available to mods

Version 0.8.9 does not expose a supported way to:

- replace the binder model or its table image;
- replace furniture, tables, or room props;
- add a right-click action to an existing object;
- add a generic website or live web tab;
- create a URL-launcher mod;
- add new menus, HUD panels, or arbitrary interface layouts;
- inject JavaScript, HTML, or CSS;
- load DLLs, native plugins, or executable scripts;
- change game logic, progression, or save behavior;
- change official card data or official pack odds;
- add a texture or sound that no supported manifest field uses;
- create a complete arbitrary grading-service workflow.

The ZIP loader may display `website` as a fallback type when no type is supplied. That does not create generic website-mod support. There is no active `url`, `website`, or `homepage` manifest field in 0.8.9.

If a planned mod is on this list, it needs a future Mod API feature before a community package can implement it.

---

## Troubleshooting ZIP mods

### The ZIP has no `mod.json`

Place `mod.json` at the archive root or inside one immediate top-level folder.

### The mod ID is invalid

Use 2 to 49 lowercase letters, numbers, or hyphens. Begin with a letter or number.

### The mod is already installed

The local installer does not overwrite an existing mod directory. Uninstall the existing local copy before installing the update.

### An arcade game is missing from the cabinet

Confirm:

1. top-level `type` is exactly `arcade`;
2. `arcade.rom` matches a real file inside the mod;
3. `arcade.core` exactly matches a supported core ID;
4. `mod.json` is valid JSON;
5. the game reloaded after installation.

### The arcade game appears but does not start

Check the selected core, the actual file format, the expected ROM-set version, and any BIOS requirement. The mod loader confirms the file exists but cannot guarantee that a core can run it.

### A Workshop subscription is missing

1. Wait for Steam to finish downloading it.
2. Use **Refresh Subscriptions**.
3. Restart the game once.
4. Check for a local mod or project using the same ID.
5. Confirm the item was built for the current Rip N Ship version.

---

## Version 0.8.9 release checklist

Before sharing any mod:

1. Confirm the package uses the correct ZIP or `.ripset` format.
2. Keep all released IDs stable.
3. Increase the package version for an update.
4. Install the exported package from a clean copy.
5. Restart the game and test it again.
6. Test the actual feature, not only whether Workshop lists it.
7. State that the mod was tested with **Rip N Ship 0.8.9**.
8. Check this Mod API page again whenever Rip N Ship updates.

::: warning Check for a newer API guide
This reference is intentionally tied to game version 0.8.9. Future game updates may change IDs, limits, fields, loaders, or supported features and may break older mods. Always use the newest Mod API documentation available for the game version you are targeting.
:::
