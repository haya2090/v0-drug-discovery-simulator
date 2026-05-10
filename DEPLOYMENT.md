# DrugLab AI - Deployment Guide

## Environment Variables

Set the following environment variables in your Vercel project settings:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000/auth/callback (for local dev)
GROQ_API_KEY=your_groq_api_key
```

## Getting Started

1. **Clone and Install**
   ```bash
   git clone <repo-url>
   cd druglab-ai
   pnpm install
   ```

2. **Set up Supabase Database**
   - Create a Supabase project
   - Run the migration in `/vercel/share/v0-project/migrations`
   - Copy your project URL and anon key

3. **Configure Groq API**
   - Sign up at groq.com
   - Generate an API key
   - Add to environment variables

4. **Run Locally**
   ```bash
   pnpm dev
   ```
   - Visit http://localhost:3000
   - Sign up for a new account
   - Run simulations from the simulator page

## Key Features

### Authentication
- Email/password signup and login via Supabase
- Secure session management with HTTP-only cookies
- Protected routes for authenticated users

### Drug Discovery Simulator
- **Target Selection**: Specify disease and biological target
- **AI Generation**: Uses Groq LLM to generate novel SMILES candidates
- **Property Prediction**: Automatically predicts:
  - Binding affinity (pIC50)
  - Solubility (LogS)
  - LogP (lipophilicity)
  - Molecular weight
  - H-bond donors/acceptors
  - Rotatable bonds
  - ADME score
  - Toxicity score
  - Drug-likeness percentage

### Molecular Visualization
- **2D Structures**: Interactive chemical diagrams
- **3D Models**: Interactive 3D molecular visualization
- **Comparison**: Side-by-side compound analysis

### Results Dashboard
- Interactive charts and visualizations
- Compound ranking and filtering
- Property analysis and comparison
- CSV export functionality
- Persistent storage in Supabase

## Database Schema

### simulations table
- id (UUID primary key)
- user_id (FK to auth.users)
- title, description
- target_disease, biological_target
- created_at, updated_at

### discovered_compounds table
- id (UUID primary key)
- simulation_id (FK to simulations)
- smiles, name
- All molecular properties (binding_affinity, solubility, etc.)
- created_at

All tables use Row Level Security (RLS) to ensure users can only access their own data.

## Architecture

### Frontend
- Next.js 16 with App Router
- React 19 with TypeScript
- Tailwind CSS v4 for styling
- shadcn/ui components
- React Three Fiber for 3D visualization

### Backend
- Next.js API Routes
- Groq LLM for compound generation
- Supabase for auth and database
- Server-side property calculation

### Security
- Row Level Security (RLS) on all tables
- Parameterized queries to prevent SQL injection
- HTTP-only cookies for sessions
- Middleware token refresh

## Customization

### Change Color Theme
Edit `/app/globals.css` to modify the CSS custom properties:
- `--primary`: Main brand color (default: purple #7c3aed)
- `--accent`: Accent color (default: cyan #06b6d4)
- `--secondary`: Secondary color (default: blue #0ea5e9)

### Modify Molecular Properties
Edit `/app/api/generate-compounds/route.ts` to change which properties are predicted or adjust the AI prompt.

### Adjust Compound Count
In `/app/simulator/page.tsx`, change the number of compounds generated in the API call.

## Troubleshooting

### 404 on Protected Routes
- Make sure you're signed in
- Check that Supabase credentials are correct
- Verify middleware is properly configured

### No Compounds Generated
- Check GROQ_API_KEY is set correctly
- Verify Groq account has sufficient credits
- Check browser console for error messages
- Ensure valid disease/target names

### Database Errors
- Run migration again to ensure schema is created
- Check RLS policies are properly configured
- Verify user_id is being passed correctly

## Performance Optimization

- Images are optimized with Next.js Image component
- Lazy loading for 3D visualizations
- Debounced search and filter operations
- Database indexes on frequently queried columns
- SWR for client-side data caching

## Deployment

1. **Push to GitHub**
2. **Connect to Vercel**
3. **Add environment variables** in Vercel dashboard
4. **Deploy** - Vercel will automatically build and deploy
5. **Set custom domain** (optional)

The application will automatically use Vercel's infrastructure for hosting and deployment.
