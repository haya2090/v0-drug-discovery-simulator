# 🧬 AI-Based Drug Discovery Simulator

An AI-powered web application for exploring molecular drug discovery. Generate candidate molecular structures using Groq AI, explore predicted molecular properties, and visualize compounds through interactive 2D and 3D molecular viewers.

The platform combines Generative AI, modern web technologies, and molecular visualization to demonstrate how AI can support early-stage drug discovery research.

> **Scientific disclaimer:** Generated molecular structures and predicted properties are computational outputs, not experimentally validated findings. They do not establish a compound's safety, effectiveness, or suitability for medical use.

## ✨ Features

### 🧪 AI-Powered Drug Generation
- Uses Groq LLM to generate candidate molecular structures in SMILES format.
- Accepts a target disease and optional biological target.
- Generates multiple candidate compounds for exploration.

### 🔬 Molecular Property Prediction
Explore predicted molecular properties, including:
- Binding affinity
- Solubility
- LogP (lipophilicity)
- Molecular weight
- Hydrogen bond donors and acceptors
- Rotatable bonds
- ADME score
- Toxicity score
- Drug-likeness score

*Prediction accuracy depends on the underlying implementation and models. LLM-generated estimates should not be treated as validated scientific measurements.*

### 🧬 Interactive Molecular Visualization
- 2D chemical structure visualization.
- Interactive 3D molecular models.
- Explore molecular structures from different angles.
- Switch between 2D and 3D views.

### 📊 Analytics Dashboard
- Binding affinity distribution charts.
- Molecular weight versus solubility comparisons.
- Drug-likeness ranking visualizations.
- CSV export of simulation results.

### 🔐 Authentication and Data Management
- Email/password authentication using Supabase Auth.
- User-specific simulation history.
- Row-Level Security (RLS) for data isolation.
- Secure session management.
- Persistent storage of simulations and generated compounds.

## 🛠️ Technology Stack

### Frontend
| Technology | Purpose |
|---|---|
| Next.js 16 | React application framework |
| React 19 | User interface |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| shadcn/ui | UI components |
| Recharts | Data visualization |
| React Three Fiber | 3D molecular visualization |
| Lucide | Icons |

### Backend
| Technology | Purpose |
|---|---|
| Next.js API Routes | Server-side API functionality |
| Groq AI | AI-powered molecular generation |
| Supabase Auth | User authentication |
| Supabase | Database and persistence |

### Database
- PostgreSQL
- Supabase Row-Level Security
- User-specific simulation and compound records

## 📁 Project Structure

```text
drug-discovery-simulator/
│
├── app/
│   ├── auth/
│   │   ├── login/
│   │   ├── sign-up/
│   │   ├── callback/
│   │   └── error/
│   │
│   ├── dashboard/
│   ├── simulator/
│   ├── results/
│   │   └── [id]/
│   │
│   ├── api/
│   │   └── generate-compounds/
│   │
│   ├── page.tsx
│   └── layout.tsx
│
├── components/
│   ├── ui/
│   ├── MoleculeViewer.tsx
│   └── MoleculeVisualizer3D.tsx
│
├── lib/
│   └── supabase/
│       ├── client.ts
│       ├── server.ts
│       └── proxy.ts
│
├── middleware.ts
├── package.json
└── README.md
```

*The structure above is based on the documented project layout.*

## ⚙️ Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- pnpm
- Git
- A Supabase account
- A Groq API key

### 1. Clone the Repository

```bash
git clone https://github.com/haya2090/drug-discovery-simulator.git
cd drug-discovery-simulator
```

### 2. Install Dependencies

```bash
pnpm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the project root:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Groq AI Configuration
GROQ_API_KEY=your_groq_api_key
```

Obtain your Supabase credentials from your Supabase project settings and your Groq API key from the Groq developer platform.

**Security:** Never commit `.env.local` or expose your Groq API key in client-side code or public repositories.

### 4. Run the Development Server

```bash
pnpm dev
```

Open your browser and visit:

```text
http://localhost:3000
```

## 🚀 How to Use

1. Create an account using email and password.
2. Log in to access your dashboard.
3. Select **Start New Simulation**.
4. Enter a target disease and optional biological target.
5. Choose the number of candidate compounds.
6. Run the simulation.
7. Explore generated molecular structures.
8. View predicted properties and analytics.
9. Switch between 2D and 3D molecular visualizations.
10. Export results as CSV.

## 🔄 How It Works

```text
User Input
    ↓
Disease and Biological Target
    ↓
Groq AI Processing
    ↓
Candidate SMILES Generation
    ↓
Molecular Property Prediction
    ↓
Supabase Database Storage
    ↓
Results Dashboard
    ↓
2D / 3D Molecular Visualization
```

### Molecular Properties

| Property | Description |
|---|---|
| Binding Affinity | Predicted interaction strength |
| Solubility | Estimated water solubility |
| LogP | Lipophilicity indicator |
| Molecular Weight | Molecular mass |
| H-Bond Donors | Hydrogen bond donor count |
| H-Bond Acceptors | Hydrogen bond acceptor count |
| Rotatable Bonds | Molecular flexibility indicator |
| ADME | Absorption, distribution, metabolism and excretion estimates |
| Toxicity | Predicted toxicity indicator |
| Drug-Likeness | Estimated drug-like characteristics |

**Important:** These values are predictions and require appropriate computational and experimental validation before scientific or clinical interpretation.

## 🗄️ Database Schema

### Simulations

| Field | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| user_id | UUID | Simulation owner |
| title | TEXT | Simulation name |
| description | TEXT | Research notes |
| target_disease | TEXT | Disease target |
| biological_target | TEXT | Protein or enzyme target |
| created_at | TIMESTAMP | Creation date |
| updated_at | TIMESTAMP | Last update |

### Discovered Compounds

| Field | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| simulation_id | UUID | Parent simulation |
| smiles | TEXT | Molecular structure notation |
| name | TEXT | Compound name |
| molecular properties | FLOAT | Stored property values |
| created_at | TIMESTAMP | Generation date |

## 🔌 API Endpoint

### Generate Compounds

`POST /api/generate-compounds`

Generates candidate compounds based on the supplied disease and biological target.

**Example request:**

```json
{
  "targetDisease": "Cancer",
  "biologicalTarget": "TP53",
  "simulationId": "uuid",
  "numberOfCandidates": 5
}
```

**Example response:**

```json
{
  "success": true,
  "compounds": [
    {
      "smiles": "CC(=O)Oc1ccccc1C(=O)O",
      "name": "Candidate Compound 1",
      "binding_affinity": -8.5,
      "solubility": -2.1,
      "logp": 1.2
    }
  ],
  "count": 1
}
```

*Illustrative response only. Actual response fields and values depend on the API implementation.*

## 🔒 Security Features

- Supabase authentication.
- Row-Level Security for user data isolation.
- Secure server-side API key handling.
- Session management.
- Server-side input validation.
- Parameterized database queries.

## 🧪 Testing Checklist

- [ ] Create a new account.
- [ ] Log in successfully.
- [ ] Create a simulation.
- [ ] Enter a disease and biological target.
- [ ] Generate candidate compounds.
- [ ] View compound details.
- [ ] Switch between 2D and 3D views.
- [ ] Review molecular property predictions.
- [ ] Explore analytics charts.
- [ ] Download CSV results.
- [ ] Delete a simulation.
- [ ] Log out successfully.

## ⚡ Performance Optimizations

The project documentation includes the following optimization approaches:

- React memoization for expensive components.
- SWR caching and automatic revalidation.
- Database indexes for frequently queried fields.
- Next.js route-based code splitting.
- Next.js image optimization.

## 🔮 Future Enhancements

- Multi-objective molecular optimization.
- Integration with Protein Data Bank (PDB).
- Advanced QSAR modeling.
- Machine learning-based property prediction.
- High-throughput virtual screening.
- Molecular dynamics simulation.
- Scientific literature mining.
- Patent database integration.
- Real-time research collaboration.
- Integration with experimental laboratory workflows.

## 🛠️ Troubleshooting

### Missing Environment Variables

If you encounter Supabase URL or API key errors:

1. Verify your Supabase project credentials.
2. Check the `.env.local` file.
3. Confirm that the variables use the correct names.
4. Restart the development server.

### Compounds Not Generating

1. Verify your Groq API key.
2. Check API availability and usage limits.
3. Review the server logs.
4. Try a simpler input to isolate the issue.

### 3D Visualization Not Working

1. Ensure WebGL is enabled.
2. Try an updated version of Chrome or Firefox.
3. Check the browser console for rendering errors.

## 🤝 Contributing

Contributions and suggestions are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Test your implementation.
5. Submit a pull request.

## 📄 License

This project is distributed under the MIT License. See the `LICENSE` file for details.

## 🌐 Live Demo

[AI-Based Drug Discovery Simulator](https://v0-drug-discovery-simulator.vercel.app/)

## 👩‍💻 Developer

**Shainaz Khan**

- GitHub: [@haya2090](https://github.com/haya2090)
- Project: [AI-Based Drug Discovery Simulator](https://github.com/haya2090/drug-discovery-simulator)

---

*Built with ❤️ to explore the possibilities of AI in molecular research and drug discovery.*
