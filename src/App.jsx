
import { Route, Routes } from "react-router-dom"
import Browse from "./componets/BrowsingPage"
import Social from "./componets/social"
import NotFound from "./componets/Notfoung"
import wallpapers from "./componets/data_structure"
import Preview from "./componets/preview.jsx"
import Favourites from "./componets/Favourites.jsx"

import ContactUs from "./componets/Contact_Us.jsx"
import PrivacyPolicy from "./componets/Privacy_Policy.jsx"
import RefundPolicy from "./componets/Refund_Policy.jsx"
import TermsAndConditions from "./componets/Terms_&_Conditions.jsx"
import Pricing from "./componets/Pricing.jsx"

function App() {
  return (
    <Routes>
      <Route path="/" element={<Browse wallpapers={wallpapers} />} />
      <Route path="/social" element={<Social />} />
      <Route path="/preview/:id" element={<Preview />} />
      <Route path="/favourites" element={<Favourites />} />

      {/* Legal and support pages */}
      <Route path="/contact" element={<ContactUs />} />
      <Route path="/privacy" element={<PrivacyPolicy />} />
      <Route path="/refund-policy" element={<RefundPolicy />} />
      <Route path="/terms" element={<TermsAndConditions />} />
      <Route path="/pricing" element={<Pricing />} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App
