---
title: Install
description: Write fliksOS to a microSD card or a USB stick and start your device from it.
---

> [!SUMMARY]
> Write the fliksOS file to a microSD card (Raspberry Pi) or a USB stick or disk (PC), put it in the device, and plug the device into the TV.

> [!NOTE]
> fliksOS is **coming soon**: the file is not available for download yet.

![Three steps: write the file on a computer, move the card or stick to the device, plug the device into the TV with HDMI](/img/fliksos-install-steps.webp)

## The file

| Device | File | Write it to |
|---|---|---|
| Raspberry Pi | `fliks-os-rpi-sdcard.img.xz` | A microSD card |
| PC | `fliks-os-x86-sdcard.img.xz` | A USB stick or disk |

## Write it

> [!WARNING]
> Everything on the card, stick or disk is **erased**. Check you picked the right one.

**Raspberry Pi Imager**

1. Under the operating system list, choose **Use custom** and pick the file.
2. Choose your card or stick.
3. Write.

**balenaEtcher**: pick the file, pick the card or stick, then **Flash!**.

:::details From a terminal (Linux, macOS)
Replace `/dev/sdX` with your card or stick. A wrong name erases another disk.

```bash
xz -dc fliks-os-rpi-sdcard.img.xz | sudo dd of=/dev/sdX bs=4M conv=fsync status=progress
```
:::

## Start a Raspberry Pi

1. Put the card in the Pi.
2. Plug in the HDMI cable to the TV. A network cable is optional: you can choose Wi-Fi later.
3. Plug in the power.

## Start a PC

1. Turn **Secure Boot** off in the PC's firmware settings. fliksOS does not start with it on.
2. Plug in the stick and the HDMI cable, then power on.
3. In the firmware's boot menu, choose the stick. The PC must start in **UEFI** mode.

fliksOS **runs from the stick or disk you wrote**: there is no installer, so keep it plugged in. To run it from the PC's internal disk, write the file to that disk from another system. This erases the disk.

:::details Two fliksOS disks in one PC
If a PC holds two disks written with the same file, fliksOS does not update. Keep only one.
:::

## First power on

The Fliks logo shows while the device starts, then the language page. Carry on with [First setup](/fliksos/first-setup).

:::steps
![The Fliks logo and a spinner while the device starts](/img/fliksos-install-loading.webp)
![The **Welcome to Fliks** page, where you choose a language](/img/fliksos-install-language.webp)
:::

## See also

- [First setup](/fliksos/first-setup)
- [Troubleshooting](/fliksos/troubleshooting)
- [Install a server with Docker](/install/docker)
