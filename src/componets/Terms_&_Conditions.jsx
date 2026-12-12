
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

function TermsAndConditions() {
  return (
    <main style={pageStyle}>

      <header style={{ marginBottom: "40px" }}>
        <h1 style={{ fontSize: "36px", marginBottom: "10px" }}>
          Terms & Conditions
        </h1>

        <p style={{ color: "#777", fontSize: "14px" }}>
          Last updated: 12 December 2026
        </p>

        <p>
          Welcome to Anime Vault. These Terms & Conditions explain the rules
          for accessing our website, browsing our wallpaper collection,
          downloading wallpapers, and using downloaded content.
        </p>

        <p>
          Please read these Terms carefully before using our website.
        </p>
      </header>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>1. About Anime Vault</h2>

        <p>
          Anime Vault is a digital wallpaper platform where visitors can
          browse, preview, and access desktop wallpapers.
        </p>

        <p>
          Anime Vault is operated by Saksham Kumar.
        </p>

        <p>
          The current version of Anime Vault provides wallpaper
          browsing and download features. Paid products and
          checkout are not currently available.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>2. Acceptance of These Terms</h2>

        <p>
          By accessing or using Anime Vault, you agree to follow these
          Terms & Conditions and our Privacy Policy.
        </p>

        <p>
          If you do not agree with these Terms, please discontinue
          using the website.
        </p>

        <p>
          You are responsible for using the website in accordance
          with applicable laws and respecting the rights of others.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>3. Wallpapers and Digital Downloads</h2>

        <p>
          Anime Vault provides digital desktop wallpapers.
          No physical products are shipped.
        </p>

        <p>
          Wallpaper previews are provided to help visitors
          view available content before downloading it.
        </p>

        <p>
          File formats, resolutions, and other technical
          characteristics may vary between wallpapers.
          Where available, relevant specifications may be
          displayed alongside the wallpaper.
        </p>

        <p>
          Wallpaper availability, descriptions, and website
          features may change from time to time.
        </p>

        <p>
          Visitors should use the download options provided
          on the website and should not attempt to bypass
          technical restrictions or interfere with the
          website's operation.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>4. Pricing and Payments</h2>

        <p>
          The current version of Anime Vault does not offer
          paid wallpaper purchases or an active checkout
          process. Visitors are not currently able to make
          payments through the website.
        </p>

        <p>
          Anime Vault does not request payment-card details
          or other payment information through its current
          website features.
        </p>

        <p>
          If paid products or checkout features are introduced
          in the future, the relevant product details, prices,
          applicable currency, payment arrangements, and
          purchase conditions will be presented before
          any purchase is accepted.
        </p>

        <p>
          These Terms and the applicable Refund Policy will
          be updated to reflect any future payment services
          before paid purchases become available.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>5. Download Access and Technical Issues</h2>

        <p>
          Wallpapers currently available for download can
          be accessed through the download features provided
          on Anime Vault.
        </p>

        <p>
          We aim to keep downloadable files accessible.
          However, temporary technical problems, maintenance,
          or third-party infrastructure issues may affect
          downloads.
        </p>

        <p>
          If a download link does not work, a file is
          inaccessible, or you experience another technical
          problem, please contact our support team for
          assistance.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>6. Permitted Use of Wallpapers</h2>

        <p>
          Unless a particular wallpaper listing states
          otherwise, wallpapers made available through
          Anime Vault are intended for personal,
          non-commercial desktop wallpaper use.
        </p>

        <p>Visitors must not:</p>

        <ul>
          <li>Resell downloaded wallpapers.</li>
          <li>Commercially redistribute wallpaper files.</li>
          <li>Share or distribute original downloadable files without authorization.</li>
          <li>Upload downloaded files to other wallpaper or download platforms.</li>
          <li>Claim ownership of artwork or intellectual property they do not own.</li>
          <li>Use content in a way that violates applicable laws or third-party rights.</li>
        </ul>

        <p>
          Accessing or downloading a wallpaper does not
          automatically transfer copyright, trademark,
          or other intellectual property ownership to you.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>7. Intellectual Property</h2>

        <p>
          Rights in anime characters, artwork, franchise
          names, logos, trademarks, and other third-party
          material belong to their respective owners unless
          otherwise established.
        </p>

        <p>
          Anime Vault does not claim affiliation with or
          endorsement by third-party anime studios,
          publishers, creators, or franchise owners merely
          because their names, characters, or marks appear
          on the website.
        </p>

        <p>
          Content should only be made available where
          there is a valid legal basis to display or
          distribute it, such as ownership, permission,
          or another applicable legal authorization.
        </p>

        <p>
          No ownership of third-party intellectual property
          is transferred through access to or downloading
          content from Anime Vault.
        </p>

        <p>
          If you believe that content available on Anime
          Vault infringes your intellectual property rights,
          please contact us with relevant information so
          that the matter can be reviewed.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>8. Refunds and Returns</h2>

        <p>
          The current version of Anime Vault does not offer
          paid purchases or process customer payments.
          Therefore, there are currently no Anime Vault
          purchase transactions for which a refund can
          be requested.
        </p>

        <p>
          If paid products become available in the future,
          the applicable refund arrangements and payment
          information will be published before purchases
          are accepted.
        </p>

        <p>
          Nothing in these Terms is intended to remove or
          restrict consumer rights that cannot legally be
          excluded or restricted.
        </p>

        <p>
          For current wallpaper or download-related
          questions, please contact our support team.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>9. Website Availability</h2>

        <p>
          We aim to keep Anime Vault available and functioning
          properly. However, uninterrupted access cannot
          be guaranteed.
        </p>

        <p>
          Maintenance, technical problems, hosting
          interruptions, or third-party services may
          occasionally affect website availability
          or downloads.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>10. Limitation of Liability</h2>

        <p>
          To the extent permitted by applicable law, Anime Vault
          is not responsible for indirect or consequential losses
          arising from the use of the website or downloaded
          content.
        </p>

        <p>
          Nothing in these Terms excludes or limits liability
          or consumer rights that cannot legally be excluded
          or limited.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>11. Changes to These Terms</h2>

        <p>
          These Terms may be updated from time to time to reflect
          changes in our website, products, operations, or
          applicable legal requirements.
        </p>

        <p>
          The latest revision date will be displayed at the
          beginning of this page.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>12. Governing Law</h2>

        <p>
          These Terms are subject to applicable consumer protection
          and other mandatory laws.
        </p>

        <p>
          The governing-law and dispute-resolution provisions
          must be completed by the legally responsible operator
          after their applicable jurisdiction has been confirmed.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>13. Contact Information</h2>

        <p>
          For questions about Anime Vault, wallpaper downloads,
          technical problems, or these Terms, please contact:
        </p>

        <p>
          <strong>Website:</strong>{" "}
          https://anime-vault-com.vercel.app/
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

        <p>
          <strong>Legal Name:</strong>{" "}
          Saksham Kumar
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
        <Link to="/privacy" style={linkStyle}>Privacy Policy</Link>
        <Link to="/refund-policy" style={linkStyle}>Refund Policy</Link>
        <Link to="/contact" style={linkStyle}>Contact Us</Link>
      </footer>

    </main>
  )
}

export default TermsAndConditions
