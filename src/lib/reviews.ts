export type Review = {
  name: string;
  title: string;
  review: string;
  rating: number;
  avatarImageId: string;
};

export const reviews: Review[] = [
  {
    name: "Tunde Adebayo",
    title: "Incredible Service!",
    review: "The E-World team installed a full solar solution for my home. The process was seamless and professional. My power bills have never been lower!",
    rating: 5,
    avatarImageId: "review-avatar-1",
  },
  {
    name: "Chioma Nwosu",
    title: "Highly Recommended",
    review: "I had them set up CCTV cameras around my shop. The quality is excellent and the technicians were very knowledgeable. I feel much safer now.",
    rating: 5,
    avatarImageId: "review-avatar-2",
  },
  {
    name: "Femi Johnson",
    title: "Smart Home Experts",
    review: "My home is now fully automated thanks to E-World Synergy. From lighting to climate control, everything works perfectly from my phone. It's like living in the future.",
    rating: 4,
    avatarImageId: "review-avatar-3",
  },
];
