---
title: "Privacy Policy"
description: "StillMotion Privacy Policy"
type: "legal"
date: 2026-12-15
showDate: true
showReadingTime: false
---

## Introduction

This Privacy Policy describes how "StillMotion" ("the App"), developed by Takumi Iida, handles your data. This policy applies to all features and services provided by the App.

## Information We Collect

The App does not collect any personal information.

We may receive anonymized usage statistics through Apple's standard analytics (App Analytics), which includes app usage data and crash reports. The App does not track users across other apps or websites (`NSPrivacyTracking = false`).

## Third-Party Service Integrations

The App provides optional integrations with the following third-party services. Cloud integrations read originals to browse, play and save media at your request. Some integrations listed below may be pending deployment and not yet available in the current release.

### Google Drive

- **Scope:** `drive.readonly` (read-only access)
- **Purpose:** Listing file names and folders in My Drive and shared drives, retrieving thumbnails, playing and saving media
- **API:** Google Drive API v3
- **Authentication:** OAuth 2.0 with PKCE (SHA-256)
- The App does not modify, delete, or create any files on your Google Drive.

### Google Photos

- **Scope:** `photospicker.mediaitems.readonly` (read-only access)
- **Purpose:** Viewing and saving only the photos and videos you select with Google Photos Picker
- **API:** Google Photos Picker API v1
- **Authentication:** OAuth 2.0 with PKCE (SHA-256)
- The App does not modify, delete, or upload any photos to your Google Photos.

### Dropbox

- **Access:** Read-only (folder listing, temporary download links, thumbnail retrieval)
- **API:** Dropbox API v2 (`list_folder`, `list_folder/continue`, `get_metadata`, `get_temporary_link`, `get_thumbnail_v2`)
- **Authentication:** OAuth 2.0 with PKCE (SHA-256)
- The App does not write to, delete from, or modify any content in your Dropbox.

### SSH/SFTP

- Read-only connection to user-configured servers
- Authentication credentials are stored encrypted in Apple Keychain

### Local Server

- Operates exclusively within your local network (LAN)
- No data is sent or received over the internet

### Photos App & Files App

- Accessed through standard OS-provided access mechanisms

## How We Use Your Data

- Data accessed through third-party services is used only to browse, play and save media at your request.
- We do not use your data for advertising, marketing, or analytics purposes.
- We do not provide your data to any third party.

Offline downloads stay in the app. If you export to Photos or Files, the destination keeps a separate copy and may sync it through iCloud or another service according to your settings. Removing the in-app download does not remove exported copies.

## Data Storage and Security

- **OAuth tokens:** Stored encrypted in Apple Keychain
- **Media cache:** Stored on your device. Different caches have different retention limits: the media cache normally expires after 24 hours, Google Photos thumbnails after 3.5 hours, and the image display cache can retain images for up to 14 days. Cache eviction depends on access and cleanup; these are not guaranteed deletion deadlines.
- **Settings:** Stored locally in UserDefaults
- **No data is ever sent to the developer's servers.**
- Cloud API communications use HTTPS. SSH/SFTP uses SSH encryption. A local companion server may use HTTP on the network you configure.

## Data Retention and Deletion

- Caches have expiry and size limits and are cleaned up during normal operation. Media explicitly saved for offline use is retained until you delete it.
- You can manually clear the cache within the App.
- Logging out of each service immediately deletes its tokens from Keychain.
- Uninstalling removes the app container, but Keychain items and files exported to Photos or Files may remain. Sign out before uninstalling to remove tokens, revoke provider access if needed, and delete exported files separately.
- You can also revoke the App's access to your Google account at any time at [https://myaccount.google.com/permissions](https://myaccount.google.com/permissions).
- You can also revoke the App's access to your Dropbox account at any time at [https://www.dropbox.com/account/connected_apps](https://www.dropbox.com/account/connected_apps).

## Google API Services — Limited Use Disclosure

StillMotion's use and transfer to any other app of information received from Google APIs will adhere to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.

Specifically, the App:

1. **Only uses Google API data to browse, play and save media at your request** — the core functionality of the App as described in this policy.
2. **Does not transfer Google API data to third parties**, except as necessary to provide or improve the App's functionality, with user consent, for security purposes, or to comply with applicable laws.
3. **Does not use Google API data for advertising purposes.** The App does not serve ads, and Google API data is never used to serve, target, or personalize advertisements.
4. **Does not allow humans to read Google API data**, unless with the user's affirmative consent, for security purposes, to comply with applicable laws, or when data is aggregated and anonymized for internal operations.

## Data Sharing

- We do not share any user data with third parties.
- The App does not include any advertising SDKs or third-party analytics SDKs.

## Children's Privacy

The App does not knowingly collect personal information from children under 13. Since the App does not collect any personal information from any user, no special provisions are required.

## Changes to This Policy

We may update this policy as needed. Significant changes will be posted on this page.

## Contact Us

If you have any questions about this Privacy Policy, please contact us:

- **Email:** takumifujinolab@gmail.com
- **Website:** [https://less-is-more.ai/](https://less-is-more.ai/)
- **Developer:** Takumi Iida
