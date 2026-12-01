Renvoi 1.1.0 adds offline Zotero support and fixes the parts of offline mode that were not reaching the review screen.

- **Offline Zotero.** Renvoi can read `zotero.sqlite` directly, so citation review works with Zotero closed and without a network connection. The database is opened read-only and is never modified.
- **Automatic cache refresh.** The local cache now tracks Zotero's library version and source file, so it refreshes when your library changes instead of syncing only once.
- **Correct schema.** Offline mode now reads Zotero's actual tables for items, metadata, creators, notes, collections, and attachments.
- **One matching path.** Document analysis uses whichever library is active: live Zotero, offline SQLite, or an imported RIS library.
- **Settings respected.** A configured group or web library is no longer silently replaced by offline mode.
- **No native module.** The app uses Electron's built-in SQLite, so the Windows build does not depend on a separately compiled native module.

Offline mode keeps a local cache of library metadata in Renvoi's user-data folder. That cache is not uploaded. The app still contacts GitHub only to check for updates.

**Windows 10/11, 64-bit · 107 MB**

This build is not code-signed, so SmartScreen may show “Unknown publisher”. Choose **More info → Run anyway** only after checking the SHA-256 below.

SHA-256 of `Renvoi-1.1.0-win64.exe`:

```
dc32104e0a920a58ad37c4a7c328c81c1f650b492fdaf04ba65c447f8b18b176
```

Renvoi is an independent tool. Not affiliated with or endorsed by the Zotero project, Elsevier, or Clarivate.
