
import { Link } from "react-router-dom"

const pageStyle = {
  maxWidth: "1000px",
  margin: "0 auto",
  padding: "50px 24px",
  fontFamily: "Arial, sans-serif",
  color: "#a8a8a8",
  lineHeight: 1.8,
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

const cardStyle = {
  background: "#202020",
  border: "1px solid #444",
  borderRadius: "12px",
  padding: "28px",
  flex: "1 1 280px",
}

const priceStyle = {
  fontSize: "34px",
  fontWeight: "700",
  color: "#ffffff",
  margin: "10px 0",
}

function Pricing() {
  return (
    <main style={pageStyle}>

      {/* Header */}
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "20px",
          marginBottom: "70px",
        }}
      >
        <Link
          to="/"
          style={{
            color: "#ffffff",
            textDecoration: "none",
            fontSize: "20px",
            fontWeight: "700",
          }}
        >
          ANIME VAULT
        </Link>

        <nav style={{ display: "flex", gap: "22px", flexWrap: "wrap" }}>
          <Link to="/" style={linkStyle}>Home</Link>
          <Link to="/pricing" style={linkStyle}>Pricing</Link>
          <Link to="/contact" style={linkStyle}>Contact</Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section
        style={{
          textAlign: "center",
          marginBottom: "55px",
        }}
      >
        <p
          style={{
            color: "#888",
            fontSize: "13px",
            letterSpacing: "2px",
            fontWeight: "600",
          }}
        >
          SIMPLE & TRANSPARENT
        </p>

        <h1
          style={{
            fontSize: "clamp(32px, 5vw, 46px)",
            color: "#ffffff",
            margin: "12px 0",
          }}
        >
          Choose Your Wallpaper
        </h1>

        <p
          style={{
            maxWidth: "600px",
            margin: "0 auto",
            color: "#999",
            fontSize: "16px",
          }}
        >
          Explore our collection of anime-themed desktop
          wallpapers and discover the planned pricing
          for standard and premium designs.
        </p>
      </section>

      {/* Pricing Cards */}
      <section style={{ marginBottom: "55px" }}>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "24px",
          }}
        >

          {/* Standard Wallpapers */}
          <div style={cardStyle}>
            <div style={{ fontSize: "28px" }}>
              <span role="img" aria-label="Image">🖼️</span>
            </div>

            <h2
              style={{
                color: "#ffffff",
                fontSize: "22px",
                marginBottom: "5px",
              }}
            >
              Standard Wallpapers
            </h2>

            <p style={{ color: "#999", margin: "0" }}>
              Individual wallpaper downloads
            </p>

            <p style={priceStyle}>
              $1 - $3
              <span
                style={{
                  fontSize: "13px",
                  color: "#999",
                  fontWeight: "400",
                }}
              >
                {" "}USD
              </span>
            </p>

            <div
              style={{
                borderTop: "1px solid #444",
                paddingTop: "18px",
                marginTop: "18px",
              }}
            >
              <p>✓ Individual digital wallpaper</p>
              <p>✓ Downloadable image file</p>
              <p>✓ Personal desktop use</p>
              <p>✓ Price depends on the selected wallpaper</p>
            </div>

          </div>

          {/* Premium Wallpapers */}
          <div
            style={{
              ...cardStyle,
              border: "1px solid #777",
            }}
          >
            <div style={{ fontSize: "28px" }}>
              <span role="img" aria-label="Crown">👑</span>
            </div>

            <h2
              style={{
                color: "#ffffff",
                fontSize: "22px",
                marginBottom: "5px",
              }}
            >
              Premium Wallpapers
            </h2>

            <p style={{ color: "#999", margin: "0" }}>
              Selected premium designs
            </p>

            <p style={priceStyle}>
              Up to $5
              <span
                style={{
                  fontSize: "13px",
                  color: "#999",
                  fontWeight: "400",
                }}
              >
                {" "}USD
              </span>
            </p>

            <div
              style={{
                borderTop: "1px solid #444",
                paddingTop: "18px",
                marginTop: "18px",
              }}
            >
              <p>✓ Selected premium wallpapers</p>
              <p>✓ Individual digital wallpaper</p>
              <p>✓ Downloadable image file</p>
              <p>✓ Personal desktop use</p>
            </div>

          </div>

        </div>
      </section>

      {/* Availability Notice */}
      <section
        style={{
          background: "#29251c",
          border: "1px solid #51462e",
          borderRadius: "12px",
          padding: "22px",
          marginBottom: "55px",
        }}
      >
        <h2
          style={{
            color: "#e0c078",
            fontSize: "18px",
            marginTop: "0",
          }}
        >
          Payment Availability
        </h2>

        <p style={{ color: "#d7cdb7", marginBottom: "0" }}>
          The prices displayed on this page are proposed
          prices for future paid products. Paid checkout
          and purchases are not currently available
          through Anime Vault. No payments are currently
          accepted through our website.
        </p>
      </section>

      {/* What's Included */}
      <section style={{ marginBottom: "55px" }}>
        <h2 style={headingStyle}>
          What's Included?
        </h2>

        <p>
          Anime Vault offers digital desktop wallpaper
          downloads featuring AI-generated images,
          including depictions of characters from
          well-known anime franchises.
        </p>

        <p>
          Wallpapers are delivered as digital files.
          File formats and resolutions may vary
          depending on the selected wallpaper.
          No physical products are shipped.
        </p>
      </section>

      {/* Support Section */}
      <section
        style={{
          textAlign: "center",
          marginBottom: "55px",
        }}
      >
        <h2 style={headingStyle}>
          Need Help?
        </h2>

        <p>
          Have questions about Anime Vault or our
          proposed pricing?
        </p>

        <a
          href="mailto:dwyl.agency1@gmail.com"
          style={linkStyle}
        >
          dwyl.agency1@gmail.com
        </a>
      </section>

      {/* Footer */}
      <footer
        style={{
          borderTop: "1px solid #333",
          paddingTop: "24px",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "20px",
          fontSize: "14px",
        }}
      >
        <Link to="/" style={linkStyle}>Home</Link>
        <Link to="/pricing" style={linkStyle}>Pricing</Link>
        <Link to="/terms" style={linkStyle}>Terms & Conditions</Link>
        <Link to="/privacy" style={linkStyle}>Privacy Policy</Link>
        <Link to="/refund-policy" style={linkStyle}>Refund Policy</Link>
        <Link to="/contact" style={linkStyle}>Contact Us</Link>
      </footer>

      <p
        style={{
          textAlign: "center",
          color: "#666",
          fontSize: "12px",
          marginTop: "20px",
        }}
      >
        © Anime Vault. All rights reserved.
      </p>

    </main>
  )
}

export default Pricing
