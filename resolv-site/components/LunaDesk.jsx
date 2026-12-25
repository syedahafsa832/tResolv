// Luna's original artwork (unchanged) behind a small CSS interview desk.
export default function LunaDesk({ started = false }) {
  return (
    <div
      className={`luna-desk${started ? ' is-started' : ''}`}
      role="img"
      aria-label="Luna, a teal note-shaped character, sitting behind an interview desk with a notebook, pen, résumé and nameplate"
    >
      <span className="luna-bubble">hi, future boss.</span>
      <div className="luna-figure">
        <img src="/luna/luna-desk.png" alt="" width="789" height="603" />
        <span className="luna-lid luna-lid-left" />
        <span className="luna-lid luna-lid-right" />
      </div>
      <div className="desk-top">
        <div className="desk-resume">
          <b>Résumé</b>
          <i /><i /><i /><i />
        </div>
        <div className="desk-notebook">
          <span className="desk-page" />
          <span className="desk-cover" />
        </div>
        <span className="desk-pen" />
        <div className="desk-nameplate">LUNA<small>Applicant</small></div>
      </div>
      <div className="desk-front" />
    </div>
  );
}
