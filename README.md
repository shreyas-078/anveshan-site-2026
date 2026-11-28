# Anveshan 2026

The official website for **Anveshan 2026**, the tech fest at JSS Academy of Technical Education, Bangalore (April 9-11, 2026).
A React and Vite front end with a Flask API and Cashfree payments, built by the fest's web team in spring 2026.

> **Archived.** The fest is over and this repository is kept as a record. It is read-only and unmaintained.
> The history was cleaned before publishing, so commit hashes differ from the original private repo. Authorship is kept, contributor emails were replaced with GitHub noreply addresses, and the internal events spreadsheet was removed.

---

## Stack

| Layer | Tech |
|---|---|
| Frontend | React 18 + Vite + TypeScript + TailwindCSS |
| Animations | Framer Motion + React Three Fiber (Three.js) |
| State | Zustand (merch cart) |
| Backend | Flask (Python) + SQLAlchemy + Flask-Migrate |
| Database | SQLite (dev) / PostgreSQL (prod) |
| Payments | Cashfree Payment Gateway v3 |

---

## Quick Start

### 1. Backend

```bash
cd backend
python3 -m venv venv
source venv/bin/activate          # Windows: venv\Scripts\activate
pip install -r requirements.txt

cp .env.example .env
# Edit .env — add your Cashfree sandbox credentials

flask db upgrade                   # Run migrations

python run.py                      # Starts on http://localhost:5000
```

### 2. Frontend

```bash
cd frontend
npm install

# Copy and configure environment
echo "VITE_API_BASE_URL=\nVITE_CASHFREE_ENV=sandbox" > .env

npm run dev                        # Starts on http://localhost:5173
```

---

## Cashfree Setup (Sandbox)

1. Go to [merchant.cashfree.com](https://merchant.cashfree.com) and sign up / log in
2. Switch to **Test Mode** in the top navigation
3. Go to **API Keys** → copy your sandbox **App ID** and **Secret Key**
4. Paste them into `backend/.env`:
   ```
   CASHFREE_APP_ID=your-app-id
   CASHFREE_SECRET_KEY=your-secret-key
   CASHFREE_ENV=sandbox
   ```
5. For webhooks during local development, use ngrok:
   ```bash
   ngrok http 5000
   ```
   Register the webhook URL in Cashfree Dashboard:
   `https://<your-ngrok-subdomain>.ngrok.io/api/webhooks/cashfree`
6. Copy the webhook secret into `backend/.env` as `CASHFREE_WEBHOOK_SECRET`

**Sandbox test card:** `4111 1111 1111 1111` · Expiry: `03/2028` · CVV: `123` · OTP: `111000`

**Sandbox test UPI:** `testsuccess@gocash` (success) / `testfailure@gocash` (failure)

---

## Project Structure

```
anveshan-site-2026/
├── frontend/
│   └── src/
│       ├── components/
│       │   ├── layout/     Navbar, Footer
│       │   ├── ui/         GlitchText, NeonButton, CountdownTimer, ParticleBackground
│       │   ├── sections/   Hero, About, Events, Gallery, Team, Merch
│       │   └── payment/    RegistrationModal, MerchCheckout
│       ├── pages/          Home, PaymentReturn, policy pages
│       ├── data/           events.ts, team.ts, merch.ts (static data)
│       ├── hooks/          useCountdown, usePayment
│       ├── store/          cartStore (Zustand)
│       └── services/       api.ts (all Axios calls)
└── backend/
    └── app/
        ├── models/         Registration, MerchOrder, PaymentLog
        ├── blueprints/     registrations/, merch/, webhooks/
        └── utils/          cashfree.py, webhook_verify.py
```

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/registrations/create-order` | Create event registration + Cashfree order |
| GET | `/api/registrations/payment-status/:id` | Poll payment status |
| POST | `/api/merch/create-order` | Create merch order + Cashfree order |
| GET | `/api/merch/payment-status/:id` | Poll payment status |
| POST | `/api/webhooks/cashfree` | Cashfree webhook (HMAC verified) |

---

## Customising

### Adding real gallery photos
Replace the `picsum.photos` URLs in [frontend/src/components/sections/Gallery.tsx](frontend/src/components/sections/Gallery.tsx) with your image paths/URLs.

### Adding real team members
Edit [frontend/src/data/team.ts](frontend/src/data/team.ts).

### Adding real merch products
Edit [frontend/src/data/merch.ts](frontend/src/data/merch.ts). Add product images to `public/merch/`.

### Switching to live payments
Set `CASHFREE_ENV=production` in `backend/.env` and swap in your live App ID and Secret Key.
