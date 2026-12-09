# CRYSTL Group Website

A responsive, static website for CRYSTL Group. It is ready for deployment to Vercel or Netlify.

## Files
- `index.html` — website structure and supplied copy
- `styles.css` — responsive styling and typography
- `script.js` — mobile navigation, artist enquiry pre-selection and website enquiry submission
- `assets/` — all website photographs and artwork

## Deploy
1. Extract this ZIP.
2. Upload the contents of the `crystl-group-website` folder to a GitHub repository. `index.html` must remain at the repository root.
3. Import that repository into Vercel.
4. Use the default settings for a static site; no build command or output directory is required.
5. After deployment, test the navigation, artist biographies, QR code and enquiry form on desktop and mobile.

## Asset filenames
All image files are in `assets/` and use the agreed names:
- `crystl-logo-footer.png` (extracted white logo for the footer)
- `stage-hero.jpg`
- `moeketsi-pius-kebise.jpg`
- `litshepe-lr.jpg`
- `tiger-e-rolo.jpg`
- `quality-music-emdee-selver-duo.jpg`
- `shashie.jpg`
- `leo-rush.jpg`
- `vexy-lee.jpg`
- `crystl-group-qr.png` (the newly supplied QR artwork)

The hero image is the supplied pearl-white spotlight artwork and is used without redesign. The logo image is a crop from that supplied artwork; its original blue and green colours have been preserved. The filename follows the requested asset naming sheet.

The Quality Music and Emdee Selver combined image is used for one shared duo entry. The two individual portraits are not used as separate roster entries.

## Notes before launch
- The enquiry form submits through FormSubmit to piuskebise.md@crystlgroup.com. Before launch, the recipient must complete FormSubmit's one-time email activation when the first test enquiry arrives. After activation, visitors can use Send Inquiry without opening their own email application.
- Social media links were not added because official account URLs were not supplied.
- Confirm the supplied artist streaming figures and award details before publication, as platform figures can change.
- Add Google Analytics 4 only after the CRYSTL Group GA4 measurement ID is available. No tracking ID has been invented or embedded.
\n\n## Logo and footer placement\nThe landing-page hero artwork retains its own supplied logo; the navigation uses the CRYSTL GROUP wordmark as text. The extracted white logo appears only at a moderate size in the footer, beside the First Take and ●●●UNINTERRUPTED website-credit link. The footer follows the Contact section and contains navigation, contact details, copyright and the website credit.\n

QR animation assets: `assets/crystl-group-qr-clean.png` is the original QR artwork with its centre mark separated; `assets/crystl-qr-logo.png` is the transparent centre logo layer. The static contact QR and animated hero QR use the same original destination. The QR was regenerated with error correction level H, retaining the existing qrfy redirect destination. The hero animation is CSS-only and respects reduced-motion settings.
