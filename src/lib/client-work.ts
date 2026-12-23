import optima1 from "@/assets/optima1.jpeg";
import optima2 from "@/assets/optima2.jpeg";
import optima3 from "@/assets/optima3.jpeg";
import optima4 from "@/assets/optima4.jpeg";
import simply1 from "@/assets/simply1.jpeg";
import simply2 from "@/assets/simply2.jpeg";
import simply3 from "@/assets/simply3.jpeg";
import simply4 from "@/assets/simply4.png";
import cpuboss1 from "@/assets/cpuboss1.jpeg";
import cpuboss2 from "@/assets/cpuboss2.jpeg";
import cpuboss3 from "@/assets/cpuboss3.jpeg";
import cpuboss4 from "@/assets/cpuboss4.jpeg";
import vas1 from "@/assets/vas1.png";
import vas2 from "@/assets/vas2.png";
import vas3 from "@/assets/vas3.png";
import vas4 from "@/assets/vas4.png";

export type ClientProject = {
  name: string;
  summary: string;
  href?: string;
  images: string[];
};

export const clientProjects: ClientProject[] = [
  {
    name: "Laboratory website",
    summary: "A clear, professional presence for a diagnostic laboratory.",
    images: [optima3, optima1, optima2, optima4],
  },
  {
    name: "Business website",
    summary: "Designed to showcase services and drive enquiries.",
    images: [simply2, simply1, simply3, simply4],
  },
  {
    name: "Phone repair website",
    summary: "A straightforward site that makes services easy to find and trust.",
    images: [cpuboss4, cpuboss1, cpuboss2, cpuboss3],
  },
  {
    name: "Gold investment website",
    summary: "A polished web presence for a gold investment business.",
    images: [vas1, vas2, vas3, vas4],
  },
];
