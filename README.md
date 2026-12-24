# নিজের বিয়ের কার্ড তৈরি করুন

Node.js 22.20 সহ পরীক্ষা করা হয়েছে। প্রথমবার `npm.cmd ci` চালান। এরপর `npm.cmd run dev` চালিয়ে টার্মিনালের Local লিংক খুলুন।

শুধু [src/config/weddingConfig.ts](src/config/weddingConfig.ts) সম্পাদনা করুন। উদ্ধৃতি চিহ্নের ভেতরে নমুনা তথ্য বদলান।

- `bride`, `groom` বদলালে নাম ও সিলের আদ্যক্ষর বদলাবে। `brideParents`, `groomParents` চাইলে পুরো লাইন লিখুন।
- `date` দিন YYYY-MM-DD আকারে। `time` দিন ১২ ঘণ্টার আকারে AM/PM সহ, যেমন সন্ধ্যা সাতটার জন্য 07:00 PM। `timezone` বাংলাদেশের জন্য Asia/Dhaka। `durationHours` ক্যালেন্ডারে অনুষ্ঠানের দৈর্ঘ্য।
- `venue`, `address` বদলান। `mapsUrl` এ নির্দিষ্ট Google Maps লিংক দিতে পারেন। খালি থাকলে নাম ও ঠিকানা দিয়ে সার্চ হবে। ম্যাপ দেখাতে `mapsEmbedUrl` এ iframe এর src দিন।
- `events` এ আলাদা সময়সহ অনুষ্ঠান যোগ করুন। মূল সময় বদলালে Dinner এর সময়ও দেখে নিন। তালিকা বাদ দিতে `show.events` false করুন।
- `message`, `closing`, `transportation` নিজের মতো লিখুন। `whatsapp` এ দেশের কোডসহ নম্বর লিখলে অতিথিরা শুভেচ্ছা পাঠাতে পারবেন।
- নিজের ছবি ও ব্যবহারের অনুমতি আছে এমন গান যথাক্রমে public/couple.jpg ও public/music.mp3 এ রাখুন। `photo` তে 'couple.jpg' আর `music` এ 'music.mp3' লিখুন। খাম খুললে গান শুরু হয়। খালি রাখলে অংশগুলো লুকানো থাকে।
- `theme` থেকে লেখা, বোতাম ও ব্যাকগ্রাউন্ডের রং বদলানো যায়। খাম ও বর্ডারের ছবির রং স্থির। `show` থেকে বিভিন্ন অংশ চালু বা বন্ধ করুন।

## প্রকাশ

`npm.cmd run build` চালিয়ে তৈরি হওয়া dist ফোল্ডার Netlify তে প্রকাশ করুন। অথবা Vercel বা Netlify তে রিপোজিটরি যুক্ত করে build command `npm run build` এবং output directory `dist` দিন। তথ্য পরিবর্তনের পর আবার বিল্ড ও ডিপ্লয় করুন। অতিথিদের প্রকাশিত সাইটের লিংক দিন। লিংক থাকলে যে কেউ কার্ড দেখতে পারবেন। কনফিগে গোপন তথ্য রাখবেন না।

---

## Original project brief

# wedding-invitation
# Interactive Luxury Wedding Invitation Website

Create a fully functional, premium, animated, mobile-first digital wedding invitation website.

The website must feel like an elegant, luxurious, handcrafted wedding invitation rather than a traditional website or application.

## 1. Visual Design Direction

- Luxury vintage wedding invitation aesthetic.
- Deep emerald green and antique gold color palette.
- Warm ivory paper background.
- Traditional ornamental floral borders.
- Elegant botanical illustrations.
- Realistic paper and fabric textures.
- Decorative golden ribbons and wax seals.
- Symmetrical ornamental frames.
- Romantic calligraphy typography.
- Premium, timeless, royal appearance.
- Avoid modern dashboard-style UI, excessive gradients, generic cards, and unnecessary navigation.

Use the following color palette:

- Primary Emerald Green: #123D32
- Dark Green: #082A23
- Antique Gold: #C6A46C
- Ivory Background: #F8F1E5
- Text Color: #4A392D

Use elegant typography such as Great Vibes, Cormorant Garamond, and Playfair Display.

## 2. Interactive Envelope Opening

Create a full-screen, vertically oriented luxury wedding envelope as the initial screen.

The envelope should feature:

- Dark emerald green textured paper.
- Antique gold floral ornaments.
- Decorative golden ribbon.
- A realistic wax seal at the center.
- Dried flower illustrations.
- A personalized monogram using the bride's and groom's initials.
- A subtle "Tap to Open" instruction.

When the visitor taps the wax seal:

1. The wax seal gently separates from the envelope.
2. The decorative ribbon becomes untied.
3. The envelope's two sides smoothly open outward.
4. The ivory wedding invitation card is gradually revealed.
5. Floral ornaments and elegant text appear through smooth animations.
6. The visitor enters the main invitation experience.

Use realistic layered animations and smooth transitions. Do not use a simple fade animation as a substitute for the envelope-opening experience.

## 3. Wedding Invitation Hero Section

After opening the envelope, display an elegant wedding invitation card containing:

- Wedding monogram.
- "Together with our families"
- "We invite you to celebrate our wedding"
- Bride's name.
- Groom's name.
- Elegant ampersand between the names.
- Optional parents' names.
- Decorative floral illustrations.
- Animated scroll indicator.

The names must be displayed using large, elegant calligraphy typography.

Use staggered entrance animations for the text and ornamental elements.

## 4. Wedding Invitation Message

Create a beautifully framed section containing a customizable wedding invitation message.

Example:

"We joyfully invite you to celebrate the beginning of our beautiful journey together. Your presence and blessings will make our special day even more memorable."

Use elegant typography, generous spacing, decorative dividers, and small golden floral elements.

## 5. Scratch to Reveal Wedding Date

Create an interactive heart-shaped scratch card.

Initially, the wedding date should be hidden underneath a metallic green or gold scratchable surface.

Allow visitors to scratch the surface using their fingers on mobile devices or their mouse on desktop devices.

After scratching, reveal:

- Wedding date.
- Day of the week.
- Wedding time.

Use an HTML Canvas-based scratch effect with proper touch and mouse support.

Include an accessible "Reveal Date" alternative.

Add a "Save the Date" button that allows visitors to download a calendar event file containing the wedding details.

## 6. Wedding Countdown

Create an elegant live countdown displaying:

- Days
- Hours
- Minutes
- Seconds

Section heading: "Counting Down to Forever"

Automatically calculate the countdown using the configured wedding date, time, and timezone.

Update the countdown every second.

After the wedding date has passed, display a meaningful celebratory message instead of negative numbers.

## 7. Couple Photo Section

Create an optional romantic photo section featuring:

- A couple's photograph.
- Elegant vintage photo frame.
- Subtle ornamental decorations.
- Smooth scroll-triggered animations.

Allow the developer to change the photograph directly from the configuration file.

Automatically hide this section if no photo is provided.

## 8. Wedding Venue and Location

Create an elegant venue section containing:

- Venue name.
- Full venue address.
- Wedding date and time.
- Embedded Google Maps location, if configured.
- "Get Directions" button.

The Get Directions button must open the configured Google Maps location.

Section heading: "Wedding Venue"

## 9. Wedding Events

Create a configurable wedding event timeline.

Support multiple events such as:

- Mehendi
- Haldi
- Wedding Ceremony
- Wedding Reception

Each event should display its title, date, time, and location.

Automatically generate the event sections from a single configuration array.

Hide this section if no events are configured.

## 10. Transportation Information

Create an optional transportation information section containing pickup points, transport schedules, or other instructions.

Automatically hide the section when transportation information is not provided.

## 11. Background Music

Add optional romantic instrumental background music.

- Begin playback only after the visitor interacts with the envelope.
- Include a small floating music on/off button.
- Allow the music file to be changed from the configuration.
- Hide the music control when no audio file is provided.
- Do not require visitors to grant unnecessary permissions.

## 12. Guest Wishes

Create an optional "Send Your Wishes" section.

Allow visitors to send wedding wishes through a configured WhatsApp link.

Do not require guest registration, login, or account creation.

Do not create a database or backend unless explicitly required.

## 13. Closing Section

Create a beautifully decorated closing section displaying:

"We can't wait to celebrate with you!"

Display the bride's and groom's names below the message, followed by a golden monogram, decorative heart, and elegant floral border.

Include an optional "Replay Invitation" button that restarts the envelope-opening experience.

## 14. Centralized Configuration File — Mandatory

All editable wedding information must be stored in one clearly documented configuration file.

File location: src/config/weddingConfig.ts

The developer must be able to update the entire invitation by editing this file only.

Include configuration fields for:

- Bride name
- Groom name
- Parents' names
- Wedding date
- Wedding time
- Timezone
- Venue name
- Venue address
- Google Maps URL
- Google Maps embed URL
- Invitation message
- Couple photograph
- Background music
- Wedding events
- Transportation information
- WhatsApp contact number
- Closing message
- Theme colors
- Feature visibility settings

Do not hardcode wedding information inside individual UI components.

Automatically derive the couple's initials, formatted wedding date, countdown, and calendar event details from the configuration.

Use simple variable names and clear comments so that someone with basic coding knowledge can easily customize the invitation.

## 15. Guest View Only — Mandatory

The public-facing website must be a read-only wedding invitation experience.

Visitors must not see:

- Admin dashboard.
- Edit buttons.
- Customization panels.
- Name input fields for editing the invitation.
- Theme settings.
- Configuration controls.
- Login or registration pages.
- Template builder controls.
- Branding or promotional banners from the reference website.

Only the developer should modify wedding information through the source code.

Guests should receive a shareable URL and immediately experience the finished wedding invitation.

## 16. Technical Requirements

Build the website using:

- React
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- HTML Canvas
- SVG decorative illustrations

Additional requirements:

- Mobile-first responsive design.
- Optimized for iPhone and Android.
- Fully compatible with desktop browsers.
- Centered invitation layout on larger screens.
- Smooth 60 FPS animations where possible.
- Optimized images and decorative assets.
- No horizontal scrolling.
- Touch-friendly interactions.
- Reduced-motion accessibility support.
- No unnecessary dependencies.
- No paid API requirements.
- No backend or database requirements.
- Ready for static deployment on Vercel or Netlify.
- Clean, reusable, component-based source code.

## 17. Final Output

Deliver a complete working website, not just a static UI mockup.

All animations, envelope interactions, scratch effects, countdown, calendar download, directions, music controls, and configured links must be functional.

Include a README file explaining how to change the bride and groom names, wedding date, time, location, images, and music, and how to deploy the website.

The final result must closely resemble the attached reference video while maintaining a premium, romantic, elegant, and professional wedding invitation experience.

