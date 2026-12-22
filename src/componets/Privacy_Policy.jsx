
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

function PrivacyPolicy() {
  return (
    <main style={pageStyle}>

      <header style={{ marginBottom: "40px" }}>
        <h1 style={{ fontSize: "36px", marginBottom: "10px" }}>
          Privacy Policy
        </h1>

        <p style={{ color: "#777", fontSize: "14px" }}>
          Last updated: 12 December 2026
        </p>

        <p>
          Welcome to Anime Vault. Your privacy matters to us.
          This Privacy Policy explains what information may be
          processed when you visit our website, how that
          information is used, and what choices you have.
        </p>

        <p>
          By using Anime Vault, you acknowledge the practices
          described in this Privacy Policy. Please read it
          carefully.
        </p>

        <p>
          This policy describes the current version of the
          website. If new features or services are introduced,
          this policy may be updated to reflect the information
          they process.
        </p>
      </header>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>1. About Anime Vault</h2>

        <p>
          Anime Vault is a website where visitors can browse,
          preview, and download anime-themed wallpapers.
        </p>

        <p>
          Anime Vault is operated by Shekhar Prasad.
        </p>

        <p>
          The current version of Anime Vault does not require
          visitors to create an account to browse or use the
          website's wallpaper features.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>2. Information We May Collect</h2>

        <p>
          We do not ask visitors to provide personal information
          simply to browse the website. However, certain
          information may be processed through website
          infrastructure, analytics, or communications.
        </p>

        <h3>A. Technical and Usage Information</h3>

        <p>
          When you visit Anime Vault, our hosting provider and
          related website infrastructure may process technical
          information needed to deliver, maintain, and secure
          the website.
        </p>

        <p>
          Depending on the request and service involved, this
          information may include:
        </p>

        <ul>
          <li>IP address and network-related information.</li>
          <li>Browser type and version.</li>
          <li>Device and operating system information.</li>
          <li>Pages or URLs requested.</li>
          <li>Date and time of website requests.</li>
          <li>Referring website or page information.</li>
        </ul>

        <p>
          This information may be used for website delivery,
          troubleshooting, performance, and security.
        </p>

        <h3>B. Favourites and Browser Storage</h3>

        <p>
          Anime Vault allows you to save wallpapers to your
          favourites. To provide this feature, the website
          stores the relevant wallpaper IDs in your browser's
          local storage.
        </p>

        <p>
          This favourites information stays in your browser
          and is not submitted to Anime Vault's servers by the
          favourites feature itself. It may remain saved until
          you remove the favourites or clear your browser's
          website data.
        </p>

        <p>
          Because this information is stored in your browser,
          it may be affected by your browser settings, device
          changes, or clearing your browsing data.
        </p>

        <h3>C. Website Analytics</h3>

        <p>
          Anime Vault uses Vercel Web Analytics to understand
          how visitors use the website and to help us improve
          its performance and experience.
        </p>

        <p>
          Analytics information may include:
        </p>

        <ul>
          <li>Page views and visited URLs.</li>
          <li>Referring websites or pages.</li>
          <li>Visit timestamps.</li>
          <li>Approximate geographic information.</li>
          <li>Browser and operating system information.</li>
          <li>Device-related information.</li>
        </ul>

        <p>
          Vercel Web Analytics is designed to operate without
          cookies. Analytics information is used to understand
          general website activity rather than to create
          visitor accounts on Anime Vault.
        </p>

        <h3>D. Customer Support Communications</h3>

        <p>
          When you contact us by email, we may receive personal
          information that you choose to provide, such as your
          email address, name, message, and any attachments
          you include.
        </p>

        <p>
          We use this information to understand and respond to
          your request.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>3. How We Use Information</h2>

        <p>
          Information processed through Anime Vault may be
          used for the following purposes:
        </p>

        <ul>
          <li>To operate and maintain the website.</li>
          <li>To provide wallpaper browsing and download features.</li>
          <li>To remember your favourites in your browser.</li>
          <li>To understand website traffic and usage patterns.</li>
          <li>To identify and resolve technical issues.</li>
          <li>To protect the website against misuse or security threats.</li>
          <li>To respond to questions, feedback, and support requests.</li>
          <li>To meet applicable legal obligations.</li>
        </ul>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>4. Third-Party Service Providers</h2>

        <p>
          Anime Vault relies on third-party services to operate
          certain parts of the website. These providers may
          process information as necessary to provide their
          services.
        </p>

        <h3>A. Vercel</h3>

        <p>
          Anime Vault uses Vercel for website hosting and
          Vercel Web Analytics. Vercel may process technical
          information and website usage data to provide
          hosting, security, performance, and analytics
          services.
        </p>

        <p>
          You can read more about Vercel's privacy practices
          here:
        </p>

        <a
          href="https://vercel.com/legal/privacy-policy"
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
        >
          Vercel Privacy Policy
        </a>

        <h3>B. Gmail (Google)</h3>

        <p>
          Anime Vault uses Gmail, a service provided by Google,
          to receive and manage support emails sent to our
          support address.
        </p>

        <p>
          Google may process email addresses, message contents,
          attachments, and related information as part of
          providing its email service.
        </p>

        <a
          href="https://policies.google.com/privacy"
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
        >
          Google Privacy Policy
        </a>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>5. Cookies and Browser Storage</h2>

        <p>
          Anime Vault uses browser local storage to remember
          your selected favourite wallpapers. Local storage
          is different from browser cookies.
        </p>

        <p>
          Vercel Web Analytics is designed to operate without
          cookies.
        </p>

        <p>
          You can clear local storage and other website data
          through your browser settings. Doing so may remove
          your saved favourites.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>6. How Information Is Shared</h2>

        <p>
          We do not sell your personal information. We may
          share or allow information to be processed in the
          following limited circumstances:
        </p>

        <ul>
          <li>
            With Vercel, to host, secure, maintain, and analyse
            the website.
          </li>

          <li>
            With Google, through Gmail, to receive and manage
            customer support communications.
          </li>

          <li>
            When required by applicable law, regulation, legal
            process, or a valid request from an authority.
          </li>

          <li>
            When reasonably necessary to protect the rights,
            property, security, or safety of Anime Vault,
            visitors, or others.
          </li>

          <li>
            In connection with a business restructuring or
            transfer, where permitted by applicable law.
          </li>
        </ul>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>7. Data Retention</h2>

        <p>
          We retain information only for as long as reasonably
          necessary for the purposes described in this policy
          or as required by applicable law.
        </p>

        <ul>
          <li>
            <strong>Favourites:</strong> Stored in your browser
            until you remove them or clear the relevant
            browser data.
          </li>

          <li>
            <strong>Support emails:</strong> Retained for as
            long as reasonably necessary to respond to and
            manage the communication.
          </li>

          <li>
            <strong>Analytics and technical information:</strong>
            Retention is governed by the applicable service
            provider's policies and settings.
          </li>
        </ul>

        <p>
          Information handled by third-party providers may be
          retained according to their own retention practices.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>8. Data Security</h2>

        <p>
          We take reasonable steps to protect the website and
          the information processed through it. Our hosting
          and service providers may also use security measures
          as part of their services.
        </p>

        <p>
          However, no website, online service, or method of
          electronic transmission can be guaranteed to be
          completely secure. We cannot promise absolute
          protection against every possible security risk.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>9. International Data Transfers</h2>

        <p>
          Some third-party service providers used by Anime
          Vault may process information on servers located
          outside your country.
        </p>

        <p>
          As a result, information processed through those
          services may be transferred internationally and
          handled under the applicable laws and privacy
          practices of the relevant providers.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>10. Your Privacy Choices and Rights</h2>

        <p>
          Depending on your location and applicable law, you
          may have rights relating to your personal
          information. These may include the right to request
          access, correction, deletion, or information about
          how your data is processed.
        </p>

        <p>
          You can also:
        </p>

        <ul>
          <li>Remove saved favourites through the website.</li>
          <li>
            Clear Anime Vault's local storage through your
            browser settings.
          </li>
          <li>
            Choose whether to provide personal information
            when contacting us.
          </li>
        </ul>

        <p>
          To ask a privacy-related question or make a request,
          contact us using the email address below. We may
          need to verify your request before taking action.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>11. Children's Privacy</h2>

        <p>
          Anime Vault is a general-audience website and is
          not designed to collect personal information from
          children.
        </p>

        <p>
          The current website does not require visitors to
          create accounts or provide personal information
          simply to browse wallpapers. Basic technical and
          analytics information may still be processed as
          described in this policy.
        </p>

        <p>
          We do not knowingly request personal information
          directly from children. A parent or legal guardian
          who has a concern about information provided to us
          may contact us using the details below.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>12. Third-Party Websites</h2>

        <p>
          Anime Vault may contain links to external websites
          and platforms, including YouTube and LinkedIn.
        </p>

        <p>
          When you follow an external link, you leave Anime
          Vault and become subject to that website's own
          privacy policy and terms. We do not control how
          third-party websites collect or use information.
        </p>

        <p>
          We recommend reviewing the privacy policies of
          external websites before using them.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>13. Changes to This Privacy Policy</h2>

        <p>
          We may update this Privacy Policy when website
          features, services, or legal requirements change.
          Any updates will be published on this page, along
          with a revised "Last Updated" date.
        </p>

        <p>
          We encourage visitors to review this page
          occasionally to stay informed about our privacy
          practices.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>14. Contact Us</h2>

        <p>
          If you have questions, concerns, or requests
          regarding this Privacy Policy or the way information
          is handled by Anime Vault, contact us at:
        </p>

        <p>
          <strong>Email:</strong>{" "}
          <a
            href="mailto:dwyl.agency1@gmail.com"
            style={linkStyle}
          >
            dwyl.agency1@gmail.com
          </a>
        </p>

        <p>
          We will review your message and respond where
          appropriate.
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
        <Link to="/refund-policy" style={linkStyle}>Refund Policy</Link>
        <Link to="/contact" style={linkStyle}>Contact Us</Link>
      </footer>

    </main>
  )
}

export default PrivacyPolicy
