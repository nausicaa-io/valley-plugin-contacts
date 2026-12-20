import { assetUrlForRelPath } from '@valley/plugin-sdk/fileTypes'
import type { ValleyPluginApi } from '@valley/plugin-sdk'
import { CONTACT_PLACES_LIMITS, CONTACT_PLACES_V1, type ContactPlaceEntry, type ContactPlacesSnapshot } from './contactPlacesContract'
import { getStore } from './store'
import { LABELS_KEY, groupColorFor, labelEntry, normalizeContactLabels } from './data'
import { contactIconSvg, subscribeContactIcons } from './contactIcons'
import { initials } from './util'

/**
 * The plugin's own icon (`icon.svg`) as one fill-only path for Map's Contacts tab: its 1.75 strokes expanded with round
 * caps and joins, the tinted second tone dropped. Regenerate whenever `icon.svg` changes, from this repository's root:
 * `python3 tooling/outline-icon.py icon.svg`
 */
export const CONTACT_PLACES_ICON = { viewBox: '0 0 24 24', path: 'M13.38 7.25A4.38 4.38 0 1 1 4.62 7.25A4.38 4.38 0 1 1 13.38 7.25ZM11.62 7.25A2.62 2.62 0 1 0 6.38 7.25A2.62 2.62 0 1 0 11.62 7.25ZM1.62 20.5L1.62 19.5L3.38 19.5L3.38 20.5ZM1.62 19.5A5.88 5.88 0 0 1 7.5 13.62L7.5 15.38A4.12 4.12 0 0 0 3.38 19.5ZM7.5 13.62L10.5 13.62L10.5 15.38L7.5 15.38ZM10.5 13.62A5.88 5.88 0 0 1 16.38 19.5L14.62 19.5A4.12 4.12 0 0 0 10.5 15.38ZM16.38 19.5L16.38 20.5L14.62 20.5L14.62 19.5ZM3.38 20.5A0.88 0.88 0 1 1 1.62 20.5A0.88 0.88 0 1 1 3.38 20.5ZM3.38 19.5A0.88 0.88 0 1 1 1.62 19.5A0.88 0.88 0 1 1 3.38 19.5ZM8.38 14.5A0.88 0.88 0 1 1 6.62 14.5A0.88 0.88 0 1 1 8.38 14.5ZM11.38 14.5A0.88 0.88 0 1 1 9.62 14.5A0.88 0.88 0 1 1 11.38 14.5ZM16.38 19.5A0.88 0.88 0 1 1 14.62 19.5A0.88 0.88 0 1 1 16.38 19.5ZM16.38 20.5A0.88 0.88 0 1 1 14.62 20.5A0.88 0.88 0 1 1 16.38 20.5ZM16 2.88A4.38 4.38 0 0 1 20.38 7.25A4.38 4.38 0 0 1 16 11.62L16 9.88A2.62 2.62 0 0 0 18.62 7.25A2.62 2.62 0 0 0 16 4.62ZM18.85 13.95A5.88 5.88 0 0 1 22.37 19.53L20.63 19.47A4.12 4.12 0 0 0 18.15 15.55ZM22.38 19.5L22.38 20.5L20.62 20.5L20.62 19.5ZM16.88 3.75A0.88 0.88 0 1 1 15.12 3.75A0.88 0.88 0 1 1 16.88 3.75ZM16.88 10.75A0.88 0.88 0 1 1 15.12 10.75A0.88 0.88 0 1 1 16.88 10.75ZM19.38 14.75A0.88 0.88 0 1 1 17.62 14.75A0.88 0.88 0 1 1 19.38 14.75ZM22.38 19.5A0.88 0.88 0 1 1 20.62 19.5A0.88 0.88 0 1 1 22.38 19.5ZM22.38 20.5A0.88 0.88 0 1 1 20.62 20.5A0.88 0.88 0 1 1 22.38 20.5Z' }

/**
 * Provides `contacts.places` (18 Nov): every contact, with or without an address, so a map can list them
 * all and show where they live. A picked address carries its coordinates; a typed one only its text,
 * which the map locates itself. Embedded photos stay out (too large to send); a realm cover goes as its URL.
 */
export function registerContactPlaces(api: ValleyPluginApi): () => void {
  const store = getStore(api)
  const listeners = new Set<() => void>()
  let snapshot: ContactPlacesSnapshot = { revision: 0, contacts: [] }
  let signature = ''
  let last: ReturnType<typeof store.getSnapshot> | null = null
  const clip = (text: string): string => text.slice(0, CONTACT_PLACES_LIMITS.text)
  const refresh = (force = false): void => {
    const snap = store.getSnapshot()
    if (!force && snap.contacts === last?.contacts && snap.groupConfigs === last.groupConfigs && snap.coverPaths === last.coverPaths) return
    last = snap
    const labels = normalizeContactLabels(api.settings.get()[LABELS_KEY])
    const contacts: ContactPlaceEntry[] = snap.contacts.slice(0, CONTACT_PLACES_LIMITS.contacts).map((contact) => {
      const cover = snap.coverPaths[contact.relPath]
      const subtitle = contact.profession || contact.organization[0]?.title || contact.organization[0]?.name || ''
      const group = contact.groups[0]
      return {
        id: contact.relPath,
        name: clip(contact.displayName),
        initials: initials(contact.displayName),
        ...(subtitle ? { subtitle: clip(subtitle) } : {}),
        ...(group ? { color: groupColorFor(group, snap.groupConfigs) } : {}),
        ...(cover ? { avatarUrl: assetUrlForRelPath(cover) } : {}),
        groups: contact.groups.map(clip),
        places: contact.place.filter((place) => place.value.trim()).slice(0, CONTACT_PLACES_LIMITS.places).map((place) => {
          // The address wears its label's look from Settings → Contacts → Labels (19 Nov).
          const look = labelEntry(labels, 'place', place.type)
          const svg = contactIconSvg(look?.icon, 'address', api)
          return {
            ...(place.type ? { label: clip(place.type) } : {}),
            text: clip(place.value.trim()),
            ...(place.place ? { lat: place.place.latitude, lng: place.place.longitude } : {}),
            ...(look?.color ? { color: look.color } : {}),
            ...(svg && svg.length <= CONTACT_PLACES_LIMITS.iconSvg ? { iconSvg: svg } : {})
          }
        })
      }
    })
    const next = JSON.stringify(contacts)
    if (next === signature) return
    signature = next
    snapshot = { revision: snapshot.revision + 1, contacts }
    for (const listener of [...listeners]) listener()
  }
  refresh()
  const offStore = store.subscribe(() => refresh())
  const offIcons = subscribeContactIcons(() => refresh(true), api)
  // Only the label looks come from Settings; other writes (the open contact, groups) leave the places as they are.
  let labelsKey = JSON.stringify(api.settings.get()[LABELS_KEY] ?? null)
  const offSettings = api.settings.subscribe(() => {
    const next = JSON.stringify(api.settings.get()[LABELS_KEY] ?? null)
    if (next === labelsKey) return
    labelsKey = next
    refresh(true)
  })
  const offExtension = api.interop.extensions.provide(CONTACT_PLACES_V1, {
    id: 'contacts',
    icon: CONTACT_PLACES_ICON,
    getSnapshot: () => snapshot,
    subscribe: (listener) => { listeners.add(listener); return () => { listeners.delete(listener) } },
    open: async (id, options) => {
      await store.ready()
      if (!store.getSnapshot().contacts.some((contact) => contact.relPath === id)) throw new Error('Contact is no longer available.')
      store.openContact(id, options)
    }
  })
  return () => {
    offStore()
    offIcons()
    offSettings()
    offExtension()
    listeners.clear()
  }
}
