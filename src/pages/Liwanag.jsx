import { Chapter, NextStory, StoryPage } from '../components/Story';
import AutoVideo from '../components/AutoVideo';
import Deep from '../components/Deep';
import Stepper from '../components/Stepper';
import { useLightbox } from '../lib/shared';

const LINKS = [
  { label: 'Projects', href: '/#projects' },
  { label: 'VoteX', href: '/votex' },
  { label: 'Contact', href: '#contact' },
];

const FACTS = [
  ['Event', 'Kahanga-Hackathon, City of Balanga'],
  ['Track', 'Smart Environment'],
  ['My role', 'Front-end developer, team of 3'],
  ['When', 'Oct 2025'],
  ['Result', 'Finalist: 1 of 10 teams (of 22) selected to present'],
];

const DRILL = [
  { video: 'barangay-selection', tag: 'step 1', title: 'Choose a barangay', caption: 'Pick a barangay on the city map to see its streets.' },
  { video: 'street-illumination', tag: 'step 2', title: 'Explore the map', caption: 'Switch to satellite view to see how the lighting markers line up with the road.' },
  { video: 'street-selection', tag: 'step 3', title: 'Inspect a pole', caption: 'Select a street to compare light readings at individual poles.' },
];

// Where a reading travels, from the pole to the screen. The last stop is the part I built.
const PARTS = [
  ['ESP32', 'the microcontroller that runs it'],
  ['Light sensor', 'measures how bright it is'],
  ['GPS module and antenna', 'records where each reading was taken'],
  ['OLED screen', 'shows readings on the unit itself'],
  ['SD card module', 'stores readings on the device'],
  ['3.7V battery and charging module', 'so it runs without a wall plug'],
];

const FLOW = [
  { title: 'Sensor unit', sub: 'ESP32 hardware', text: 'Measures the light level, with GPS for where it was taken.' },
  { title: 'Backend API', sub: 'Built by my teammates', text: 'Collects the readings and serves them to the app.' },
  { title: 'React dashboard', sub: 'Built by me', text: 'Fetches the readings and turns them into maps, charts and device status.', mine: true },
];

function SensorUnit() {
  const open = useLightbox();
  const photo = { img: '/liwanag/sensor-unit.webp', title: 'The LIWANAG sensor unit', meta: 'ESP32 prototype with light sensor, GPS, OLED, SD card and battery', figure: true };
  return (
    <div className="cols sensor">
      <figure>
        <button className="frame zoom" onClick={() => open(photo)} aria-label="View the sensor unit photo full size">
          <img src={photo.img} alt="The LIWANAG sensor unit on a breadboard, with labelled parts: 3.7V battery, charging module, ESP32, light sensor, OLED screen, SD card module, GPS module and antenna, and control buttons." loading="lazy" width="1100" height="890" />
        </button>
        <figcaption className="cap">Our sensor unit, the hardware behind every reading. Click to enlarge.</figcaption>
      </figure>
      <div className="card eng">
        <h4>What's on the board</h4>
        <ul>{PARTS.map(([b, t]) => <li key={b}><b>{b}</b>: {t}</li>)}</ul>
      </div>
    </div>
  );
}

export default function Liwanag() {
  const of = 5;
  return (
    <StoryPage
      title="LIWANAG"
      lede="I built the React dashboard for a street lighting prototype. It lets Balanga City crews trace a dark stretch of road to individual light poles."
      heroVideo="street-illumination"
      facts={FACTS}
      readTime="About 3 minutes"
      links={LINKS}
      footer={{ title: 'Want to talk about LIWANAG?', text: "I'm happy to walk through how we built it." }}
    >
      <Chapter id="challenge" n={1} of={of} title="The challenge">
        <div className="cols">
          <div className="text">
            <p className="lede">Dark streets feel unsafe, but a city can't fix what it can't see.</p>
            <blockquote className="brief">
              <span className="label">The challenge we chose · Smart Environment track</span>
              <p>"How might we improve public lighting in the City of Balanga to enhance safety and efficiency?"</p>
            </blockquote>
          </div>
          <div className="text">
            <p>LIWANAG stands for Lighting Intelligence with Automated Navigation for Analytics and Governance, and "liwanag" means light in Filipino.</p>
            <p>We paired a portable light sensor with a map so crews could decide which streets to inspect first.</p>
          </div>
        </div>
      </Chapter>

      <Chapter id="my-part" n={2} of={of} title="My React frontend">
        <div className="cols">
          <div className="text">
            <p className="lede">I designed the map around one question. Where should a maintenance crew go next?</p>
            <p>My teammates built the API. I used the GPS coordinates in each reading to place it on the map and colour it by light level. I also surfaced device status so crews could check the sensor before assuming a street was dark.</p>
          </div>
          <div className="card eng">
            <h4>What I built in React</h4>
            <ul>
              <li><b>The city map</b>, from barangay down to a single light pole</li>
              <li><b>The analytics dashboard</b>: coverage over time, status breakdown and the streets to fix first</li>
              <li><b>Device status</b> for each sensor unit, fetched from our backend</li>
              <li><b>The admin panel</b> that ties it together</li>
            </ul>
          </div>
        </div>
      </Chapter>

      <Chapter id="zoom" n={3} of={of} title="From city to street">
        <div className="cols">
          <div className="text">
            <p className="lede">Start with a barangay, follow the street on the map and inspect individual readings.</p>
            <p>Streets and poles are coloured by light level, so the dark spots stand out before anyone reads a number.</p>
          </div>
          <Stepper label="Drill-down" steps={DRILL} />
        </div>
      </Chapter>

      <Chapter id="numbers" n={4} of={of} title="Field test and demo">
        <p className="lede" style={{ marginTop: 18, maxWidth: '62ch' }}>We carried our ESP32 prototype along a short stretch of one street and confirmed that its readings reached the dashboard. For the hackathon, we used simulated data to demonstrate citywide coverage.</p>
        <SensorUnit />
        <ol className="flow wide" aria-label="How a light reading reaches the dashboard">
          {FLOW.map(f => (
            <li key={f.title} className={f.mine ? 'mine' : undefined}>
              <span className="label">{f.sub}</span>
              <b>{f.title}</b>
              <span>{f.text}</span>
            </li>
          ))}
        </ol>
        <p className="lede" style={{ marginTop: 40, maxWidth: '62ch' }}>The dashboard compares light readings with a 20 lux threshold. In the simulated survey, the average was 5.43 lux.</p>
        <div className="lux wide" role="img" aria-label="Lux scale from 0 to 30. Demo dataset average 5.43 lux; demo threshold 20 lux.">
          <div className="lux-track">
            <div className="lux-mark" style={{ left: '18.1%' }}><b>5.43 lux</b> average</div>
            <div className="lux-mark" style={{ left: '66.7%' }}><b>20 lux</b> threshold</div>
          </div>
          <div className="lux-ticks"><span>0</span><span>10</span><span>20</span><span>30 lux</span></div>
        </div>
        <div className="cols">
          <div className="text">
            <p className="label">Simulated citywide survey</p>
            <div className="stats stack">
              <div><b>36.1%</b><span>of streets meet the demo threshold</span></div>
              <div><b>65.77 km</b><span>surveyed out of 331.91 km of roads</span></div>
            </div>
            <Deep topic="data"><ul>
              <li><b>Source:</b> a battery-powered ESP32 sensor unit with a light sensor and GPS, so each reading has a location.</li>
              <li><b>Field test:</b> we carried the unit along a short stretch of street to confirm it measured the streetlights and that the readings reached our system.</li>
              <li><b>Demo data:</b> the city-wide figures are sample data, built to show how the dashboard works at full scale.</li>
              <li><b>Path:</b> sensors report to our backend; the React dashboard fetches the readings from its API.</li>
              <li><b>Device status</b> for each sensor is shown next to the analytics, so a broken sensor isn't mistaken for a dark street.</li>
            </ul></Deep>
          </div>
          <figure>
            <div className="frame"><AutoVideo name="dashboard-and-analytics" label="LIWANAG analytics dashboard" /></div>
            <figcaption className="cap">The dashboard I built, shown with demo data: coverage over time, a status breakdown, and the streets that need attention first.</figcaption>
          </figure>
        </div>
      </Chapter>

      <Chapter id="luxor" n={5} of={of} title="Ask Luxor">
        <div className="cols">
          <div className="text">
            <p className="lede">Luxor lets staff ask about lighting across Balanga City in plain language.</p>
            <p>The clip illustrates the conversation. Its sample answer gives 12.4 lux, while the dashboard shows 5.43 lux. The two figures can’t be compared without knowing which readings each includes.</p>
            <p>Before crews used this for planning, I’d have Luxor query the same readings as the dashboard and cite the area and time range in every answer.</p>
          </div>
          <figure><div className="frame"><AutoVideo name="luxor" label="Asking Luxor about street lighting" /></div></figure>
        </div>
        <NextStory to="/votex" title="VoteX" text="A student election platform with ballot receipts and multilingual feedback analysis." frame="VX_Hero" />
      </Chapter>
    </StoryPage>
  );
}
