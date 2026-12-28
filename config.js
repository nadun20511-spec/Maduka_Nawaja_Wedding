// Owner settings. Guests cannot choose or upload music or photos.
window.INVITATION_CONFIG = {
 rsvpEmail: 'nawajamihikelum07@gmail.com',
 siteUrl: 'https://kavish-senali-invite-sample.hopefullemur1.chatgpt.site/',
 // Google Apps Script web app URL for RSVP replies (see RSVP-SHEET-SETUP.txt). Empty = email.
 // Old sheet script (disabled): https://script.google.com/macros/s/AKfycbx4Z-AR4WMEaezzbeOj-9rffqdB7FY2455BGsXS5It6SSHnY8nwvsMOAEigued-fs99PA/exec
 sheetUrl: '',
 // Passcode for the Guest Manager.
 adminPasscode: 'Nadun@104',
   gallery: [
  { src: 'photos/photo-1.jpg' },
  { src: 'photos/photo-2.jpg' },
  { src: 'photos/photo-3.jpg' },
  { src: 'photos/photo-4.jpg' },
  { src: 'photos/photo-5.jpg' },
  ],
 // ONE shared song. Add music/song.mp3, then change src to 'music/song.mp3'.
music: { src: 'music/song.mp3', title: 'Our wedding song' }
};
