---
title: "StillMotion — A photo and video viewer for iPhone and iPad"
linkTitle: "StillMotion"
description: "Enjoy photos and videos in the same slideshow. Browse your media, compare up to 30 items in tile view, and connect to Dropbox. Preparing for release on iPhone and iPad."
layout: "stillmotion"
app:
  slug: "stillmotion"
  platforms: ["iOS", "iPadOS"]
  status: "coming_soon"
showTableOfContents: false
showcase:
  platform: "A media viewer for iPhone and iPad"
  headline: ["A photo. A video.", "The same story."]
  intro: "Play photos and videos in one slideshow, straight from your cloud storage, computer or camera roll."
  availability: "Coming to iPhone and iPad"
  explore: "See it in action"
  tryTiles: "Try tile view"
  navigation: "On this page"
  links: ["Tile view", "Demos", "Sources", "Pricing", "FAQ"]
  play: "Play"
  stop: "Pause"
  tilesTitle: "Move the tiles. Keep the moment."
  tilesText: "Play videos side by side with photos. With Pro, you can arrange up to 30 items in one view."
  tileHelp: "Drag a tile or select two tiles to swap their positions."
  tileNext: "Select a second tile to swap with the first."
  tileDone: "Tiles swapped."
  tileLayouts: ["Equal tiles", "Larger on the left", "Larger on top"]
  demosTitle: "A closer look at StillMotion."
  watchSources: "Watch the grid load (12s demo)"
  sourceCaption: "iPhone Simulator · Local server · Real time"
  demos:
    - id: slideshow
      duration: "0:19"
      title: "From photos to video"
      text: "Videos play automatically as you move through photos. Pro adds shuffle and adjustable intervals."
    - id: sources
      duration: "0:12"
      title: "Browse sources"
      text: "See Dropbox, Google Drive and SSH in the source list. Then watch Pro load thumbnails for 53 photos and 11 videos from 15 local server folders."
    - id: tiles
      duration: "0:26"
      pro: true
      title: "Rearrange while playing"
      text: "Press and hold a tile, then drag it into place without pausing your videos."
    - id: save
      duration: "0:20"
      pro: true
      title: "Take favorites offline"
      text: "Save a selection in the app before you travel. Export supported files to Photos or Files whenever you like."
  formatsTitle: "Supported file formats"
  formatsText: "Playback depends on your device and the contents of each file."
  sourcesTitle: "Browse right where you store your media."
  sourcesIntro: "Scan the thumbnails first. StillMotion caches recently viewed media on your device to open it faster next time."
  sources:
    - name: "Photos & Files"
      text: "Browse your device's photo library and media in folders selected through Files."
    - name: "Dropbox"
      status: "In development"
      text: "Browse folders and view media in the account you authorize. StillMotion does not modify the originals in Dropbox."
    - name: "Google Drive"
      status: "In development"
      text: "Browse My Drive and shared drives, then view photos and stream videos with read-only access."
    - name: "Google Photos"
      status: "In development"
      text: "An integration for photos and videos you explicitly select in Google Photos Picker. It does not automatically read your entire library."
    - name: "Local Server"
      text: "Run the companion server on a computer on your network. Scan its QR code to connect and browse your media."
    - name: "SSH / SFTP"
      text: "Connect to a server you manage. Credentials are stored in your device's Keychain."
  cloudNote: "Cloud integrations depend on provider approval and availability. Your own cloud storage charges follow your agreement with each provider."
  pricingTitle: "Start free. Upgrade once if you need more."
  freeTitle: "Free"
  freeIntro: "Everyday viewing and slideshows, without ads."
  free: ["Access to released media sources", "Photo and video viewing, and basic slideshows", "Search, favorites and history"]
  proPrice: "One-time purchase. See the App Store for pricing when released."
  pro: ["Tile view for up to 30 items", "Slideshow shuffle and custom intervals", "Video playback speed controls", "Offline downloads and recursive folder browsing", "Sharp vector SVG zoom"]
  faqTitle: "Before you start."
  faq:
    - q: "Which devices are supported?"
      a:
        - "This release is planned for iPhone and iPad."
        - "The current build requires iOS 26.2 or iPadOS 26.2 or later."
    - q: "Are my photos or videos sent to the developer?"
      a:
        - "No media is sent to the developer's servers."
        - "The app connects to the source you choose and keeps display caches on your device."
        - "Cloud integrations communicate with their provider for authorization and media retrieval."
    - q: "Can I disconnect and delete stored data?"
      a:
        - "Signing out in Accounts removes the service's tokens from your device."
        - "Clear caches in Settings, and delete offline downloads separately."
        - "You can also revoke access in your Google or Dropbox account settings."
    - q: "Will every file play?"
      a:
        - "Even supported extensions can contain codecs, encryption or damaged data that cannot be played."
        - "Device capabilities also matter."
        - "Try your files in the free version before purchasing Pro."
  privacy: "Privacy policy"
  terms: "Terms of use"
  contact: "Contact"
  server: "Companion server"
---
