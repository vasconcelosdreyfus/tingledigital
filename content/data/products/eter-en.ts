import { eter } from "./eter";
import type { ProductPageData } from "@/types/product";

export const eterEn: ProductPageData = {
  ...eter,
  heroEyebrow: "Eter · Private messenger",
  heroTitle: "Conversations nobody else can hear.",
  heroSubtitle:
    "A private messenger available on the App Store and Google Play. End-to-end encryption with the Signal Protocol, username-only sign-up (no phone, no e-mail), disappearing messages and encrypted calls.",
  heroCtaLabel: "Download on the App Store",
  problemEyebrow: "The problem",
  problemTitle: "Free messengers sell you.",
  problemBody:
    "WhatsApp collects metadata, Telegram is not end-to-end encrypted by default, and “free” always comes with an invisible cost. Eter was built for people who are not willing to pay with their own privacy.",
  problemStat: { value: "0", label: "phone numbers or e-mails requested at sign-up: just a username" },
  solutionEyebrow: "What changes",
  solutionTitle: "Absolute privacy. No compromise on the experience.",
  features: [
    {
      title: "End-to-end encryption",
      description:
        "Audited Signal Protocol. Keys are generated on the device and stored in a hardware enclave when available.",
      iconName: "lock",
    },
    {
      title: "No metadata retained",
      description:
        "Who talks to whom, when and for how long: none of it becomes a history on the server.",
      iconName: "shield",
    },
    {
      title: "As familiar as WhatsApp",
      description:
        "Navigation, bubbles, contacts: a surface you already know. Zero learning curve.",
      iconName: "messageSquare",
    },
    {
      title: "Quiet attention to detail",
      description:
        "Polished micro-interactions and generous spacing. The difference between “it works” and “it delights” is in the details.",
      iconName: "sparkles",
    },
    {
      title: "Ephemeral by design",
      description:
        "Messages expire automatically. The server discards its copy seconds after delivery.",
      iconName: "circuit",
    },
    {
      title: "Resistant by construction",
      description:
        "When we hand over data under a court order, we hand over what we technically have: very little. By design.",
      iconName: "shield",
    },
  ],
  demoEyebrow: "How it protects you",
  demoTitle: "Three layers of defense, from the device to the destination.",
  demoSteps: [
    {
      title: "On the device",
      description:
        "Keys are generated locally and stored in a hardware enclave. Optional biometric lock.",
    },
    {
      title: "In transit",
      description:
        "Messages and calls are encrypted before they leave the device. The server only relays them and cannot read the content.",
    },
    {
      title: "At the destination",
      description:
        "Decrypted only on the device of the person you chose, validated by a key pair. You decide who enters your circle.",
    },
  ],
  finalCtaTitle: "Ready to talk in peace?",
  finalCtaBody:
    "Available now on the App Store and Google Play. Download it, choose a username and start talking.",
};
