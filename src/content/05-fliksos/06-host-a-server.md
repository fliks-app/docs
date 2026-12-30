---
title: Host your server on the device
description: Run the Fliks server on fliksOS itself, with your films on a USB disk or a network folder.
---

> [!SUMMARY]
> fliksOS can run the Fliks server itself, so you do not need another computer. Your films stay on a USB disk or on a network folder (NAS).

## What you need

- A Raspberry Pi. On a PC, there is no server to download yet: the install stops with **Not available for this box yet**.
- A USB disk or a NAS with your films.
- An Internet connection for the download.
- A phone or a computer on the same network, to create your account.
- A device that stays plugged in, so the server keeps running while the TV sleeps.

## Install it

During the [first setup](/fliksos/first-setup), choose **Install it here**. Later, go to **Settings**, **Server and account**, **Install the Fliks server**.

:::steps
![The first setup asks where your Fliks server is, with On another device and Install it here](/img/fliksos-host-place.webp)
![The screen that lists what the server needs, with the Install and Cancel buttons](/img/fliksos-host-explains.webp)
![The download of the server at 45 percent](/img/fliksos-host-download.webp)
![The Create your account screen with a QR code, a web address and a six digit code](/img/fliksos-host-account.webp)
:::

The last screen shows a web address like `http://192.0.2.24:4848` and a code. Scan the QR code or open the address, then enter the code to create the first account.

To see the address again, choose **Open on the web** in the same settings.

![The Your server on the web screen with a QR code and the address of the server](/img/fliksos-host-web.webp)

## Connect a USB disk

Plug in the disk. It is listed under **Disks**.

![The server settings with numbered markers on the password switch, the delete row and a disk](/img/fliksos-host-disks.webp)

| Marker | What it is |
|---|---|
| 1 | **Ask for the password**: needed to delete, turn off, reset or write on a disk. |
| 2 | **Delete the server and its library**. |
| 3 | A disk and its free space. |

Disks can be exFAT, NTFS, FAT32 or ext4. A disk in another format shows **Format not supported** and is left alone.

A disk is read only until you allow writing. Select the disk, then turn on **Allow changes**.

## Remove a disk safely

Select the disk, choose **Eject** and wait for **You can unplug the disk**.

![The Disk menu with the Allow changes switch and the Eject button](/img/fliksos-host-disk-menu.webp)

**Disk in use. Try again later** means a film is playing from it, or the server is still using a disk it can write on.

## Add a network folder

Choose **Add a network folder**, then the machine, then the folder.

:::steps
![The list of machines found on the network, with Type the address at the bottom](/img/fliksos-host-folder-machines.webp)
![The shared folders of the NAS: Movies, Music, Photos and Series](/img/fliksos-host-folder-list.webp)
![The settings with the Movies network folder marked Connected](/img/fliksos-host-folder-added.webp)
:::

If your machine is not listed, choose **Type the address**. If the folder is protected, enter its user name and password.

> [!TIP]
> Give your NAS a fixed address in your router. fliksOS remembers the folder by that address.

## Turn it off or delete it

The **Fliks server** switch turns the server off. Its library and accounts are kept.

**Delete the server and its library** removes the server and everything it knows: accounts, library, watch history. Your films stay on the disk and on the NAS.

![The Delete the server? dialog with the Cancel and Delete buttons](/img/fliksos-host-delete.webp)

## Video conversion is off

Converting video is heavy work for a Raspberry Pi: on a Raspberry Pi 4 or 5, the server starts with **Video conversion** off. Films your screens can play as they are still work, as do films that only need their sound converted. To change it, open Fliks in a browser: [Streaming settings](/administration/streaming-settings#limit-video-conversion-on-a-small-server).

## Its own updates

The server updates on its own, apart from fliksOS. It follows the same **Automatic updates** and early versions choices. See [Updates](/fliksos/updates).

:::details When a server update waits or is undone
- It waits until nobody is watching, on the TV or elsewhere, and nothing is recording.
- Nothing is installed while the server is turned off.
- If the new server does not answer, the old one comes back with its data.
- Some server versions need a newer fliksOS first.
:::

## See also

- [First setup](/fliksos/first-setup)
- [Libraries](/features/libraries)
- [Troubleshooting](/fliksos/troubleshooting)
