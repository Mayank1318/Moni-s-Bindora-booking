# Moni's Bindora Booking 🌼

A shared meal-slot booking app for Moni's bindora celebrations with admin approval.

## Features

- 📅 Book breakfast, lunch, or dinner slots (June 17 - July 2)
- 🔒 Booked names are hidden from public view
- ✅ Admin approval workflow (bookings start as "Pending")
- 📥 Download all bookings as CSV (with passcode)
- ❌ Cancel your booking by entering your name
- 👨‍💼 Admin panel to approve/cancel bookings

## Hardcoded Credentials

These are set in the HTML file:

- **Download Passcode:** `moni123`
- **Admin Password:** `admin123`

To change them, edit `index.html` and find this section at the top of the `<script>`:

```javascript
const DOWNLOAD_PASSCODE = "moni123";
const ADMIN_PASSWORD = "admin123";
```

Replace with your own passwords.

---

## How to Deploy (No Local Setup)

### Step 1: Create GitHub Repo

1. Go to https://github.com/new
2. Name it: `monis-bindora-booking`
3. Choose Public or Private
4. Click **Create repository**

### Step 2: Upload Files via GitHub Web

1. Unzip the folder
2. Drag all files into the GitHub upload area:
   - `index.html`
   - `netlify.toml`
   - `package.json`
   - `.gitignore`
   - `netlify/functions/bookings.mjs`
3. Click **Commit changes**

### Step 3: Deploy to Netlify

1. Go to https://app.netlify.com (logged in with GitHub)
2. Click **Add new site** → **Import an existing project**
3. **Deploy with GitHub** → select `monis-bindora-booking`
4. Click **Deploy**
5. Wait ~1 minute. You're live!

---

## User Flow

**Booking:**
- User clicks an available slot
- Enters their name
- Booking shows as "Pending approval"
- Their name is **NOT** visible to others

**Cancelling:**
- User clicks "Cancel My Booking"
- Enters their name
- Booking is cancelled

**Downloading:**
- Click "Download Bookings"
- Enter download passcode (`moni123`)
- CSV file with all names downloads

**Admin:**
- Click "Admin"
- Enter admin password (`admin123`)
- See all bookings with status
- Approve (pending → approved) or cancel any booking

---

## Reset All Bookings

Netlify dashboard → your site → **Blobs** tab → `bindora` store → delete the `bookings` key.
