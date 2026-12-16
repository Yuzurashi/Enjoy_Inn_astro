// Reading markdown and converting to readable text

import data from "../pages/posts/details.md?raw";

const frontmatter = data.match(/^---\s*([\s\S]*?)\s*---/)?.[1];

const info = Object.fromEntries(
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

export default info;
