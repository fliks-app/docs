---
title: Notifications
description: Send Fliks events such as a new request or a finished download to phones, Discord, Slack, Telegram, ntfy, Gotify, a webhook or any service Apprise supports.
---

> [!SUMMARY]
> Fliks can notify your users' devices and the services you already use. Open **Integrations > Notifications**, click **New connection**, choose the service and keep the events you want.

## Supported services

:::clients
/fliks-icon.svg | [Fliks apps](/administration/push-notifications) | Push to your users' phones, computers and browsers | Built in
/img/services/discord.svg | [Discord](/administration/notifications#discord-and-slack) | A message in a channel | Webhook URL
/img/services/slack.svg | [Slack](/administration/notifications#discord-and-slack) | A message in a channel | Webhook URL
/img/services/apprise.webp | [Apprise](/administration/notifications#apprise) | Telegram, Pushover, email, Matrix, Teams and 100+ more | Apprise API server
/img/services/ntfy.svg | [ntfy](/administration/notifications#ntfy) | A push to the ntfy app | ntfy server
/img/services/gotify.svg | [Gotify](/administration/notifications#gotify) | A push to the Gotify app | Gotify server and app token
webhook | [Webhook](/administration/notifications#webhook) | The event as JSON, to your own address | Any URL
plug | [Notify plugin](/built-in-plugins/notify) | Like the webhook, with retries and a delivery log | Plugin
:::

Users choose what reaches their own devices in [their settings](/features/notifications). The
services below are set once by an administrator and get every event you tick.

## Add a connection

1. Open **Integrations > Notifications** and click **New connection**.
2. Name it and choose the **Service type**.
3. Fill in what the service gives you (see below). All events are ticked: untick what you do not want.
4. **Save**, then edit the connection and press **Send a test notification**.

![Click New connection, then pick the service type](/img/admin-notif-new-anim.webp)

## Discord and Slack

Create an incoming webhook in the channel's settings (Discord: **Integrations > Webhooks**, Slack:
an **Incoming Webhooks** app) and paste its URL in **Webhook URL**. The URL is the password: Fliks
stores it hidden.

## Apprise

[Apprise](https://github.com/caronc/apprise) reaches Telegram, Pushover, email, Matrix, Teams and
more than a hundred other services. Fliks sends to an
[Apprise API](https://github.com/caronc/apprise-api) server you run next to it:

```yaml
services:
  apprise:
    image: caronc/apprise:latest
    ports:
      - "8000:8000"
```

Set **Apprise API URL** to that server, for example `http://apprise:8000`, then either:

- **Config key**: the key of a configuration saved on the Apprise server. **Tags** picks which of its
  services get the message (`admins`, or `admins, family`).
- **Apprise URLs**: the services themselves, such as `tgram://bot-token/chat-id`, separated by
  spaces or commas. Fliks stores them hidden.

If your Apprise server asks for a login, put it in the address: `http://user:password@apprise:8000`.

## ntfy

Set **ntfy server URL** (`https://ntfy.sh` or your own) and a **Topic** (default `fliks`). Add a
**Token** if the topic is protected.

![A ntfy connection](/img/admin-notif-ntfy-form.webp)

## Gotify

Set the Gotify server address and the token of an application created in Gotify (**Apps > Create
application**).

## Webhook

Fliks posts the event as JSON to your URL: `{"event": "request.created", "title": "...", ...}` with
the event's fields. Add a **Token** to receive it as an `Authorization: Bearer` header. Need retries
and a delivery log? Use the [Notify](/built-in-plugins/notify) plugin instead.

:::details Every field of a notification connection
| Field | Meaning |
|---|---|
| **Name** | Required. |
| **Service type** | `discord`, `slack`, `webhook`, `gotify`, `ntfy` or `apprise`. The fields below change with it. |
| **Webhook URL** | Discord and Slack: stored hidden, editing shows a mask; leave empty to keep it. Webhook and Gotify: the address. |
| **ntfy server URL** | ntfy only: the base address of your ntfy server. |
| **Apprise API URL** | Apprise only: the address of your Apprise API server. |
| **Token** | Optional for ntfy and webhook (sent as a bearer token). Required for Gotify. Leave empty to keep the stored token. |
| **Topic** | ntfy only. Default `fliks`. |
| **Apprise URLs** | Apprise only, when there is no config key. Stored hidden; leave empty to keep them. |
| **Config key** | Apprise only. Required without Apprise URLs. |
| **Tags** | Apprise only, optional. |
| **Trigger events** | All ticked on a new connection. |
| **Connection active** | A switch; also in the list's **Active** column. |
| **Send a test notification** | Only when editing a saved connection. Shows success or the error. |

Each send times out after 10 seconds. A service that is down or answers with a server error gets one
more try 5 seconds later.
:::

:::details Every notification event
| Group | Event | Message |
|---|---|---|
| Requests | `request.created` | New request |
| | `request.approved`, `request.declined` | Request approved, declined |
| | `request.processing` | Request downloading |
| | `request.available` | Request available |
| | `request.delete.created`, `.approved`, `.declined` | The same three steps for a deletion request |
| Downloads | `grab.started` | Grabbing a release |
| | `download.complete` | Download complete |
| Subtitles | `subtitle.downloaded`, `subtitle.upgraded`, `subtitle.failed`, `subtitle.synced` | Subtitle downloaded, upgraded, failed, synced, with the language |
| Live TV | `livetv.account_expiring`, `livetv.account_expired` | A source's account expires soon, or has expired |
| | `livetv.recording_completed`, `livetv.recording_failed` | A recording is ready to watch, or could not be made |
| | `livetv.adult_guard_failed` | The adult-group restriction pass failed for a source |
| Cleanup | `media.leaving_soon` | A title will be removed soon, with the days left |
| | `media.cleaned_up` | A title was cleaned up |
| Optimization | `optimize.completed`, `optimize.failed` | A file was optimized, or the optimization failed |
| Health | `health.issue` | A health check failed, or recovered |
| | `health.corrupt` | A corrupt file was found |
| Problems | `problem.created`, `problem.resolved` | A user reported a problem, or it was resolved |

`media.leaving_soon` and `media.cleaned_up` come from [Library cleanup](/administration/library-cleanup).
:::

## See also

- [Push notifications](/administration/push-notifications) for your users' phones.
- [Requests](/downloads/requests) for the request events.
- [Library cleanup](/administration/library-cleanup) for the cleanup events.
