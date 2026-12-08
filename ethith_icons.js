/**
 * ETHITH / ENGLISH HOUSE — Apple-Grade Handcrafted SVG Icon System & Platform-Wide Button Upgrader
 * Replaces all raw OS emoji stickers across Admin, Teacher & Student UI buttons,
 * sidebar tiles, dashboard cards, toolbars, and modals with crisp, optically balanced
 * duotone SF-style vector icons inside continuous-curvature squircle tiles.
 */
(function () {
  'use strict';

  var SVG_OPEN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  var SVG_CLOSE = '</svg>';

  // Handcrafted 24x24 optical duotone icon paths (stroke + subtle 18% fill depth layer)
  var ICONS = {
    // Navigation & Dashboard
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="2" fill="currentColor" fill-opacity="0.2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2" fill="currentColor" fill-opacity="0.2"/>',
    spreadsheet: '<rect x="3.5" y="3.5" width="17" height="17" rx="3" fill="currentColor" fill-opacity="0.14"/><path d="M3.5 9.2h17M3.5 14.8h17M9.5 9.2v11.3M15.2 9.2v11.3"/><path d="M6.8 6.4h3.2" stroke-width="2.1"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="3" fill="currentColor" fill-opacity="0.14"/><path d="M3.5 9.8h17M8 3v3.5M16 3v3.5"/><path d="M9.2 14.8l1.9 1.9 3.8-3.8" stroke-width="2.1"/>',
    card: '<rect x="2.8" y="5.2" width="18.4" height="13.6" rx="3" fill="currentColor" fill-opacity="0.16"/><path d="M2.8 9.6h18.4"/><path d="M6.5 14.5h4.2M15.2 14.5h2.4"/>',
    teacher: '<circle cx="9.2" cy="7.8" r="3.1" fill="currentColor" fill-opacity="0.2"/><path d="M3.5 19.2c.4-3.3 2.7-5.2 5.7-5.2s5.3 1.9 5.7 5.2"/><rect x="14.2" y="4.5" width="6.6" height="6.8" rx="1.6" fill="currentColor" fill-opacity="0.14"/><path d="M16.2 7.2h2.6M16.2 9.3h1.8"/>',
    trophy: '<path d="M7.5 4.2h9v5.3a4.5 4.5 0 0 1-9 0V4.2z" fill="currentColor" fill-opacity="0.22"/><path d="M7.5 6H4.6a1.6 1.6 0 0 0-1.6 1.6v.8a3.6 3.6 0 0 0 3.6 3.6h1"/><path d="M16.5 6h2.9A1.6 1.6 0 0 1 21 7.6v.8a3.6 3.6 0 0 1-3.6 3.6h-1"/><path d="M12 14v4.5M8.2 19.8h7.6"/>',
    book: '<path d="M4.2 5.2A2.2 2.2 0 0 1 6.4 3h11.8a1.6 1.6 0 0 1 1.6 1.6v14.8a1.6 1.6 0 0 1-1.6 1.6H6.4a2.2 2.2 0 0 1-2.2-2.2V5.2z" fill="currentColor" fill-opacity="0.16"/><path d="M8 3v18M11.5 8h5M11.5 11.8h3.8"/><path d="M4.2 17.8h15.6" stroke-opacity="0.45"/>',
    bookOpen: '<path d="M2.8 6.2c2.2-.8 5.2-.7 9.2 1.1 4-1.8 7-1.9 9.2-1.1v12.2c-2.2-.8-5.2-.7-9.2 1.1-4-1.8-7-1.9-9.2-1.1V6.2z" fill="currentColor" fill-opacity="0.16"/><path d="M12 7.3v12.2"/>',
    books: '<rect x="3.5" y="4.5" width="4.6" height="15" rx="1.2" fill="currentColor" fill-opacity="0.2"/><rect x="9.6" y="3.5" width="4.8" height="16" rx="1.2"/><path d="M16.2 5.4l4.1 13.4a1.1 1.1 0 0 1-.8 1.4l-2.3.7a1.1 1.1 0 0 1-1.4-.8L14.5 6.4" fill="currentColor" fill-opacity="0.14"/>',
    laptop: '<rect x="4" y="4.5" width="16" height="11" rx="2.2" fill="currentColor" fill-opacity="0.16"/><path d="M2.2 18.8h19.6"/><path d="M9 10l2 2 4-4" stroke-width="2"/>',
    chat: '<path d="M4 6.2A2.8 2.8 0 0 1 6.8 3.5h10.4A2.8 2.8 0 0 1 20 6.2v7.6a2.8 2.8 0 0 1-2.8 2.8H10l-4.4 3.4a.6.6 0 0 1-1-.48V16.6A2.8 2.8 0 0 1 4 13.8V6.2z" fill="currentColor" fill-opacity="0.18"/><path d="M8.5 8.8h7M8.5 12h4.6"/>',
    bolt: '<path d="M13.4 2.6L4.8 13.2h6.3l-1.3 8.2 9.4-11.2h-6.4l.6-7.6z" fill="currentColor" fill-opacity="0.25"/>',
    crown: '<path d="M3.5 17.5L5.2 7.8l4.4 3.8L12 5.5l2.4 6.1 4.4-3.8 1.7 9.7a1.5 1.5 0 0 1-1.5 1.7H5a1.5 1.5 0 0 1-1.5-1.7z" fill="currentColor" fill-opacity="0.22"/><path d="M5 19.2h14"/>',
    gem: '<path d="M6.5 4.2h11l3.7 5.2L12 20.2 2.8 9.4l3.7-5.2z" fill="currentColor" fill-opacity="0.2"/><path d="M2.8 9.4h18.4M12 20.2L8.4 9.4 12 4.2l3.6 5.2-3.6 10.8z"/>',
    aiBot: '<rect x="4" y="6.5" width="16" height="12.5" rx="4" fill="currentColor" fill-opacity="0.18"/><path d="M12 3.2v3.3M9 12.2v.6M15 12.2v.6" stroke-width="2.2"/><path d="M9.2 15.6c.9.7 1.8 1 2.8 1s1.9-.3 2.8-1"/><path d="M2.2 11.5v2.5M21.8 11.5v2.5"/>',
    sparkles: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" fill="currentColor" fill-opacity="0.24"/><path d="M18.5 16l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2z"/>',
    briefcase: '<rect x="3" y="7.5" width="18" height="12.5" rx="2.8" fill="currentColor" fill-opacity="0.16"/><path d="M8.5 7.5V5.6A1.8 1.8 0 0 1 10.3 3.8h3.4a1.8 1.8 0 0 1 1.8 1.8v1.9"/><path d="M3 12.5h18M10.5 12.5v2h3v-2"/>',
    graduation: '<path d="M2.5 9.5L12 4.8l9.5 4.7L12 14.2 2.5 9.5z" fill="currentColor" fill-opacity="0.2"/><path d="M6.2 11.5v4.6c0 1.6 2.6 3.1 5.8 3.1s5.8-1.5 5.8-3.1v-4.6M20.5 10v5.5"/>',
    shield: '<path d="M12 3l7.5 3.1v5.6c0 4.6-3.1 8-7.5 9.5-4.4-1.5-7.5-4.9-7.5-9.5V6.1L12 3z" fill="currentColor" fill-opacity="0.18"/><path d="M9.2 12l2 2 3.8-4"/>',

    // Actions & CRUD
    plus: '<circle cx="12" cy="12" r="8.8" fill="currentColor" fill-opacity="0.16"/><path d="M12 8.2v7.6M8.2 12h7.6" stroke-width="2.1"/>',
    edit: '<path d="M14.8 4.4l4.8 4.8-10.2 10.2-5.4 1.2 1.2-5.4L14.8 4.4z" fill="currentColor" fill-opacity="0.18"/><path d="M12.6 6.6l4.8 4.8"/>',
    trash: '<path d="M4.5 6.8h15M9.2 6.8V4.8a1.4 1.4 0 0 1 1.4-1.4h2.8a1.4 1.4 0 0 1 1.4 1.4v2" /><path d="M6.4 6.8l.9 12.1a2 2 0 0 0 2 1.8h5.4a2 2 0 0 0 2-1.8l.9-12.1" fill="currentColor" fill-opacity="0.16"/><path d="M10 11v5.5M14 11v5.5"/>',
    save: '<path d="M5 4h11l3 3v12a1.6 1.6 0 0 1-1.6 1.6H5.6A1.6 1.6 0 0 1 4 19V5.6A1.6 1.6 0 0 1 5.6 4z" fill="currentColor" fill-opacity="0.16"/><path d="M8 4v4.8h7.2V4M7.8 20.5v-6.2h8.4v6.2"/>',
    transfer: '<path d="M17.2 4.8L20.5 8l-3.3 3.2"/><path d="M4 8h16.2"/><path d="M6.8 19.2L3.5 16l3.3-3.2"/><path d="M20 16H3.8"/>',
    search: '<circle cx="10.8" cy="10.8" r="6.6" fill="currentColor" fill-opacity="0.14"/><path d="M15.8 15.8L20.2 20.2" stroke-width="2.2"/>',
    clipboard: '<rect x="5" y="4.5" width="14" height="16.2" rx="2.5" fill="currentColor" fill-opacity="0.16"/><path d="M9 3.2h6a1.2 1.2 0 0 1 1.2 1.2v1.4H7.8V4.4A1.2 1.2 0 0 1 9 3.2z"/><path d="M8.5 10.6h7M8.5 14.4h5"/>',
    note: '<path d="M5 4.2h10.5L19 7.7v11.5a1.8 1.8 0 0 1-1.8 1.8H6.8A1.8 1.8 0 0 1 5 19.2V4.2z" fill="currentColor" fill-opacity="0.16"/><path d="M15 4.2v4h4M8.5 11.5h7M8.5 15.2h4.6"/>',
    download: '<path d="M12 4v11.2M7.8 11.2L12 15.5l4.2-4.3" stroke-width="2.1"/><path d="M4.5 17.5v1.6A1.8 1.8 0 0 0 6.3 20.9h11.4a1.8 1.8 0 0 0 1.8-1.8v-1.6"/>',
    upload: '<path d="M12 15.5V4.2M7.8 8.2L12 4l4.2 4.2" stroke-width="2.1"/><path d="M4.5 17.5v1.6A1.8 1.8 0 0 0 6.3 20.9h11.4a1.8 1.8 0 0 0 1.8-1.8v-1.6"/>',
    lock: '<rect x="5" y="10.5" width="14" height="9.8" rx="2.6" fill="currentColor" fill-opacity="0.18"/><path d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7"/><circle cx="12" cy="15.2" r="1.1" fill="currentColor"/>',
    unlock: '<rect x="5" y="10.5" width="14" height="9.8" rx="2.6" fill="currentColor" fill-opacity="0.18"/><path d="M8 10.5V7.8a4 4 0 0 1 7.6-1.6"/>',
    settings: '<circle cx="12" cy="12" r="3.1" fill="currentColor" fill-opacity="0.2"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a1.9 1.9 0 0 1-2.7 2.7l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a1.9 1.9 0 0 1-3.8 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a1.9 1.9 0 0 1-2.7-2.7l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a1.9 1.9 0 0 1 0-3.8h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a1.9 1.9 0 0 1 2.7-2.7l.1.1a1.6 1.6 0 0 0 1.8.3h.1a1.6 1.6 0 0 0 .9-1.5V3a1.9 1.9 0 0 1 3.8 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a1.9 1.9 0 0 1 2.7 2.7l-.1.1a1.6 1.6 0 0 0-.3 1.8v.1a1.6 1.6 0 0 0 1.5.9H21a1.9 1.9 0 0 1 0 3.8h-.1a1.6 1.6 0 0 0-1.5 1z"/>',
    eye: '<path d="M2.5 12s3.6-6.2 9.5-6.2S21.5 12 21.5 12s-3.6 6.2-9.5 6.2S2.5 12 2.5 12z" fill="currentColor" fill-opacity="0.14"/><circle cx="12" cy="12" r="2.8" fill="currentColor" fill-opacity="0.25"/>',
    check: '<circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity="0.18"/><path d="M8.2 12.2l2.6 2.6 5.2-5.4" stroke-width="2.2"/>',
    close: '<circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity="0.15"/><path d="M9 9l6 6M15 9l-6 6" stroke-width="2.1"/>',
    warning: '<path d="M10.4 4.2L2.8 17.5a1.8 1.8 0 0 0 1.6 2.7h15.2a1.8 1.8 0 0 0 1.6-2.7L13.6 4.2a1.8 1.8 0 0 0-3.2 0z" fill="currentColor" fill-opacity="0.2"/><path d="M12 9.2v4.6M12 17h.01" stroke-width="2.2"/>',
    phone: '<rect x="6.2" y="2.8" width="11.6" height="18.4" rx="2.6" fill="currentColor" fill-opacity="0.16"/><path d="M10.5 17.8h3M10 5.5h4"/>',
    sms: '<rect x="5.5" y="2.8" width="13" height="18.4" rx="2.6" fill="currentColor" fill-opacity="0.16"/><path d="M9 8.5h6M9 12h4.2M10.5 17.8h3"/>',
    chartBar: '<rect x="4" y="12.5" width="3.8" height="7.5" rx="1.2" fill="currentColor" fill-opacity="0.22"/><rect x="10.1" y="7.5" width="3.8" height="12.5" rx="1.2" fill="currentColor" fill-opacity="0.18"/><rect x="16.2" y="4" width="3.8" height="16" rx="1.2"/>',
    chartUp: '<path d="M3.5 19.5h17"/><path d="M4.5 15.2l5-5 3.6 3.4 6.2-7.2" stroke-width="2.1"/><path d="M15.2 6.4h4.1v4.1"/>',
    folder: '<path d="M3.2 7.2A2.2 2.2 0 0 1 5.4 5h4.2l2.1 2.2h6.9a2.2 2.2 0 0 1 2.2 2.2v8.2a2.2 2.2 0 0 1-2.2 2.2H5.4a2.2 2.2 0 0 1-2.2-2.2V7.2z" fill="currentColor" fill-opacity="0.18"/>',
    palette: '<path d="M12 3.2a8.8 8.8 0 0 0 0 17.6h1.6a2.4 2.4 0 0 0 1.8-4 2.2 2.2 0 0 1 1.6-3.6h1.4a3.6 3.6 0 0 0 3.6-3.6c0-3.6-4.4-6.4-10-6.4z" fill="currentColor" fill-opacity="0.16"/><circle cx="7.6" cy="11.4" r="1.1" fill="currentColor"/><circle cx="10.4" cy="7.6" r="1.1" fill="currentColor"/><circle cx="14.8" cy="7.8" r="1.1" fill="currentColor"/>',
    rocket: '<path d="M14.5 4.2c2.8-.6 5.2-.2 5.2-.2s.4 2.4-.2 5.2c-.8 3.6-3.8 6.4-7 7.6l-4.5-4.5c1.2-3.2 4-6.2 6.5-8.1z" fill="currentColor" fill-opacity="0.2"/><path d="M8 12.3L4.8 13l-1.3 3.2 3.2-1.3.7-3.2M11.7 16l-.7 3.2-3.2 1.3 1.3-3.2 3.2-.7"/><circle cx="14.6" cy="9.4" r="1.3" fill="currentColor"/>',
    target: '<circle cx="12" cy="12" r="8.6" fill="currentColor" fill-opacity="0.12"/><circle cx="12" cy="12" r="5" fill="currentColor" fill-opacity="0.16"/><circle cx="12" cy="12" r="1.7" fill="currentColor"/>',
    timer: '<circle cx="12" cy="13.2" r="7.4" fill="currentColor" fill-opacity="0.16"/><path d="M9.5 3h5M12 3v2.8M12 13.2l3-2.6M17.8 7.4l1.4-1.4"/>',
    hourglass: '<path d="M6.5 3.5h11M6.5 20.5h11M7.8 3.5v3.4c0 2.1 2 3.6 4.2 5.1-2.2 1.5-4.2 3-4.2 5.1v3.4M16.2 3.5v3.4c0 2.1-2 3.6-4.2 5.1 2.2 1.5 4.2 3 4.2 5.1v3.4" fill="currentColor" fill-opacity="0.14"/>',
    gift: '<rect x="3.8" y="8.5" width="16.4" height="4" rx="1" fill="currentColor" fill-opacity="0.2"/><path d="M5.2 12.5v7.2a1.5 1.5 0 0 0 1.5 1.5h10.6a1.5 1.5 0 0 0 1.5-1.5v-7.2M12 8.5v12.7"/><path d="M12 8.5H8.8a2.1 2.1 0 1 1 0-4.2c2.2 0 3.2 4.2 3.2 4.2zm0 0h3.2a2.1 2.1 0 1 0 0-4.2C13 4.3 12 8.5 12 8.5z"/>',
    flag: '<path d="M5.5 3.8v16.8M5.5 4.5h11.8l-2.2 4.4 2.2 4.4H5.5" fill="currentColor" fill-opacity="0.2"/>',
    money: '<rect x="3" y="6.2" width="18" height="11.6" rx="2.4" fill="currentColor" fill-opacity="0.16"/><circle cx="12" cy="12" r="2.8" fill="currentColor" fill-opacity="0.2"/><path d="M6.4 9.5h.01M17.6 14.5h.01"/>',
    coin: '<circle cx="12" cy="12" r="8.6" fill="currentColor" fill-opacity="0.2"/><path d="M12 7.2v9.6M14.5 9.6c0-1.1-1.1-1.8-2.5-1.8s-2.5.7-2.5 1.8c0 1.2 1.2 1.6 2.5 2s2.5.8 2.5 2-1.1 1.9-2.5 1.9-2.5-.8-2.5-1.9"/>',
    users: '<circle cx="9.2" cy="8.4" r="3" fill="currentColor" fill-opacity="0.2"/><path d="M3.5 19.2c.5-3.1 2.8-5 5.7-5s5.2 1.9 5.7 5"/><circle cx="16.4" cy="9.2" r="2.3"/><path d="M16.5 14.4c2.1.3 3.7 1.9 4.2 4.6"/>',
    user: '<circle cx="12" cy="8.2" r="3.6" fill="currentColor" fill-opacity="0.2"/><path d="M4.8 19.6c.7-3.6 3.5-5.6 7.2-5.6s6.5 2 7.2 5.6"/>',
    speaker: '<path d="M4.5 9.5h3.8l4.8-4v13l-4.8-4H4.5a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1z" fill="currentColor" fill-opacity="0.2"/><path d="M16.5 8.8a4.5 4.5 0 0 1 0 6.4M19.2 6.2a8 8 0 0 1 0 11.6"/>',
    headphones: '<path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="3.2" y="13" width="3.8" height="6.2" rx="1.6" fill="currentColor" fill-opacity="0.2"/><rect x="17" y="13" width="3.8" height="6.2" rx="1.6" fill="currentColor" fill-opacity="0.2"/>',
    scissors: '<circle cx="6.8" cy="7.2" r="2.6" fill="currentColor" fill-opacity="0.18"/><circle cx="6.8" cy="16.8" r="2.6" fill="currentColor" fill-opacity="0.18"/><path d="M9 8.8l10.8 7.4M19.8 7.8L9 15.2"/>',
    ruler: '<path d="M16.2 3.6l4.2 4.2-12.6 12.6-4.2-4.2L16.2 3.6z" fill="currentColor" fill-opacity="0.18"/><path d="M13.4 6.4l1.8 1.8M10.4 9.4l1.8 1.8M7.4 12.4l1.8 1.8"/>',
    bulb: '<path d="M9 17.5h6M10 20.5h4M8.5 14.5C7 13.3 6.2 11.7 6.2 9.8a5.8 5.8 0 1 1 11.6 0c0 1.9-.8 3.5-2.3 4.7-.6.5-1 1.3-1 2.1v.9h-5v-.9c0-.8-.4-1.6-1-2.1z" fill="currentColor" fill-opacity="0.18"/>',
    brain: '<path d="M9.5 4.5a3.5 3.5 0 0 0-3.4 2.8A3.2 3.2 0 0 0 4 10.2a3.3 3.3 0 0 0 1.1 2.5A3.2 3.2 0 0 0 7 18.2a3.3 3.3 0 0 0 5 .4V4.8a2.8 2.8 0 0 0-2.5-.3z" fill="currentColor" fill-opacity="0.18"/><path d="M14.5 4.5a3.5 3.5 0 0 1 3.4 2.8 3.2 3.2 0 0 1 2.1 2.9 3.3 3.3 0 0 1-1.1 2.5 3.2 3.2 0 0 1-1.9 5.5 3.3 3.3 0 0 1-5 .4V4.8a2.8 2.8 0 0 1 2.5-.3z" fill="currentColor" fill-opacity="0.14"/>',
    pin: '<path d="M14.5 4.2l5.3 5.3-2 2-1.8-.6-3.8 3.8.6 2.8-1.6 1.6-3.6-3.6-4.2 4.2 4.2-4.2-3.6-3.6 1.6-1.6 2.8.6 3.8-3.8-.6-1.8 2-2z" fill="currentColor" fill-opacity="0.18"/>',
    dice: '<rect x="4" y="4" width="16" height="16" rx="3.2" fill="currentColor" fill-opacity="0.16"/><circle cx="8.8" cy="8.8" r="1.2" fill="currentColor"/><circle cx="15.2" cy="8.8" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="8.8" cy="15.2" r="1.2" fill="currentColor"/><circle cx="15.2" cy="15.2" r="1.2" fill="currentColor"/>',
    school: '<path d="M3 10.5L12 5l9 5.5M5 10.5v8.8h14v-8.8" fill="currentColor" fill-opacity="0.14"/><path d="M9.8 19.3v-5.2h4.4v5.2M2.5 19.3h19"/>',
    star: '<path d="M12 3.4l2.7 5.5 6.1.9-4.4 4.3 1 6-5.4-2.8-5.4 2.8 1-6-4.4-4.3 6.1-.9L12 3.4z" fill="currentColor" fill-opacity="0.24"/>',
    flame: '<path d="M12.4 2.8c.4 3.4-2.8 5.2-2.8 8.2 0 1.4 1 2.4 2.4 2.4s2.5-1.1 2.4-2.8c2.2 1.5 3.6 3.8 3.6 6.2a6 6 0 1 1-12 0c0-3.8 2.6-6.2 4.3-8.6.9-1.4 1.6-3.2 2.1-5.4z" fill="currentColor" fill-opacity="0.22"/>',
    medal: '<circle cx="12" cy="14.5" r="5.4" fill="currentColor" fill-opacity="0.2"/><path d="M8.5 3.5l2.2 6M15.5 3.5l-2.2 6M12 12.2v4.6"/>',
    cart: '<path d="M3.2 4.5h2.4l2.2 10.2h10.4l2.2-7.5H6.6" fill="currentColor" fill-opacity="0.14"/><circle cx="9.6" cy="19" r="1.4" fill="currentColor"/><circle cx="17" cy="19" r="1.4" fill="currentColor"/>',
    bell: '<path d="M6.2 15.8h11.6l-1.4-2.2V10a4.4 4.4 0 1 0-8.8 0v3.6l-1.4 2.2z" fill="currentColor" fill-opacity="0.18"/><path d="M10.2 18.8a2 2 0 0 0 3.6 0"/>',
    play: '<path d="M7.5 5.4l11.2 6.6-11.2 6.6V5.4z" fill="currentColor" fill-opacity="0.24"/>',
    prev: '<path d="M16.5 5.4L5.3 12l11.2 6.6V5.4z" fill="currentColor" fill-opacity="0.24"/>',
    skip: '<path d="M5.5 5.8l8.8 6.2-8.8 6.2V5.8z" fill="currentColor" fill-opacity="0.22"/><path d="M18 5.8v12.4" stroke-width="2.2"/>',
    arrowRight: '<path d="M5 12h14M13.5 6.5L19 12l-5.5 5.5" stroke-width="2.1"/>',
    arrowLeft: '<path d="M19 12H5M10.5 6.5L5 12l5.5 5.5" stroke-width="2.1"/>',
    arrowsH: '<path d="M7.5 8.5L4 12l3.5 3.5M16.5 8.5L20 12l-3.5 3.5M4.5 12h15"/>',
    home: '<path d="M3.5 10.8L12 3.8l8.5 7V19a1.8 1.8 0 0 1-1.8 1.8H5.3A1.8 1.8 0 0 1 3.5 19v-8.2z" fill="currentColor" fill-opacity="0.16"/><path d="M9.5 20.8v-6.2h5v6.2"/>',
    globe: '<circle cx="12" cy="12" r="8.8" fill="currentColor" fill-opacity="0.14"/><path d="M3.4 12h17.2M12 3.2c2.5 2.4 3.8 5.5 3.8 8.8s-1.3 6.4-3.8 8.8c-2.5-2.4-3.8-5.5-3.8-8.8S9.5 5.6 12 3.2z"/>',
    image: '<rect x="3.5" y="4.5" width="17" height="15" rx="2.6" fill="currentColor" fill-opacity="0.14"/><circle cx="8.8" cy="9.2" r="1.6" fill="currentColor"/><path d="M4.2 17.5l5.2-5 3.6 3.4 2.8-2.6 4.2 4.2"/>',
    camera: '<path d="M4 8.2A2.2 2.2 0 0 1 6.2 6h2.2l1.4-2h4.4l1.4 2h2.2A2.2 2.2 0 0 1 20 8.2v9.4a2.2 2.2 0 0 1-2.2 2.2H6.2A2.2 2.2 0 0 1 4 17.6V8.2z" fill="currentColor" fill-opacity="0.16"/><circle cx="12" cy="12.8" r="3.2" fill="currentColor" fill-opacity="0.2"/>',
    key: '<circle cx="8.2" cy="14.5" r="4" fill="currentColor" fill-opacity="0.2"/><path d="M11.2 11.5L19.5 3.5M16.5 6.5l2.5 2.5M14 9l2 2"/>',
    mail: '<rect x="3.2" y="5.5" width="17.6" height="13" rx="2.5" fill="currentColor" fill-opacity="0.16"/><path d="M4.2 6.8l7.8 5.8 7.8-5.8"/>',
    link: '<path d="M10 13.8a4.2 4.2 0 0 0 6 .2l2.4-2.4a4.2 4.2 0 0 0-6-6l-1.4 1.4"/><path d="M14 10.2a4.2 4.2 0 0 0-6-.2L5.6 12.4a4.2 4.2 0 0 0 6 6l1.4-1.4"/>',
    radio: '<circle cx="12" cy="12" r="8.2" fill="currentColor" fill-opacity="0.14"/><circle cx="12" cy="12" r="3.6" fill="currentColor"/>',
    checkbox: '<rect x="4" y="4" width="16" height="16" rx="3.2" fill="currentColor" fill-opacity="0.18"/><path d="M8.2 12.2l2.6 2.6 5.2-5.4" stroke-width="2.2"/>',
    dotGreen: '<circle cx="12" cy="12" r="5.5" fill="#10b981" stroke="#34d399" stroke-width="2"/>',
    dotRed: '<circle cx="12" cy="12" r="5.5" fill="#ef4444" stroke="#f87171" stroke-width="2"/>',
    dotAmber: '<circle cx="12" cy="12" r="5.5" fill="#f59e0b" stroke="#fbbf24" stroke-width="2"/>',
    thumbUp: '<path d="M7 11v9H4.5a1.5 1.5 0 0 1-1.5-1.5v-6A1.5 1.5 0 0 1 4.5 11H7zm0 0l3.2-6.6a1.8 1.8 0 0 1 3.3.9V9.5h4.8a2 2 0 0 1 2 2.3l-1.1 6.4a2 2 0 0 1-2 1.8H7" fill="currentColor" fill-opacity="0.18"/>',
    heart: '<path d="M12 20.2S4 15.2 4 9.5A4.6 4.6 0 0 1 12 6.4a4.6 4.6 0 0 1 8 3.1c0 5.7-8 10.7-8 10.7z" fill="currentColor" fill-opacity="0.24"/>',
    party: '<path d="M4.5 19.5l4.2-11.2 7 7-11.2 4.2z" fill="currentColor" fill-opacity="0.22"/><path d="M14.2 5.2l1.2-1.8M18.8 9.8l1.8-1.2M17.5 5.8l2-2"/>',
    music: '<path d="M9.5 17.5V6.2l10-2v11.3"/><circle cx="7" cy="17.5" r="2.6" fill="currentColor" fill-opacity="0.22"/><circle cx="17" cy="15.5" r="2.6" fill="currentColor" fill-opacity="0.22"/>',
    cloud: '<path d="M7.2 18.8h10.2a4.2 4.2 0 0 0 .8-8.3A5.8 5.8 0 0 0 6.8 9.2a4.4 4.4 0 0 0 .4 9.6z" fill="currentColor" fill-opacity="0.18"/>',
    call: '<path d="M6.4 4.2h3.1l1.5 4-2 1.6a12 12 0 0 0 5.2 5.2l1.6-2 4 1.5v3.1a1.8 1.8 0 0 1-2 1.8C10.2 18.8 5.2 13.8 4.6 6.2a1.8 1.8 0 0 1 1.8-2z" fill="currentColor" fill-opacity="0.18"/>',
    bank: '<path d="M3.2 9.4L12 4.2l8.8 5.2H3.2z" fill="currentColor" fill-opacity="0.22"/><path d="M5.5 10v7.8M9.8 10v7.8M14.2 10v7.8M18.5 10v7.8"/><path d="M2.8 18.2h18.4v2.2H2.8z" fill="currentColor" fill-opacity="0.16"/>',
    receipt: '<path d="M6 3.5h12v17l-2-1.4-2 1.4-2-1.4-2 1.4-2-1.4-2 1.4v-17z" fill="currentColor" fill-opacity="0.16"/><path d="M9 8.2h6M9 11.8h6M9 15.2h3.8"/>',
    scroll: '<path d="M7.5 4.2h10.2a2.3 2.3 0 0 1 2.3 2.3v1.3h-3v9.7a2.5 2.5 0 0 1-2.5 2.5H6.5A2.5 2.5 0 0 1 4 17.5V6.7A2.5 2.5 0 0 1 6.5 4.2z" fill="currentColor" fill-opacity="0.16"/><path d="M8.5 9h5.2M8.5 12.4h5.2M8.5 15.8h3.4"/>',
    copy: '<rect x="8.5" y="8" width="11.5" height="12.5" rx="2.4" fill="currentColor" fill-opacity="0.18"/><path d="M5.5 15.5A2 2 0 0 1 4 13.6V5.5A2 2 0 0 1 6 3.5h7.6a2 2 0 0 1 1.9 1.5"/>',
    door: '<path d="M5.5 20.5V5.2A1.7 1.7 0 0 1 7.2 3.5h9.6a1.7 1.7 0 0 1 1.7 1.7v15.3" fill="currentColor" fill-opacity="0.16"/><path d="M3.5 20.5h17"/><circle cx="15" cy="12" r="1.1" fill="currentColor"/>',
    grip: '<circle cx="9" cy="6.5" r="1.35" fill="currentColor" stroke="none"/><circle cx="15" cy="6.5" r="1.35" fill="currentColor" stroke="none"/><circle cx="9" cy="12" r="1.35" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="1.35" fill="currentColor" stroke="none"/><circle cx="9" cy="17.5" r="1.35" fill="currentColor" stroke="none"/><circle cx="15" cy="17.5" r="1.35" fill="currentColor" stroke="none"/>',
    columnsPlus: '<rect x="3" y="4" width="10.5" height="16" rx="2.2" fill="currentColor" fill-opacity="0.16"/><path d="M8.2 4v16M3 9.5h10.5M3 14.8h10.5"/><path d="M18.2 9.2v5.6M15.4 12h5.6" stroke-width="2.1"/>',
    rowsPlus: '<rect x="4" y="3" width="16" height="10.5" rx="2.2" fill="currentColor" fill-opacity="0.16"/><path d="M4 8.2h16M9.5 3v10.5M14.5 3v10.5"/><path d="M12 15.6v5.4M9.3 18.3h5.4" stroke-width="2.1"/>',
    tableGrid: '<rect x="3.2" y="3.8" width="17.6" height="16.4" rx="2.8" fill="currentColor" fill-opacity="0.15"/><path d="M3.2 9.2h17.6M3.2 14.6h17.6M9.1 3.8v16.4M14.9 3.8v16.4"/>',
    filePlus: '<path d="M5.2 3.8h8.8L18.8 8.6v11.6a1.8 1.8 0 0 1-1.8 1.8H7a1.8 1.8 0 0 1-1.8-1.8V3.8z" fill="currentColor" fill-opacity="0.16"/><path d="M14 3.8v4.8h4.8M12 12v5.2M9.4 14.6h5.2"/>',
    excelDoc: '<rect x="4" y="3.2" width="16" height="17.6" rx="2.8" fill="currentColor" fill-opacity="0.18"/><path d="M11 3.2v17.6M11 8.8h9M11 13.8h9" stroke-opacity="0.7"/><path d="M6.4 9.5l2.8 5M9.2 9.5l-2.8 5" stroke-width="2.1"/>',

    // Bespoke Market, Packs, Boosters & VIP Cosmetics SVG Paths
    tag: '<path d="M3.8 11.2V5.4A1.6 1.6 0 0 1 5.4 3.8h5.8l8.8 8.8a1.8 1.8 0 0 1 0 2.5l-4.9 4.9a1.8 1.8 0 0 1-2.5 0l-8.8-8.8z" fill="currentColor" fill-opacity="0.18"/><circle cx="8.2" cy="8.2" r="1.4" fill="currentColor"/>',
    vault: '<rect x="3.5" y="4" width="17" height="16" rx="3" fill="currentColor" fill-opacity="0.16"/><circle cx="12" cy="12" r="4.2" fill="currentColor" fill-opacity="0.2"/><path d="M12 7.8v2.2M12 14v2.2M7.8 12H10M14 12h2.2"/><path d="M6.5 20v1.5M17.5 20v1.5"/>',
    auction: '<path d="M14.2 4.2l5.6 5.6-2.4 2.4-5.6-5.6 2.4-2.4z" fill="currentColor" fill-opacity="0.24"/><path d="M11.8 6.6L6.6 11.8l5.6 5.6 5.2-5.2" fill="currentColor" fill-opacity="0.14"/><path d="M9.4 14.6L4 20M3.5 20.5h7"/>',
    sword: '<path d="M19.5 4.5l-2.2 6.8-6.4 6.4-3.6-3.6 6.4-6.4 5.8-3.2z" fill="currentColor" fill-opacity="0.22"/><path d="M6.2 12.6l5.2 5.2M4.5 19.5l3.2-3.2M19.5 4.5L9.5 14.5"/>',
    dragon: '<path d="M5 17.5c1.2-4.8 4.4-8.8 9.2-10.5l-1.5-3 4.2 1.8 2.6-1.4-.6 3.5c1.1 1.4 1.4 3.4.5 5.1-1.3 2.6-4.4 3.3-7.4 3.2-1.9-.1-3.5.7-4.8 2.3H5z" fill="currentColor" fill-opacity="0.22"/><circle cx="15.2" cy="8.8" r="1" fill="currentColor"/><path d="M9.5 12.5c1.5-.8 3.2-.8 4.8-.2"/>',
    galaxy: '<circle cx="12" cy="12" r="3" fill="currentColor" fill-opacity="0.28"/><path d="M3.5 14.8c1.2 2.4 5.2 2.6 10.1.5s7.8-5.5 6.9-7.9c-.9-2.4-5-2.6-9.9-.5S2.6 12.4 3.5 14.8z"/><circle cx="6.2" cy="6.4" r="1" fill="currentColor"/><circle cx="18.2" cy="17.8" r="1" fill="currentColor"/>',
    ninja: '<circle cx="12" cy="12" r="8.2" fill="currentColor" fill-opacity="0.18"/><rect x="5.5" y="9.2" width="13" height="4.4" rx="2.2" fill="currentColor" fill-opacity="0.28"/><circle cx="9.2" cy="11.4" r="1.1" fill="currentColor"/><circle cx="14.8" cy="11.4" r="1.1" fill="currentColor"/><path d="M18.5 8.5l2.5-1.5M18.8 11l2.7.5"/>',
    pyramid: '<path d="M12 4L3.2 19.2h17.6L12 4z" fill="currentColor" fill-opacity="0.2"/><path d="M12 4v15.2M6.2 14h11.6M8.6 10h6.8"/>',
    wand: '<path d="M4.2 19.8L16.5 7.5l2.2 2.2-12.3 12.3-2.2-2.2z" fill="currentColor" fill-opacity="0.22"/><path d="M14.5 9.5l2.2 2.2M12 3.2v2.4M18.8 5.2l1.6-1.6M20.8 12h-2.4M7.2 6.8L5.6 5.2"/>',
    trident: '<path d="M12 4v16.5M6.2 6.5v3.2a5.8 5.8 0 0 0 11.6 0V6.5" fill="none"/><path d="M12 3.2l-2 3.2h4l-2-3.2zM6.2 5.2L4.8 7.8h2.8L6.2 5.2zM17.8 5.2l-1.4 2.6h2.8l-1.4-2.6z" fill="currentColor" fill-opacity="0.28"/>',
    blackhole: '<circle cx="12" cy="12" r="4.2" fill="currentColor" fill-opacity="0.32"/><path d="M3 12a9 9 0 0 1 14.5-7.1M21 12a9 9 0 0 1-14.5 7.1"/><ellipse cx="12" cy="12" rx="9.5" ry="3.4" transform="rotate(-22 12 12)"/>',
    cyborg: '<rect x="5" y="5" width="14" height="14" rx="4" fill="currentColor" fill-opacity="0.18"/><path d="M8.5 10.2h7M9 14.5h6M12 2.5V5M12 19v2.5M2.5 12H5M19 12h2.5"/><circle cx="9.6" cy="10.2" r="1.2" fill="currentColor"/><circle cx="14.4" cy="10.2" r="1.2" fill="currentColor"/>',
    phoenix: '<path d="M12 4.5c1.8 2 2.4 4.2 1.8 6.5 2.4-2.2 5-3.2 7.2-2.5-1.2 3.8-4 6.6-7.6 7.5L12 20.5l-1.4-4.5C7 15.1 4.2 12.3 3 8.5c2.2-.7 4.8.3 7.2 2.5-.6-2.3 0-4.5 1.8-6.5z" fill="currentColor" fill-opacity="0.24"/>',
    magnet: '<path d="M6 4.5v7a6 6 0 0 0 12 0v-7h-3.4v7a2.6 2.6 0 0 1-5.2 0v-7H6z" fill="currentColor" fill-opacity="0.2"/><path d="M6 8.5h3.4M14.6 8.5H18"/>',
    ghost: '<path d="M5.5 19.5V11a6.5 6.5 0 0 1 13 0v8.5l-2.2-1.8-2.1 1.8-2.2-1.8-2.2 1.8-2.1-1.8-2.2 1.8z" fill="currentColor" fill-opacity="0.2"/><circle cx="9.6" cy="10.6" r="1.1" fill="currentColor"/><circle cx="14.4" cy="10.6" r="1.1" fill="currentColor"/>',
    clover: '<circle cx="9.4" cy="8.8" r="3.4" fill="currentColor" fill-opacity="0.2"/><circle cx="14.6" cy="8.8" r="3.4" fill="currentColor" fill-opacity="0.2"/><circle cx="9.4" cy="13.8" r="3.4" fill="currentColor" fill-opacity="0.2"/><circle cx="14.6" cy="13.8" r="3.4" fill="currentColor" fill-opacity="0.2"/><path d="M12 15.5c0 2.5-.8 4.4-2.6 5.5"/>',
    crystal: '<path d="M12 3l6.8 6.2L12 21 5.2 9.2 12 3z" fill="currentColor" fill-opacity="0.22"/><path d="M12 3v18M5.2 9.2h13.6"/>',
    stop: '<rect x="5.5" y="5.5" width="13" height="13" rx="2.6" fill="currentColor" fill-opacity="0.28"/>',
    megaphone: '<path d="M4 10.5v3a1.5 1.5 0 0 0 1.5 1.5H8l8.5 4V5L8 9H5.5A1.5 1.5 0 0 0 4 10.5z" fill="currentColor" fill-opacity="0.2"/><path d="M8 15l1.2 4.5M19 9.5a3.5 3.5 0 0 1 0 5"/>',
    snowflake: '<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.5 5l2.5 2 2.5-2M9.5 19l2.5-2 2.5 2"/>',
    flask: '<path d="M9.5 3.5h5M10.5 3.5v5.2l-5 8.8A2 2 0 0 0 7.2 20.5h9.6a2 2 0 0 0 1.7-3l-5-8.8V3.5" fill="currentColor" fill-opacity="0.18"/><path d="M7.8 14.5h8.4"/>',
    sun: '<circle cx="12" cy="12" r="4.2" fill="currentColor" fill-opacity="0.24"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8"/>',
    burst: '<path d="M12 2.5l2.4 5.6 6-1.4-3.8 4.8 4.4 4.2-6-.8-.6 6.1-3.4-5-5.6 2.2 2.8-5.4-4.7-3.8 6-.4L12 2.5z" fill="currentColor" fill-opacity="0.24"/>'
  };

  function ethIcon(name, extraClass) {
    var path = ICONS[name] || ICONS.sparkles;
    return '<span class="eth-svg-ico' + (extraClass ? ' ' + extraClass : '') + '" aria-hidden="true">' + SVG_OPEN + path + SVG_CLOSE + '</span>';
  }

  // Strip raw Unicode emojis from UI labels (never used on intentional chat emoji messages)
  function ethStripEmojis(str) {
    if (!str) return '';
    return String(str)
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0E}\u{FE0F}\u{200D}]+/gu, '')
      .replace(/\s{2,}/g, ' ')
      .trim();
  }

  // Bespoke glowing vector artwork emblems for Market Packs, Boosters, Prizes, Cosmetics & Vault
  var PACK_ICON_MAP = {
    daily_pack: { icon: 'gift', accent: '#34d399', bg1: '#065f46', bg2: '#10b981' },
    lucky_prize_pack: { icon: 'gem', accent: '#fde047', bg1: '#92400e', bg2: '#f59e0b' },
    chat_emoji_pack: { icon: 'chat', accent: '#93c5fd', bg1: '#1e3a8a', bg2: '#3b82f6' },
    boys_avatar_pack: { icon: 'crown', accent: '#a5b4fc', bg1: '#312e81', bg2: '#6366f1' },
    girls_avatar_pack: { icon: 'sparkles', accent: '#f9a8d4', bg1: '#831843', bg2: '#ec4899' },
    mega_pack: { icon: 'galaxy', accent: '#e9d5ff', bg1: '#581c87', bg2: '#a855f7' },
    cyber_neon_pack: { icon: 'bolt', accent: '#67e8f9', bg1: '#083344', bg2: '#06b6d4' },
    mythic_dragon_pack: { icon: 'dragon', accent: '#fdba74', bg1: '#7f1d1d', bg2: '#ea580c' },
    galaxy_nebula_pack: { icon: 'galaxy', accent: '#c4b5fd', bg1: '#1e1b4b', bg2: '#7c3aed' },
    royal_crown_pack: { icon: 'crown', accent: '#fef08a', bg1: '#78350f', bg2: '#f59e0b' },
    shadow_ninja_pack: { icon: 'ninja', accent: '#cbd5e1', bg1: '#0f172a', bg2: '#475569' },
    ancient_pharaoh_pack: { icon: 'pyramid', accent: '#fde047', bg1: '#451a03', bg2: '#d97706' },
    magic_wizard_pack: { icon: 'wand', accent: '#d8b4fe', bg1: '#3b0764', bg2: '#9333ea' },
    steampunk_clock_pack: { icon: 'settings', accent: '#fcd34d', bg1: '#431407', bg2: '#c2410c' },
    atlantis_ocean_pack: { icon: 'trident', accent: '#67e8f9', bg1: '#164e63', bg2: '#0891b2' },
    cosmic_blackhole_pack: { icon: 'blackhole', accent: '#f0abfc', bg1: '#09090b', bg2: '#7e22ce' },
    samurai_honor_pack: { icon: 'sword', accent: '#fecaca', bg1: '#7f1d1d', bg2: '#dc2626' },
    cyberpunk_2099_pack: { icon: 'cyborg', accent: '#5eead4', bg1: '#042f2e', bg2: '#0d9488' },
    phoenix_fire_pack: { icon: 'phoenix', accent: '#fed7aa', bg1: '#7c2d12', bg2: '#f97316' },
    immortal_gods_pack: { icon: 'bolt', accent: '#fef08a', bg1: '#713f12', bg2: '#eab308' }
  };

  var BOOSTER_ICON_MAP = {
    '50_50': { icon: 'scissors', accent: '#7dd3fc', bg1: '#0c4a6e', bg2: '#0284c7' },
    time_freeze: { icon: 'snowflake', accent: '#5eead4', bg1: '#134e4a', bg2: '#0d9488' },
    shield: { icon: 'shield', accent: '#a5b4fc', bg1: '#312e81', bg2: '#4f46e5' },
    booster_2x: { icon: 'bolt', accent: '#fde047', bg1: '#78350f', bg2: '#d97706' },
    hint_master: { icon: 'bulb', accent: '#fef08a', bg1: '#854d0e', bg2: '#eab308' },
    second_chance: { icon: 'transfer', accent: '#bae6fd', bg1: '#075985', bg2: '#0ea5e9' },
    skip_pass: { icon: 'skip', accent: '#c7d2fe', bg1: '#3730a3', bg2: '#6366f1' },
    auto_solve: { icon: 'aiBot', accent: '#e9d5ff', bg1: '#581c87', bg2: '#9333ea' },
    streak_protector: { icon: 'shield', accent: '#93c5fd', bg1: '#1e3a8a', bg2: '#2563eb' },
    slow_motion: { icon: 'hourglass', accent: '#99f6e4', bg1: '#115e59', bg2: '#14b8a6' },
    time_bonus: { icon: 'timer', accent: '#6ee7b7', bg1: '#064e3b', bg2: '#10b981' },
    crit_strike: { icon: 'burst', accent: '#fda4af', bg1: '#881337', bg2: '#e11d48' },
    coin_magnet: { icon: 'magnet', accent: '#fdba74', bg1: '#7c2d12', bg2: '#ea580c' },
    ghost_shield: { icon: 'ghost', accent: '#cbd5e1', bg1: '#1e293b', bg2: '#475569' },
    xp_booster: { icon: 'rocket', accent: '#f0abfc', bg1: '#581c87', bg2: '#c026d3' },
    combo_fever: { icon: 'flame', accent: '#fca5a5', bg1: '#7f1d1d', bg2: '#dc2626' },
    mind_reader: { icon: 'crystal', accent: '#c7d2fe', bg1: '#312e81', bg2: '#4f46e5' },
    blessing_luck: { icon: 'clover', accent: '#86efac', bg1: '#14532d', bg2: '#16a34a' },
    diamond_boost: { icon: 'gem', accent: '#7dd3fc', bg1: '#0c4a6e', bg2: '#0284c7' }
  };

  function ethMarketArtwork(kind, idOrIcon, opts) {
    opts = opts || {};
    var size = Number(opts.size || 56);
    var cfg = null;
    if (kind === 'pack') {
      cfg = PACK_ICON_MAP[idOrIcon] || { icon: ICONS[idOrIcon] ? idOrIcon : 'gift', accent: '#fde047', bg1: '#1e293b', bg2: '#334155' };
    } else if (kind === 'booster') {
      cfg = BOOSTER_ICON_MAP[idOrIcon] || { icon: ICONS[idOrIcon] ? idOrIcon : 'bolt', accent: '#38bdf8', bg1: '#0f172a', bg2: '#0284c7' };
    } else if (kind === 'prize' || kind === 'gift') {
      var r = String(opts.rarity || 'Rare').toLowerCase();
      var pal = r === 'legendary' || r === 'mythic'
        ? { icon: 'crown', accent: '#fef08a', bg1: '#78350f', bg2: '#f59e0b' }
        : (r === 'epic'
          ? { icon: 'gem', accent: '#e9d5ff', bg1: '#4c1d95', bg2: '#9333ea' }
          : (r === 'rare'
            ? { icon: 'star', accent: '#93c5fd', bg1: '#1e3a8a', bg2: '#2563eb' }
            : { icon: 'gift', accent: '#6ee7b7', bg1: '#064e3b', bg2: '#10b981' }));
      var mapped = (idOrIcon && ICONS[idOrIcon]) ? idOrIcon : (EMOJI_MAP[idOrIcon] || pal.icon);
      cfg = { icon: mapped, accent: pal.accent, bg1: pal.bg1, bg2: pal.bg2 };
    } else {
      var icoKey = (idOrIcon && ICONS[idOrIcon]) ? idOrIcon : (EMOJI_MAP[idOrIcon] || 'sparkles');
      cfg = { icon: icoKey, accent: opts.accent || '#38bdf8', bg1: opts.bg1 || '#1e293b', bg2: opts.bg2 || '#0284c7' };
    }
    var path = ICONS[cfg.icon] || ICONS.sparkles;
    var rad = Math.round(size * 0.28);
    var icoSize = Math.round(size * 0.56);
    return '<span class="eth-market-svg-emblem" style="display:inline-flex;align-items:center;justify-content:center;width:' + size + 'px;height:' + size + 'px;border-radius:' + rad + 'px;background:radial-gradient(circle at 28% 22%, ' + cfg.bg2 + ' 0%, ' + cfg.bg1 + ' 100%);border:1.5px solid ' + cfg.accent + '66;box-shadow:0 8px 20px rgba(0,0,0,0.38), inset 0 1px 0 rgba(255,255,255,0.28);color:' + cfg.accent + ';flex-shrink:0;" aria-hidden="true">' +
      '<svg viewBox="0 0 24 24" width="' + icoSize + '" height="' + icoSize + '" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 2px 6px rgba(0,0,0,0.45));">' + path + '</svg>' +
    '</span>';
  }

  function ethTile(name, tone, size) {
    var path = ICONS[name] || ICONS.sparkles;
    var cls = 'eth-squircle-tile eth-tile-' + (tone || 'sky') + (size === 'lg' ? ' eth-tile-lg' : '');
    return '<span class="' + cls + '" aria-hidden="true">' + SVG_OPEN + path + SVG_CLOSE + '</span>';
  }

  function ethBookTile(levelTag, tone) {
    var path = '<path d="M4.2 4.8A2.2 2.2 0 0 1 6.4 2.6h11.6a1.6 1.6 0 0 1 1.6 1.6v15.6a1.6 1.6 0 0 1-1.6 1.6H6.4a2.2 2.2 0 0 1-2.2-2.2V4.8z" fill="currentColor" fill-opacity="0.22"/><path d="M8.2 2.6v18.8"/><path d="M11.4 8.2h5.2M11.4 12h3.6"/>';
    return '<span class="eth-squircle-tile eth-tile-lg eth-tile-' + (tone || 'sky') + ' eth-book-tile" aria-hidden="true">' +
      SVG_OPEN + path + SVG_CLOSE +
      '<span class="eth-book-tile-tag">' + levelTag + '</span>' +
    '</span>';
  }

  // Comprehensive Emoji -> Custom SVG Icon Map (covers ALL 95+ UI button stickers across Admin, Teacher & Student)
  var EMOJI_MAP = {
    '📑': 'spreadsheet',
    '📊': 'chartBar',
    '📈': 'chartUp',
    '📅': 'calendar',
    '📆': 'calendar',
    '💳': 'card',
    '👨‍🏫': 'teacher',
    '👩‍🏫': 'teacher',
    '🧑‍🏫': 'teacher',
    '🏆': 'trophy',
    '💻': 'laptop',
    '💬': 'chat',
    '⚡': 'bolt',
    '👑': 'crown',
    '💎': 'gem',
    '🤖': 'aiBot',
    '✨': 'sparkles',
    '💼': 'briefcase',
    '🎓': 'graduation',
    '🛡️': 'shield',
    '🛡': 'shield',
    '📚': 'books',
    '📖': 'bookOpen',
    '📗': 'book',
    '📘': 'book',
    '📙': 'book',
    '📕': 'book',
    '📓': 'book',
    '📝': 'note',
    '📄': 'note',
    '📋': 'clipboard',
    '🗂️': 'folder',
    '🗂': 'folder',
    '📁': 'folder',
    '📂': 'folder',
    '➕': 'plus',
    '✏️': 'edit',
    '✏': 'edit',
    '✍️': 'edit',
    '✍': 'edit',
    '🗑️': 'trash',
    '🗑': 'trash',
    '💾': 'save',
    '🔄': 'transfer',
    '🔁': 'transfer',
    '🔍': 'search',
    '🔎': 'search',
    '📥': 'download',
    '📤': 'upload',
    '🔒': 'lock',
    '🔓': 'unlock',
    '⚙️': 'settings',
    '⚙': 'settings',
    '👁️': 'eye',
    '👁': 'eye',
    '✅': 'check',
    '✔️': 'check',
    '✔': 'check',
    '❌': 'close',
    '⚠️': 'warning',
    '⚠': 'warning',
    '📲': 'sms',
    '📱': 'phone',
    '📞': 'call',
    '☎️': 'call',
    '🎨': 'palette',
    '🚀': 'rocket',
    '🎯': 'target',
    '⏱️': 'timer',
    '⏱': 'timer',
    '⏰': 'timer',
    '⏳': 'hourglass',
    '⌛': 'hourglass',
    '🎁': 'gift',
    '🏁': 'flag',
    '💸': 'money',
    '💵': 'money',
    '💰': 'coin',
    '🪙': 'coin',
    '👥': 'users',
    '👤': 'user',
    '🔊': 'speaker',
    '🔈': 'speaker',
    '🎧': 'headphones',
    '✂️': 'scissors',
    '✂': 'scissors',
    '📐': 'ruler',
    '💡': 'bulb',
    '🧠': 'brain',
    '📌': 'pin',
    '📍': 'pin',
    '🎲': 'dice',
    '🏫': 'school',
    '⭐': 'star',
    '🌟': 'star',
    '🔥': 'flame',
    '🏅': 'medal',
    '🥇': 'medal',
    '🛒': 'cart',
    '🛍️': 'cart',
    '🛍': 'cart',
    '🔔': 'bell',
    '▶': 'play',
    '▶️': 'play',
    '◀': 'prev',
    '◀️': 'prev',
    '⏭️': 'skip',
    '⏭': 'skip',
    '➡': 'arrowRight',
    '➡️': 'arrowRight',
    '⬅': 'arrowLeft',
    '⬅️': 'arrowLeft',
    '↔️': 'arrowsH',
    '↔': 'arrowsH',
    '🏠': 'home',
    '🌐': 'globe',
    '🖼️': 'image',
    '🖼': 'image',
    '📷': 'camera',
    '🔑': 'key',
    '✉️': 'mail',
    '✉': 'mail',
    '📧': 'mail',
    '🔗': 'link',
    '🔘': 'radio',
    '☑️': 'checkbox',
    '☑': 'checkbox',
    '🟢': 'dotGreen',
    '🔴': 'dotRed',
    '🟡': 'dotAmber',
    '👍': 'thumbUp',
    '❤️': 'heart',
    '❤': 'heart',
    '🎉': 'party',
    '🎵': 'music',
    '🎶': 'music',
    '☁️': 'cloud',
    '☁': 'cloud',
    '🏛️': 'bank',
    '🏛': 'bank',
    '🧾': 'receipt',
    '📜': 'scroll',
    '🚪': 'door',
    '🧹': 'trash',
    '❓': 'target',
    '⏭️': 'skip',
    '📆': 'calendar',
    '🗓️': 'calendar',
    '🗓': 'calendar',
    '🛠️': 'settings',
    '🛠': 'settings',
    '📣': 'megaphone',
    '💧': 'sparkles',
    '🏢': 'bank',
    '🏷️': 'tag',
    '🏷': 'tag',
    '🏴‍☠️': 'auction',
    '🎺': 'megaphone',
    '🐉': 'dragon',
    '🌌': 'galaxy',
    '🥷': 'ninja',
    '🧙‍♂️': 'wand',
    '🧙': 'wand',
    '🔱': 'trident',
    '⚔️': 'sword',
    '⚔': 'sword',
    '🦾': 'cyborg',
    '🦅': 'phoenix',
    '💥': 'burst',
    '🧲': 'magnet',
    '👻': 'ghost',
    '🔮': 'crystal',
    '🍀': 'clover',
    '❄️': 'snowflake',
    '❄': 'snowflake',
    '🧪': 'flask',
    '🌈': 'sparkles',
    '🌅': 'sun',
    '🟣': 'crystal',
    '⏹': 'stop',
    '⏹️': 'stop'
  };

  // Build single compiled regex sorted longest-first (so ZWJ & FE0F sequences match whole)
  var emojiKeys = Object.keys(EMOJI_MAP).sort(function (a, b) { return b.length - a.length; });
  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  var EMOJI_RE = new RegExp(emojiKeys.map(escRe).join('|'), 'g');

  // Target interactive UI controls, buttons, nav items, icon badges, section headings & status pills (never chat messages or inputs!)
  var UI_SELECTOR = [
    'button',
    'a.ap-btn',
    'a[href*=".apk"]',
    '.ap-item',
    '.ap-btn',
    '.neon-badge',
    '.eth-card-icon-box',
    '.eth-tab',
    '.wb-btn',
    '[role="button"]',
    'label[for="ethLuckyFileInputBottom"]',
    '.ap-plan small',
    '.ap-top',
    '.ap-sec h2',
    '#apView h1',
    '#apView h2',
    '#apView h3',
    '.eth-modal-icon-tile',
    '.ee-finance-wrap',
    '.ee-class-card',
    '.ea-teacher-groups-wrap',
    '.ea-journal-wrap',
    '.ap-card',
    '.eth-market-screen',
    '.eth-gift-modal-box',
    '.eth-pack-arena',
    '#ethBoosterDrawerModal',
    'label'
  ].join(',');

  var SKIP_TAGS = { INPUT: 1, TEXTAREA: 1, SELECT: 1, OPTION: 1, SCRIPT: 1, STYLE: 1, SVG: 1, CANVAS: 1, CODE: 1, PRE: 1 };

  function isInsideProtectedZone(el) {
    if (!el || el.nodeType !== 1) return true;
    if (el.closest('#luckysheet, .luckysheet, .chat-msg-text, .eth-chat-bubble, [contenteditable="true"], .eth-no-icon-upgrade, .eth-chat-emoji-preview')) {
      return true;
    }
    return false;
  }

  function upgradeTextNodesInElement(el) {
    if (!el || el.nodeType !== 1 || isInsideProtectedZone(el)) return;
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
    var textNodes = [];
    var n;
    while ((n = walker.nextNode())) {
      var p = n.parentNode;
      if (!p || SKIP_TAGS[p.nodeName] || (p.classList && p.classList.contains('eth-svg-ico'))) continue;
      if (n.nodeValue && EMOJI_RE.test(n.nodeValue)) {
        textNodes.push(n);
      }
      EMOJI_RE.lastIndex = 0;
    }
    for (var i = 0; i < textNodes.length; i++) {
      var tn = textNodes[i];
      var str = tn.nodeValue;
      EMOJI_RE.lastIndex = 0;
      var frag = document.createDocumentFragment();
      var lastIdx = 0;
      var m;
      while ((m = EMOJI_RE.exec(str)) !== null) {
        if (m.index > lastIdx) {
          frag.appendChild(document.createTextNode(str.slice(lastIdx, m.index)));
        }
        var iconKey = EMOJI_MAP[m[0]];
        if (iconKey && ICONS[iconKey]) {
          var span = document.createElement('span');
          span.className = 'eth-svg-ico';
          span.setAttribute('aria-hidden', 'true');
          span.innerHTML = SVG_OPEN + ICONS[iconKey] + SVG_CLOSE;
          frag.appendChild(span);
        } else {
          frag.appendChild(document.createTextNode(m[0]));
        }
        lastIdx = EMOJI_RE.lastIndex;
      }
      if (lastIdx < str.length) {
        frag.appendChild(document.createTextNode(str.slice(lastIdx)));
      }
      if (tn.parentNode) tn.parentNode.replaceChild(frag, tn);
    }
  }

  function upgradeRoot(root) {
    var target = root || document.body;
    if (!target || target.nodeType !== 1) return;
    if (target.matches && target.matches(UI_SELECTOR)) {
      upgradeTextNodesInElement(target);
    }
    var nodes = target.querySelectorAll ? target.querySelectorAll(UI_SELECTOR) : [];
    for (var i = 0; i < nodes.length; i++) {
      upgradeTextNodesInElement(nodes[i]);
    }
    // Also upgrade modal/header/card standalone icon squares (border-radius 8px..18px or large emoji badges)
    var divs = target.querySelectorAll ? target.querySelectorAll('div[style*="border-radius:10px"], div[style*="border-radius:12px"], div[style*="border-radius:13px"], div[style*="border-radius:14px"], div[style*="border-radius:16px"], span[style*="font-size:20px"], span[style*="font-size:22px"], span[style*="font-size:24px"], span[style*="font-size:26px"], div[style*="font-size:36px"], div[style*="font-size:42px"], div[style*="text-transform:uppercase"]') : [];
    for (var j = 0; j < divs.length; j++) {
      var d = divs[j];
      if (isInsideProtectedZone(d)) continue;
      if (d.textContent && d.textContent.trim().length > 0 && d.textContent.trim().length <= 42) {
        EMOJI_RE.lastIndex = 0;
        if (EMOJI_RE.test(d.textContent)) {
          upgradeTextNodesInElement(d);
        }
      }
    }
  }

  // Zero-flicker batched MutationObserver so dynamically rendered modals/tabs/tables upgrade immediately
  var pendingRoots = new Set();
  var rafScheduled = false;

  function flushUpgrades() {
    rafScheduled = false;
    pendingRoots.forEach(function (r) { upgradeRoot(r); });
    pendingRoots.clear();
  }

  function startObserver() {
    if (!document.body || window._ethIconObserverStarted) return;
    window._ethIconObserverStarted = true;
    upgradeRoot(document.body);

    var obs = new MutationObserver(function (mutations) {
      for (var i = 0; i < mutations.length; i++) {
        var mut = mutations[i];
        if (mut.type === 'childList') {
          for (var k = 0; k < mut.addedNodes.length; k++) {
            var an = mut.addedNodes[k];
            if (an.nodeType === 1 && !an.classList.contains('eth-svg-ico')) {
              pendingRoots.add(an);
            } else if (an.nodeType === 3 && mut.target && mut.target.nodeType === 1) {
              pendingRoots.add(mut.target);
            }
          }
        }
      }
      if (pendingRoots.size > 0 && !rafScheduled) {
        rafScheduled = true;
        requestAnimationFrame(flushUpgrades);
      }
    });

    obs.observe(document.body, { childList: true, subtree: true });
  }

  // Handcrafted Luminous ETHITH Olmos (Diamond) Premium Currency SVG
  var _diamUidSeq = 0;
  function ethDiamondSvg(size, extraClass) {
    var sz = Number(size || 20);
    var uid = 'ethD' + (++_diamUidSeq);
    return '<svg class="eth-diamond-svg' + (extraClass ? ' ' + extraClass : '') + '" width="' + sz + '" height="' + sz + '" viewBox="0 0 32 32" fill="none" style="display:inline-block;vertical-align:middle;flex-shrink:0;filter:drop-shadow(0 0 6px rgba(56,189,248,0.65));" aria-hidden="true">' +
      '<defs>' +
        '<linearGradient id="' + uid + 'a" x1="4" y1="3" x2="28" y2="29" gradientUnits="userSpaceOnUse">' +
          '<stop offset="0%" stop-color="#e0f2fe"/>' +
          '<stop offset="35%" stop-color="#38bdf8"/>' +
          '<stop offset="72%" stop-color="#6366f1"/>' +
          '<stop offset="100%" stop-color="#a855f7"/>' +
        '</linearGradient>' +
        '<linearGradient id="' + uid + 'b" x1="16" y1="4" x2="16" y2="29" gradientUnits="userSpaceOnUse">' +
          '<stop offset="0%" stop-color="#ffffff" stop-opacity="0.9"/>' +
          '<stop offset="50%" stop-color="#7dd3fc" stop-opacity="0.45"/>' +
          '<stop offset="100%" stop-color="#312e81" stop-opacity="0.7"/>' +
        '</linearGradient>' +
      '</defs>' +
      '<polygon points="9,4 23,4 29,12 16,29 3,12" fill="url(#' + uid + 'a)" stroke="#bae6fd" stroke-width="1.3" stroke-linejoin="round"/>' +
      '<polygon points="9,4 23,4 20,12 12,12" fill="#ffffff" fill-opacity="0.42"/>' +
      '<polygon points="12,12 20,12 16,29" fill="url(#' + uid + 'b)"/>' +
      '<path d="M3 12H29M9 4L12 12L16 29L20 12L23 4" stroke="#e0f2fe" stroke-width="0.9" stroke-opacity="0.75" stroke-linejoin="round"/>' +
      '<polygon points="24,5 25,7 27,8 25,9 24,11 23,9 21,8 23,7" fill="#ffffff"/>' +
    '</svg>';
  }

  // =========================================================================
  // PROCEDURAL MULTI-LAYER VECTOR GIFT ART ENGINE (21,500+ unique combinations)
  // Generates rich, glowing, collectible SVG artworks for all 1,125+ Gifts!
  // =========================================================================
  var GIFT_MOTIFS = {
    crown: '<path d="M5 17.5L6.5 8.5l4.2 3.8L14 6l3.3 6.3 4.2-3.8 1.5 9a1.4 1.4 0 0 1-1.4 1.6H6.4A1.4 1.4 0 0 1 5 17.5z" fill="currentColor" fill-opacity="0.32" stroke="currentColor" stroke-width="1.7"/><circle cx="14" cy="5.2" r="1.4" fill="#fff"/>',
    sword: '<path d="M21 5l-2.5 7.5-7 7-3.5-3.5 7-7L21 5z" fill="currentColor" fill-opacity="0.32" stroke="currentColor" stroke-width="1.7"/><path d="M7.5 13.5l7 7M5.5 22.5l4-4M21 5L10.5 15.5" stroke="currentColor" stroke-width="1.8"/>',
    dragon: '<path d="M6 20c1.4-5.5 5-9.8 10.5-11.5l-1.5-3.2 4.5 2 2.8-1.5-.7 4c1.2 1.6 1.5 3.8.5 5.6-1.5 2.8-4.8 3.6-8.2 3.5-2.2-.1-4 .8-5.4 2.5H6z" fill="currentColor" fill-opacity="0.34" stroke="currentColor" stroke-width="1.6"/><circle cx="17.5" cy="10.2" r="1.2" fill="#fff"/>',
    phoenix: '<path d="M14 5c2.2 2.4 2.8 5 2 7.6 2.8-2.5 5.8-3.5 8.2-2.8-1.5 4.4-4.6 7.5-8.6 8.5L14 23.5l-1.6-5.2C8.4 17.3 5.3 14.2 3.8 9.8c2.4-.7 5.4.3 8.2 2.8-.8-2.6-.2-5.2 2-7.6z" fill="currentColor" fill-opacity="0.36" stroke="currentColor" stroke-width="1.6"/>',
    crystal: '<path d="M14 3.5l7.5 7.2L14 24.5 6.5 10.7 14 3.5z" fill="currentColor" fill-opacity="0.32" stroke="currentColor" stroke-width="1.7"/><path d="M14 3.5v21M6.5 10.7h15" stroke="#fff" stroke-opacity="0.65" stroke-width="1.2"/>',
    trophy: '<path d="M8.5 5.5h11v6.2a5.5 5.5 0 0 1-11 0V5.5z" fill="currentColor" fill-opacity="0.34" stroke="currentColor" stroke-width="1.7"/><path d="M8.5 7.5H5.5a1.8 1.8 0 0 0-1.8 1.8v1A4.2 4.2 0 0 0 7.9 14.5h.8M19.5 7.5h3a1.8 1.8 0 0 1 1.8 1.8v1a4.2 4.2 0 0 1-4.2 4.2h-.8M14 17.2v4.8M9.5 22.5h9" stroke="currentColor" stroke-width="1.7"/>',
    ring: '<circle cx="14" cy="16" r="6.5" fill="none" stroke="currentColor" stroke-width="2.4"/><polygon points="14,5 18,9 14,12 10,9" fill="#fff" fill-opacity="0.85" stroke="currentColor" stroke-width="1.4"/>',
    watch: '<rect x="10.5" y="3.5" width="7" height="3.5" rx="1" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.5"/><rect x="10.5" y="21" width="7" height="3.5" rx="1" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.5"/><circle cx="14" cy="14" r="6.8" fill="currentColor" fill-opacity="0.26" stroke="currentColor" stroke-width="1.8"/><path d="M14 10.5V14l2.8 1.8" stroke="#fff" stroke-width="1.7"/>',
    car: '<path d="M4.5 16.5l2.2-5.2A2.5 2.5 0 0 1 9 9.8h10a2.5 2.5 0 0 1 2.3 1.5l2.2 5.2v3.5h-2.5v-1.5h-14v1.5H4.5v-3.5z" fill="currentColor" fill-opacity="0.34" stroke="currentColor" stroke-width="1.7"/><circle cx="8.5" cy="18.2" r="2.1" fill="#fff"/><circle cx="19.5" cy="18.2" r="2.1" fill="#fff"/><path d="M8 13.5h12" stroke="#fff" stroke-opacity="0.7" stroke-width="1.3"/>',
    rocket: '<path d="M16.5 4.8c3.2-.7 6-.2 6-.2s.5 2.8-.2 6c-1 4-4.4 7.2-8 8.6l-5.2-5.2c1.4-3.6 4.6-7 7.4-9.2z" fill="currentColor" fill-opacity="0.34" stroke="currentColor" stroke-width="1.7"/><circle cx="17" cy="10.8" r="1.6" fill="#fff"/><path d="M9.1 14L5.5 14.8 4 18.5l3.7-1.5.8-3.6M13.5 18.5l-.8 3.6-3.7 1.5 1.5-3.7 3.6-.8" stroke="currentColor" stroke-width="1.5"/>',
    potion: '<path d="M11 4.5h6M12 4.5v4.5l-5.2 8.8A2.8 2.8 0 0 0 9.2 22h9.6a2.8 2.8 0 0 0 2.4-4.2L16 9V4.5" fill="currentColor" fill-opacity="0.32" stroke="currentColor" stroke-width="1.7"/><path d="M8.4 16.5h11.2" stroke="#fff" stroke-opacity="0.75" stroke-width="1.4"/><circle cx="12.5" cy="18.5" r="1" fill="#fff"/><circle cx="16" cy="15" r="0.9" fill="#fff"/>',
    book: '<path d="M5.5 6.2A2.4 2.4 0 0 1 7.9 3.8h13a1.6 1.6 0 0 1 1.6 1.6v16.8a1.6 1.6 0 0 1-1.6 1.6h-13a2.4 2.4 0 0 1-2.4-2.4V6.2z" fill="currentColor" fill-opacity="0.3" stroke="currentColor" stroke-width="1.7"/><path d="M9.5 3.8v20M13 10h6M13 13.8h4.5" stroke="#fff" stroke-opacity="0.8" stroke-width="1.6"/>',
    shield: '<path d="M14 3.8l8.8 3.6v6.4c0 5.3-3.6 9.2-8.8 11-5.2-1.8-8.8-5.7-8.8-11V7.4L14 3.8z" fill="currentColor" fill-opacity="0.32" stroke="currentColor" stroke-width="1.7"/><path d="M14 8.5l2 3.8 4 .6-2.9 2.8.7 4-3.8-2-3.8 2 .7-4L8 12.9l4-.6 2-3.8z" fill="#fff" fill-opacity="0.75"/>',
    medal: '<circle cx="14" cy="16.5" r="6.2" fill="currentColor" fill-opacity="0.34" stroke="currentColor" stroke-width="1.8"/><path d="M9.5 4.2L12.2 10.6M18.5 4.2L15.8 10.6" stroke="currentColor" stroke-width="2"/><polygon points="14,12.8 15.1,15.2 17.6,15.5 15.8,17.2 16.3,19.7 14,18.5 11.7,19.7 12.2,17.2 10.4,15.5 12.9,15.2" fill="#fff"/>',
    trident: '<path d="M14 4.5v19M7.2 7.5v3.8a6.8 6.8 0 0 0 13.6 0V7.5" stroke="currentColor" stroke-width="1.9"/><path d="M14 3.5l-2.2 3.8h4.4L14 3.5zM7.2 6l-1.6 3h3.2L7.2 6zM20.8 6l-1.6 3h3.2L20.8 6z" fill="currentColor" fill-opacity="0.45" stroke="currentColor" stroke-width="1.3"/>',
    galaxy: '<circle cx="14" cy="14" r="3.6" fill="#fff" fill-opacity="0.85" stroke="currentColor" stroke-width="1.6"/><ellipse cx="14" cy="14" rx="10.5" ry="4" transform="rotate(-24 14 14)" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="7" cy="7.5" r="1.2" fill="#fff"/><circle cx="21" cy="20.5" r="1.2" fill="#fff"/>',
    music: '<path d="M11 20V7.2l11-2.2v12.8" stroke="currentColor" stroke-width="2"/><circle cx="8" cy="20" r="3" fill="currentColor" fill-opacity="0.36" stroke="currentColor" stroke-width="1.7"/><circle cx="19" cy="17.8" r="3" fill="currentColor" fill-opacity="0.36" stroke="currentColor" stroke-width="1.7"/>',
    key: '<circle cx="9.8" cy="16.5" r="4.6" fill="currentColor" fill-opacity="0.32" stroke="currentColor" stroke-width="1.8"/><path d="M13.2 13.2L22.5 4M19 7.5l3 3M16.2 10.2l2.4 2.4" stroke="currentColor" stroke-width="2"/>',
    gift: '<rect x="5" y="10" width="18" height="4.4" rx="1.2" fill="currentColor" fill-opacity="0.34" stroke="currentColor" stroke-width="1.6"/><path d="M6.6 14.4v8a1.6 1.6 0 0 0 1.6 1.6h11.6a1.6 1.6 0 0 0 1.6-1.6v-8M14 10v14" stroke="currentColor" stroke-width="1.7"/><path d="M14 10h-3.6a2.4 2.4 0 1 1 0-4.8C12.8 5.2 14 10 14 10zm0 0h3.6a2.4 2.4 0 1 0 0-4.8C15.2 5.2 14 10 14 10z" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.5"/>',
    helmet: '<path d="M6 15a8 8 0 0 1 16 0v5.5a2 2 0 0 1-2 2h-3l-1-3h-4l-1 3H8a2 2 0 0 1-2-2V15z" fill="currentColor" fill-opacity="0.34" stroke="currentColor" stroke-width="1.7"/><path d="M9.5 14h9M14 7v7" stroke="#fff" stroke-opacity="0.8" stroke-width="1.6"/>',
    wand: '<path d="M5 22.8L18.8 9l2.4 2.4L7.4 25.2 5 22.8z" fill="currentColor" fill-opacity="0.34" stroke="currentColor" stroke-width="1.6"/><path d="M14 3.5v3M21.5 6l2-2M24 13.5h-3M9 7.5L7 5.5" stroke="#fff" stroke-width="1.7"/>',
    star: '<polygon points="14,3.5 17.2,10.2 24.5,11.2 19.2,16.4 20.5,23.6 14,20.2 7.5,23.6 8.8,16.4 3.5,11.2 10.8,10.2" fill="currentColor" fill-opacity="0.36" stroke="currentColor" stroke-width="1.7"/>',
    cyborg: '<rect x="6" y="6" width="16" height="16" rx="4.5" fill="currentColor" fill-opacity="0.3" stroke="currentColor" stroke-width="1.7"/><path d="M9.5 12h9M10.5 16.8h7M14 3v3M14 22v3M3 14h3M22 14h3" stroke="currentColor" stroke-width="1.7"/><circle cx="11" cy="12" r="1.4" fill="#fff"/><circle cx="17" cy="12" r="1.4" fill="#fff"/>',
    flame: '<path d="M14.6 3.5c.5 4-3.3 6.2-3.3 9.6 0 1.6 1.2 2.8 2.8 2.8s3-1.3 2.8-3.3c2.6 1.8 4.2 4.5 4.2 7.2a7 7 0 1 1-14 0c0-4.4 3.1-7.2 5-10 1.1-1.6 1.9-3.7 2.5-6.3z" fill="currentColor" fill-opacity="0.38" stroke="currentColor" stroke-width="1.6"/>',
    hourglass: '<path d="M7.5 4.5h13M7.5 23.5h13M9 4.5v3.8c0 2.5 2.4 4.2 5 5.7-2.6 1.5-5 3.2-5 5.7v3.8M19 4.5v3.8c0 2.5-2.4 4.2-5 5.7 2.6 1.5 5 3.2 5 5.7v3.8" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.7"/>',
    pyramid: '<path d="M14 4.2L4 22.5h20L14 4.2z" fill="currentColor" fill-opacity="0.32" stroke="currentColor" stroke-width="1.7"/><path d="M14 4.2v18.3M7.5 16.2h13M10.2 11.4h7.6" stroke="#fff" stroke-opacity="0.65" stroke-width="1.3"/>',
    lantern: '<path d="M11 4.5h6M10 8.5h8l2 5.5-2 6h-8l-2-6 2-5.5zM10.5 23h7" fill="currentColor" fill-opacity="0.32" stroke="currentColor" stroke-width="1.7"/><circle cx="14" cy="14" r="2.2" fill="#fff"/>',
    bolt: '<path d="M15.8 3.2L5.8 15.4h7.4L11.7 24.8l11-13h-7.5l.6-8.6z" fill="currentColor" fill-opacity="0.38" stroke="currentColor" stroke-width="1.7"/>'
  };
  var GIFT_MOTIF_KEYS = Object.keys(GIFT_MOTIFS);

  var RARITY_PALETTES = {
    common: [
      { bg1: '#0f172a', bg2: '#334155', accent: '#94a3b8', glow: 'rgba(148,163,184,0.35)' },
      { bg1: '#064e3b', bg2: '#0f766e', accent: '#5eead4', glow: 'rgba(94,234,212,0.35)' },
      { bg1: '#1e293b', bg2: '#475569', accent: '#cbd5e1', glow: 'rgba(203,213,225,0.35)' },
      { bg1: '#14532d', bg2: '#15803d', accent: '#86efac', glow: 'rgba(134,239,172,0.35)' }
    ],
    rare: [
      { bg1: '#0c4a6e', bg2: '#0284c7', accent: '#7dd3fc', glow: 'rgba(56,189,248,0.48)' },
      { bg1: '#1e3a8a', bg2: '#2563eb', accent: '#93c5fd', glow: 'rgba(59,130,246,0.48)' },
      { bg1: '#164e63', bg2: '#0891b2', accent: '#67e8f9', glow: 'rgba(6,182,212,0.48)' },
      { bg1: '#312e81', bg2: '#4f46e5', accent: '#a5b4fc', glow: 'rgba(99,102,241,0.48)' }
    ],
    epic: [
      { bg1: '#3b0764', bg2: '#7e22ce', accent: '#e9d5ff', glow: 'rgba(168,85,247,0.58)' },
      { bg1: '#581c87', bg2: '#a855f7', accent: '#f5d0fe', glow: 'rgba(192,132,252,0.58)' },
      { bg1: '#831843', bg2: '#db2777', accent: '#fbcfe8', glow: 'rgba(236,72,153,0.58)' },
      { bg1: '#4c1d95', bg2: '#6d28d9', accent: '#ddd6fe', glow: 'rgba(139,92,246,0.58)' }
    ],
    legendary: [
      { bg1: '#78350f', bg2: '#f59e0b', accent: '#fef08a', glow: 'rgba(245,158,11,0.68)' },
      { bg1: '#7c2d12', bg2: '#ea580c', accent: '#fed7aa', glow: 'rgba(249,115,22,0.68)' },
      { bg1: '#7f1d1d', bg2: '#dc2626', accent: '#fecaca', glow: 'rgba(239,68,68,0.68)' },
      { bg1: '#713f12', bg2: '#eab308', accent: '#fef9c3', glow: 'rgba(250,204,21,0.68)' }
    ],
    mythic: [
      { bg1: '#09090b', bg2: '#be185d', accent: '#fde047', glow: 'rgba(244,63,94,0.8)' },
      { bg1: '#1e1b4b', bg2: '#06b6d4', accent: '#f0abfc', glow: 'rgba(192,132,252,0.85)' },
      { bg1: '#450a0a', bg2: '#f59e0b', accent: '#ffffff', glow: 'rgba(251,191,36,0.85)' },
      { bg1: '#022c22', bg2: '#6366f1', accent: '#67e8f9', glow: 'rgba(56,189,248,0.85)' }
    ]
  };

  function hashSeedStr(str) {
    var h = 2166136261;
    var s = String(str || 'ethith');
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0);
  }

  var _giftSvgSeq = 0;
  function ethGiftArtwork(item, size) {
    var sz = Number(size || 56);
    var obj = (item && typeof item === 'object') ? item : { name: String(item || 'Sovrin'), icon: String(item || 'gift'), rarity: 'Rare' };
    var rarityRaw = String(obj.rarity || 'Rare').toLowerCase();
    var rKey = RARITY_PALETTES[rarityRaw] ? rarityRaw : 'rare';
    var seed = hashSeedStr((obj.id || '') + '|' + (obj.name || '') + '|' + (obj.category || '') + '|' + (obj.icon || ''));
    var palArr = RARITY_PALETTES[rKey];
    var pal = palArr[seed % palArr.length];

    // Pick semantic motif from obj.artMotif or obj.icon or hash
    var motifKey = (obj.artMotif && GIFT_MOTIFS[obj.artMotif]) ? obj.artMotif
      : ((obj.icon && GIFT_MOTIFS[obj.icon]) ? obj.icon : GIFT_MOTIF_KEYS[(seed >>> 3) % GIFT_MOTIF_KEYS.length]);
    var motifPath = GIFT_MOTIFS[motifKey];

    var frameType = (seed >>> 7) % 6; // 6 distinct frame silhouettes
    var bgPattern = (seed >>> 11) % 4; // 4 background ornamentation layers
    var uid = 'eg' + (++_giftSvgSeq);

    var frameSvg = '';
    if (frameType === 0) {
      frameSvg = '<polygon points="28,3 50,15.5 50,40.5 28,53 6,40.5 6,15.5" fill="url(#' + uid + ')" stroke="' + pal.accent + '" stroke-width="2" stroke-opacity="0.85"/>';
    } else if (frameType === 1) {
      frameSvg = '<rect x="4" y="4" width="48" height="48" rx="14" fill="url(#' + uid + ')" stroke="' + pal.accent + '" stroke-width="2" stroke-opacity="0.85"/>';
    } else if (frameType === 2) {
      frameSvg = '<circle cx="28" cy="28" r="24" fill="url(#' + uid + ')" stroke="' + pal.accent + '" stroke-width="2" stroke-opacity="0.85"/>';
    } else if (frameType === 3) {
      frameSvg = '<path d="M28 3L51 11v17c0 13-9.5 21.5-23 25.5C14.5 49.5 5 41 5 28V11L28 3z" fill="url(#' + uid + ')" stroke="' + pal.accent + '" stroke-width="2" stroke-opacity="0.85"/>';
    } else if (frameType === 4) {
      frameSvg = '<polygon points="28,2 44,8 54,28 44,48 28,54 12,48 2,28 12,8" fill="url(#' + uid + ')" stroke="' + pal.accent + '" stroke-width="2" stroke-opacity="0.85"/>';
    } else {
      frameSvg = '<polygon points="28,2 53,28 28,54 3,28" fill="url(#' + uid + ')" stroke="' + pal.accent + '" stroke-width="2" stroke-opacity="0.85"/>';
    }

    var decoSvg = '';
    if (bgPattern === 0) {
      decoSvg = '<circle cx="28" cy="28" r="17" fill="none" stroke="' + pal.accent + '" stroke-opacity="0.24" stroke-dasharray="3 3"/>';
    } else if (bgPattern === 1) {
      decoSvg = '<path d="M28 6v44M6 28h44M12 12l32 32M44 12L12 44" stroke="' + pal.accent + '" stroke-opacity="0.14" stroke-width="1"/>';
    } else if (bgPattern === 2) {
      decoSvg = '<circle cx="15" cy="14" r="1.4" fill="#fff" fill-opacity="0.75"/><circle cx="42" cy="16" r="1.1" fill="#fff" fill-opacity="0.65"/><circle cx="40" cy="42" r="1.5" fill="#fff" fill-opacity="0.7"/><circle cx="14" cy="40" r="1" fill="#fff" fill-opacity="0.55"/>';
    } else {
      decoSvg = '<circle cx="28" cy="28" r="19.5" fill="none" stroke="#fff" stroke-opacity="0.18" stroke-width="1"/><circle cx="28" cy="28" r="14" fill="' + pal.accent + '" fill-opacity="0.12"/>';
    }

    var mythicAura = (rKey === 'mythic' || rKey === 'legendary')
      ? '<polygon points="44,8 45.3,11 48.5,12.2 45.3,13.4 44,16.5 42.7,13.4 39.5,12.2 42.7,11" fill="#ffffff"/>'
      : '';

    return '<span class="eth-gift-art-wrap eth-art-rarity-' + rKey + '" style="display:inline-flex;align-items:center;justify-content:center;width:' + sz + 'px;height:' + sz + 'px;flex-shrink:0;filter:drop-shadow(0 5px 12px ' + pal.glow + ');" aria-hidden="true">' +
      '<svg viewBox="0 0 56 56" width="' + sz + '" height="' + sz + '" fill="none">' +
        '<defs>' +
          '<radialGradient id="' + uid + '" cx="30%" cy="22%" r="82%">' +
            '<stop offset="0%" stop-color="' + pal.bg2 + '"/>' +
            '<stop offset="100%" stop-color="' + pal.bg1 + '"/>' +
          '</radialGradient>' +
        '</defs>' +
        frameSvg +
        decoSvg +
        '<g transform="translate(14 14)" style="color:' + pal.accent + ';" stroke-linecap="round" stroke-linejoin="round">' +
          motifPath +
        '</g>' +
        mythicAura +
      '</svg>' +
    '</span>';
  }

  window.ETHITH_ICONS = ICONS;
  window.ethIcon = ethIcon;
  window.ethTile = ethTile;
  window.ethBookTile = ethBookTile;
  window.ethMarketArtwork = ethMarketArtwork;
  window.ethStripEmojis = ethStripEmojis;
  window.ETHITH_DIAMOND_SVG = ethDiamondSvg;
  window.ETHITH_RENDER_GIFT_ART = ethGiftArtwork;
  window.ethGiftArtwork = ethGiftArtwork;
  window.ETHITH_UPGRADE_UI_ICONS = upgradeRoot;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startObserver);
  } else {
    startObserver();
  }
})();
