SARH AL BINAA - Static website recreation

FILES
- index.html: all website content and sections
- style.css: responsive layout and styling
- script.js: mobile menu, portfolio controls and enquiry form
- README.txt: setup and deployment notes

RUN LOCALLY
Open index.html in a browser, or use the VS Code Live Server extension.

BEFORE PUBLISHING
1. Confirm the business owner approves reuse of all text, photos, branding and project descriptions.
2. Replace REPLACE-WITH-BUSINESS-EMAIL in script.js with the company's real enquiry email.
3. Check the Wix-hosted image URLs. The original Wix media links are used where they were discoverable; a few portfolio images are temporary illustrative images and should be replaced with the owner's original images for a closer match.
4. Test every page section and the enquiry form on mobile and desktop.

RENDER
Create a Render Static Site connected to the GitHub repository.
- Build command: leave blank
- Publish directory: .
Then add sarhalbinaa.ae and www.sarhalbinaa.ae under Render > Custom Domains. Copy the DNS records Render displays into Tasjeel's DNS management. Do not delete existing DNS records until you have checked whether they are used for email or other services.

IMPORTANT
This is a close manual recreation based on the publicly visible page content, not an exported Wix source-code copy. Wix's proprietary page builder layout, exact fonts, animations and all original assets may not be fully recoverable from the public page.
