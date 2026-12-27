import { useEffect } from "react";

const SITE_URL = "https://www.tasksetu.com";

export default function usePageMeta({ title, description, canonicalPath }) {
  useEffect(() => {
    const prevTitle = document.title;
    if (title) {
      document.title = title;
    }

    let descMeta = document.querySelector('meta[name="description"]');
    const createdDesc = !descMeta && Boolean(description);
    const prevDesc = descMeta?.getAttribute("content");
    if (description) {
      if (!descMeta) {
        descMeta = document.createElement("meta");
        descMeta.setAttribute("name", "description");
        document.head.appendChild(descMeta);
      }
      descMeta.setAttribute("content", description);
    }

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    const createdCanonical = !canonicalLink && Boolean(canonicalPath);
    const prevCanonical = canonicalLink?.getAttribute("href");
    if (canonicalPath) {
      if (!canonicalLink) {
        canonicalLink = document.createElement("link");
        canonicalLink.setAttribute("rel", "canonical");
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute("href", `${SITE_URL}${canonicalPath}`);
    }

    return () => {
      document.title = prevTitle;
      if (descMeta) {
        if (createdDesc) {
          descMeta.remove();
        } else if (prevDesc !== null && prevDesc !== undefined) {
          descMeta.setAttribute("content", prevDesc);
        }
      }
      if (canonicalLink) {
        if (createdCanonical) {
          canonicalLink.remove();
        } else if (prevCanonical) {
          canonicalLink.setAttribute("href", prevCanonical);
        }
      }
    };
  }, [title, description, canonicalPath]);
}
