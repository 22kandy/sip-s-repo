# Unicorn Vibecoding App 🦄

A Next.js webapp where users can create and manage magical 3D unicorns with React Three Fiber. Each unicorn has unique features, bounces around the screen, and persists across sessions using Supabase.

## Features

- 🔐 **User Authentication** - Sign up and login with Supabase Auth
- 🦄 **3D Unicorns** - Create unicorns with unique random features (colors, accessories, hair styles)
- 🎨 **Rainbow Background** - Beautiful gradient background on minimal gray base
- ⚡ **Bouncing Physics** - Unicorns bounce off screen edges using React Three Fiber
- 💾 **Persistence** - All unicorns are saved to Supabase and loaded when users log back in
- 📊 **Profile Stats** - View your unicorn count and recent creations

## Tech Stack

- **Framework**: Next.js 14+ (App Router) with TypeScript
- **Styling**: Tailwind CSS
- **Hosting**: Vercel
- **Database & Auth**: Supabase
- **3D Graphics**: React Three Fiber (@react-three/fiber, @react-three/drei)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Supabase account and project

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd sip-s-repo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase**
   - Create a new project at [supabase.com](https://supabase.com)
   - Copy your project URL and anon key
   - Run the SQL schema in the Supabase SQL Editor:
     ```bash
     # Copy contents from supabase/schema.sql
     # Paste into Supabase SQL Editor and execute
     ```

4. **Configure environment variables**
   - Copy `.env.local.example` to `.env.local`
   - Add your Supabase credentials:
     ```env
     NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
     NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
     ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Database Schema

The app uses two main tables:

- **users**: Stores user stats (unicorn_count, email, created_at)
- **unicorns**: Stores unicorn data (features as JSON, user_id, created_at)

See `supabase/schema.sql` for the complete schema including RLS policies.

## Deployment to Vercel

1. **Push your code to GitHub**
   ```bash
   git push origin main
   ```

2. **Import project in Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository

3. **Add environment variables**
   - In Vercel project settings, add:
     - `NEXT_PUBLIC_SUPABASE_URL`
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

4. **Deploy**
   - Vercel will automatically deploy on push to main
   - Or click "Deploy" in the dashboard

## Project Structure

```
/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   ├── login/             # Login page
│   ├── signup/            # Signup page
│   ├── profile/           # Profile page
│   └── page.tsx           # Home page with canvas
├── components/            # React components
│   ├── Unicorn.tsx        # 3D unicorn component
│   ├── UnicornManager.tsx # Manages multiple unicorns
│   └── CreateUnicornButton.tsx
├── contexts/              # React contexts
│   └── AuthContext.tsx    # Authentication context
├── lib/                   # Utilities
│   ├── supabase/          # Supabase client & auth helpers
│   └── unicorn-generator.ts
├── types/                 # TypeScript types
│   ├── unicorn.ts
│   └── database.ts
└── supabase/              # Database schema
    └── schema.sql
```

## Usage

1. **Sign Up**: Create a new account
2. **Login**: Sign in to your account
3. **Create Unicorns**: Click the "✨ Create Unicorn ✨" button to spawn a new unicorn
4. **Watch them bounce**: Unicorns automatically bounce around the screen
5. **View Profile**: Click "Profile" to see your stats and recent unicorns

## License

MIT

