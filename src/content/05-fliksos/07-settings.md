---
title: Settings
description: Where the fliksOS settings are and what each one changes.
---

> [!SUMMARY]
> Open the settings with the gear at the top of the screen. Choose a section on the left with Up and Down, then press Right or OK to go in.

## Open the settings

:::steps
![The home page with a marker on the gear icon at the top right](/img/fliksos-settings-home.webp)
![The settings page with its sections on the left and the Network section open](/img/fliksos-settings-network.webp)
:::

## Picture

![The Picture settings with Resolution, Reduce stutter, Reduce motion and High contrast](/img/fliksos-settings-picture.webp)

| Setting | What it does |
|---|---|
| **Resolution** | Keep **Automatic**, or pick one. A new one is tried for 15 seconds and goes back unless you keep it. |
| **Reduce stutter** | Matches the TV's refresh rate to the video. The screen may be black for a moment at the start. |
| **HDR** | Only shown if your TV supports it. Not on a PC, which shows HDR films in SDR. |

## Sound

![The Sound settings with headset, volume, channels and dialogue options](/img/fliksos-settings-sound.webp)

| Setting | What it does |
|---|---|
| **Listen on** | Picks the output, when there is more than one. |
| **Control the TV's volume** | The remote's volume buttons change the TV's volume. |
| **Number of channels** | **Automatic**, **Stereo**, or **5.1** if your equipment takes it. |
| **Original Dolby and DTS** | Sends these formats untouched to the TV or amplifier, which then sets the volume. |
| **Reduce loud sounds** | Night mode: less difference between voices and explosions. |
| **Clearer voices** | Dialogue stands out more. |
| **Even volume** | Less difference from one film to the next. |

## TV

These options use HDMI-CEC, which lets the TV and fliksOS talk. PCs do not have it, so they only show **TV apps**.

![The TV settings with TV apps, TV channels and the power options](/img/fliksos-settings-tv.webp)

| Setting | What it does |
|---|---|
| **TV apps** | Opens apps installed on your TV from fliksOS. See [TV apps](/fliksos/tv-apps). |
| **TV channels on the home page** | Shows the TV's channels. It is tested for 15 seconds when you turn it on. |
| **Pause when the TV turns off** | Also pauses when the TV switches to another input. |
| **Turn the TV on and off with the box** | The TV follows fliksOS. |
| **Return to Fliks with the Home button** | Brings the TV back from another input. |

## Sleep

![The Sleep settings with the screen saver and automatic sleep](/img/fliksos-settings-sleep.webp)

| Setting | What it does |
|---|---|
| **Screen saver** | **Off**, or after 2, 5, 10 or 30 minutes. |
| **Screen saver background** | **Pictures of your films** (recently added, not watched yet) or a black screen. |
| **Automatic sleep** | **Never**, or after 1, 2 or 4 hours without use. |

## Network

![The Network settings with the current Wi-Fi network and the list of networks](/img/fliksos-settings-network.webp)

| Button | What it does |
|---|---|
| **Other network…** | Connects to a hidden network. |
| **Add another Wi-Fi** | Saves one more network. |
| **Advanced** | Lets you set a fixed address. |

## Bluetooth devices

Remotes, keyboards and headphones are here. This section is called **Remote** on a device without Bluetooth.

![The Bluetooth devices settings with a remote, headphones and Add a device](/img/fliksos-settings-bluetooth.webp)

Choose **Add a device** and put it in pairing mode. **Customize the buttons** changes what your remote's buttons do.

## Playback

![The Playback settings for audio language and subtitles](/img/fliksos-settings-playback.webp)

![The episode settings: next episode, skip intros and credits, hide spoilers](/img/fliksos-settings-episodes.webp)

:::details All playback settings
| Setting | What it does |
|---|---|
| **Audio language** | The language to play, the film's original one, or the file's choice. |
| **Audio description** | A voice describes what is on screen. |
| **When to show them** | **Never**, **Foreign parts only**, **When needed** (the sound is not in your subtitle language) or **Always**. |
| **Subtitle language** | The language of the subtitles. |
| **Subtitles for the hard of hearing** | They also describe noises and music. |
| **Subtitle style** | How subtitles look. |
| **Play the next episode by itself** | It starts after a 10 second countdown. |
| **Skip intros**, **Skip end credits** | Skips them when Fliks has found them. |
| **Ask if you are still watching** | Asks after 3 episodes or 4 hours without a button. |
| **Hide spoilers** | For what you have not watched yet, on all your devices. |
:::

## Server and account

The server in use, your account and **Sign out**. If the server runs on this device, it is managed here too: see [Host your server on the device](/fliksos/host-a-server).

![The Server and account settings of a device that runs its own server, with disks and a network folder](/img/fliksos-host-folder-added.webp)

## System

![The System settings with language, time zone, name, fan and updates](/img/fliksos-settings-system.webp)

| Setting | What it does |
|---|---|
| **Box name** | The name of this device. |
| **Check for updates**, **Automatic updates** | See [Updates](/fliksos/updates). |
| **Troubleshooting details**, **Factory reset** | See [Troubleshooting](/fliksos/troubleshooting). |

## Fan

**Fan** is only shown on a Raspberry Pi. Pick the GPIO pin that drives your fan's command wire. Fans with two wires only cannot be driven.

![The Fan page with GPIO 14 selected and its pin marked on the drawing of the Raspberry Pi board](/img/fliksos-settings-fan.webp)

:::details When the fan runs
It starts at 55 °C and speeds up at 60, 67.5 and 75 °C. A factory reset forgets the pin.
:::

## See also

- [Using fliksOS](/fliksos/using-it)
- [Updates](/fliksos/updates)
- [Troubleshooting](/fliksos/troubleshooting)
