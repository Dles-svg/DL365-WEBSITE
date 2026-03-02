# Domain Setup Guide for www.dles365.co

This guide will help you set up the custom domain www.dles365.co for your DaylightES365 application.

## Prerequisites

1. Register the domain `dles365.co` with a domain registrar
2. Have access to your DNS settings
3. Deployed application on a hosting platform

## DNS Configuration

### Option 1: Netlify Hosting

If hosting on Netlify:

1. Go to your Netlify site settings
2. Navigate to "Domain management"
3. Click "Add custom domain"
4. Enter `www.dles365.co`
5. Add the following DNS records at your registrar:

```
Type: CNAME
Name: www
Value: [your-site-name].netlify.app
```

For the apex domain (dles365.co):
```
Type: A
Name: @
Value: 75.2.60.5
```

### Option 2: Vercel Hosting

If hosting on Vercel:

1. Go to your Vercel project settings
2. Navigate to "Domains"
3. Add `www.dles365.co`
4. Add the following DNS record:

```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

### Option 3: Custom Server

Point your DNS to your server's IP address:

```
Type: A
Name: www
Value: [Your Server IP]
```

## SSL Certificate

Most hosting providers (Netlify, Vercel, etc.) automatically provision SSL certificates for custom domains. If self-hosting, use:

- Let's Encrypt (free)
- Cloudflare (free tier includes SSL)
- Your hosting provider's SSL service

## Environment Variables

No changes needed to environment variables. The application will work with any domain.

## Desktop App Downloads

The desktop applications (Gamer and Miner apps) should be uploaded to:

```
https://www.dles365.co/downloads/
```

Required files:
- DaylightES365-Gamer-Setup.exe (Windows)
- DaylightES365-Gamer.dmg (macOS)
- DaylightES365-Gamer.AppImage (Linux)
- DaylightES365-Miner-Setup.exe (Windows)
- DaylightES365-Miner.dmg (macOS)
- DaylightES365-Miner.AppImage (Linux)

Build these files using:
```bash
npm run electron:build:all
```

Then upload the built installers from `dist-electron/gamer/` and `dist-electron/miner/` to your hosting provider's downloads folder.

## Verification

After DNS propagation (can take 24-48 hours):

1. Visit https://www.dles365.co
2. Verify SSL certificate is active (lock icon in browser)
3. Test all features:
   - User registration/login
   - Streaming functionality
   - Marketplace
   - Wallet operations
   - Desktop app downloads at /downloads

## Troubleshooting

### DNS Not Resolving
- Wait 24-48 hours for DNS propagation
- Use `nslookup www.dles365.co` to check DNS status
- Verify DNS records are correct at your registrar

### SSL Certificate Issues
- Ensure HTTPS redirect is enabled on your host
- Check that SSL certificate has been provisioned
- Wait a few minutes after adding domain for certificate generation

### Application Not Loading
- Clear browser cache
- Check that the build deployed successfully
- Verify redirect rules are working (check _redirects file)

### Desktop App Downloads Not Working
- Ensure files are uploaded to the correct location
- Check file permissions on hosting provider
- Verify download links are publicly accessible

## Support

For hosting-specific issues, consult your hosting provider's documentation:
- Netlify: https://docs.netlify.com/domains-https/custom-domains/
- Vercel: https://vercel.com/docs/concepts/projects/domains
- AWS: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/
