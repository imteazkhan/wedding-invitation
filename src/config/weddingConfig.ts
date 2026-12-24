// এখানে নমুনা তথ্যের বদলে নিজের তথ্য লিখুন। খালি রাখলে ঐচ্ছিক অংশ দেখা যাবে না।
const date = "2027-01-01"; // বছর-মাস-দিন
const time = "07:00 PM"; // ১২ ঘণ্টা হিসেবে স্থানীয় সময় (AM/PM সহ)
const venue = "Bashundhara Convention City";
const address = "Kuril, Dhaka, Bangladesh";

export const wedding = {
  bride: "Afsana Sultana",
  groom: "AB Arif",
  brideParents: "",
  groomParents: "",
  date,
  time,
  timezone: "Asia/Dhaka",
  durationHours: 3,
  venue,
  address,
  mapsUrl: "https://maps.app.goo.gl/z6QPWwdVLhZiPAqTA", // খালি থাকলে নাম ও ঠিকানা দিয়ে Google Maps খুলবে
  mapsEmbedUrl: "", // Google Maps > Share > Embed a map থেকে শুধু src লিংক
  message:
    "We joyfully invite you to celebrate the beginning of our life together. Your presence and blessings will make our wedding day even more special.",
  closing: "We can’t wait to celebrate with you!",
  // public ফোল্ডারে ফাইল রেখে নিচে নাম লিখুন
  photo: "", // 'couple.jpg'
  music: "", // 'music.mp3'
  whatsapp: "+880 1621-209639", // দেশের কোডসহ শুধু সংখ্যা
  transportation: "",
  events: [
    { title: "Wedding Ceremony", date, time, location: venue },
    { title: "Dinner", date, time: "08:30 PM", location: venue },
  ],
  theme: {
    green: "#123D32",
    dark: "#082A23",
    gold: "#C6A46C",
    ivory: "#F8F1E5",
    ink: "#4A392D",
  },
  show: {
    message: true,
    date: true,
    countdown: true,
    photo: true,
    venue: true,
    events: true,
    transportation: true,
    music: true,
    wishes: true,
    replay: true,
  },
};
