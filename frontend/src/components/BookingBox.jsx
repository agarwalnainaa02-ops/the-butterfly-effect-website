import { WA_URL, trackWhatsApp } from "../utils/booking";

export default function BookingBox({ section }) {
  return (
    <div
      className="mt-14 mb-12"
      style={{
        borderTop: "1px solid rgba(47,35,35,0.14)",
        paddingTop: "2rem",
      }}
    >
      <p
        style={{
          fontFamily: "'EB Garamond', serif",
          fontSize: "clamp(1.35rem, 3vw, 1.65rem)",
          fontWeight: 500,
          color: "var(--tbe-dark-brown)",
          marginBottom: "0.75rem",
          lineHeight: 1.25,
        }}
      >
        Want to talk this through?
      </p>
      <p
        style={{
          fontFamily: "'EB Garamond', serif",
          fontSize: "clamp(1rem, 2vw, 1.1rem)",
          color: "var(--tbe-dark-brown)",
          opacity: 0.82,
          lineHeight: 1.75,
          marginBottom: "1.5rem",
          maxWidth: "36rem",
        }}
      >
        I offer online therapy across India, in Hindi and English. Sessions
        start at &#8377;1,000, and you can begin with a free 15-minute call
        to see if we&rsquo;re a good fit.
      </p>
      <a
        href={WA_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsApp(section)}
        className="btn-primary"
        style={{ textDecoration: "none" }}
      >
        Message me on WhatsApp
      </a>
      <p
        className="text-sm mt-3"
        style={{
          fontFamily: "'EB Garamond', serif",
          color: "var(--tbe-dark-brown)",
          opacity: 0.5,
          letterSpacing: "0.03em",
        }}
      >
        I&rsquo;ll reply on WhatsApp and send you a short form before we
        start.
      </p>
    </div>
  );
}
