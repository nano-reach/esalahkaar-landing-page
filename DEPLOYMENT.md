# eSalahKaar Landing Page - Deployment Guide

## ✅ Deployment Status

**Status:** Successfully Deployed to Vercel  
**Project Name:** esalahkaar-landing-page  
**Team:** eSalahKaar (team_v5PJT1AIioG5Lmbat6F6sjGr)

### Live URLs
- **Vercel Production:** https://esalahkaar-landing-page-3hbppvrax.vercel.app
- **Vercel Alias:** https://esalahkaar-landing-page.vercel.app
- **Custom Domain (pending DNS):** https://esalahkaar.com
- **WWW Subdomain (pending DNS):** https://www.esalahkaar.com

---

## 🌐 DNS Configuration Required

Your custom domain `esalahkaar.com` has been added to Vercel, but you need to configure DNS records in GoDaddy.

### Option A: Using A Records (Recommended)

Go to your GoDaddy DNS management and add/update these records:

#### 1. Root Domain (esalahkaar.com)
```
Type: A
Name: @ (or leave blank for root domain)
Value: 76.76.21.21
TTL: 600 (or default)
```

#### 2. WWW Subdomain (www.esalahkaar.com)
```
Type: A
Name: www
Value: 76.76.21.21
TTL: 600 (or default)
```

### Option B: Using Vercel Nameservers (Alternative)

If you want Vercel to manage all DNS for this domain, change your nameservers in GoDaddy to:

```
ns1.vercel-dns.com
ns2.vercel-dns.com
```

**Current GoDaddy Nameservers (detected):**
- ns37.domaincontrol.com
- ns38.domaincontrol.com

---

## 📋 Step-by-Step GoDaddy DNS Configuration

### Using A Records (Recommended - Easier)

1. **Log in to GoDaddy**
   - Go to https://dcc.godaddy.com/
   - Navigate to "My Products" → "Domains"

2. **Access DNS Settings**
   - Click on your domain `esalahkaar.com`
   - Click "DNS" or "Manage DNS"

3. **Add/Update A Records**
   
   **For Root Domain:**
   - Look for existing A record with name "@" or blank
   - If exists, click "Edit" and change value to `76.76.21.21`
   - If not exists, click "Add" → Select "A" → Name: "@" → Value: `76.76.21.21`
   
   **For WWW Subdomain:**
   - Look for existing A record with name "www"
   - If exists, click "Edit" and change value to `76.76.21.21`
   - If not exists, click "Add" → Select "A" → Name: "www" → Value: `76.76.21.21`

4. **Save Changes**
   - Click "Save" or "Save All Records"
   - DNS propagation can take 5 minutes to 48 hours (usually 10-30 minutes)

5. **Verify Configuration**
   - After 10-15 minutes, visit https://esalahkaar.com
   - You should see your website
   - Vercel will automatically provision SSL certificate

---

## 🔒 SSL Certificate

Vercel will automatically provision a free SSL certificate from Let's Encrypt once DNS is configured correctly. This usually happens within 5-10 minutes after DNS propagation.

---

## 🚀 Future Deployments

### Automatic Deployments (Git Integration)

To enable automatic deployments on every push:

1. Push your code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. Connect GitHub to Vercel:
   - Go to https://vercel.com/e-salahkaar/esalahkaar-landing-page/settings/git
   - Connect your GitHub repository
   - Every push to `main` branch will trigger automatic deployment

### Manual Deployments

To manually deploy updates:

```bash
# From project directory
vercel deploy --prod
```

---

## 📊 Project Information

- **Project ID:** prj_OMvzxCfqpompLijbnZreSWDRrJQr
- **Organization ID:** team_Nva9VbDxFFmGYrOym0vtkpJo
- **Framework:** Next.js 14
- **Build Command:** `npm run build`
- **Output Directory:** `.next`

---

## ✅ Verification Checklist

After DNS configuration:

- [ ] Visit https://esalahkaar.com - should load the website
- [ ] Visit https://www.esalahkaar.com - should load the website
- [ ] Check SSL certificate (padlock icon in browser)
- [ ] Test all pages (about, contact, terms, privacy, etc.)
- [ ] Test mobile responsiveness
- [ ] Check browser console for errors

---

## 🆘 Troubleshooting

### Domain not loading after 24 hours
- Verify A records are correct in GoDaddy
- Check DNS propagation: https://www.whatsmydns.net/#A/esalahkaar.com
- Contact GoDaddy support if DNS not propagating

### SSL Certificate Error
- Wait 10-15 minutes after DNS propagation
- Vercel auto-provisions SSL - no action needed
- If persists after 1 hour, contact Vercel support

### Website shows old content
- Clear browser cache (Ctrl+Shift+R or Cmd+Shift+R)
- Check if deployment was successful in Vercel dashboard

---

## 📞 Support

- **Vercel Dashboard:** https://vercel.com/e-salahkaar/esalahkaar-landing-page
- **Vercel Support:** https://vercel.com/support
- **GoDaddy Support:** https://www.godaddy.com/help

---

**Last Updated:** April 9, 2026  
**Deployed By:** Windsurf AI Assistant
