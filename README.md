# Moni's Bindora Booking 🌼

A shared meal-slot booking app for Moni's bindora celebrations.

## How to Deploy (No Local Setup Needed)

### Step 1: Create GitHub Repo

1. Go to https://github.com/new
2. Name it: `monis-bindora-booking`
3. Choose Public or Private
4. Click **Create repository**

### Step 2: Upload Files via GitHub Web

1. You'll see an empty repo with a button **"uploading an existing file"** (or just drag-drop area)
2. Download the `moni-bindora-booking` folder from the zip
3. Unzip it
4. Drag all the files from inside that folder onto the GitHub upload area:
   - `index.html`
   - `netlify.toml`
   - `package.json`
   - `.gitignore`
   - `netlify/functions/bookings.mjs`
5. Click **Commit changes**

Done uploading to GitHub.

### Step 3: Deploy to Netlify

1. Go to https://app.netlify.com (logged in with GitHub)
2. Click **Add new site** → **Import an existing project**
3. Click **Deploy with GitHub**
4. Select `monis-bindora-booking` repo
5. Click **Deploy**
6. Wait ~1 minute

You'll get a URL like `https://monis-bindora-abc123.netlify.app`

### Step 4: Share

Share that URL with friends. Everyone can book slots and see live updates.

---

## To Reset Bookings

Netlify dashboard → your site → **Blobs** tab → `bindora` store → delete the `bookings` key.
