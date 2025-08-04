import React from "react";
import styles from "../styles/FAQsPage.module.css";

const faqs = [
  {
    question: "🔐 1. How do I register for a QR code?",
    answer:
      "You can register through our official website or mobile app. After completing the form, you will receive a personal QR code you can use to ride participating buses.",
  },
  {
    question: "📲 2. Can I use my phone to show the QR code?",
    answer:
      "Yes. You can show your QR code from your phone. Just make sure your screen is clear and the QR code is not cropped or blurry.",
  },
  {
    question: "🖨️ 3. What if I don't have a phone?",
    answer:
      "You may print your QR code and present the printed copy when boarding.",
  },
  {
    question: "🚍 4. Where can I use my QR code?",
    answer:
      "Your QR code is valid on participating buses under the Libreng Sakay or QR-enabled programs. Check the Routes or Announcements page for updated route coverage.",
  },
  {
    question: "📍 5. How do I know which bus routes are available?",
    answer:
      "Go to the “Routes” page on this website to view active routes, pickup/drop-off points, and operating hours.",
  },
  {
    question: "🆓 6. Is the ride really free?",
    answer:
      "Yes, if you’re eligible and riding a Libreng Sakay bus. Some buses may charge a fare — these will be clearly labeled.",
  },
  {
    question: "👤 7. Who can join the Libreng Sakay program?",
    answer:
      "The program is open to specific groups like students, government workers, senior citizens, PWDs, and others depending on the program guidelines.",
  },
  {
    question: "🔄 8. Can I reuse the same QR code every day?",
    answer:
      "Yes. As long as your QR code is valid and not expired or blacklisted, you can use it repeatedly.",
  },
  {
    question: "🛑 9. Why was my QR code denied at the scanner?",
    answer:
      "Possible reasons:\n\nInvalid or expired QR\nDamaged/blurred image\nUnregistered user\nScanner/device error (try again or ask the conductor)",
  },
  {
    question: "📧 10. Who do I contact for help?",
    answer:
      "Use the “Contact Us” page to report issues with registration, QR problems, or suggestions.",
  },
];

const FAQsPage = () => (
  <div id="faq" className={styles.pageContainer}>
    <h1 className={styles.mainTitle}>Frequently Asked Questions</h1>
    <div className={styles.faqContainer}>
      {faqs.map((faq, index) => (
        <div key={index} className={styles.faqItem}>
          <h3 className={styles.faqQuestion}>{faq.question}</h3>
          <p className={styles.faqAnswer}>{faq.answer}</p>
        </div>
      ))}
    </div>
  </div>
);

export default FAQsPage;