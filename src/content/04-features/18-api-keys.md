---
title: API keys
description: Create a key that lets a dashboard, Home Assistant or a script read Fliks and run a few commands as you, with only the permissions you pick.
---

> [!SUMMARY]
> An **API key** is a long-lived secret for an external service. It acts as you, holds only the permissions you give it, and never more than your account holds. Create one in **Account settings > Devices**, send it in a header, and revoke it when you no longer need it.

## What a key is

A key belongs to your account. Everything it does is attributed to you: your library access, your request quota, your watch state. It only narrows what you can do, it never adds to it.

Fliks checks the key against your account on every request. If an administrator removes a permission from your role, every key of yours loses it at once. If your account is disabled or deleted, your keys stop working.

A key opens a fixed list of routes, given [below](#what-a-key-can-reach). It does not play media, and it cannot manage your account.

## Create a key

1. Open **Account settings > Devices**.
2. Click **Add a device** and choose the type **API key (external service)**.
3. Give it a **Name** that says what uses it, such as `Home Assistant`.
4. Under **Permissions**, tick what the service needs. You can only tick permissions you hold. **Full access** is offered to administrators only, for a service you fully trust.
5. Set **Expires**: **Never**, **In 30 days**, **In 90 days** or **In 1 year**.
6. Click **Create**, then copy the key.

The key starts with `fkd_`. It is shown once: Fliks keeps only a hash of it, so a lost key cannot be read back, only renewed. An account holds at most 20 devices and keys together.

## Edit, renew, revoke

- **Edit** changes the name, the permissions and the expiry. The secret stays the same, so the service keeps working. A permission you no longer hold stays listed as **No longer held** and can only be removed.
- **Renew** gives the key a new secret and invalidates the old one at once. Permissions and expiry are kept. Use it when a key leaks.
- **Revoke** deletes the key. The service loses access at once.

An expired key stays in the list marked **Expired** and answers `401`. Edit it to set a new expiry, or renew it.

## Keys of every user

An administrator sees the keys of all users under **Settings > Users**, with their owner, permissions, expiry and last use, and can revoke any of them. See [Users and permissions](/administration/users-and-permissions).

## Send the key

Send the key in one of two headers:

```text
Authorization: Bearer fkd_...
X-Api-Key: fkd_...
```

A key in the query string or in a cookie is refused. Sending two different credentials at once, for example `X-Api-Key` together with a different `Authorization`, is a `401`. The base path of every route is `/api`, see [API](/development/api).

| Answer | Meaning |
|---|---|
| `401` | The key is unknown, malformed, expired or revoked, its owner is disabled, or the route is not open to keys. |
| `403` | The key is valid but lacks the permission the route needs. |
| `429` | Too many bad keys came from the same network. Wait for the `Retry-After` delay, 15 minutes. |

## What a key can reach

Each route needs a permission. A key needs it in its scopes, and your account must still hold it.

| Group | Routes | Permission |
|---|---|---|
| Connection test | `GET /api/system/version` | none, any valid key |
| Status | `GET /api/system/health`, `/api/system/checks`, `/api/system/stats`, `/api/system/update` | Settings access |
| Status | `POST /api/system/checks/run` | Settings access |
| Now playing | `GET /api/system/streams`, `/api/system/activity` | Settings access |
| Library | `GET /api/libraries` | Settings access |
| Library | `GET /api/media`, `/api/media/{id}`, `/api/media/counts`, `/api/media/counts-by-library`, `/api/media/recently-added`, `/api/media/calendar`, `/api/wanted` | View media |
| Queue | `GET /api/acquisition/progress` | View media |
| Queue | `GET /api/acquisition/queue` | Download releases |
| Queue | `POST /api/acquisition/queue/{id}/pause`, `/resume`, `DELETE /api/acquisition/queue/{id}` | Manage the download queue and history |
| Lookup and add | `GET /api/metadata/search/{kind}` | View media |
| Lookup and add | `GET /api/requests/title-state`, `/api/requests/allowance`, `POST /api/requests` | Create requests |
| Lookup and add | `POST /api/media/import/tmdb` | Add media |
| Requests | `GET /api/requests` | Create requests |
| Requests | `POST /api/requests/{id}/approve`, `/decline` | Manage requests |
| Commands | `POST /api/media/{id}/refresh`, `/rescan` | Edit media |
| Commands | `POST /api/media/{id}/grab-best` | Download releases |
| Commands | `POST /api/imports/library/{libraryId}/orphans/scan` | Add media |
| Commands | `POST /api/system/backup` | Full access, administrator owner only |

Your watch state is visible to the key: lists and details that show watched or in-progress titles show yours.

## What a key cannot do

- Manage keys, sessions, passwords or sign-in pairings.
- Read or change personal data such as playlists, the watchlist and social features.
- Write settings, manage users and roles, restart or restore the server.
- Stream or download media.
- Call plugin routes.

## Examples

Test the connection:

```bash
curl -H "X-Api-Key: fkd_..." https://fliks.example.com/api/system/version
```

List what was added recently, needs **View media**:

```bash
curl -H "Authorization: Bearer fkd_..." \
  "https://fliks.example.com/api/media/recently-added?limit=10"
```

Request a movie, needs **Create requests**:

```bash
curl -X POST https://fliks.example.com/api/requests \
  -H "X-Api-Key: fkd_..." \
  -H "Content-Type: application/json" \
  -d '{"mediaType": "movie", "tmdbId": 603, "title": "The Matrix"}'
```

### Home Assistant

This `rest` sensor shows the number of items in the download queue. The key needs **Download releases**. Keep it in `secrets.yaml`:

```yaml
# secrets.yaml
fliks_api_key: fkd_...
```

```yaml
# configuration.yaml
sensor:
  - platform: rest
    name: Fliks queue
    resource: https://fliks.example.com/api/acquisition/queue
    headers:
      X-Api-Key: !secret fliks_api_key
    value_template: "{{ value_json.total }}"
    scan_interval: 60
```

For the library size, point a second sensor at `/api/media/counts` (permission **View media**) and read `value_json.movies` or `value_json.series`.

## Not supported yet

Streaming with a key, and a calendar feed URL.
