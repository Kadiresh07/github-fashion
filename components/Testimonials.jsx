import styles from "./Testimonials.module.css";

const testimonials = [
  {
    quote:
      "Finally, streetwear that understands why I have 47 tabs open and zero sleep.",
    name: "Sarah Chen",
    role: "Senior Frontend Engineer",
    company: "Vercel",
  },
  {
    quote:
      "The Commit Hoodie survived a 72-hour hackathon. Still looks fresh. 10/10 would merge again.",
    name: "Marcus Okonkwo",
    role: "Full Stack Developer",
    company: "Stripe",
  },
  {
    quote:
      "Wore the PR Jacket to my standup. Got three compliments and zero blockers. Ship it.",
    name: "Elena Rodriguez",
    role: "Tech Lead",
    company: "GitHub",
  },
];

export default function Testimonials() {
  return (
    <section className={styles.testimonials}>
      <div className="container">
        <div className={styles.header}>
          <p className="section-label">Developer Testimonials</p>
          <h2 className="section-title">Approved by the Community</h2>
        </div>

        <div className={styles.grid}>
          {testimonials.map((item, index) => (
            <blockquote
              key={item.name}
              className={styles.card}
              style={{ animationDelay: `${index * 0.12}s` }}
            >
              <p className={styles.quote}>&ldquo;{item.quote}&rdquo;</p>
              <footer className={styles.author}>
                <div className={styles.avatar}>
                  {item.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <cite className={styles.name}>{item.name}</cite>
                  <span className={styles.role}>
                    {item.role} · {item.company}
                  </span>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
