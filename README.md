# Sudheer Maddala – Portfolio

A responsive personal portfolio website showcasing my education, technical skills, projects, and professional experience. The project includes a static frontend and an Express API for project data and contact-form emails.

## Live Demo

[https://portfolio-two-teal-lxtt6pe9mz.vercel.app](https://portfolio-two-teal-lxtt6pe9mz.vercel.app)

## Features

- Responsive desktop and mobile design
- About, education, skills, projects, and contact sections
- Projects loaded dynamically through an Express API
- Working contact form with email delivery
- Input validation and rate limiting
- Honeypot protection against automated spam
- Local JSON storage for submitted messages
- Separate development and production API configuration
- Static client deployment support

## Tech Stack

**Frontend**

- HTML5
- CSS3
- JavaScript
- Vite

**Backend**

- Node.js
- Express
- Resend HTTPS API
- dotenv
- CORS

## Project Structure

```text
portfolio/
├── client/
│   ├── assets/
│   ├── index.html
│   ├── styles.css
│   ├── script.js
│   ├── config.js
│   ├── vite.config.js
│   └── package.json
└── server/
    ├── data/
    │   └── projects.json
    ├── server.js
    ├── package.json
    └── .env
```

## Installation and Setup

### Prerequisites

- Node.js 18 or newer
- npm
- A Resend account and API key

### 1. Clone the repository

```bash
git clone https://github.com/sudheermaddala76-sketch/Portfolio.git
cd Portfolio/portfolio
```

### 2. Configure the backend

Create `server/.env`:

```env
PORT=5000
CLIENT_ORIGIN=http://localhost:5173

RESEND_API_KEY=re_your_api_key
CONTACT_EMAIL=your-email@gmail.com
```

The code uses Resend's `onboarding@resend.dev` test sender, which can send only to the email address verified on your Resend account. Set `CONTACT_EMAIL` to that address. For production delivery to other recipients, verify a domain in Resend and change the `from` address in `server.js` to an address on that domain. Keep the API key private and never commit `server/.env`.

### 3. Start the API

Open a terminal:

```bash
cd server
npm install
npm run dev
```

The API runs at:

```text
http://localhost:5000
```

### 4. Start the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

The portfolio runs at:

```text
http://localhost:5173
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Checks server and email status |
| `GET` | `/api/projects` | Returns portfolio projects |
| `POST` | `/api/contact` | Sends and archives a contact message |

### Contact Request Example

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Hello, I would like to discuss a project.",
  "website": ""
}
```

## Customization

- Update personal text, education, and skills in `client/index.html`
- Modify styles in `client/styles.css`
- Update frontend behavior in `client/script.js`
- Add or edit projects in `server/data/projects.json`
- Replace images in `client/assets/`:
  - `hero.png`
  - `about.png`
  - `contact.png`
- Configure API URLs in `client/config.js`

## Production Deployment

### Frontend

Build the static frontend:

```bash
cd client
npm run build
```

Deploy the generated `dist/` directory to Vercel, Netlify, or GitHub Pages.

Set the deployed API URL in `client/config.js`:

```javascript
window.API_URL = "https://your-api-domain.com";
```

The current portfolio frontend is deployed at [portfolio-two-teal-lxtt6pe9mz.vercel.app](https://portfolio-two-teal-lxtt6pe9mz.vercel.app).

### Backend

Deploy the `server/` directory to Render, Railway, or another Node.js hosting service.

Configure these environment variables on the server:

```env
CLIENT_ORIGIN=https://your-frontend-domain.com
PORT=5000
RESEND_API_KEY=re_your_api_key
CONTACT_EMAIL=your-email@gmail.com
```

Allow at least one frontend origin when deploying across separate domains.

## Contact

- **Portfolio:** [portfolio-two-teal-lxtt6pe9mz.vercel.app](https://portfolio-two-teal-lxtt6pe9mz.vercel.app)
- **Email:** `sudheer.maddala76@gmail.com`
- **GitHub:** [sudheermaddala76-sketch](https://github.com/sudheermaddala76-sketch)
- **LinkedIn:** [Sudheer Maddala](https://www.linkedin.com/in/sudheer1036/)
- **WhatsApp:** [+91 99481 47333](https://wa.me/919948147333)

## License

This project is available for personal portfolio and educational use.
