---
title: Updates
description: How fliksOS updates itself, what you see on screen, and what happens if an update fails.
---

> [!SUMMARY]
> fliksOS updates itself from the Internet. It installs when nobody is using it, and goes back to the previous version if the new one does not start.

## Automatic updates

fliksOS looks for a new version about every 6 hours and downloads it directly from GitHub. Nothing is downloaded while something plays.

It installs once the device has not been used for 2 hours, then restarts.

![The System settings with the Automatic updates and Get new versions early switches](/img/fliksos-updates-switches.webp)

> [!NOTE]
> A device whose power is cut when the TV turns off never gets those 2 hours. Use **Update now**.

If you turn **Automatic updates** off, fliksOS still checks, but waits for you.

## Update now

When a new version exists, **Check for updates** says **New version** and **Update now** appears under it. The device restarts.

![The System settings showing New version and the Update now button](/img/fliksos-updates-available.webp)

A version that has been out for a few days is also offered on screen, after a film or at power on.

:::steps
![The Update the box? dialog with the Later and Update buttons](/img/fliksos-updates-offer.webp)
![The message The box restarts when it is ready on the home page](/img/fliksos-updates-toast.webp)
:::

If something is playing, the status reads **Restarts after playback**.

![The update status Restarts after playback while music plays](/img/fliksos-updates-playback.webp)

## Early versions

**Get new versions early** gives you versions before everyone else. They are less tested and sometimes have faults. Turning it off later does not go back to an older version.

## If an update fails

If the new version does not start or does not work, the previous one comes back by itself. **Check for updates** then says why, for example **Undone: the app did not start**.

![The update status Undone: the app did not start](/img/fliksos-updates-undone.webp)

:::details Update messages
| Message | Meaning |
|---|---|
| **Up to date** | Nothing to do. |
| **Ready to install** | Downloaded, waiting for a quiet moment or **Update now**. |
| **Not enough space**, **Download failed**, **Damaged download** | The new version could not be fetched. |
| **Update refused** | The download did not pass the safety checks. |
| **The update did not work** | It could not be installed. |
| **Undone:** and a reason | The previous version came back. |

A version is tried up to three times. **Try again** allows three more.
:::

## The server on the device

A [server hosted on the device](/fliksos/host-a-server) has its own updates. They use the same two switches.

## See also

- [Settings](/fliksos/settings)
- [Host your server on the device](/fliksos/host-a-server)
- [Troubleshooting](/fliksos/troubleshooting)
