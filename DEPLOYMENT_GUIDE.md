# Netcore Agentic Marketing - Deployment Guide

## Pre-Deployment Checklist

### 1. Content Preparation
- [ ] Add company logo and favicon
- [ ] Replace placeholder agent icons with actual graphics
- [ ] Add hero section background images/gradients
- [ ] Include customer logos (with permission)
- [ ] Add team photos for "About" section (if needed)
- [ ] Prepare case study images
- [ ] Optimize all images (WebP format recommended)

### 2. Configuration
- [ ] Update form submission endpoint in `js/form.js`
- [ ] Add Google Analytics tracking code
- [ ] Configure marketing automation tracking (if applicable)
- [ ] Set up error tracking (e.g., Sentry)
- [ ] Add chatbot widget (if required)
- [ ] Configure cookie consent banner

### 3. SEO Setup
- [ ] Add unique meta descriptions for all pages
- [ ] Create and upload favicon package
- [ ] Add Open Graph images for social sharing
- [ ] Create `robots.txt`
- [ ] Generate `sitemap.xml`
- [ ] Set up Google Search Console
- [ ] Add structured data (JSON-LD)

### 4. Performance Optimization
- [ ] Minify CSS and JavaScript
- [ ] Optimize and compress images
- [ ] Set up CDN for static assets
- [ ] Configure caching headers
- [ ] Enable Gzip/Brotli compression
- [ ] Test Core Web Vitals scores

### 5. Security
- [ ] Set up SSL certificate (HTTPS)
- [ ] Configure Content Security Policy headers
- [ ] Add CORS headers if needed
- [ ] Set up rate limiting for forms
- [ ] Enable CSRF protection on forms
- [ ] Review and sanitize all user inputs

---

## Hosting Options

### Option 1: Static Hosting (Recommended for MVP)

#### Netlify (Easy)
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Navigate to project
cd netcore-agentic-marketing

# Deploy
netlify deploy --prod
```

**Configuration** (`netlify.toml`):
```toml
[build]
  publish = "."

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-XSS-Protection = "1; mode=block"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"
```

---

#### Vercel (Fast)
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

**Configuration** (`vercel.json`):
```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        }
      ]
    }
  ]
}
```

---

#### AWS S3 + CloudFront (Scalable)
```bash
# Install AWS CLI
# Configure credentials: aws configure

# Create S3 bucket
aws s3 mb s3://netcore-agentic-marketing

# Upload files
aws s3 sync . s3://netcore-agentic-marketing --exclude ".git/*" --exclude "*.md"

# Enable static website hosting
aws s3 website s3://netcore-agentic-marketing --index-document index.html

# Set up CloudFront distribution for HTTPS and global CDN
```

---

### Option 2: Traditional Web Server

#### Nginx Configuration
```nginx
server {
    listen 80;
    server_name agenticmarketing.netcore.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name agenticmarketing.netcore.com;

    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;

    root /var/www/netcore-agentic-marketing;
    index index.html;

    # Enable Gzip
    gzip on;
    gzip_types text/css application/javascript application/json image/svg+xml;
    gzip_comp_level 6;

    # Cache static assets
    location ~* \.(css|js|jpg|jpeg|png|gif|ico|svg|woff|woff2)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Security headers
    add_header X-Frame-Options "DENY" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;

    # Handle SPA routing (if needed)
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

---

#### Apache Configuration (`.htaccess`)
```apache
# Enable Gzip
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/html text/css application/javascript
</IfModule>

# Browser caching
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType image/jpg "access plus 1 year"
    ExpiresByType image/jpeg "access plus 1 year"
    ExpiresByType image/png "access plus 1 year"
    ExpiresByType image/svg+xml "access plus 1 year"
    ExpiresByType text/css "access plus 1 month"
    ExpiresByType application/javascript "access plus 1 month"
</IfModule>

# Security headers
<IfModule mod_headers.c>
    Header set X-Frame-Options "DENY"
    Header set X-Content-Type-Options "nosniff"
    Header set X-XSS-Protection "1; mode=block"
</IfModule>

# Force HTTPS
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

---

## Form Integration

### Option 1: Netlify Forms (Easiest)
Update `pages/request-demo.html`:
```html
<form data-form="validate" id="demo-form" name="demo-request" method="POST" data-netlify="true">
  <!-- Add this hidden field -->
  <input type="hidden" name="form-name" value="demo-request">

  <!-- Rest of form fields -->
</form>
```

Netlify automatically handles form submissions and sends emails.

---

### Option 2: AWS API Gateway + Lambda
Update `js/form.js`:
```javascript
async submitForm(data) {
  const response = await fetch('https://your-api-gateway-url.amazonaws.com/submit-demo', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  });

  if (!response.ok) {
    throw new Error('Submission failed');
  }

  return response.json();
}
```

Lambda function (Node.js):
```javascript
const AWS = require('aws-sdk');
const ses = new AWS.SES();

exports.handler = async (event) => {
  const data = JSON.parse(event.body);

  // Validate and sanitize data

  // Send email via SES
  const params = {
    Source: 'noreply@netcore.com',
    Destination: {
      ToAddresses: ['sales@netcore.com']
    },
    Message: {
      Subject: {
        Data: `Demo Request from ${data.fullName}`
      },
      Body: {
        Text: {
          Data: JSON.stringify(data, null, 2)
        }
      }
    }
  };

  await ses.sendEmail(params).promise();

  return {
    statusCode: 200,
    headers: {
      'Access-Control-Allow-Origin': '*'
    },
    body: JSON.stringify({ success: true })
  };
};
```

---

### Option 3: Webhook to CRM (HubSpot, Salesforce)
Update `js/form.js`:
```javascript
async submitForm(data) {
  // HubSpot example
  const response = await fetch('https://api.hsforms.com/submissions/v3/integration/submit/YOUR_PORTAL_ID/YOUR_FORM_ID', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      fields: [
        { name: 'firstname', value: data.fullName.split(' ')[0] },
        { name: 'lastname', value: data.fullName.split(' ')[1] },
        { name: 'email', value: data.email },
        { name: 'company', value: data.company },
        { name: 'jobtitle', value: data.jobTitle },
        // Map other fields
      ]
    })
  });

  return response.json();
}
```

---

## Analytics Setup

### Google Analytics 4
Add to all HTML files before `</head>`:
```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Event Tracking
Add to `js/navigation.js`:
```javascript
// Track CTA clicks
document.querySelectorAll('.btn-primary').forEach(btn => {
  btn.addEventListener('click', () => {
    gtag('event', 'cta_click', {
      'cta_location': btn.closest('section').id || 'unknown',
      'cta_text': btn.textContent
    });
  });
});
```

---

## SEO Enhancements

### robots.txt
Create `/robots.txt`:
```
User-agent: *
Allow: /
Sitemap: https://agenticmarketing.netcore.com/sitemap.xml
```

### sitemap.xml
Create `/sitemap.xml`:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://agenticmarketing.netcore.com/</loc>
    <lastmod>2025-01-20</lastmod>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://agenticmarketing.netcore.com/agentic-marketing.html</loc>
    <lastmod>2025-01-20</lastmod>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://agenticmarketing.netcore.com/pages/shopping-agent.html</loc>
    <lastmod>2025-01-20</lastmod>
    <priority>0.8</priority>
  </url>
  <!-- Add all pages -->
</urlset>
```

### Structured Data (JSON-LD)
Add to homepage before `</head>`:
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Netcore Cloud",
  "url": "https://agenticmarketing.netcore.com",
  "logo": "https://agenticmarketing.netcore.com/images/logo.png",
  "description": "Agentic Marketing by Netcore - Autonomous AI agents that drive marketing outcomes",
  "sameAs": [
    "https://twitter.com/netcorecloud",
    "https://linkedin.com/company/netcore-cloud"
  ]
}
</script>
```

---

## Performance Optimization

### Image Optimization
```bash
# Install imagemin-cli
npm install -g imagemin-cli imagemin-webp

# Convert images to WebP
imagemin images/*.{jpg,png} --plugin=webp --out-dir=images/webp

# Update HTML to use WebP with fallback
<picture>
  <source srcset="images/webp/hero.webp" type="image/webp">
  <img src="images/hero.jpg" alt="Hero image" loading="lazy">
</picture>
```

### CSS/JS Minification
```bash
# Install minifiers
npm install -g csso-cli terser

# Minify CSS
csso css/global.css -o css/global.min.css
csso css/components.css -o css/components.min.css

# Minify JavaScript
terser js/navigation.js -o js/navigation.min.js -c -m
terser js/animations.js -o js/animations.min.js -c -m
terser js/form.js -o js/form.min.js -c -m

# Update HTML references to .min files
```

---

## Testing Checklist

### Functional Testing
- [ ] All navigation links work
- [ ] Mobile menu toggles correctly
- [ ] Forms validate properly
- [ ] Form submission works (test endpoint)
- [ ] Smooth scroll animations trigger
- [ ] All CTAs lead to correct pages
- [ ] External links open in new tab

### Cross-Browser Testing
- [ ] Chrome (desktop & mobile)
- [ ] Firefox (desktop & mobile)
- [ ] Safari (desktop & iOS)
- [ ] Edge (desktop)

### Performance Testing
- [ ] Google PageSpeed Insights (>90 score)
- [ ] GTmetrix analysis
- [ ] WebPageTest.org
- [ ] Core Web Vitals check

### Accessibility Testing
- [ ] WAVE browser extension
- [ ] axe DevTools
- [ ] Keyboard navigation
- [ ] Screen reader testing (NVDA/JAWS)
- [ ] Color contrast validation

### Security Testing
- [ ] SSL Labs test (A+ rating)
- [ ] Security headers check (securityheaders.com)
- [ ] CSRF protection on forms
- [ ] XSS vulnerability scan

---

## Post-Deployment

### Monitor
- Google Analytics traffic
- Form submission rate
- Page load times (New Relic, Datadog)
- Error logs
- Search console errors

### Optimize
- Review heatmaps (Hotjar, Crazy Egg)
- A/B test CTAs
- Analyze user flow drop-offs
- Refine content based on engagement

### Iterate
- Add blog content monthly
- Publish case studies quarterly
- Update agent pages with new features
- Refresh homepage messaging based on feedback

---

## Maintenance Schedule

### Weekly
- Review form submissions
- Check analytics for anomalies
- Monitor uptime (Pingdom, UptimeRobot)

### Monthly
- Update content/blog
- Review and update meta descriptions
- Check for broken links
- Audit Core Web Vitals

### Quarterly
- Security updates (dependencies)
- SEO audit and keyword review
- User feedback collection
- Competitive analysis

### Annually
- Design refresh evaluation
- Content strategy review
- Technology stack assessment
- Full accessibility audit

---

## Rollback Plan

### If Issues Occur
1. Revert to previous version via hosting provider
2. Notify stakeholders
3. Identify root cause
4. Test fix in staging environment
5. Redeploy with fix

### Version Control
```bash
# Initialize git (if not already)
git init
git add .
git commit -m "Initial production deployment"
git tag -a v1.0.0 -m "Launch version"

# For updates
git add .
git commit -m "Update: [description]"
git tag -a v1.0.1 -m "Hotfix: [description]"
git push origin main --tags
```

---

## Support Contacts

### Technical Issues
- **Hosting**: [Hosting provider support]
- **Forms**: [Form service provider]
- **Analytics**: Google Analytics support

### Content Updates
- **Marketing Team**: [Email/Slack]
- **Design Assets**: [Design team contact]

---

## Quick Deployment Commands

### Netlify
```bash
netlify deploy --prod
```

### Vercel
```bash
vercel --prod
```

### AWS S3
```bash
aws s3 sync . s3://your-bucket --delete --exclude ".git/*"
aws cloudfront create-invalidation --distribution-id YOUR_ID --paths "/*"
```

---

**Website is production-ready!** Follow this guide for smooth deployment and ongoing maintenance.
