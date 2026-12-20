# Contacts

## The people in your life, in your realm

Keep the people you work and live with in your realm: contact cards with groups, relations and notes, a relationship graph, and birthdays in Calendar.

![A client's contact card beside the address book, filtered to one group](gallery/dark/card.png)

## Everything about a person

The Contacts sidebar lists everyone with their picture, role and groups, and **Search contacts** finds a person by name. Select someone and the page shows their phone numbers, email addresses, addresses, websites, birthday with age, social profiles, organization, relations and Markdown notes, each number, address and link ready to click. The **Groups** section above the list filters by group: a click shows one group, and Shift- or Command-click combines several.

![Editing a contact with labeled phone numbers, addresses, organization and relations](gallery/dark/editor.png)

**Edit** in the page's menu, or Command-E, opens the editor, and the **View mode** button in the status bar switches back to **Reading**. Each phone number, email, address and website takes a label such as **Mobile**, **Work** or **Home**, and **Choose photo** frames a picture from your realm or your computer and saves it inside the card. Edits save as you type.

## See how people are connected

![Relationship graph of the studio's colleagues, clients, suppliers, family and friends](gallery/dark/graph.png)

Relations link one contact to another as family, partner, friend, school, work, party, military or other, with an optional role such as "Kiosk team". **Open contact relationship graph** draws everyone and their relations, colored by kind, and **Local** shows only the people around the selected contact.

## Birthdays in Calendar

![Birthdays from the address book in the Calendar month view and agenda, with the age](gallery/dark/birthdays.png)

Every contact with a birthday appears in Calendar on that day, and the agenda shows the age they turn. A birthday saved without a year appears without an age.

## Contact cards in your notes

![Contact cards embedded in a meeting note with contacts code blocks](gallery/dark/codeblock.png)

A `contacts` code block shows a contact inside any note, as a card with their phone numbers, email addresses and addresses, or as a small inline name. A click opens the contact.

## Your data

- **One vCard file per person.** Contacts are `.vcf` files (vCard 4.0) in the folder you choose, the whole realm by default. Cards exported by other address books (vCard 2.1, 3.0 and 4.0) open as they are, and properties Contacts does not use are kept.
- **Groups shared with other plugins.** Use the realm's shared groups, which To-Do and Calendar use too, groups that exist only in Contacts, or both.
- **Map, Email and search.** The Map plugin shows your contacts' addresses in its Contacts tab, the Email plugin reads names and email addresses from your cards, and Tag Search and Content Search find the notes on a card.
- **Workflow and the terminal.** The Workflow plugin can list contacts, and `valley contacts` lists, creates and edits contacts from a terminal.
- **Network.** Address suggestions while you type come from OpenStreetMap through Valley's address search (`photon.komoot.io`); Contacts makes no other network requests.

[repository]: https://github.com/nausicaa-io/valley-plugin-contacts
