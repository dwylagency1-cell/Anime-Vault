
import { Link } from "react-router-dom"

const supportEmail = "dwyl.agency1@gmail.com"

const pageStyle = {
  maxWidth: "900px",
  margin: "0 auto",
  padding: "50px 24px",
  fontFamily: "Arial, sans-serif",
  color: "#a8a8a8",
  lineHeight: 1.8,
}

const sectionStyle = {
  marginBottom: "32px",
}

const headingStyle = {
  fontSize: "21px",
  marginBottom: "12px",
  color: "#4f4f4f",
}

const linkStyle = {
  color: "#2563eb",
  textDecoration: "none",
}

function ContactUs() {
  const emailSubject = encodeURIComponent("Anime Vault Support Request")

  return (
    <main style={pageStyle}>

      <header style={{ marginBottom: "40px" }}>
        <h1 style={{ fontSize: "36px", marginBottom: "10px" }}>
          Contact Us
        </h1>

        <p style={{ color: "#777", fontSize: "14px" }}>
          We're here to help.
        </p>

        <p>
          Have a question about Anime Vault, a wallpaper,
          or downloading a wallpaper? We'd love
          to hear from you.
        </p>

        <p>
          Get in touch with our support team using the
          contact details below.
        </p>
      </header>

      <section
        style={{
          ...sectionStyle,
          padding: "28px",
          border: "1px solid #ddd",
          borderRadius: "12px",
        }}
      >
        <h2 style={headingStyle}>Email Support</h2>

        <p>
          For general enquiries, wallpaper questions,
          technical assistance, or download problems,
          contact us by email.
        </p>

        <p>
          <strong>Email:</strong>
        </p>

        <p style={{ fontSize: "18px", fontWeight: "600" }}>
          <a
            href={`mailto:${supportEmail}?subject=${emailSubject}`}
            style={linkStyle}
          >
            {supportEmail}
          </a>
        </p>

        <a
          href={`mailto:${supportEmail}?subject=${emailSubject}`}
          style={{
            display: "inline-block",
            background: "#171717",
            color: "#fff",
            textDecoration: "none",
            padding: "11px 22px",
            borderRadius: "7px",
            marginTop: "10px",
          }}
        >
          Email Us
        </a>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>How Can We Help?</h2>

        <p>You can contact us regarding:</p>

        <ul>
          <li>Wallpaper questions and product information.</li>
          <li>Wallpaper download problems.</li>
          <li>Technical issues with the website.</li>
          <li>Copyright and intellectual property concerns.</li>
          <li>General feedback and suggestions.</li>
        </ul>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>Before Contacting Us</h2>

        <p>
          To help us understand your enquiry, please include
          a clear description of the issue.
        </p>

        <p>
          For wallpaper-related problems,
          you may include the wallpaper name
          and a description of the issue.
        </p>

        <p>
          Never send your password, full payment-card
          number, security code, or other sensitive
          authentication information through email.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>About Anime Vault</h2>

        <p>
          Anime Vault is a digital wallpaper platform
          focused on providing desktop wallpapers
          for users to browse, preview, and download.
        </p>

        <p>
          Website:{" "}
          <a
            href="https://anime-vault-com.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            style={linkStyle}
          >
            anime-vault-com.vercel.app
          </a>
        </p>
      </section>

      <footer
        style={{
          borderTop: "1px solid #ddd",
          paddingTop: "24px",
          marginTop: "40px",
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          fontSize: "14px",
        }}
      >
        <Link to="/" style={linkStyle}>Home</Link>
        <Link to="/terms" style={linkStyle}>Terms & Conditions</Link>
        <Link to="/privacy" style={linkStyle}>Privacy Policy</Link>
        <Link to="/refund-policy" style={linkStyle}>Refund Policy</Link>
      </footer>

    </main>
  )
}

export default ContactUs
