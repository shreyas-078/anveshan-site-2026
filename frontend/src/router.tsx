import { createBrowserRouter } from 'react-router-dom'
import App from './App'
import { Home }               from './pages/Home'
import { About }              from './pages/About'
// Events archived — swap back to './pages/Events' + EventDetail route when ready
import { EventsComingSoon }   from './pages/EventsComingSoon'
// import { Events }          from './pages/Events'
// import { EventDetail }     from './pages/EventDetail'
import { Gallery }            from './pages/Gallery'
import { Team }               from './pages/Team'
import { Merch }              from './pages/Merch'
import { Sponsors }           from './pages/Sponsors'
import { PaymentReturn }      from './pages/PaymentReturn'
import { PrivacyPolicy }      from './pages/PrivacyPolicy'
import { TermsOfService }     from './pages/TermsOfService'
import { ShippingPolicy }     from './pages/ShippingPolicy'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true,               element: <Home /> },
      { path: 'about',             element: <About /> },
      { path: 'events',            element: <EventsComingSoon /> },
      // { path: 'events/:eventId',   element: <EventDetail /> },
      { path: 'gallery',           element: <Gallery /> },
      { path: 'team',              element: <Team /> },
      { path: 'merch',             element: <Merch /> },
      { path: 'sponsors',          element: <Sponsors /> },
      { path: 'payment/return',    element: <PaymentReturn /> },
      { path: 'privacy-policy',    element: <PrivacyPolicy /> },
      { path: 'terms-of-service',  element: <TermsOfService /> },
      { path: 'shipping-policy',   element: <ShippingPolicy /> },
    ],
  },
])
