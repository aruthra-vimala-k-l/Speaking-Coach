import styles from "./page.module.css";

const days = [
  { day: "Day 1", title: "Scope, repo, first deploy", done: true },
  { day: "Day 2", title: "Record and transcribe in the browser", done: false },
  { day: "Day 3", title: "Fillers, pace and pauses", done: false },
  { day: "Day 4", title: "The coaching voice", done: false },
  { day: "Day 5", title: "Daily topic and confidence chart", done: false },
  { day: "Day 6", title: "v1 live with 5 testers", done: false },
  { day: "Day 7", title: "Retro and what's next", done: false },
];

export default function Home() {
  return (
    <main className={styles.main}>
      <p className={styles.kicker}>Built in public, one day at a time</p>
      <h1 className={styles.title}>Mr. Peter</h1>
      <p className={styles.tagline}>
        An AI speaking coach that rebuilds your confidence, not just your metrics.
      </p>
      <p className={styles.body}>
        One random topic a day. Sixty seconds, unprepared. Mr. Peter counts your
        fillers, pace and pauses, then coaches you like a friend: one win, one
        fix, one drill for tomorrow.
      </p>
      <ol className={styles.log}>
        {days.map((d) => (
          <li key={d.day} className={d.done ? styles.done : undefined}>
            <span className={styles.day}>{d.day}</span>
            <span>{d.title}</span>
            <span className={styles.status}>{d.done ? "Done" : "Coming"}</span>
          </li>
        ))}
      </ol>
    </main>
  );
}
