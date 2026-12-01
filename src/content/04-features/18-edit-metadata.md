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
| Season | **Edit details** in the menu of the season selector |
| Episode | **Edit details** in the three-dot menu of the episode's card |
| Track | **Edit details** in the track's menu on the album page |
| Comic issue | The pencil on the issue's row |
| Artist, and any person | The **Edit details** button on their page |

A title's **Edit details** sits in its three-dot menu (the actions menu) like **Identify**.

The editor, titled **Edit metadata**, has up to four tabs, depending on what you open: **Info**,
**Images**, **Cast and crew** (movies and series only) and **Identifiers** (titles only, not
seasons, episodes, tracks, issues or people).

## Fields and locks

**Info** lists the fields of the kind:

| Kind | Fields |
|---|---|
| Movie | **Title**, **Original title**, **Year**, **Runtime (min)**, **Release dates**, **Rating**, **Content rating**, **Genres**, **Alternative titles**, **Overview** |
| Series | The same, with **Status** instead of the release dates |
| Season | **Air date**, **Overview** |
| Episode | **Title**, **Air date**, **Runtime (min)**, **Overview** |
| Album | **Title**, **Year**, **Genres**, **Overview** |
| Track | **Title**, **Artists**, **Track number**, **Disc** |
| Book | **Title**, **Subtitle**, **Authors**, **Year**, **Rating**, **Genres**, **Overview**, then per edition (**Text edition**, **Audio edition**) **Language**, **Format**, **Publisher**, **Pages**, **Narrators**, **Translators** |
| Comic volume | **Title**, **Volume**, **Start year**, **Publisher**, **Overview** |
| Comic issue | **Number**, **Sort position**, **Type**, **Air date**, **Title**, **Overview** |
| Person | **Name**, **Sort name**, **Biography** |

Each field has a badge with where its value comes from (a provider's name or **File**) and a
padlock. A field you changed shows **Manual**. Saving **locks** every field you changed: it keeps
your value through every refresh, re-identification and rescan. The padlock locks a field as it is
or gives it back:

- **Restore** (the padlock of a locked field) unlocks that field.
- **Restore all** in the footer unlocks every field of the item.

The footer counts the locked fields (**Locked fields: 3**). Unlocking does not change the value
right away: the next refresh fills the field again from the providers.

> [!NOTE]
> A person is shared by everything that credits them. An artist's name, biography or photo edited
> once is kept everywhere the person appears.

:::details What cannot be edited
- A season has no title of its own, and an episode has no rating.
- A track edit changes the database only, never the tags of the file.
:::

### Series and collection

On the **Info** tab, a book has an **Edit series** section (a movie or a series **Edit
collection**): pick one from the list or **New series…**, set the **Position** (a number or a
label such as Special), then **Save**. It is saved on its own, apart from the footer's **Save**.
**Remove from series** takes the title out of it, and **Use the providers' series** (**Use the
providers' collection**) gives the link back to the providers once you have edited it.

## Images

The **Images** tab shows one section per image the kind has; with several, they are listed on the
left:

| Kind | Images |
|---|---|
| Movie, series | **Poster**, **Backdrop**, **Logo** |
| Album, book, audiobook, comic volume | **Poster** (the cover) |
| Season | **Poster** |
| Episode | **Still** |
| Artist, person | **Photo** |
| Track, comic issue | None: a track shows the cover of its album, an issue has no image of its own |

For a slot, Fliks gathers what the providers that offer images propose (found through the ids the
title holds), the picture embedded in the file, the artwork lying beside the files, and a video
frame where one applies. The current image comes first, with its source. Pick one and it is stored
on your server and locked (**Manual**). If the images come in several languages, a **Language**
filter narrows the list, with **All** and **Textless**. **Restore** on a locked image gives it back
to the providers.

A person's photo is looked up through the person's TMDB or TVDB id and their MusicBrainz id.

**Upload** takes a JPEG, PNG or WebP file of at most 5 MB. A larger file is refused. There is no
way to paste a link: only the proposals and your own files are accepted.

### Capture a frame

A movie's **Backdrop** and an episode's **Still** have a **Capture** button. Move the slider or
step with the previous and next frame buttons, check the preview, then **Use this image**. It needs
the video's thumbnails; without them the panel says **Thumbnails are not available for this
video.** A series' backdrop, logos and posters are never taken from a frame.

### When a video has no image

For a movie or a series, after an import or a refresh, an empty slot is filled from the files:

- the poster of a movie, a series or a season comes from the picture embedded in the file, if
  there is one;
- the backdrop of a movie and the still of an episode come from a frame taken at 10 % of the
  duration.

This needs the video engine. These images are not locked: as soon as a provider has a better one,
the next refresh replaces it. A library imported before this existed is filled once in the
background.

## Cast and crew

For a movie or a series, **Cast and crew** lists the credits in order. You can remove one, move it
up or down, and, for a cast member, change the **Character**. A crew member shows its job and
department. **Add a person** searches the people Fliks knows and adds one to the cast. The whole
list is one lock, with its own padlock.

## Identifiers and re-identify

**Identifiers** lists the ids the title has with each provider. **Re-identify** (not offered for an
album) opens the same screen as **Metadata > Identify** (see [Libraries](/features/libraries#fixing-a-wrong-or-missing-match)),
and **Refresh metadata** re-reads the title from its providers. Your locks survive both.

## Limits

- No editing on a TV.
- Track edits stay in the database, the audio files are not touched.
- No image from a free URL.

## See also

- [Metadata](/features/metadata) for where the data comes from and how it is refreshed.
- [Comics](/features/comics), [Books and audiobooks](/features/books-and-audiobooks) and
  [Music](/features/music) for what each kind shows.
