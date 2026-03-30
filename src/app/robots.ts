import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",       // তোমার ব্যাকএন্ড এপিআই সেকশন গুগলকে দেখানোর দরকার নেই
          "/admin/",     // যদি ভবিষ্যতে অ্যাডমিন প্যানেল বানাও
          "/*?*",        // সার্চ কুয়েরি বা ফিল্টার করা ইউআরএল ইনডেক্স হওয়া আটকাবে (Duplicate Content SEO এর জন্য ভালো)
        ],
      },
      {
        userAgent: "GPTBot", // AI বটগুলোকে চাইলে আটকাতে পারো (ঐচ্ছিক)
        disallow: "/",
      }
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL.replace(/^https?:\/\//, ""),
  };
}