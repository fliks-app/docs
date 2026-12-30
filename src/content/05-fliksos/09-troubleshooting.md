---
title: Troubleshooting
description: What to do when fliksOS shows no picture, plays no sound or cannot find your server.
---

> [!SUMMARY]
> Find what you see below. To go back to a safe picture at any time, hold **Back** for 10 seconds.

## No picture or a wrong resolution

Hold the **Back** button for 10 seconds. fliksOS forgets the chosen resolution and HDR, and goes back to 1080p. This needs a remote that reports a held button.

![The Resolution list with the hint Black screen? Hold the Back button for 10 s](/img/fliksos-trouble-resolution.webp)

## The TV remote does nothing

Turn on HDMI control (CEC) in your TV's menu. It is called **Anynet+**, **Simplink** or **Bravia Sync** on some TVs. On a PC, the TV remote cannot work: use another remote or a keyboard.

![The Connect a remote screen with the Bravia Sync, Anynet+ and Simplink hint](/img/fliksos-trouble-remote.webp)

To pair a Bluetooth remote, hold its Home button for 10 seconds near the TV, or use its pairing button.

## No sound or no surround

In [Settings](/fliksos/settings), open **Sound**.

- Check **Listen on**.
- Set **Number of channels** to match your speakers.
- For silence with Dolby or DTS films, turn **Original Dolby and DTS** off.

![The Sound settings with Number of channels and Original Dolby and DTS](/img/fliksos-settings-sound.webp)

## Video stutters

- Turn on **Reduce stutter** in **Picture**.
- On Wi-Fi, try a network cable.
- On an old PC, large 4K films may be too heavy.

![The Picture settings with the Reduce stutter switch](/img/fliksos-settings-picture.webp)

## Wi-Fi drops

In **Network**, look at the signal under the network's name. With **Weak signal**, move the router or use a cable.

![The Network settings showing the signal of the current Wi-Fi network](/img/fliksos-settings-network.webp)

## The server is not found

On **Server address**, type the same address as in your browser, port included, for example `192.168.1.10:4848`.

![The Server address screen saying No Fliks server at this address](/img/fliksos-trouble-address.webp)

**Fliks is not answering** means the server is off or unreachable. fliksOS keeps trying. Check that the server runs, then **Network**, or **Change address**.

![The Fliks is not answering screen with Try again, Network and Change address](/img/fliksos-trouble-away.webp)

## Power warning

**Power supply too weak** or **Not enough current: plug in the disk's power supply**: use the official power supply of your Raspberry Pi, and give a USB disk its own power.

## A USB disk is not seen

- Disks are only listed when the [server is on this device](/fliksos/host-a-server).
- **Format not supported**: use exFAT, NTFS, FAT32 or ext4.
- **USB disks no longer answer**: check the power, then restart the device.

## An update went back to the old version

The new version did not work, so the previous one returned. Your settings are kept. **Check for updates** says why. See [Updates](/fliksos/updates).

![The update status Undone: the app did not start](/img/fliksos-updates-undone.webp)

## Send a problem report

Go to **Settings**, **System**, **Troubleshooting details**. If your server accepts reports, a **Send to** button with its name is there.

![The Troubleshooting details page with the log of the device](/img/fliksos-trouble-report.webp)

An administrator reads the reports in **Administration > TV boxes**, with the version and state of each device. What is watched is never shown.

| It contains | It does not contain |
|---|---|
| Device model, system and app versions | Names of your Wi-Fi networks, network folders, disks and Bluetooth devices |
| How long it has been on, and how the last start ended | Network addresses |
| Last update result and memory card state | Titles of your films |
| Recent log lines | Passwords and sign-in tokens |

The text on screen is what gets sent.

## Factory reset

**Settings**, **System**, **Factory reset** erases accounts, settings, Wi-Fi networks and Bluetooth devices. It also erases a server hosted on the device, with its library. Your films stay on their disks, and the installed version stays.

![The Reset the box? dialog with the Cancel and Reset buttons](/img/fliksos-trouble-reset.webp)

## See also

- [Settings](/fliksos/settings)
- [Updates](/fliksos/updates)
- [Host your server on the device](/fliksos/host-a-server)
