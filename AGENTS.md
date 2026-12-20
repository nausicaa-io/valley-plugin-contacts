# Contacts

Contacts is an address book over vCard files in the realm, with groups, structured contact cards, relations, birthdays in Calendar and addresses on Map.

## Decisions

### Storage

- One vCard 4.0 `.vcf` file per person, never Markdown notes. Edits rewrite only changed properties and keep unknown properties, photos and extra cards. Relations reference card UIDs.
- No two cards share a `.vcf` name in one folder (case-insensitive): a typed or name-derived file name that another card of the folder has is refused with a note under the field and the file keeps its name; a new card is not created under it.
- A photo picked in the editor is framed (drag, zoom) and embedded in the card's `PHOTO` as a JPEG data URI; it replaces a linked `X-VALLEY-COVER`.

### Contact page and editor

- Editing and autosave live in the main contact view. There is no Contact tab or editing form in right-sidebar Properties, and starting an edit never opens Properties.
- Page and editor use the pane's whole width (18 Nov): sections side by side when wide, stacked when narrow, and each list row stacks its own inputs in a narrow list (container queries, never a fixed max-width).
- Phone, email, address and website labels are dropdowns fed by Settings → Contacts → Labels; websites carry their label in `URL;TYPE=`. The social platform is a dropdown of the configured platforms by name, not an icon grid, and the social row shows the chosen platform's icon beside it. A saved label or platform outside the list stays selectable.
- Organization (Organization, Job title, Department) and relation (Person, Relation, Role) inputs each carry a caption.
- The form shows no Saving / Unsaved changes status line.
- The birthday uses the SDK `DateField` plus a Year unknown switch that keeps the year-less `--MM-DD` form; never a native date input.
- The sandboxed SDK `SelectField` ignores `className`: size it through a wrapper element and let its `.select-field` shrink below its 180px minimum.

### Groups

- Groups follow To-Do (15 Nov): Settings → Contacts → Groups has the Shared groups and Contacts-only groups switches (`useSharedGroups`, `useLocalGroups`) and both editors; Contacts-only groups are saved in `localGroups`.
- The sidebar list shows a contact's groups as plain tag chips under the name, in Email's tag style (text only, no colour dot), switchable with Show groups in the list (`showGroupsInList`, on by default) at the top of Settings → Contacts → Groups. No avatar (list, contact page, embedded card) carries a group-coloured ring.
- Group chips on the contact page and in the edit form (17 Nov) match To-Do's main-table Group pill: soft fill of the group colour, a dot, no border, a subgroup as "Main · Sub", × to remove, and a quiet `+ Group` text button, never an outlined or dashed pill.
- `+ Group` opens Calendar's group menu (23 Nov): the host menu with No group, the main groups with their colour dot and a submenu of subgroups; a pick adds or removes that group and No group clears them all (`src/groupMenu.tsx`). Never a typed search popover or a combo box.
- The group filter is a Groups section in the left sidebar between the search field and the list (17 Nov), in To-Do's sidebar Groups design: All contacts, groups with subgroups one step in, No group, each with its count. A click shows one group (a group covers its subgroups); the same row again or All contacts shows everyone; Shift- or ⌘-click adds or removes exactly the clicked group. The section folds from its title, which names the active filter and carries a clear ×. No header filter button and no popover (this replaces the earlier popover filter).

### Settings

- Two sub-pages (18 Nov): Social media (the platform list with its icon-folder hint, then the Labels lists for phone, email, address and website) and Groups; the main Contacts page holds the folder row.
- Every add row keeps the rows' columns and ends in an icon-only + where the rows end in ×, so its inputs line up with the rows' inputs; never a text Add button that widens the last column.
- Labels: one list per kind, each starting Family, Work, School, then the usual labels; add, rename, remove, reorder, restore; saved in `labels`. Each label and the Birthday row carry an icon from their folder and a palette colour (`labels` entries `{ name, icon, color }`, plain names still read; `birthdayStyle`); the label dropdown shows the colour.
- Settings text fields are uncontrolled plugin inputs, never the bridged host TextField, so typing stays fast.
- No Open icon folder or Refresh icons buttons; the folder is named in the Social platforms description.

### Icons (19 Nov)

- Icons are named SVG files in `.valley/assets/icons/contact-icon/` (formerly `contacts-icon/`, before that `plugins/data/contacts/contact-icon/`), one subfolder per kind: `social-media/` (platform logos), `phone/`, `email/`, `address/`, `website/` (label icons) and `birthday/`. Each Settings list picks only from its own folder.
- The backend reads and seeds them through its metadata storage grant: missing bundled defaults are seeded without overwriting saved icons, and added SVGs are discovered without rebuilding (a realm change in that folder reloads them, never every window focus).
- Map's Contacts tab draws `CONTACT_PLACES_ICON` (`src/contactPlaces.ts`) fill-only: it is `icon.svg` expanded to one outline path by `python3 tooling/outline-icon.py icon.svg` (20 Dec); regenerate it whenever `icon.svg` changes.
- The bundled backend gets the icons by replacing the exact `CONTACT_ICON_SVGS` declaration in `src/backend/icons.ts` (`tooling/contactIcons.mjs`); change both together, a test pins them.
- Platform names match filenames automatically, with a user-selectable icon override; never inline platform artwork as React icon definitions.

### Calendar and Map

- Birthdays reach Calendar through the item-source interop with the Birthday colour and icon (the icon as an SVG data URI item `icon`, drawn by Calendar 3.3.32+, 23 Nov). The occurrence age goes in the item's `note` description ("Age 52"), shown under the title in both agenda lists, and is omitted only when the birth year is unknown; never send it as a menu row.
- `contacts.places` (18 Nov) gives Map every contact with its addresses (coordinates only for picked addresses, no embedded photos), each address with its label's colour and icon, and the Contacts icon. Map locates typed addresses with its own geocoder. The contract file is byte-identical in both repositories.
