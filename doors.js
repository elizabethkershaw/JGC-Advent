// Display order is fixed, left to right, top to bottom. Edit shared gift copy here.
const gifts = {
  coffee: {
    name: "Coffee & Sweet Treat",
    description: "Your next cafe work sesh is on me. Enjoy a £10 cafe treat!",
    claim: "Screenshot this page and be the first to post it in our #🎄ㆍChristmas channel to claim your gift - you will get a DM from Elizabeth with next steps!"
  },
  giftCard: {
    name: "£10 Gift Card",
    description: "You’ve won a £10 gift card to spend on whatever you like!",
    claim: "Screenshot this page and be the first to post it in our #🎄ㆍChristmas channel to claim your gift - you will get a DM from Elizabeth with next steps!"
  },
  coworking: {
    name: "Coworking Day Pass",
    description: "Romanticise your work day with an IRL coworking day pass (up to £25)",
    claim: "Screenshot this page and be the first to post it in our #🎄ㆍChristmas channel to claim your gift - you will get a DM from Elizabeth with next steps!"
  },
  session: {
    name: "1:1 Business Strategy Call",
    description: "Time focused on your business, your direction and support with whatever you need! (60 min | Redeem before 1.6.27 | worth £225)",
    claim: "Screenshot this page and be the first to post it in our #🎄ㆍChristmas channel to claim your gift - you will get a DM from Elizabeth with next steps!"
  },
  repost: {
    name: "LinkedIn Repost",
    description: "Give your post a little extra reach with a repost from Elizabeth’s profile (excludes launch weeks)",
    claim: "Screenshot this page and be the first to post it in our #🎄ㆍChristmas channel to claim your gift - you will get a DM from Elizabeth with next steps!"
  },
  audit: {
    name: "LinkedIn Profile Audit",
    description: "Get a 5-minute Loom on the most impactful changes across your LinkedIn profile, banner and about section",
    claim: "Screenshot this page and be the first to post it in our #🎄ㆍChristmas channel to claim your gift - you will get a DM from Elizabeth with next steps!"
  },
  premium: {
    name: "LinkedIn Premium Trial",
    description: "Try 2 months of LinkedIn Premium on me! If you can’t use the trial, you can claim a £10 gift card instead.",
    claim: "Screenshot this page and be the first to post it in our #🎄ㆍChristmas channel to claim your gift - you will get a DM from Elizabeth with next steps!"
  }
};

const doors = [
  {day: 17, ...gifts.audit},     {day: 4, ...gifts.premium},    {day: 21, ...gifts.coffee},
  {day: 8, ...gifts.giftCard},   {day: 13, ...gifts.session},   {day: 2, ...gifts.audit},
  {day: 9, ...gifts.coffee},     {day: 24, ...gifts.coworking}, {day: 6, ...gifts.repost},
  {day: 15, ...gifts.premium},   {day: 1, ...gifts.coffee},     {day: 19, ...gifts.giftCard},
  {day: 3, ...gifts.session},    {day: 12, ...gifts.giftCard},  {day: 18, ...gifts.premium},
  {day: 5, ...gifts.coworking},  {day: 23, ...gifts.session},   {day: 10, ...gifts.audit},
  {day: 20, ...gifts.repost},    {day: 7, ...gifts.premium},    {day: 14, ...gifts.audit},
  {day: 22, ...gifts.coffee},    {day: 11, ...gifts.giftCard},  {day: 16, ...gifts.premium}
];
