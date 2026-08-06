# Power Volta COD Funnel

## Start locally

1. Copy `.env.example` to `.env.local` and add your credentials.
2. Run `npm install`, then `npm run dev`.
3. Open `http://localhost:3000`, add an order, and check your sheet and both inboxes.

## Google Sheets setup

Create a Google Sheet and add this exact header row in **Sheet 1** (or use your configured tab name):

`Order ID | Date & Time | Customer Name | Phone Number | Email Address | Exact Location | Product Name | Quantity | Price Per Piece | Total Price | Payment Method | Order Status | Notes`

Copy the Sheet ID from the URL between `/d/` and `/edit` into `GOOGLE_SHEET_ID`. Create a Google Cloud service account, enable the Google Sheets API, then share the spreadsheet with `GOOGLE_SERVICE_ACCOUNT_EMAIL` as an Editor. Put the private key in `GOOGLE_PRIVATE_KEY`, replacing line breaks with `\n` when adding it to Vercel.

For status controls, select the **Order Status** column in Sheets, choose **Data → Data validation → Dropdown**, and add: `New Order`, `Order Confirmed`, `Order Ongoing`, `Delivered`, and `Cancelled`. Create a filter from the header row to filter orders by status.

## Email setup

Use a Gmail App Password (not your regular Gmail password): enable two-factor authentication, create an App Password, and place it in `SMTP_PASS`. Set `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=587`, and set `SMTP_USER` to the Gmail account. `EMAIL_FROM` should use the authenticated sender email.

## Deployment

Push the project to GitHub, import it in Vercel, add every value from `.env.example` in **Project Settings → Environment Variables**, then deploy. Set `NEXT_PUBLIC_SITE_URL` and `FRONTEND_URL` to the production URL. Submit a small test order after deployment; success means the API returns success, a new Sheet row appears, and both emails arrive.
