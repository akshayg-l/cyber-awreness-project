# Google reCAPTCHA Setup Guide

## How to Get Your reCAPTCHA Keys

### Step 1: Go to Google reCAPTCHA
Open your browser and visit:
```
https://www.google.com/recaptcha/admin
```

### Step 2: Register a New Site
1. Click the **"+"** button or **"Create"** to register a new site
2. You'll see a form with these fields:

**Label** (required)
- Enter a name for your project, e.g., "Cyber Awareness Platform"

**reCAPTCHA Type** (required)
- Select **"reCAPTCHA v2"**
- Then select **"I'm not a robot" checkbox**

**Domains** (required)
- Add your domain(s):
  - For local testing: `localhost`
  - For production: your actual domain like `example.com`

### Step 3: Accept Terms
- Check the box accepting the Terms of Service

### Step 4: Submit
- Click **"Submit"** button

### Step 5: Get Your Keys
After submitting, you'll see a page with:

```
Site key: 6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI  ← Use this in HTML
Secret key: 6LeIxAcTAAAAAGG-vFI1TnRWx77lJeeh5HQJbbI3  ← Use this in .env
```

**IMPORTANT:** The keys shown above are Google's TEST keys and will work on localhost only!

### For Production:
Use the keys you generated from the Google reCAPTCHA admin page.

---

## How to Use the Keys

### 1. Site Key (Frontend - HTML files)
Add this to your HTML files, replacing the placeholder:

```html
<!-- login.html, signup.html, otp-login.html, otp-signup.html -->
<div class="g-recaptcha" data-sitekey="YOUR_SITE_KEY_HERE"></div>
```

### 2. Secret Key (Backend - .env file)
Create a `.env` file in your project root:

```
RECAPTCHA_SECRET_KEY=YOUR_SECRET_KEY_HERE
```

---

## Testing on Localhost

For testing on localhost only, you can use Google's test keys:

**Site Key (test):**
```
6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI
```

**Secret Key (test):**
```
6LeIxAcTAAAAAGG-vFI1TnRWx77lJeeh5HQJbbI3
```

These test keys will always pass verification but only work on `localhost` or `127.0.0.1`.

---

## Troubleshooting

### "Invalid site key" Error
This means:
1. You're using a fake/placeholder key
2. The domain doesn't match what's registered

**Solution:** Get real keys from https://www.google.com/recaptcha/admin

### CAPTCHA Not Showing
- Make sure the reCAPTCHA script is loaded: `<script src="https://www.google.com/recaptcha/api.js"></script>`
- Check browser console for JavaScript errors

### "CAPTCHA verification failed" on Backend
- Make sure `RECAPTCHA_SECRET_KEY` is set in your `.env` file
- Restart the server after adding the key

