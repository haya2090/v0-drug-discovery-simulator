# AI-Based Drug Discovery Simulator

An advanced AI-powered web application for molecular drug discovery, enabling researchers to generate novel drug candidates, predict molecular properties, and visualize 3D structures in real-time.

## Features

### 🧪 Core Features
- **AI-Powered Drug Generation**: Uses Groq LLM to generate novel SMILES structures for target diseases
- **Molecular Property Prediction**: Predicts binding affinity, solubility, logP, ADME scores, toxicity, and drug-likeness
- **2D/3D Visualization**: Interactive molecule viewer with both 2D chemical structures and 3D interactive models
- **Advanced Analysis**: Comprehensive molecular property calculations and predictions
- **Results Dashboard**: Beautiful charts and visualizations of discovered compounds
- **Data Persistence**: Secure storage of simulations and results in Supabase

### 🔐 Authentication & Security
- Email/password authentication with Supabase Auth
- Row-level security (RLS) for user data isolation
- Encrypted password storage
- Secure session management

### 📊 Analytics
- Binding affinity distribution charts
- Molecular weight vs. solubility scatter plots
- Drug-likeness ranking visualizations
- CSV export functionality

## Tech Stack

### Frontend
- **Next.js 16** with App Router
- **React 19** for UI components
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **shadcn/ui** for component library
- **Recharts** for data visualization
- **React Three Fiber** for 3D visualization
- **Lucide** for icons

### Backend
- **Next.js API Routes** for serverless functions
- **Groq AI** for molecular generation and prediction
- **Supabase** for authentication and database

### Database
- **PostgreSQL** (Supabase) for data storage
- Row-level security policies for data protection

## Project Structure

```
/app
  /auth                    # Authentication pages
    /login
    /sign-up
    /callback
    /error
  /dashboard               # User dashboard
  /simulator               # Drug discovery simulator
  /results/[id]           # Results visualization
  /api
    /generate-compounds    # AI compound generation API
  page.tsx               # Landing page
  layout.tsx             # Root layout

/components
  /ui                     # shadcn/ui components
  MoleculeViewer.tsx     # 2D/3D molecule viewer
  MoleculeVisualizer3D.tsx # 3D visualization with Three.js

/lib
  /supabase
    client.ts            # Browser client
    server.ts            # Server client
    proxy.ts             # Session management

middleware.ts            # Auth middleware
```

## Environment Variables

Create a `.env.local` file with the following variables (automatically set when you connect Supabase and Groq):

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key

# Groq AI
GROQ_API_KEY=your_groq_api_key
```

## Getting Started

### 1. Clone the Repository
```bash
git clone <repository-url>
cd drug-discovery-simulator
```

### 2. Install Dependencies
```bash
pnpm install
```

### 3. Set Up Environment Variables
- Connect your Supabase and Groq integrations in the v0 settings
- The environment variables will be automatically configured

### 4. Run the Development Server
```bash
pnpm dev
```

The application will be available at `http://localhost:3000`

### 5. Create Your First Simulation
- Sign up for an account
- Navigate to "Start New Simulation"
- Specify a target disease and biological target
- Click "Run Simulation" to generate drug candidates
- View the results with interactive 2D/3D visualizations

## How It Works

### Drug Generation Process
1. **Input**: Disease name and optional biological target
2. **AI Processing**: Groq LLM generates valid SMILES structures optimized for the target
3. **Property Prediction**: AI predicts 10+ molecular properties for each candidate
4. **Storage**: Compounds are saved to Supabase
5. **Visualization**: Results displayed with charts and 3D structure viewer

### Molecular Properties Calculated
- **Binding Affinity**: Predicted interaction strength (kcal/mol)
- **Solubility**: Water solubility (log mol/L)
- **LogP**: Lipophilicity/partition coefficient
- **Molecular Weight**: Total mass (g/mol)
- **H-Bond Donors/Acceptors**: Count for Lipinski compliance
- **Rotatable Bonds**: Flexibility indicator
- **ADME Score**: Absorption, distribution, metabolism, excretion (0-10)
- **Toxicity Score**: Predicted toxicity (lower is better)
- **Drug-Likeness**: Overall drug potential (0-10)

## Database Schema

### simulations
- `id` (UUID): Primary key
- `user_id` (UUID): Owner user
- `title` (TEXT): Simulation name
- `description` (TEXT): Research notes
- `target_disease` (TEXT): Disease target
- `biological_target` (TEXT): Protein/enzyme target
- `created_at` (TIMESTAMP): Creation date
- `updated_at` (TIMESTAMP): Last update

### discovered_compounds
- `id` (UUID): Primary key
- `simulation_id` (UUID): Parent simulation
- `smiles` (TEXT): Chemical structure notation
- `name` (TEXT): Compound name
- `binding_affinity` to `drug_likeness` (FLOAT): 10 molecular properties
- `created_at` (TIMESTAMP): Generation date

## API Endpoints

### POST /api/generate-compounds
Generates drug candidates for a given disease target.

**Request:**
```json
{
  "targetDisease": "Cancer",
  "biologicalTarget": "TP53",
  "simulationId": "uuid",
  "numberOfCandidates": 5
}
```

**Response:**
```json
{
  "success": true,
  "compounds": [
    {
      "smiles": "CC(=O)Oc1ccccc1C(=O)O",
      "name": "Novel Compound 1",
      "binding_affinity": -8.5,
      "solubility": -2.1,
      "logp": 1.2,
      ...
    }
  ],
  "count": 5
}
```

## Testing

### Manual Testing Checklist
- [ ] Sign up and create account
- [ ] Login with email/password
- [ ] Create simulation with disease and target
- [ ] Generate 5 compounds
- [ ] View compound details
- [ ] Switch between 2D and 3D views
- [ ] Check all property values
- [ ] View charts on results page
- [ ] Download CSV export
- [ ] Delete simulation
- [ ] Logout

## Performance Optimizations

- **Memoized Components**: React.memo for expensive renders
- **SWR Caching**: Client-side data caching with automatic revalidation
- **Database Indexes**: Optimized queries on user_id and simulation_id
- **Code Splitting**: Automatic Next.js route-based splitting
- **Image Optimization**: Next.js Image component for assets

## Security Features

- **RLS Policies**: Users can only access their own data
- **HTTPS Only**: All communications encrypted
- **Session Management**: Secure HTTP-only cookies
- **Input Validation**: All API inputs validated
- **SQL Injection Prevention**: Parameterized queries via Supabase

## Future Enhancements

- [ ] Multi-objective optimization for compound discovery
- [ ] Integration with protein structure databases (PDB)
- [ ] Real-time collaboration features
- [ ] Advanced QSAR modeling
- [ ] Machine learning model training
- [ ] Batch processing for high-throughput screening
- [ ] Integration with experimental lab systems
- [ ] Advanced molecular dynamics simulation
- [ ] Patent database integration
- [ ] Literature mining and knowledge graphs

## Troubleshooting

### Missing Environment Variables
If you see "URL and API key are required" errors:
1. Check that Supabase and Groq are connected in v0 settings
2. Verify environment variables are set in the Vars section
3. Restart the dev server: `pnpm dev`

### Compounds Not Generating
If the AI generation fails:
1. Check that `GROQ_API_KEY` is set correctly
2. Verify Groq API quota is available
3. Try with simpler disease names
4. Check server logs for detailed error messages

### 3D Visualization Not Working
- Ensure WebGL is enabled in your browser
- Try a different browser (Chrome/Firefox work best)
- Check browser console for Three.js errors

## Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For issues, questions, or feature requests, please open an issue on GitHub or contact the development team.

---

Built with ❤️ for advancing pharmaceutical research
