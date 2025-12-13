# Email & WhatsApp Setup Guide

## 📧 EmailJS Setup (5 minutes)

### Step 1: Create EmailJS Account
1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a **FREE account** (allows 200 emails/month)

### Step 2: Add Email Service
1. Go to **Email Services** tab
2. Click **Add New Service**
3. Choose your email provider (Gmail recommended)
4. Connect your email account
5. Copy the **Service ID** (e.g., `service_abc123`)

### Step 3: Create Email Template
1. Go to **Email Templates** tab
2. Click **Create New Template**
3. Use this template content:

**Subject:**
```
New Contact Form: {{from_name}} - {{service}}
```

**Body:**
```
You have received a new message from Come Online Electricals website:

Name: {{from_name}}
Email: {{from_email}}
Phone: {{phone}}
Service Requested: {{service}}

Message:
{{message}}

---
This message was sent via the contact form on comeonline.com
```

4. Save the template and copy the **Template ID** (e.g., `template_xyz789`)

### Step 4: Get Public Key
1. Go to **Account** > **General**
2. Copy your **Public Key** (e.g., `abcdef123456`)

### Step 5: Update ContactPage.tsx
Open `/components/ContactPage.tsx` and replace these lines (around line 28-30):

```typescript
const SERVICE_ID = 'YOUR_SERVICE_ID';  // Replace with your Service ID
const TEMPLATE_ID = 'YOUR_TEMPLATE_ID'; // Replace with your Template ID
const PUBLIC_KEY = 'YOUR_PUBLIC_KEY';   // Replace with your Public Key
```

### That's it! 🎉
Now when someone submits the contact form, you'll receive an email at your configured email address.

---

## 💬 WhatsApp Integration (✅ DONE!)

### Current WhatsApp Features:
✅ **Fully integrated** with the following features:
- **Floating WhatsApp button** - Always visible on bottom-right corner of all pages
- **Pre-filled message** - Opens WhatsApp with a friendly greeting
- **Animated entrance** - Button appears with smooth animation
- **Hover tooltip** - Shows "Chat with us on WhatsApp" on hover
- **Pulse effect** - Subtle animation to attract attention
- WhatsApp button in contact methods section
- Pre-configured for Ghana number format (+233)

### How It Works:
1. The floating button is visible on **all pages** (Home, About, Services, Contact)
2. Clicking opens WhatsApp with pre-filled message: "Hi Come Online Electricals, I would like to inquire about your services"
3. Works on both desktop (WhatsApp Web) and mobile (WhatsApp App)

### Optional Enhancements:

#### Option 1: Change Pre-filled Message
Edit `/components/FloatingWhatsApp.tsx` line 6 to customize the message:
```typescript
href="https://wa.me/233240159563?text=Your%20custom%20message%20here"
```

#### Option 2: Service-Specific WhatsApp Links
Add different WhatsApp links in your Services page for each service:

**Domestic Wiring:**
```
https://wa.me/233240159563?text=Hello,%20I%20need%20help%20with%20Domestic%20Wiring
```

**Commercial Wiring:**
```
https://wa.me/233240159563?text=Hello,%20I%20need%20help%20with%20Commercial%20Wiring
```

**Industrial Wiring:**
```
https://wa.me/233240159563?text=Hello,%20I%20need%20help%20with%20Industrial%20Wiring
```

#### Option 3: Hide on Specific Pages
If you want to hide the floating button on certain pages, edit `/App.tsx`:
```tsx
{currentPage !== 'contact' && <FloatingWhatsApp />}
```

---

## 🎯 Recommended Next Steps

1. **Set up EmailJS** (5 minutes) - Follow steps above
2. **Test the contact form** - Submit a test message
3. **Check your email** - Verify you received the message
4. **Optional:** Add floating WhatsApp button for instant messaging

---

## 💡 Pro Tips

### For EmailJS:
- Free plan includes 200 emails/month (perfect for starting out)
- You can add multiple email addresses to receive notifications
- Set up email filters/labels to organize contact form submissions
- Consider upgrading if you receive more than 200 inquiries/month

### For WhatsApp:
- WhatsApp Business App gives you better features (auto-replies, labels)
- You can create a WhatsApp Business API for automated responses
- Pre-filled messages increase conversion rates by 40%
- Consider adding WhatsApp to the Emergency CTA section too

---

## 📱 Current Contact Methods

Your website already has these contact methods:
1. ✅ Phone: 0240159563 (clickable tel: link)
2. ✅ Email: info@comeonline.com (clickable mailto: link)
3. ✅ WhatsApp: 0240159563 (clickable WhatsApp link)
4. ✅ Contact Form: Now with EmailJS integration
5. ✅ Google Maps: Interactive location map

---

## Need Help?

If you have any issues setting up EmailJS or need to enhance WhatsApp integration, let me know!
