// Import markdown files
import infoData from "../pages/posts/info.md?raw";
import announcementData from "../pages/posts/announcement.md?raw";
import openingHourtData from "../pages/posts/openingHours.md?raw";
import contactData from "../pages/posts/contact.md?raw";
import socialMediaData from "../pages/posts/socialMedia.md?raw";

// Function to extract frontmatter
function parseMarkdown(data) {
  const frontmatter = data.match(/^---\s*([\s\S]*?)\s*---/)?.[1];

  return Object.fromEntries(
    (frontmatter ?? "")
      .split("\n")
      .filter(Boolean)
      .map((line) => {
        const [key, ...value] = line.split(":");

        return [
          key.trim(),
          value
            .join(":")
            .trim()
            .replace(/^["']|["']$/g, ""),
        ];
      }),
  );
}

// Parse markdown files
const info = parseMarkdown(infoData);
const announcement = parseMarkdown(announcementData);
const openingHour = parseMarkdown(openingHourtData);
const contact = parseMarkdown(contactData);
const socialMedia = parseMarkdown(socialMediaData);

// Export
export default info;
export { announcement };
export { openingHour };
export { contact };
export { socialMedia };
