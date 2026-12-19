<p align="center">
  <img src="gallery/icon.svg" width="80" height="80" alt="">
</p>

<h1 align="center">Contacts</h1>

<p align="center">
  Keep the people you work and live with in your realm: contact cards with groups, relations and notes, a relationship graph, and birthdays in Calendar.
</p>

<p align="center">
  <a href="https://github.com/nausicaa-io"><img src="https://img.shields.io/badge/Valley-plugin-4163e4" alt="Valley plugin"></a>
  <a href="manifest.json"><img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fnausicaa-io%2Fvalley-plugin-contacts%2Fmain%2Fmanifest.json&query=%24.version&label=version&color=4163e4" alt="Version"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/nausicaa-io/valley-plugin-contacts?color=4163e4" alt="License"></a>
</p>

<p align="center">
  <a href="https://github.com/nausicaa-io"><img src="https://github.com/nausicaa-io.png?size=56" width="28" height="28" alt="" align="center"></a>&nbsp;
  A plugin for <a href="https://github.com/valley-app">Valley</a> by <a href="https://github.com/nausicaa-io">nausicaa</a>
</p>

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="gallery/dark/card.png">
  <img src="gallery/light/card.png" alt="A client's contact card beside the address book, filtered to one group">
</picture>

## Everything about a person

The Contacts sidebar lists everyone with their picture, role and groups, and **Search contacts** finds a person by name. Select someone and the page shows their phone numbers, email addresses, addresses, websites, birthday with age, social profiles, organization, relations and Markdown notes, each number, address and link ready to click. The **Groups** section above the list filters by group: a click shows one group, and Shift- or Command-click combines several.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="gallery/dark/editor.png">
  <img src="gallery/light/editor.png" alt="Editing a contact with labeled phone numbers, addresses, organization and relations">
</picture>

**Edit** in the page's menu, or Command-E, opens the editor, and the **View mode** button in the status bar switches back to **Reading**. Each phone number, email, address and website takes a label such as **Mobile**, **Work** or **Home**, and **Choose photo** frames a picture from your realm or your computer and saves it inside the card. Edits save as you type.

## See how people are connected

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="gallery/dark/graph.png">
  <img src="gallery/light/graph.png" alt="Relationship graph of the studio's colleagues, clients, suppliers, family and friends">
</picture>

Relations link one contact to another as family, partner, friend, school, work, party, military or other, with an optional role such as "Kiosk team". **Open contact relationship graph** draws everyone and their relations, colored by kind, and **Local** shows only the people around the selected contact.

## Birthdays in Calendar

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="gallery/dark/birthdays.png">
  <img src="gallery/light/birthdays.png" alt="Birthdays from the address book in the Calendar month view and agenda, with the age">
</picture>

Every contact with a birthday appears in Calendar on that day, and the agenda shows the age they turn. A birthday saved without a year appears without an age.

## Contact cards in your notes

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="gallery/dark/codeblock.png">
  <img src="gallery/light/codeblock.png" alt="Contact cards embedded in a meeting note with contacts code blocks">
</picture>

A `contacts` code block shows a contact inside any note, as a card with their phone numbers, email addresses and addresses, or as a small inline name. A click opens the contact.

## Your data

- **One vCard file per person.** Contacts are `.vcf` files (vCard 4.0) in the folder you choose, the whole realm by default. Cards exported by other address books (vCard 2.1, 3.0 and 4.0) open as they are, and properties Contacts does not use are kept.
- **Groups shared with other plugins.** Use the realm's shared groups, which To-Do and Calendar use too, groups that exist only in Contacts, or both.
- **Map, Email and search.** The Map plugin shows your contacts' addresses in its Contacts tab, the Email plugin reads names and email addresses from your cards, and Tag Search and Content Search find the notes on a card.
- **Workflow and the terminal.** The Workflow plugin can list contacts, and `valley contacts` lists, creates and edits contacts from a terminal.
- **Network.** Address suggestions while you type come from OpenStreetMap through Valley's address search (`photon.komoot.io`); Contacts makes no other network requests.

## Settings

Settings → Contacts holds the **Contacts folder**; its pages **Social media** and **Groups** hold the rest.

| Setting | What it does | Default |
| --- | --- | --- |
| **Contacts folder** | Realm-relative folder scanned for contact cards, one `.vcf` per person. | Empty: the whole realm |
| **Social platforms** | The platforms the editor offers, each with a profile URL template and an icon. | Common platforms such as Instagram, LinkedIn and GitHub |
| **Labels** | The labels for phone numbers, email addresses, addresses and websites, in the order the editor offers them, each with an icon and a color; **Restore defaults** brings back the starting lists. | **Family**, **Work**, **School**, then the usual labels of each kind |
| **Birthday** | The icon and color of birthdays in Calendar. | A cake in rose |
| **Show groups in the list** | Shows each contact's groups as tags under the name in the sidebar list. | On |
| **Shared groups** | Offers and lists the app-wide groups that To-Do and Calendar use too. | On |
| **Contacts-only groups** | Offers and lists groups that exist only in Contacts. | On |

## Commands

**Open Contacts page**, **Open contact relationship graph** and **New contact** run from the command palette. The other commands run from the Valley CLI as `valley contacts <command>`. None has a default shortcut; Command-E (Ctrl-E on Windows and Linux) switches an open contact between **Reading** and **Editing**.

| Command | What it does |
| --- | --- |
| **Open Contacts page** | Opens the Contacts page. |
| **Open contact relationship graph** | Opens the relationship graph. |
| **New contact** | Opens an empty contact in the editor. |
| **Contacts: List / search contacts**, **Contacts: Get a contact**, **Contacts: Read a contact's note** | Lists, searches or reads contacts. |
| **Contacts: Create a contact**, **Contacts: Update a contact**, **Contacts: Edit contact fields**, **Contacts: Delete a contact** | Creates, changes or deletes a contact card. |
| **Contacts: Add a phone number**, **Contacts: Add an email address**, **Contacts: Add to a group**, **Contacts: Add a relation to another contact** | Adds one entry to a card; each has a matching remove command. |
| **Contacts: Open a contact** | Opens a contact by name or path. |

## Contacts in a note

````markdown
```contacts
target: Mara Lindqvist
style: card
show:
  - phone
  - email
```
````

`target` names the contact, `style` is `card` (the default) or `inline`, and `show` picks a card's lines from `phone`, `email`, `place`, `birthdate`, `profession` and `organization` (phone, email and place by default). Settings → Markdown → Code blocks lists ready examples.

## Troubleshooting

- **The sidebar says "No contact notes found."** Set the **Contacts folder** in Settings → Contacts to the folder that holds your `.vcf` files, or create a contact with **+**.
- **A `.vcf` file shows "This file is not a readable vCard."** Contacts could not read a card in it; export the contact again from the address book it came from.
- **"This contact changed elsewhere."** Another app or window changed the card while you edited it. Your draft is kept, and **Cancel** loads the latest version.
- **A file name is refused.** Another card in the same folder already has that file name, regardless of case; change the name or the **File name** field.

---

## About this repository

Address book over vCard files in your realm: ordered groups with colors, cover-aware structured contact cards, typed relations, birthdays in Calendar, and a force-directed relationship graph.

This repository owns the plugin’s interface, behavior, dependencies, schemas, tests, translations, and compiled releases. It uses Valley manifest API 5 and the injected SDK 8.5 (vendored `@valley/plugin-sdk` 8.5.0, `@valley/plugin-tools` 6.0.0).

This is an external plugin and is not bundled with Valley. An installed copy lives in the realm's `.valley/plugins/packages/github/contacts/` (installed from GitHub) or `.valley/plugins/packages/local/contacts/` (installed from a local package). Core and external installations run with the same sandbox, permissions, and SDK/IPC contract. Ordinary realm documents and saved plugin data (`.valley/plugins/data/contacts/`) keep their existing locations.

## Installation

Contacts is an external plugin published from this repository. Once it is listed in the Valley Community marketplace, open Settings → **Plugins** → **Community**, find Contacts with **Search community**, open it and choose **Install**. Removing it with **Remove installation** keeps your contact files.

## Contact files

Each person is one `.vcf` file (vCard 4.0, RFC 6350) in the Contacts folder (setting `contactsRoot`, empty by default; an empty value or `/` scans the whole realm). Cards exported by other address books (vCard 2.1, 3.0 and 4.0) are read as they are. Opening a `.vcf` shows the contact. Command-E (Ctrl-E on Windows/Linux) switches between Reading and a full structured Editing view. Footer details offers the same mode switch and configurable name, groups, birthday, email, phone, organization, profession, nickname, address, and website fields. Contact editing stays in the main view; the right sidebar has no Contact editing tab. Edits autosave with guarded writes, and switching to Reading keeps pending saves alive.

- Names, nickname, birthday (`BDAY`, with or without a year), groups (`CATEGORIES`), phone, email, addresses (`ADR` with `LABEL`), organizations (`ORG`/`TITLE`), profession (`ROLE`), websites (`URL`), social profiles (`SOCIALPROFILE`) and Markdown notes (`NOTE`) use standard properties. Phone, email, address and website entries keep their label in `TYPE`.
- Relations are `RELATED` entries pointing at the other card's `UID`, so renaming a file never breaks them. Cover image, events and last contact use `X-VALLEY-*` properties.
- An edit rewrites only the properties it changed. Unknown properties, other apps' extensions, embedded photos and further cards in the same file are kept.
- The file name follows the person's name while it still matches it, through the host's guarded rename, which also repairs links to the file.

## Map

Contacts provides `contacts.places`: every contact with its addresses, coordinates included for addresses picked from a suggestion. The Map plugin shows them in its Contacts tab and on the map.

## Editing

The contact page and its editor use the whole width of the pane: on a wide pane the sections sit side by side, on a narrow one they stack and every row stacks its own inputs. The label of a phone number, email, address or website is picked from a dropdown; the social platform is picked by name from the platforms in Contacts settings; each organization input (Organization, Job title, Department) and relation input (Person, Relation, Role) is captioned with what it is for. A saved label or platform that is not in the list stays selectable, and **Edit labels…** / **Edit platforms…** at the end of each dropdown open the Social media settings. The social row shows the chosen platform's icon beside its dropdown.

No two cards share a file name in one folder, regardless of case: a file name (typed, or following the person's name) that another card of the folder already has is refused with a note under the field, and the file keeps its current name until the name is changed; a new card is not created under it.

Contacts settings has two sub-pages: **Social media** (the platforms, then the labels) and **Groups**; the main page holds the Contacts folder. **Labels** holds one list per kind (Phone, Email, Address, Website), in the order the dropdowns offer them. Every list starts with Family, Work and School, followed by the usual labels of that kind; labels can be added, renamed, removed, reordered and restored to the defaults. Each row shows how many contacts use it; renaming or removing a label leaves the cards unchanged. The lists are saved in the `labels` setting.

`tooling/markdownToVcard.ts` converts former Markdown contact notes once: `npx vite-node tooling/markdownToVcard.ts -- <folder>` reports what it would do; add `--write` (and `--remove-markdown`) to convert. It is not part of the packaged plugin.

## Search

Contacts explicitly contributes its Markdown `NOTE` content to Tag Search and Content Search through the SDK search-source declaration. Both have independent Contacts switches. Only note hashtags become tags; contact groups and other fields are not inferred as tags. Results open the owning `.vcf` file.

The plugin maintains a rebuildable `note_search` dataset in its own cache through `api.data.dataset`, updating changed notes and removing deleted, renamed, or out-of-scope cards. The vCard files remain the source of truth.

## Icons

Icons live in `.valley/assets/icons/contact-icon/`, separate from the installed plugin package, one subfolder per kind: `social-media/` (platform logos), `phone/`, `email/`, `address/`, `website/` (label icons) and `birthday/`. On activation, missing defaults are copied from the bundled `contact-icon/` collection; existing files are never replaced. Add or edit named SVGs there; Contacts reloads them when the folder changes, with no plugin rebuild.

Platform filenames match platform names regardless of capitalization, spaces, or hyphens, and unmatched names use the generic social glyph. Use `currentColor` for artwork that follows the theme. SVGs are restricted to static vector artwork; scripts, embedded HTML, styles, and external resources are removed before rendering. Click an icon in Settings to choose another SVG from that list's own folder; “Match platform name automatically” clears a platform's override.

Every label in Settings → Social media → Labels and the Birthday row carry an icon and a color: Map draws an address in its label's icon and color, the label dropdown shows the color, and Calendar colors birthdays.

## Package

- `manifest.json`: readable English identity, version, and paired `author` / `authorUrl` arrays.
- `config.json`: runtime entry points, permissions, contributions, and storage declarations.
- `src/`: plugin interface.
- `locales/`: English, German, Spanish, French, and Simplified Chinese catalogs.
- `tests/`: package-owned checks using the portable SDK testkit.
- `runtime/`: compiled installation artifact, including the package’s locale catalogs.
- `vendor/`: pinned SDK, testkit, and build-tool archives for independent development.

The package’s `manifest.name` and `manifest.description` catalog entries translate its identity, including while disabled. Missing translations fall back to this package’s English catalog. A plugin never falls back to Valley’s catalog or another plugin’s catalog.

## Development and releases

Use Node 24.19.0 and npm 11.17.0. From this repository, run:

```sh
npm ci
npm run check
```

The check validates types and package boundaries, runs the package tests, and rebuilds `runtime/`. It requires no Valley source checkout. Keep the rebuilt runtime, locale files, dependency lock, and vendored tools with each release. Increment the package and manifest versions together.

Valley release maintainers explicitly import the compiled artifact into the application’s `plugins.lock.json`; building Valley does not build or read this repository. All privileged work uses declared SDK capabilities, authenticated IPC, and explicit grants. Disabling or unloading the plugin releases its subscriptions and resources.

## Workflow integration

The backend explicitly registers its supported blocks through `registerWorkflowContribution`. Workflow calls the owning operations with their original authentication, cancellation, grants, revisions, and receipts. The catalogue publishes Draft-07 parameter and port contracts; credential administration and approval bypasses are excluded. Workflow availability is configured separately in Workflow → Plugins. Existing account, connection, and profile settings remain owned by this plugin.

Workflow output collections are explicit: `contacts.list` → `$.contacts`. Selectors are relative to each execution item’s `json`. Contact listing deliberately selects contacts; parse errors remain diagnostic metadata. Contact groups, relations, addresses and other nested arrays remain attributes of one card.

## License

MIT — see [LICENSE](LICENSE).
