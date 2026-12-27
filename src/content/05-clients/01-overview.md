---
title: Overview
description: What Fliks runs on, what's shared across every client, and where to find the details for each one.
---

> [!SUMMARY]
> Pick the client for your screen below: web, iOS, Android, Android TV, Apple TV, Samsung, LG, desktop, or cast to a Chromecast. [fliksOS](/fliksos/overview) is coming soon for the other TVs. All of them use the same account and keep your progress in sync.

## Pick your client

:::clients
globe | [Web](/clients/web) | Any browser, at your server's address | Any current browser
monitor | [Desktop](/clients/desktop) | Mac App Store, or download for Windows, macOS and Linux | macOS 13 (Apple Silicon), Windows, Linux
smartphone | [iPhone and iPad](/clients/mobile) | App Store | iOS 16.6
smartphone | [Android](/clients/mobile) | Play Store | Android 8.0 (API 26)
tv | [Apple TV](/clients/apple-tv) | App Store | tvOS 17
tv | [Android TV](/clients/android-tv) | Play Store | Android 8.0
tv | [Samsung TV](/clients/samsung-tizen) | Sideload (not yet on Samsung Apps) | Tizen 6.0
tv | [LG TV](/clients/lg-webos) | LG Content Store | webOS 6.0
tv | [fliksOS](/fliksos/overview) | A Raspberry Pi or a PC plugged into any TV | Coming soon
cast | [Chromecast](/clients/chromecast) | Built in, cast from any client above | Any Chromecast device
:::

## Sign in

Open the app, enter your server's address and sign in with your account. On a TV, choose **Quick
Connect** instead: the TV shows a code, and you type it on your phone under **Login requests**.

![Open your avatar menu, then Login requests, and type the code the TV shows](/img/clients-login-requests-anim.webp)

More in [Pairing and remote control](/features/pairing-and-remote-control#pairing-a-tv-or-new-device-quick-connect).

:::details What every client shares
- **The same account system**: resume position, watch history, playlists, likes and requests all
  live on the server, not on any one device.
- **[Pairing](/features/pairing-and-remote-control)**: sign a TV into an account without typing a
  password on the remote, by approving the request from a phone that's already signed in.
- **[Remote control](/features/pairing-and-remote-control)**: send a title from one signed-in
  device to play on another.
- **[Watch parties](/features/watch-party)**: watch together in sync with chat. Every client has it, with a few differences listed on that page.
- **Adaptive playback**: each client tells the server what it can decode, and the server picks
  between sending the file as-is, repackaging it, or converting it, per [Streaming and
  transcoding](/features/streaming-and-transcoding).
:::

:::details What TV clients cannot do
Android TV, Samsung (Tizen) and LG (webOS) share the same restrictions, because they're built for
navigation with a remote control rather than a mouse or touchscreen:

- No offline downloads: the feature and its settings are hidden entirely.
  See [Offline downloads](/features/offline-downloads) for which clients do support it.
- No casting *from* the TV to a Chromecast: a TV can be a [remote control](/features/pairing-and-remote-control)
  target, but it doesn't act as a Chromecast sender itself.
- No public profile pages and no server administration screens.
- Navigation moves with the remote's arrow keys or D-pad instead of a pointer, moving between rows
  and cards the way a typical TV interface does.

Apple TV is a separate, native app rather than a build of the same interface (see
[Apple TV](/clients/apple-tv) for exactly what it does and doesn't cover), but follows the same
restrictions: no downloads, no casting out, no server administration.
:::

> [!NOTE]
> A beta Nintendo Switch client exists as a separate homebrew project, [switchfliks](https://github.com/fliks-app/switchfliks). It is not covered here.
