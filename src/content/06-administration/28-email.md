---
title: E-mail
description: Let the server send e-mails from your Gmail account or a mail server, for forgotten passwords and books sent to e-readers.
---

> [!SUMMARY]
> Open **Administration > Outgoing mail**, choose **Gmail** and sign in, or choose **Mail server** and fill in an SMTP account. Your users can then reset a forgotten password by themselves and send books to their e-reader.

Connecting Gmail and resetting a password are available from Fliks 7.10.0. Only administrators see this page. Without an account, Fliks works as usual and sends no e-mail.

## Connect Gmail

You need a Gmail or Google Workspace account, and nothing else: no mail server, no app password. Use a computer or a phone, not a TV.

:::steps
![Open **Administration > Outgoing mail**, choose **Gmail** and click **Connect Gmail**](/img/mail-1-gmail.webp)
![Sign in to Google in the window that opens, and **tick the box** that lets Fliks send e-mail](/img/mail-2-permission.webp)
![Check that the address shown is your server's, then click **Continue**](/img/mail-3-handover.webp)
![The account is connected. Send yourself a test message](/img/mail-4-connected.webp)
:::

Every e-mail now leaves from this account, and you find it in the **Sent** folder of that mailbox.

> [!NOTE]
> Google may show "Google hasn't verified this app" while its review of Fliks is in progress. Click **Go to Fliks (unsafe)** to continue, or use a [mail server](#use-a-mail-server) instead. Until the review is over, Google also limits how many new accounts can connect.

:::details What Fliks can do with your Gmail account
Fliks asks for one permission: sending e-mail. It can't read, search or delete anything in your mailbox. Your server talks to Google directly and keeps the sign-in encrypted; the Fliks project never receives it, nor your e-mails.

**Disconnect** makes the server forget the account and removes its access at Google. You can also remove it from your [Google account](https://myaccount.google.com/connections).
:::

:::details No window opens, or you use the phone or desktop app
When the sign-in window can't open, the page shows an **Open Google** button. Sign in there, copy the code shown at the end, paste it in **Code shown after the sign-in** and click **Connect**. If the window opened but nothing happens afterwards, click **Paste a code instead**.

The Gmail choice isn't offered on a TV.
:::

## Use a mail server

Any SMTP account works: your internet provider's, your own domain's or a mailing service's.

1. Open **Administration > Outgoing mail** and choose **Mail server**.
2. Fill in the host, the sender and, if the server asks for them, the username and password.
3. Click **Save**, then send yourself a test message with **Send test**.

![The form of the mail server](/img/mail-smtp.webp)

While a Gmail account is connected, it sends everything. Disconnect it to use the mail server; its settings are kept.

:::details Every field of the mail server
| Field | Meaning |
|---|---|
| **Host**, **Port** | The SMTP server. Without a port, Fliks uses 587 for STARTTLS, 465 for TLS and 25 for plain text. |
| **Security** | **STARTTLS (required)**, **TLS (implicit)** or **None (plain text)**. Certificates are always checked, and without TLS the server refuses to send a username. |
| **Sender** | The From address, with or without a name: `Fliks <books@example.com>`. |
| **Username**, **Password** | Optional login. A stored password shows "A password is set"; leave it blank to keep it. Changing the host forgets it. |
| **Size limit (MB)** | The largest attachment the server will send, 50 at most. |
:::

:::details Gmail as a mail server, with an app password
Use this if you would rather not sign in to Google from Fliks. Fill in the host `smtp.gmail.com`, the port `587`, **STARTTLS (required)**, your Gmail address as the username and an [app password](https://myaccount.google.com/apppasswords) as the password. Google offers app passwords only on accounts with 2-Step Verification. Your usual password is refused.
:::

## Let users reset a forgotten password

Two things are needed for **Forgot password?** to appear on the login screen:

- outgoing mail, set up as above;
- the **Public address** in **Administration > General**: the link in the e-mail starts with it, so it must open from where your users are.

Each user also needs an e-mail address on their account. They add it in **Settings > Sign-in and security**, or you do in [**Users**](/administration/users-and-permissions#users).

:::steps
![Click **Forgot password?** on the login screen](/img/mail-reset-1-login.webp)
![Type your username or e-mail address and click **Send the link**](/img/mail-reset-2-forgot.webp)
![Open the link received by e-mail and choose a new password](/img/mail-reset-3-new.webp)
:::

The link works once, for 30 minutes, and asking again replaces it. Changing the password signs the account out on every device.

:::details The e-mail doesn't arrive
The screen says the same thing whether the account exists or not, so that nobody can use it to guess usernames. Check, in this order:

- the spam folder;
- **Send test** in **Administration > Outgoing mail**;
- the e-mail address on the account;
- how the person signs in: an account that only uses [single sign-on](/administration/single-sign-on) or a passkey has no password to reset, and gets no e-mail. When password login is kept for administrators, only they get one.
:::

## Send books to an e-reader

Users add their Kindle or PocketBook in **Settings > Apps and services**, then use **Send to...** on a book: see [E-readers and reading apps](/features/books-and-audiobooks#e-readers-and-reading-apps). With Gmail, a book can weigh up to 18 MB.

## Fix a problem

| What you see | What to do |
|---|---|
| **Tick the box to send e-mail, then try again.** | The permission was left unticked at Google. Connect again and tick it. |
| **This sign-in has expired. Try again.** | The sign-in took more than 10 minutes, or another one was started since. Connect again. |
| **Sign in to Google again. No e-mail is sent until then.** | Google ended the access, for example after you changed your Google password or removed Fliks from your Google account. Click **Reconnect**. |
| The test message fails | Read the message: it is the mail server's own answer. |

A disconnected account also shows up under **Needs attention** in **Administration > Dashboard**. Fliks doesn't switch to the mail server by itself in that case.

## See also

- [Users and permissions](/administration/users-and-permissions) for accounts and roles.
- [Notifications](/administration/notifications) for alerts sent to a chat service or a phone.
