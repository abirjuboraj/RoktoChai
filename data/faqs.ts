// Static FAQ content shared by the public FAQs page and mirrored (in condensed
// form) in the chatbot's system prompt on the server. Keep both in sync.

export type FaqItem = {
  question: string
  answer: string
}

export type FaqCategory = {
  title: string
  items: FaqItem[]
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    title: "Getting started",
    items: [
      {
        question: "What is RoktoChai?",
        answer:
          "RoktoChai is a blood-donation platform in Bangladesh that connects voluntary donors with people who need blood. You can browse donation requests, search for donors, register as a donor, post your own request and support the community with funds.",
      },
      {
        question: "Who is eligible to donate blood?",
        answer:
          "In general, healthy adults (usually 18–65) above a minimum weight can donate, as long as they are free from fever or infection, have acceptable haemoglobin and respect the minimum gap since a previous donation. The donation centre makes the final decision after screening, so please consult a healthcare professional for personal medical advice.",
      },
      {
        question: "I am 15 years old — can I donate blood?",
        answer:
          "No. The usual minimum age to donate blood is 18 (and the usual upper limit is around 65, though some centres allow up to 70 with medical approval). Once you turn 18 and meet the other criteria — minimum weight, good health and acceptable haemoglobin — you can register as a donor on RoktoChai. Until then, you can help by sharing donation requests with eligible adults or supporting the community with funds. Consult a healthcare professional for personal medical advice.",
      },
      {
        question: "What is the minimum weight, and how often can I donate?",
        answer:
          "Donors generally need to weigh at least 45–50 kg, and most centres ask you to wait about 8–12 weeks (roughly 3 months) between whole-blood donations; platelet or plasma donations have shorter intervals. The donation centre confirms both after screening, so please consult a healthcare professional for personal medical advice.",
      },
      {
        question: "How do I register as a donor?",
        answer:
          "Click the Register button in the navbar, or Join as a donor in the home banner. Enter your name, email, avatar, blood group, district, upazila, password and confirm password. New accounts are created with the donor role and active status automatically.",
      },
      {
        question: "Do I need to verify my email or use social login?",
        answer:
          "No. RoktoChai uses email and password only. Email verification, password reset and social login are not available yet.",
      },
    ],
  },
  {
    title: "Blood donation requests",
    items: [
      {
        question: "Where can I find blood donation requests?",
        answer:
          "Click Donation Requests in the navbar to see pending requests. Each entry shows the recipient, location, blood group, date and time; click View to see all details. The details page is private, so you'll be asked to log in.",
      },
      {
        question: "How do I create a donation request?",
        answer:
          "Open the dashboard sidebar and click Create Donation Request. Your name and email are filled in automatically; you provide the recipient's name, district and upazila, hospital, full address, blood group, date, time and a message. The request starts as pending. Blocked accounts cannot create requests.",
      },
      {
        question: "What do the request statuses mean?",
        answer:
          "pending means the request is waiting for a donor. When a donor confirms, it becomes inProgress, and it can then be marked done or cancelled. Done and cancel actions are only available while the status is inProgress.",
      },
      {
        question: "How do I donate to a request?",
        answer:
          "Open a request from Donation Requests and click View, then click Donate on the details page. A modal shows your name and email as read-only; confirming the donation moves the request from pending to inProgress.",
      },
      {
        question: "Can I edit or delete my request?",
        answer:
          "Donors can edit and delete only their own pending requests, using the edit and delete actions in My Donation Requests or the dashboard home. Admins can edit any pending request.",
      },
    ],
  },
  {
    title: "Donors and your account",
    items: [
      {
        question: "How do I search for donors?",
        answer:
          "Click Search Donors in the home banner, choose a blood group, district and upazila, then click Search. No donor data is shown before you search; results appear below the form.",
      },
      {
        question: "Can I change my profile details?",
        answer:
          "Open the dashboard sidebar and click My Profile. Use the edit toggle to update your name, avatar, district, upazila and blood group. Your email can never be changed.",
      },
      {
        question: "What are the user roles?",
        answer:
          "Donors manage their own profile and requests and can respond to requests. Volunteers can view all donation requests, filter them and update their status. Admins can do everything, including managing users, roles and blocked accounts.",
      },
      {
        question: "What happens if my account is blocked?",
        answer:
          "Blocked accounts cannot create donation requests, but they can still browse requests and give funds. An admin can unblock an account from All Users in the dashboard.",
      },
    ],
  },
  {
    title: "Funding",
    items: [
      {
        question: "How can I give funds?",
        answer:
          "Log in, click Funding in the navbar, then click Give Fund. Enter an amount in BDT (৳) and complete the payment through Stripe Checkout. The success and cancel pages only work with a real Stripe session. Any signed-in user can give funds, including blocked users.",
      },
      {
        question: "Where can I see the total funds?",
        answer:
          "The Funding page shows the contributor table and aggregated total. Admin and volunteer dashboards also show a total funding stat card.",
      },
    ],
  },
  {
    title: "Donation guidance",
    items: [
      {
        question: "How should I prepare before donating?",
        answer:
          "Sleep well, eat a healthy meal, drink plenty of water, avoid alcohol and heavy or fatty food for about 24 hours, and bring a photo ID with a list of any medicines. Do not donate on an empty stomach.",
      },
      {
        question: "What happens during the donation process?",
        answer:
          "You register and complete a short health questionnaire, have a health and haemoglobin check, then give blood (usually 8–12 minutes, around 450–500 ml), followed by rest and refreshments.",
      },
      {
        question: "What aftercare should I follow?",
        answer:
          "Rest for 10–15 minutes, drink extra fluids, eat a snack and keep the bandage on for a few hours. Avoid strenuous activity and alcohol for the rest of the day, and contact the donation centre if you feel unwell or notice bleeding.",
      },
      {
        question: "Is donating blood safe, painful, or expensive?",
        answer:
          "Voluntary blood donation is free — there is no fee and no payment for giving blood. Trained staff use a new, sterile, single-use needle for every donor and monitor you during the roughly 8–12 minute draw (about 450–500 ml). You may feel a brief pinch and slight soreness afterwards; always donate at a licensed hospital blood bank, government collection centre or authorised camp.",
      },
      {
        question: "Can I donate if I have a fever, take medicine, or am pregnant?",
        answer:
          "If you have a fever, cold, flu or active infection, you should wait until you have fully recovered. Some medicines, recent vaccinations or tattoos can also temporarily postpone donation, and you should not donate while pregnant or breastfeeding. Bring a list of your medicines and let the donation centre's screening team decide; consult a healthcare professional for personal medical advice.",
      },
      {
        question: "Is the chatbot's advice medical advice?",
        answer:
          "No. The assistant gives general information only. Always consult a qualified healthcare professional for personal medical advice and for a final eligibility decision.",
      },
    ],
  },
  {
    title: "Help and support",
    items: [
      {
        question: "Where can I find the FAQs?",
        answer:
          "You're here! Open the FAQs link in the footer of any page (under Explore). You can also ask the RoktoChai AI assistant with the Ask AI button in the bottom corner.",
      },
      {
        question: "I still need help — what should I do?",
        answer:
          "Use the Contact Us form on the home page, check the support details in the footer, or ask the AI assistant in the bottom-right corner. For personal medical advice, consult a healthcare professional.",
      },
    ],
  },
]
