IT ENTERPRISE NEPAL WEBSITE
===========================

Files:
- index.html       Main responsive website
- styles.css       Design and mobile layout
- script.js        Mobile menu, year and enquiry email action
- favicon.svg      Browser tab icon

BEFORE PUBLISHING
1. Open script.js and replace YOUR_EMAIL@example.com with your real business email.
2. Check the business location and service descriptions in index.html.
3. Test the contact form. It opens the visitor's email application; it does not store or send messages on a server.
4. Do not publish placeholder contact details.

FREE HOSTING WITH CLOUDFLARE PAGES (STATIC WEBSITE)
1. Create a Cloudflare account at https://dash.cloudflare.com/sign-up
2. Create a GitHub account at https://github.com if you do not already have one.
3. Create a new GitHub repository, e.g. itenepal-website.
4. Upload all four website files to the repository root.
5. In Cloudflare, open Workers & Pages > Create application > Pages > Connect to Git.
6. Select the repository. For a plain HTML site, use no build command and set the build output directory to / (or the repository root as shown by Cloudflare).
7. Deploy. Cloudflare will provide a free *.pages.dev address.
8. You can connect itenepal.com later after registering the domain: Pages project > Custom domains > Set up a domain. Follow Cloudflare's DNS instructions.

DOMAIN NOTE
A custom .com domain normally has an annual registration fee. Hosting can be free, but the domain itself is generally not free. Check the current registrar price and renewal price before buying.

This is a static starter website. The enquiry form uses mailto and therefore requires the visitor to have an email app configured. A server-backed form, online booking, admin panel, or customer database would require an additional service.
