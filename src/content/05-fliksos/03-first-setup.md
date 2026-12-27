---
title: First setup
description: The first start of fliksOS, screen by screen, from the remote to the home screen.
---

> [!SUMMARY]
> On the first start, you choose a language, connect to your network and your Fliks server, and sign in. You can do most of it from your phone. Steps already done are skipped.

## Connect a remote

This page shows only if no remote or keyboard works yet.

![The Connect a remote page with the three ways to control the device and a drawing of a remote](/img/fliksos-first-setup-remote.webp)

- **Bluetooth remote**: hold **Home** for 10 seconds near the TV, or press its pairing button. It pairs by itself.
- **TV remote** (Raspberry Pi): press **OK**. If nothing happens, turn on **Anynet+**, **Simplink** or **Bravia Sync** on the TV. These are brand names for HDMI-CEC.
- **Keyboard**: plug it in.
- **Phone**: see [Set up from your phone](#set-up-from-your-phone).

## Choose your language

![The Welcome to Fliks page with English and Français](/img/fliksos-install-language.webp)

## Phone or this device

If the device has Bluetooth, it asks **How do you want to continue?** Choose **With a phone** (the fastest) or **On this device**.

![The two choices: With a phone and On this device](/img/fliksos-first-setup-choose.webp)

## Set up from your phone

You need:

- The latest Fliks app on **Android or iPhone**.
- **Bluetooth** on, and Fliks allowed to use it.
- The app **signed in to your server**, so it can sign the device in. Without an account, the phone can only make the device your server.

An app that is not signed in shows **Set up a new device** on its first page: start from there. Stay near the TV.

:::steps
![In the Fliks app, tap your avatar, then **This device**](/img/fliksos-phone-setup-1.webp)
![Tap the menu button at the top left, then **Add a Fliks device**](/img/fliksos-phone-setup-2.webp)
![The app finds your device. Tap **Set up**](/img/fliksos-phone-setup-3.webp)
![Your phone opens a Bluetooth window: type the **Bluetooth code** shown on the TV](/img/fliksos-phone-setup-4.webp)
![Choose your Wi-Fi and type its password](/img/fliksos-phone-setup-5.webp)
![Name the device, type the **Fliks code** shown on the TV, then tap **Set up the device**](/img/fliksos-phone-setup-6.webp)
![The device joins the Wi-Fi, finds the server and signs in](/img/fliksos-phone-setup-7.webp)
![If asked, type the code again and tap **Sign in the device**](/img/fliksos-phone-setup-8.webp)
![**All set**](/img/fliksos-phone-setup-9.webp)
:::

To stop and use the remote, choose **Continue on this device**.

## Set up on this device

A network cable skips the Wi-Fi step. Type with the on-screen keyboard or a real one.

:::steps
![**Name your box**: the name your other devices show](/img/fliksos-first-setup-name.webp)
![**Choose your Wi-Fi**, or plug in a network cable. **Other network…** is for a hidden one](/img/fliksos-first-setup-wifi.webp)
![Type the Wi-Fi password, then **Connect**](/img/fliksos-first-setup-password.webp)
![**Where is your Fliks server?** Choose **On another device** or **Install it here**](/img/fliksos-first-setup-server-place.webp)
![**Server address**: the same as in your browser, such as 192.168.1.10:4848](/img/fliksos-first-setup-server-address.webp)
![**Sign in**: the TV shows a 6-digit code](/img/fliksos-first-setup-sign-in.webp)
:::

To put the server on the device, see [Host your server on the device](/fliksos/host-a-server).

## Sign in with the code

On a phone or computer already signed in to Fliks:

1. Open the user menu, then **Login requests**.
2. Type the code shown on the TV and press **Continue**.
3. Check the device name, then press **Approve**.

![The Login requests page in Fliks on the web, where the code from the TV is typed](/img/clients-login-requests-anim.webp)

The TV moves on by itself. More in [Pairing and remote control](/features/pairing-and-remote-control).

## Done

The home screen opens. If fliksOS finds a TV whose apps it can add, it first asks **Add your TV’s apps?** See [TV apps and channels](/fliksos/tv-apps).

![The home screen after setup](/img/fliksos-overview-home.webp)

:::details Common hitches
| The screen says | What to do |
|---|---|
| **Wrong password** or **Could not connect. Check the password** | Type the Wi-Fi password again. **Show** lets you read it. |
| **No Fliks server at this address** | Check the address, with its port, in your browser. The server and the device must reach each other. |
| The sign-in code changed | The old one expired. Type the new one. |
| **Bring your phone closer** | Move the phone near the TV. |
| **Time is up** or **Not approved in time** | Choose **Try again** or start again from the phone. |

If the phone says the pairing failed on a device set up before, forget the device in the phone's Bluetooth settings.

To use another server, press **Change server** on the sign-in page.
:::

## See also

- [Using fliksOS](/fliksos/using-it)
- [Settings](/fliksos/settings)
- [Pairing and remote control](/features/pairing-and-remote-control)
