# Enjoy Inn Chinese Restaurant – Website

## 💭 About the Project

This website was developed specifically for **Enjoy Inn Chinese Restaurant** to provide the restaurant with an online presence where customers can find information about the restaurant, browse the menu, view announcements, and get in contact.

The website is designed to be easy to maintain, with a content management system (CMS) that allows authorised users to update website information without requiring any coding experience.

The goal is to make ongoing website management accessible to the restaurant owner and future staff, without needing a developer for everyday content changes.

## ⛲ Features

- **Restaurant Information:** Displays the restaurant's details, location, contact information, and other important information.
- **Menu:** Presents the restaurant's menu in an accessible format.
- **Announcements and Blog:** Allows new announcements, updates, and posts to be published.
- **Contact Information:** Provides customers with ways to contact and locate the restaurant.
- **Content Management:** Allows authorised users to update website content through a user-friendly CMS interface, without directly editing the website's code.
- **Responsive Design:** Designed to work across desktop, tablet, and mobile devices.

## 👔 Content Management

The website uses [Pages CMS](https://pagescms.org/) to make content updates easier for people without programming experience.

Through the CMS interface, authorised users can manage the website's supported content, such as:

- Restaurant information
- Menu items and descriptions
- Contact details
- Announcements and blog posts
- Other configured website content

Changes made through the CMS are saved to the website's content files and can be published through the connected deployment workflow.

**Important:** Routine content updates should be made through the CMS rather than directly editing the source code. Changes to the website's design, functionality, or structure may still require coding experience.

## 🤓 Technologies Used

| Technology   | Purpose                         |
| ------------ | ------------------------------- |
| Astro        | Website framework               |
| Tailwind CSS | Website styling                 |
| JavaScript   | Interactive functionality       |
| Pages CMS    | Content management              |
| GitHub       | Source code and version control |

## ⚒️ Website Maintenance

Everyday content updates can be managed through Pages CMS.

For technical changes, such as modifying the layout, styling, navigation, or functionality, the website's source code will need to be updated.

The website is built using Astro and Tailwind CSS, so familiarity with these technologies is recommended for future development.

## 🏗️ Project Structure

- `src/pages/` – Website pages and routes.
- `src/components/` – Reusable website components.
- `src/layouts/` – Shared website layouts.
- `src/posts/` – Blog and announcement content (if applicable).
- `public/` – Static assets such as images, fonts, and generated CSS.
- `tailwind/` – Tailwind CSS configuration.
- `astro.config.mjs` – Astro configuration.
- `package.json` – Project dependencies and scripts.

## 🔨 Running the Project Locally

To run the website locally, install the project dependencies:

```bash
npm install
```

Start the development environment:

```bash
npm run dev
```

To generate a production build:

```bash
npm run build
```

The generated website will be available in the `dist/` directory.

## ⛳️ Important Notes for Future Maintainers

- Keep the existing project structure intact.
- Use Pages CMS for supported content changes.
- Avoid manually editing generated files inside `dist/`.
- Test changes before publishing them.
- Keep the GitHub repository and CMS connection accessible to the people responsible for maintaining the website.

## 🥳 Website Domain

www.enjoy-inn.com.au

---

**Developed for Enjoy Inn Chinese Restaurant.**

The website is intended to remain easy to manage and maintain, allowing the restaurant to keep its online information up to date without relying on someone with programming experience for everyday changes.

<!--

Reverting Commit changes
git log --oneline
git revert <#######>

Prettier Set-up for ".astro"
https://docs.astro.build/en/editor-setup/

 -->
