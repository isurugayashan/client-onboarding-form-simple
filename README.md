# Client Onboarding Form

A Next.js application for client onboarding with React Hook Form and Zod validation.

## Setup

1. Clone the repository:
   \`\`\`bash
   git clone <repository-url>
   cd client-onboarding-form-simple
   \`\`\`

2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

3. Set up environment variables:
   \`\`\`bash
   cp .env.example .env.local
   \`\`\`

Edit `.env.local` and set the `NEXT_PUBLIC_ONBOARD_URL` to your API endpoint.

4. Run the development server:
   \`\`\`bash
   npm run dev
   \`\`\`

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Tech Stack

- **Next.js 14** with App Router
- **React Hook Form** for form management
- **Zod** for schema validation with `@hookform/resolvers/zod`
- **shadcn/ui** for UI components
- **Tailwind CSS** for styling
- **TypeScript** for type safety

## Form Validation

The form uses Zod schema validation with the following rules:

- **Full Name**: Required, 2-80 characters, letters/spaces/apostrophes/hyphens only
- **Email**: Required, valid email format
- **Company Name**: Required, 2-100 characters
- **Services**: Required, at least one selection from UI/UX, Branding, Web Dev, Mobile App
- **Budget**: Optional, integer between 100-1,000,000
- **Project Start Date**: Required, today or later
- **Accept Terms**: Required, must be checked

## Features

- ✅ Real-time validation with inline error messages
- ✅ Form persistence on validation errors
- ✅ Disabled submit button during submission
- ✅ Success/error handling for API responses
- ✅ Keyboard navigation and focus states
- ✅ Accessible form labels and ARIA attributes
- ✅ Responsive design

## API Integration

The form submits to the endpoint specified in `NEXT_PUBLIC_ONBOARD_URL` environment variable. The request includes:

- **Method**: POST
- **Headers**: `Content-Type: application/json`
- **Body**: Validated form data as JSON

## Environment Variables

- `NEXT_PUBLIC_ONBOARD_URL`: API endpoint for form submission (default: https://example.com/api/onboard)

## Assumptions

- The API endpoint accepts JSON data and returns appropriate HTTP status codes
- No authentication is required for the API endpoint
- The form is intended for public use (no user authentication)
- Modern browsers with native date picker support
