
import { Link } from "react-router-dom"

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

function RefundPolicy() {
  return (
    <main style={pageStyle}>

      <header style={{ marginBottom: "40px" }}>
        <h1 style={{ fontSize: "36px", marginBottom: "10px" }}>
          Refund Policy
        </h1>

        <p style={{ color: "#777", fontSize: "14px" }}>
          Last updated: 12 December 2026
        </p>

        <p>
          At Anime Vault, we want visitors to have a smooth
          experience when browsing and downloading wallpapers.
        </p>

        <p>
          This policy explains the current availability
          of refunds and how to contact us regarding
          wallpaper or download-related problems.
        </p>
      </header>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>1. Current Availability</h2>

        <p>
          Anime Vault currently provides wallpaper browsing,
          preview, and download features.
        </p>

        <p>
          Paid wallpaper purchases and checkout are not
          currently available through our website.
          We do not currently accept customer payments
          for wallpapers through Anime Vault.
        </p>

        <p>
          As no paid purchases are currently offered,
          there are no Anime Vault purchase transactions
          for which a customer can request a refund.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>2. Refund Availability</h2>

        <p>
          Since Anime Vault does not currently offer
          paid purchases or process customer payments,
          no purchase-related refund requests can
          currently be submitted through our website.
        </p>

        <p>
          If paid wallpaper products are introduced
          in the future, this policy will be updated
          to explain the applicable refund conditions,
          procedures, and payment arrangements before
          paid purchases become available.
        </p>

        <p>
          Any future refund policy will also respect
          applicable mandatory consumer protection
          requirements.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>3. Wallpaper and Download Issues</h2>

        <p>
          We understand that technical problems can
          occasionally affect wallpaper browsing
          or downloads.
        </p>

        <p>
          Please contact our support team if:
        </p>

        <ul>
          <li>A wallpaper cannot be downloaded.</li>
          <li>A download link does not work.</li>
          <li>A downloaded file is corrupted or inaccessible.</li>
          <li>The available wallpaper does not match its preview.</li>
          <li>A technical problem prevents you from accessing a wallpaper.</li>
        </ul>

        <p>
          We will review the issue and attempt to
          resolve it where possible.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>4. Future Paid Products</h2>

        <p>
          If Anime Vault introduces paid wallpapers
          or payment features in the future, the
          relevant product information, prices,
          payment arrangements, and refund conditions
          will be published before purchases are accepted.
        </p>

        <p>
          This Refund Policy will be revised to reflect
          those changes.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>5. Consumer Rights</h2>

        <p>
          Nothing in this Refund Policy is intended
          to exclude, restrict, or override consumer
          rights that cannot legally be excluded
          or restricted under applicable law.
        </p>

        <p>
          Where mandatory consumer protection
          legislation provides additional rights,
          those rights will continue to apply.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>6. Changes to This Policy</h2>

        <p>
          We may update this Refund Policy from
          time to time to reflect changes in our
          services, available features, or
          applicable legal requirements.
        </p>

        <p>
          The latest revision date will be displayed
          at the beginning of this page.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>7. Contact Us</h2>

        <p>
          For questions about Anime Vault, wallpaper
          downloads, technical problems, or this
          Refund Policy, please contact us:
        </p>

        <p>
          <strong>Platform:</strong> Anime Vault
        </p>

        <p>
          <strong>Website:</strong>{" "}
          https://anime-vault-com.vercel.app/
        </p>

        <p>
          <strong>Legal Name:</strong>{" "}
          Shekhar Prasad
        </p>

        <p>
          <strong>Support Email:</strong>{" "}
          <a
            href="mailto:dwyl.agency1@gmail.com"
            style={linkStyle}
          >
            dwyl.agency1@gmail.com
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
        <Link to="/contact" style={linkStyle}>Contact Us</Link>
      </footer>

    </main>
  )
}

export default RefundPolicy
