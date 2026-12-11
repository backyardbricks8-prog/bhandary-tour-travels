# Malkeet Tour & Travel

Next.js App Router website for **Malkeet Tour & Travel**, offering luxury chauffeur services (Toyota Innova Crysta, Executive Sedans, Tempo Travellers), Delhi local & airport transfers, outstation road trips, and domestic/international holiday planning.

## Environment Variables

Configure these variables in `.env.local` (or Vercel / deployment environment settings) without committing secrets:

- `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`: Google Maps JavaScript API key for the interactive office map.
- `NEXT_PUBLIC_BUSINESS_PHONE`: Verified business phone number (enables prominent click-to-call buttons).
- `NEXT_PUBLIC_WHATSAPP_NUMBER`: Verified WhatsApp number with country code (e.g. `9198XXXXXXXX`) for direct WhatsApp booking enquiries.
- `NEXT_PUBLIC_BUSINESS_EMAIL`: Verified business email address.
- `NEXT_PUBLIC_INSTAGRAM_URL`: Official Instagram profile URL.
- `GOOGLE_APPS_SCRIPT_URL`: Server-only Google Apps Script Web App URL for syncing submitted bookings and travel enquiries to Google Sheets.

## Google Sheets Integration (Apps Script)

Create a Google Sheet with columns:
`Submitted At | Type | Full Name | Phone | Destination | Travel Date | Travellers | Message | Source`

Deploy a Google Apps Script Web App (`Execute as: Me`, `Who has access: Anyone`) using:

```javascript
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);
  sheet.appendRow([
    data.submittedAt || new Date().toISOString(),
    data.type || 'enquiry',
    data.fullName || '',
    data.phone || '',
    data.destination || '',
    data.travelDate || '',
    data.travellers || '',
    data.message || '',
    data.source || ''
  ]);
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

Set the deployed Web App URL as `GOOGLE_APPS_SCRIPT_URL`.
