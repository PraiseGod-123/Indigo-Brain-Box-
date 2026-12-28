import HomeHero from '../components/home/HomeHero';
import MeetIndigo from '../components/home/MeetIndigo';
import WorldIdeas from '../components/home/WorldIdeas';
import WhoItsFor from '../components/home/WhoItsFor';
import Difference from '../components/home/Difference';
import StepsStrip from '../components/home/StepsStrip';
import HomeCTA from '../components/home/HomeCTA';
import '../components/home/home.css';

export default function Home() {
  return (
    <div className="hm-page">
      <HomeHero />
      <MeetIndigo />
      <WorldIdeas />
      <WhoItsFor />
      <Difference />
      <StepsStrip />
      <HomeCTA />
    </div>
  );
}