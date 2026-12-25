import { useRef, useState } from "react";
import SectionTitle from "../components/SectionTitle";
import "../styles/Leadership.css";

const photos = import.meta.env.LEADERSHIP_PHOTOS;
const events = [
  {
    name: "Yathra 2026",
    description: "Contributed to organizing and coordinating the annual cultural event with the NOVA Music Association team.",
    images: photos.yathra,
  },
  {
    name: "Panhinda Andiriya",
    description: "Contributed to introducing and organizing a new creative initiative with our association board.",
    images: photos.panhinda,
  },
];

function Gallery({ name, images }) {
  const dialog = useRef(null);
  const [available, setAvailable] = useState(images);
  const [selected, setSelected] = useState(null);
  if (!available.length) return null;

  const index = Math.max(0, available.indexOf(selected));
  function move(step) {
    setSelected(available[(index + step + available.length) % available.length]);
  }
  function discard(url) {
    setAvailable(list => list.filter(item => item !== url));
  }

  return (
    <div className="event-gallery">
      {available.map((url, i) => (
        <button key={url} type="button" onClick={() => {
          setSelected(url);
          dialog.current.showModal();
        }}>
          <img src={url} alt={`${name} photo ${i + 1}`} loading="lazy" onError={() => discard(url)} />
        </button>
      ))}
      <dialog ref={dialog} className="event-viewer" aria-label={name}
        onClose={() => setSelected(null)}
        onKeyDown={event => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}>
        {selected && (
          <img src={available[index]} alt={`${name} photo ${index + 1}`}
            onError={() => discard(available[index])} />
        )}
        <div className="event-controls">
          {available.length > 1 && (
            <>
              <button className="btn btn-secondary" aria-label="Previous photo" onClick={() => move(-1)}>←</button>
              <span aria-live="polite">{index + 1} / {available.length}</span>
              <button className="btn btn-secondary" aria-label="Next photo" onClick={() => move(1)}>→</button>
            </>
          )}
          <button className="btn btn-primary" onClick={() => dialog.current.close()}>Close</button>
        </div>
      </dialog>
    </div>
  );
}

export default function Leadership() {
  return (
    <>
      <SectionTitle title="Leadership & Activities" subtitle="Leadership, teamwork, and meaningful experiences." />
      <div className="card glass hover-glow nova-board" data-reveal>
        <div>
          <h3 className="accent">NOVA Music Association</h3>
          <p className="muted">Faculty of Technology, Rajarata University of Sri Lanka</p>
        </div>
        <div className="nova-roles">
          <div>Vice President <span className="accent">— 2026</span></div>
          <div>President <span className="accent">— 2027</span></div>
        </div>
      </div>
      <h3 className="nova-heading" data-reveal>Events & Initiatives</h3>
      <div className="grid-2" data-stagger>
        {events.map(event => (
          <article key={event.name} className="card glass hover-glow" data-reveal>
            <h4 className="accent">{event.name}</h4>
            <p className="muted">{event.description}</p>
            <Gallery name={event.name} images={event.images} />
          </article>
        ))}
      </div>
      <div data-reveal>
        <h3 className="nova-heading">Skills Developed</h3>
        <div className="skills-chips">
          {["Leadership", "Teamwork", "Communication", "Event Management", "Planning & Coordination"].map(skill => (
            <span key={skill} className="skills-chip">{skill}</span>
          ))}
        </div>
      </div>
    </>
  );
}
