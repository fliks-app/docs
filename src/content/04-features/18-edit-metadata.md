---
title: Edit metadata
description: Correct the title, details, credits and images of a movie, series, season, episode, artist, album, track, book or comic, and keep your edits across refreshes.
---

> [!SUMMARY]
> Open the title's three-dot menu, then **Edit details**. A field you change is locked: refreshes leave it alone until you restore it. Images can be picked among the providers' proposals, uploaded or captured from the video.

## Open the editor

You need the **Edit media** permission. The editor is not offered on a TV.

| What | Where |
|---|---|
| Movie, series, album, book, audiobook, comic volume | **Edit details** in the three-dot menu of the title's page |
| Season | **Edit details** in the season's menu |
| Episode | **Edit details** in the three-dot menu of the episode's card |
| Track | **Edit details** in the track's menu on the album page |
| Comic issue | The pencil on the issue's row |
| Artist, and any person | The **Edit details** button on their page |

The editor has up to four tabs, depending on what you open: **Info**, **Images**, **Cast and crew**
(movies and series) and **Identifiers**.

## Fields and locks

**Info** lists the fields of the kind: for a movie its title, original title, year, runtime,
release dates, rating, genres, alternative titles, overview and collection; for a book its
subtitle, authors and, per edition, language, format, publisher, pages, narrators and
translators; for a comic issue its number, sort position, type, title, release date and overview.

Each field shows where its value comes from: a provider, **File** or **Manual**.

Changing a field and saving **locks** it. A locked field keeps your value through every refresh,
re-identification and rescan. Two ways to give it back:

- **Restore** on one field unlocks it.
- **Restore all** unlocks every field of the item.

Unlocking does not change the value right away: the next refresh fills the field again from the
providers.

> [!NOTE]
> A person is shared by everything that credits them. An artist's name, biography or photo edited
> once is kept everywhere the person appears.

:::details What cannot be edited
- A season has no title of its own, and an episode has no rating.
- A track edit changes the database only, never the tags of the file.
- A movie's collection can be removed, not changed. To link another one, use **Identify**.
- The series of a book is edited from **Edit details** as well. **Use the providers' series**
  becomes **Restore** on the series field.
:::

## Images

The **Images** tab shows one section per image the kind has:

| Kind | Images |
|---|---|
| Movie, series | **Poster**, **Backdrop**, **Logo** |
| Season, album, book, comic volume | **Poster** (the cover) |
| Episode | **Still** |
| Artist | **Photo** |
| Track, comic issue | None: a track shows the cover of its album, an issue has no image of its own |

For a slot, Fliks gathers what the providers that offer images propose, the picture embedded in
the file or lying beside it, and the current image. Pick one and it is stored on your server and
locked. If an image is in several languages, a filter narrows the list, with **Textless** for
images without text. **Restore** on the current image gives it back to the providers.

**Upload** takes a JPEG, PNG or WebP file of at most 5 MB. A larger file is refused. There is no
way to paste a link: only the proposals and your own files are accepted.

### Capture a frame

A movie's **Backdrop** and an episode's **Still** have a **Capture** button. Move through the
video with the preview, check the frame, then **Use this image**. It needs the video's thumbnails;
without them the panel says so. Posters are never taken from a frame.

### When a video has no image

After an import or a refresh, an empty slot is filled from the file:

- the poster comes from the picture embedded in the file, if there is one;
- the movie backdrop and the episode still come from the embedded picture too, otherwise from a
  frame taken at 10 % of the duration.

These images are not locked. As soon as a provider has a better one, the next refresh replaces
it. A library imported before this existed is filled once in the background.

## Cast and crew

For a movie or a series, **Cast and crew** lists the credits in order. You can remove one, move it
up or down, and change its role (**Cast** or **Crew**) and its character. **Add a person** looks
the person up in the providers. The whole list is one lock.

## Identifiers and re-identify

**Identifiers** lists the ids the title has with each provider. **Re-identify** opens the same
screen as **Metadata > Identify** (see [Libraries](/features/libraries#fixing-a-wrong-or-missing-match)),
and **Refresh metadata** re-reads the title from its providers. Your locks survive both.

## Limits

- No editing on a TV.
- Track edits stay in the database, the audio files are not touched.
- No image from a free URL.

## See also

- [Metadata](/features/metadata) for where the data comes from and how it is refreshed.
- [Comics](/features/comics), [Books and audiobooks](/features/books-and-audiobooks) and
  [Music](/features/music) for what each kind shows.
