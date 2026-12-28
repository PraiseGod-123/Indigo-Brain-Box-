import Journey from '../components/home/Journey';
import HomeCTA from '../components/home/HomeCTA';
import '../components/home/home.css';

export default function HowItWorks() {
  return (
    <div className="hm-page">
      <section className="hm-page-hero">
        <p className="hm-kicker">How it works</p>
        <h1 className="hm-title">From first idea to opening day</h1>
        <p className="hm-sub">
          Indigo walks with you through six steps, from "I don't know what to start" to "I'm ready". Click a step to
          see what it looks like inside the app.
        </p>
      </section>
      <Journey showHeading={false} />
      <HomeCTA
        title="Ready for step one?"
        text="Start with Find. Tell Indigo a little about yourself and get ideas made for you, free."
        secondary={{ to: '/pricing', label: 'See pricing' }}
      />
    </div>
  );
}