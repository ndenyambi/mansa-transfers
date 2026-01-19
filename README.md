# Payment Link

A web platform for merchants to create payable products and share payment links or QR codes with customers for purchases via Cameroon MTN or Orange Mobile Money.

## Project Overview

- **Company:** Mansa Transfer
- **Developed By:** [Nfor Nde Nyambi](https://nde.ndetek.com)

Payment Link enables merchants to signup, create products, and share public payment links or QR codes with customers who wish to purchase products using mobile money services in Cameroon.

## Project Structure

This is a mono-repo containing Next.js, NestJS, and Docker configurations:

```
payment-link/
├── client/              # Next.js App Router
├── server/              # NestJS
└── docker-compose.yml
```

## Pages & Features

### A. Sign Up (`/signup`)

Create a merchant account by providing:

- First name
- Last name
- Email address
- Phone number (MTN or Orange)
- Password

Email and phone number must be unique with real-time validation.

### B. Login (`/login`)

Sign in to an existing merchant account using:

- Email
- Password

### C. Dashboard (`/dashboard`)

View and manage payable products with the following capabilities:

- View all created products with details (image, price, quantity, etc.)
- "Show Link & QR Code" button on each product opens a modal displaying:
  - QR code
  - Public payment link
  - Copy link button
  - Download as PNG option
- "Add product" button opens a form to create new products with:
  - Title (required)
  - Price (required)
  - Image upload (required)
  - Description (optional)
  - Quantity (optional - unlimited if not specified)

### D. Product Payment Page (`/product/:id`)

Public payment page accessed via payment link, displaying:

- Product information (image, title, description, price)
- Merchant contact details
- Payment form requiring:
  - Full name
  - Email
  - Mobile money number

Upon successful payment:

- Invoice sent to customer's email with PDF attachment
- Download button available on page

### E. Admin Page (`/admin`)

Public page (no authentication required) showing:

- System statistics (sales, products, payments)
- Bar charts and pie charts for analytics

**Note:** In production, this would require admin role access.

## Tech Stack

### Frontend (`client/`)

- Next.js App Router
- Tailwind CSS
- TypeScript
- Axios for API calls
- React Hook Form & Zod for form validations

### Backend (`server/`)

- NestJS
- TypeScript
- Prisma ORM
- PostgreSQL (Docker container)

## Installation & Setup

### Prerequisites

- Docker installed and running on your machine

### Clone the Repository

```bash
git clone git@github.com:xinodeprinz/mansa-transfers.git
# or
git clone https://github.com/xinodeprinz/mansa-transfers.git
```

### Run the Project

```bash
cd mansa-transfers
docker compose up -d
```

This single command configures and starts the entire project:

- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- Prisma Studio: http://localhost:51212
- Swagger API Documentation: http://localhost:5000/swagger
- Swagger JSON: http://localhost:5000/swagger-json

## Email Configuration (Local Development)

To view emails sent locally:

1. Visit https://ethereal.email/login
2. Login with credentials:
   - **Email:** aida94@ethereal.email
   - **Password:** 9D5D6NmvzcWpxrzPsx
3. Navigate to the "messages" page

### Custom Email Configuration

Edit these environment variables in `server/.env`:

```env
MAIL_HOST="smtp.ethereal.email"
MAIL_PORT=587
MAIL_USER="aida94@ethereal.email"
MAIL_PASSWORD="9D5D6NmvzcWpxrzPsx"
MAIL_SENDER="aida94@ethereal.email"
```

**Note:** After editing, rebuild the project with Docker for changes to take effect.

## Task Completion

### Required Tasks ✓

- Authentication & User Management
- Product & Payment Link Creation
- Public Payment Page (Client Side)
- Payment Flow (Mobile Money)
- Receipt Generation & Download

### Bonus Tasks ✓

- Email notification after successful payment
- Admin dashboard metrics (total sales, number of payments)
- QR code for payment links
- Completed before due date
- Docker setup

## Assumptions

The Mansa Payment API and credentials provided do not trigger live payments on mobile networks but directly provide success responses when required data is submitted.

## Design Decisions & Improvements

### Server-Side Rendering (SSR)

Instead of using React Query and Zustand as suggested, this project leverages Next.js SSR capabilities by fetching data at the server level and passing it to page components. This approach:

- Eliminates client-side loading states
- Improves initial page load performance
- Displays skeleton loaders (`loading.tsx`) during async data fetching

### Error Handling

Implemented comprehensive error handling using Next.js `error.tsx` convention.

## Deployment

The project is deployed on a VPS from Hostinger:

- **Frontend:** https://mansa.ndetek.com/
- **Backend:** https://api.mansa.ndetek.com/
- **Prisma Studio:** https://studio.mansa.ndetek.com/
- **Swagger API Documentation:** https://api.mansa.ndetek.com/swagger
- **Swagger JSON:** https://api.mansa.ndetek.com/swagger-json

**Production Note:** All emails are sent to actual user email addresses in production.

## License

Developed for Mansa Transfer by [Nfor Nde Nyambi - Senior Software Engineer](https://nde.ndetek.com)
