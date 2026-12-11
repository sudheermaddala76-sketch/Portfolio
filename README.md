# Sudheer Maddala – Portfolio

A responsive personal portfolio website showcasing my education, technical skills, projects, and professional experience. The project includes a static frontend and an Express API for project data and contact-form emails.

## Live Demo

- **Frontend (Vercel):** [portfolio-two-teal-lxtt6pe9mz.vercel.app](https://portfolio-two-teal-lxtt6pe9mz.vercel.app)
- **Backend API (Render):** [my-portfolio-backend-yiki.onrender.com](https://my-portfolio-backend-yiki.onrender.com)

## Features

- Responsive desktop and mobile design
- About, education, skills, projects, and contact sections
- Projects loaded dynamically through an Express API
- Working contact form using the Resend HTTPS API
- Input validation and rate limiting
- Honeypot protection against automated spam
- Local JSON storage for submitted messages
- Frontend hosted on Vercel and backend hosted on Render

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
Portfolio/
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
cd Portfolio
```

### 2. Configure the backend

Create `server/.env`:

```env
PORT=5000
CLIENT_ORIGIN=http://localhost:5173

RESEND_API_KEY=re_your_api_key
CONTACT_EMAIL=your-email@gmail.com
```

The server sends contact emails through the Resend HTTPS API. It uses Resend's `onboarding@resend.dev` test sender, which can send only to the email address verified on the Resend account. Set `CONTACT_EMAIL` to that address. For production delivery to other recipients, verify a domain in Resend and change the `from` address in `server/server.js` to an address on that domain. Keep the API key private and never commit `server/.env`.

### 3. Start the API

```bash
cd server
npm install
npm run dev
```

The API runs locally at:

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

The portfolio runs locally at:

```text
http://localhost:5173
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Checks server and email configuration status |
| `GET` | `/api/projects` | Returns portfolio projects |
| `POST` | `/api/contact` | Delivers a contact message through Resend and archives it |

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
- Update the API URL in `client/script.js` when deploying the backend to a new host

## Production Deployment

### Frontend on Vercel

The Vercel deployment is:

[https://portfolio-two-teal-lxtt6pe9mz.vercel.app](https://portfolio-two-teal-lxtt6pe9mz.vercel.app)

Build and deploy the `client/` application:

```bash
cd client
npm install
npm run build
```

The frontend should point to the deployed Render API URL.

### Backend on Render

The Render API is:

[https://my-portfolio-backend-yiki.onrender.com](https://my-portfolio-backend-yiki.onrender.com)

Configure these environment variables on Render:

```env
CLIENT_ORIGIN=https://portfolio-two-teal-lxtt6pe9mz.vercel.app
PORT=5000
RESEND_API_KEY=re_your_api_key
CONTACT_EMAIL=your-email@gmail.com
```

Use one or more comma-separated frontend origins in `CLIENT_ORIGIN` when the frontend is served from additional domains.

## Contact

- **Portfolio:** [portfolio-two-teal-lxtt6pe9mz.vercel.app](https://portfolio-two-teal-lxtt6pe9mz.vercel.app)
- **Email:** `sudheer.maddala76@gmail.com`
- **GitHub:** [sudheermaddala76-sketch](https://github.com/sudheermaddala76-sketch)
- **LinkedIn:** [Sudheer Maddala](https://www.linkedin.com/in/sudheer1036/)
- **WhatsApp:** [+91 99481 47333](https://wa.me/919948147333)

## License

This project is available for personal portfolio and educational use.
