/**
 * Blog articles. To add an article, append an object to `posts`.
 * Body blocks: { h: "Heading" } | { p: "Paragraph" } | { ul: ["item", ...] }
 *
 * IMPORTANT: These are sample educational articles. Each article must be reviewed
 * and approved by Dr Nazeer before publication (set `reviewed: true`).
 */

export type Block = { h: string } | { p: string } | { ul: string[] };
export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: "Chronic Care" | "Prevention" | "Women's Health" | "Children's Health" | "General Health";
  date: string; // ISO
  featured?: boolean;
  reviewed: boolean;
  body: Block[];
};

export const posts: Post[] = [
  {
    slug: "when-to-see-a-general-practitioner",
    title: "When Should You See a General Practitioner?",
    excerpt: "Your GP is usually the best first stop for health concerns. Here's when it makes sense to book a visit — and when to seek emergency care instead.",
    category: "General Health",
    date: "2026-11-20",
    featured: true,
    reviewed: false,
    body: [
      { p: "A general practitioner (GP) is a doctor trained to assess a wide range of health concerns in people of all ages. For most non-emergency problems, your GP is the right place to start. They can assess you, explain what is going on, provide treatment where appropriate and refer you to a specialist or other service if needed." },
      { h: "Common reasons to see your GP" },
      { ul: [
        "Symptoms that have not improved after a few days, such as a cough, fever, sore throat or stomach upset",
        "New or unexplained symptoms, such as ongoing tiredness, weight changes or pain",
        "Ongoing monitoring of a chronic condition such as high blood pressure or diabetes",
        "Minor injuries, cuts and wounds that need cleaning or dressing",
        "Medical examinations for a driver's licence, work or school",
        "Questions about your medication, vaccinations or general health",
      ] },
      { h: "When to seek emergency care" },
      { p: "Some symptoms need urgent attention. Call an ambulance on 10177 (or 112 from a cellphone), or go to your nearest emergency unit, for chest pain, difficulty breathing, sudden weakness or numbness of the face, arm or leg, severe bleeding, a seizure, loss of consciousness or a serious injury." },
      { h: "Making the most of your visit" },
      { ul: [
        "Write down your symptoms and when they started",
        "Bring a list of any medication you take, including over-the-counter and herbal products",
        "Bring your ID and medical aid card",
        "Ask questions if anything is unclear",
      ] },
      { p: "If you are unsure whether you need to be seen, you are welcome to contact the practice for guidance on next steps." },
    ],
  },
  {
    slug: "understanding-chronic-diseases",
    title: "Understanding Chronic Diseases",
    excerpt: "Chronic conditions such as high blood pressure and diabetes are common. Learn what they are and why regular follow-up matters.",
    category: "Chronic Care",
    date: "2026-11-12",
    reviewed: false,
    body: [
      { p: "A chronic disease is a health condition that lasts a long time — usually a year or more — and needs ongoing medical attention. Common examples include high blood pressure (hypertension), diabetes, asthma, high cholesterol and some heart conditions." },
      { h: "Why chronic conditions need ongoing care" },
      { p: "Many chronic conditions develop slowly and may cause few symptoms at first. Without regular monitoring, they can lead to complications over time. With appropriate care, many people living with chronic conditions are able to manage them well and maintain a good quality of life." },
      { h: "What ongoing care may involve" },
      { ul: [
        "Regular check-ups to monitor your condition",
        "Tests such as blood pressure readings or blood tests, where appropriate",
        "Reviewing your medication and how it is working for you",
        "Advice on lifestyle factors such as diet, physical activity and smoking",
      ] },
      { h: "Tips for living with a chronic condition" },
      { ul: [
        "Take medication as prescribed and do not stop without speaking to your doctor",
        "Keep your follow-up appointments, even when you feel well",
        "Tell your doctor about new symptoms or side effects",
        "Check with your medical aid whether you qualify for a chronic medication benefit",
      ] },
      { p: "Your GP can work with you to understand your condition and plan your ongoing care." },
    ],
  },
  {
    slug: "importance-of-regular-medical-check-ups",
    title: "The Importance of Regular Medical Check-Ups",
    excerpt: "Feeling well doesn't always mean everything is fine. Regular check-ups can help pick up health issues early.",
    category: "Prevention",
    date: "2026-11-05",
    reviewed: false,
    body: [
      { p: "Many common health conditions — such as high blood pressure, raised blood sugar and high cholesterol — can be present without any obvious symptoms. Regular check-ups give you and your doctor a chance to pick up these issues early, when they are often easier to manage." },
      { h: "What a check-up may include" },
      { ul: [
        "A discussion about your health, family history and lifestyle",
        "Measuring blood pressure, weight and other basic checks",
        "Screening tests that are appropriate for your age and risk factors",
        "A review of your vaccinations",
      ] },
      { h: "How often should you go?" },
      { p: "How often you need a check-up depends on your age, health and risk factors. Your doctor can advise you on what is appropriate for you." },
      { h: "Prepare for your check-up" },
      { ul: [
        "Find out about any health conditions that run in your family",
        "Bring a list of your current medication",
        "Note any questions or concerns you'd like to discuss",
      ] },
    ],
  },
  {
    slug: "womens-health-awareness",
    title: "Women's Health Awareness: What to Keep in Mind",
    excerpt: "From routine screening to knowing your body, a few simple habits can help women stay on top of their health.",
    category: "Women's Health",
    date: "2026-10-28",
    reviewed: false,
    body: [
      { p: "Women have specific health needs at different stages of life. Being aware of these needs and having regular conversations with your doctor can help you look after your health." },
      { h: "Health topics to discuss with your doctor" },
      { ul: [
        "Menstrual health, including changes to your cycle",
        "Contraception and family planning",
        "Screening, such as cervical screening (Pap smears) and breast health",
        "Health during and after pregnancy",
        "Menopause and related changes",
      ] },
      { h: "Know your body" },
      { p: "Get to know what is normal for you. If you notice changes — such as a lump in the breast, unusual bleeding, or ongoing pain — speak to your doctor. Most changes are not serious, but it is important to have them checked." },
      { h: "Looking after yourself" },
      { ul: [
        "Keep up with screening recommended for your age",
        "Stay physically active and eat a balanced diet",
        "Look after your mental and emotional wellbeing",
        "Don't hesitate to ask questions — your consultation is confidential",
      ] },
    ],
  },
  {
    slug: "childrens-health-what-parents-should-know",
    title: "Children's Health: What Parents Should Know",
    excerpt: "Practical guidance on routine care for children, common childhood illnesses and warning signs to watch for.",
    category: "Children's Health",
    date: "2026-10-20",
    reviewed: false,
    body: [
      { p: "Children grow and change quickly, and it is common for parents to have questions about their child's health. Regular check-ups and knowing when to seek help can give you peace of mind." },
      { h: "Routine care" },
      { ul: [
        "Keep your child's Road to Health booklet up to date and bring it to visits",
        "Make sure vaccinations are given on schedule",
        "Monitor growth and development with your healthcare provider",
      ] },
      { h: "Common childhood illnesses" },
      { p: "Children often get colds, coughs, ear infections, stomach bugs and rashes. Many of these get better on their own, but it is a good idea to have your child seen if you are worried or if symptoms do not improve." },
      { h: "Seek urgent medical care if your child" },
      { ul: [
        "Has difficulty breathing or is breathing very fast",
        "Is unusually drowsy, floppy or difficult to wake",
        "Is not drinking, has very few wet nappies or shows signs of dehydration",
        "Has a seizure",
        "Is a young baby with a fever",
      ] },
      { p: "Trust your instincts. If you feel something is not right, seek medical attention." },
    ],
  },
  {
    slug: "preventive-healthcare-basics",
    title: "Preventive Healthcare: Small Steps, Big Difference",
    excerpt: "Prevention is a key part of good health. These everyday steps can help reduce your risk of illness.",
    category: "Prevention",
    date: "2026-10-10",
    reviewed: false,
    body: [
      { p: "Preventive healthcare focuses on staying well and reducing the risk of illness, rather than only treating problems once they appear." },
      { h: "Everyday habits that support good health" },
      { ul: [
        "Eat a balanced diet with plenty of vegetables, fruit and whole grains",
        "Be physically active most days of the week",
        "Avoid smoking and limit alcohol",
        "Get enough sleep",
        "Wash your hands regularly to reduce the spread of infections",
      ] },
      { h: "Preventive care from your doctor" },
      { ul: [
        "Regular check-ups and screening appropriate for your age",
        "Keeping vaccinations up to date",
        "Advice on managing risk factors such as blood pressure and weight",
      ] },
      { p: "Small, consistent changes can make a real difference over time. Your GP can help you decide which preventive steps are most relevant for you." },
    ],
  },
  {
    slug: "immunisation-awareness",
    title: "Immunisation Awareness: Protecting Your Family",
    excerpt: "Vaccines help protect individuals and communities against serious diseases. Here's what to know about staying up to date.",
    category: "Children's Health",
    date: "2026-09-30",
    reviewed: false,
    body: [
      { p: "Immunisation is one of the most effective ways to protect against certain serious infectious diseases. Vaccines help the body's immune system recognise and fight specific infections." },
      { h: "Childhood immunisation" },
      { p: "In South Africa, children receive vaccines according to the national Expanded Programme on Immunisation (EPI) schedule. Your child's vaccinations are recorded in the Road to Health booklet — keep it safe and bring it to every visit." },
      { h: "Vaccines for adults" },
      { p: "Adults may also benefit from certain vaccines, such as the annual flu vaccine, especially older adults, pregnant women and people with chronic conditions. Ask your doctor which vaccines are recommended for you." },
      { h: "Common questions" },
      { ul: [
        "Missed a vaccine? Speak to your healthcare provider about catching up",
        "Mild side effects, such as a sore arm or low fever, are common and usually pass quickly",
        "If you have concerns about vaccines, discuss them with your doctor",
      ] },
    ],
  },
];

export const categories = Array.from(new Set(posts.map((p) => p.category)));

export const sortedPosts = () => [...posts].sort((a, b) => b.date.localeCompare(a.date));

export function readingTime(post: Post) {
  const words = post.body
    .map((b) => ("p" in b ? b.p : "h" in b ? b.h : b.ul.join(" ")))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(2, Math.round(words / 200));
}

export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric" });
