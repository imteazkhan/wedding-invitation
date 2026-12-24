// এখানে নমুনা তথ্যের বদলে নিজের তথ্য লিখুন। খালি রাখলে ঐচ্ছিক অংশ দেখা যাবে না।
const date = "2027-12-17"; // বছর-মাস-দিন
const time = "19:00"; // ২৪ ঘণ্টা হিসেবে স্থানীয় সময়
const venue = "Bashundhara Convention City";
const address = "Kuril, Dhaka, Bangladesh";

export const wedding = {
  bride: "Ayesha",
  groom: "Rayhan",
  brideParents: "",
  groomParents: "",
  date,
  time,
  timezone: "Asia/Dhaka",
  durationHours: 3,
  venue,
  address,
  mapsUrl: "", // খালি থাকলে নাম ও ঠিকানা দিয়ে Google Maps খুলবে
  mapsEmbedUrl: "", // Google Maps > Share > Embed a map থেকে শুধু src লিংক
  message:
    "We joyfully invite you to celebrate the beginning of our life together. Your presence and blessings will make our wedding day even more special.",
  closing: "We can’t wait to celebrate with you!",
  // public ফোল্ডারে ফাইল রেখে নিচে নাম লিখুন
  photo: "", // 'couple.jpg'
  music: "", // 'music.mp3'
  whatsapp: "", // দেশের কোডসহ শুধু সংখ্যা
  transportation: "",
  events: [
    { title: "Wedding Ceremony", date, time, location: venue },
    { title: "Dinner", date, time: "20:30", location: venue },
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
