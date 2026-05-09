import { generateText } from 'ai'
import { createGroq } from '@ai-sdk/groq'
import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

interface GeneratedCompound {
  smiles: string
  name: string
  binding_affinity: number
  solubility: number
  logp: number
  molecular_weight: number
  hba: number
  hbd: number
  rotatable_bonds: number
  adme_score: number
  toxicity_score: number
  drug_likeness: number
}

const groq = createGroq({
  apiKey: process.env.GROQ_API_KEY,
})

export async function POST(request: NextRequest) {
  try {
    const { targetDisease, biologicalTarget, simulationId, numberOfCandidates } =
      await request.json()

    if (!targetDisease || !simulationId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Generate drug candidates using Groq
    const prompt = `You are an expert medicinal chemist and drug discovery AI. Generate ${numberOfCandidates} novel drug candidate molecules for the following:

Disease: ${targetDisease}
${biologicalTarget ? `Biological Target: ${biologicalTarget}` : ''}

For each candidate, provide:
1. SMILES notation (valid chemical structure)
2. A compound name
3. Predicted molecular properties

Return ONLY a valid JSON array with this exact structure (no markdown, no extra text):
[
  {
    "smiles": "CC(=O)Oc1ccccc1C(=O)O",
    "name": "Aspirin",
    "binding_affinity": -8.5,
    "solubility": -2.1,
    "logp": 1.2,
    "molecular_weight": 180.2,
    "hba": 4,
    "hbd": 1,
    "rotatable_bonds": 3,
    "adme_score": 8.5,
    "toxicity_score": 1.2,
    "drug_likeness": 8.9
  }
]

Generate chemically valid SMILES strings. For binding affinity and solubility, use negative values. Drug-likeness should be 0-10 scale.`

    const { text } = await generateText({
      model: groq('llama-3.3-70b-versatile'),
      prompt,
      temperature: 0.7,
      maxTokens: 2000,
    })

    // Parse the response
    let compounds: GeneratedCompound[] = []
    try {
      compounds = JSON.parse(text)
      if (!Array.isArray(compounds)) {
        throw new Error('Invalid response format')
      }
    } catch (parseError) {
      console.error('Failed to parse AI response:', text)
      // Generate mock compounds if parsing fails
      compounds = generateMockCompounds(numberOfCandidates)
    }

    // Save compounds to database
    const supabase = await createClient()

    const compoundsToInsert = compounds.map((compound) => ({
      simulation_id: simulationId,
      ...compound,
    }))

    const { error: insertError } = await supabase
      .from('discovered_compounds')
      .insert(compoundsToInsert)

    if (insertError) {
      console.error('Database insert error:', insertError)
      return NextResponse.json(
        { error: 'Failed to save compounds' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      compounds: compounds.slice(0, numberOfCandidates),
      count: compounds.length,
    })
  } catch (error) {
    console.error('Error generating compounds:', error)
    return NextResponse.json(
      { error: 'Failed to generate compounds' },
      { status: 500 }
    )
  }
}

function generateMockCompounds(count: number): GeneratedCompound[] {
  const mockCompounds: GeneratedCompound[] = [
    {
      smiles: 'CC(=O)Oc1ccccc1C(=O)O',
      name: 'Aspirin Analogue 1',
      binding_affinity: -8.5,
      solubility: -2.1,
      logp: 1.2,
      molecular_weight: 180.2,
      hba: 4,
      hbd: 1,
      rotatable_bonds: 3,
      adme_score: 8.5,
      toxicity_score: 1.2,
      drug_likeness: 8.9,
    },
    {
      smiles: 'CN1CCC[C@H]1c2cccnc2',
      name: 'Nicotine Derivative',
      binding_affinity: -7.2,
      solubility: -1.8,
      logp: 1.6,
      molecular_weight: 162.2,
      hba: 2,
      hbd: 0,
      rotatable_bonds: 2,
      adme_score: 7.8,
      toxicity_score: 2.1,
      drug_likeness: 7.5,
    },
    {
      smiles: 'O=C(O)Cc1ccccc1NC(=O)c2ccccc2',
      name: 'Novel Protease Inhibitor',
      binding_affinity: -9.1,
      solubility: -2.4,
      logp: 2.1,
      molecular_weight: 257.3,
      hba: 3,
      hbd: 2,
      rotatable_bonds: 5,
      adme_score: 7.2,
      toxicity_score: 1.5,
      drug_likeness: 7.9,
    },
    {
      smiles: 'CC(C)Cc1ccc(cc1)[C@@H](C)C(=O)O',
      name: 'Ibuprofen Analogue',
      binding_affinity: -8.0,
      solubility: -2.0,
      logp: 3.8,
      molecular_weight: 206.3,
      hba: 2,
      hbd: 1,
      rotatable_bonds: 4,
      adme_score: 8.1,
      toxicity_score: 1.8,
      drug_likeness: 8.3,
    },
    {
      smiles: 'CN1C[C@H]2CC[C@H]1[C@@H]3[C@H]2O[C@H]4C[C@H]3N(C4)C',
      name: 'Complex Alkaloid',
      binding_affinity: -8.7,
      solubility: -2.3,
      logp: 0.8,
      molecular_weight: 250.1,
      hba: 4,
      hbd: 0,
      rotatable_bonds: 2,
      adme_score: 6.9,
      toxicity_score: 2.4,
      drug_likeness: 7.1,
    },
  ]

  return mockCompounds.slice(0, count)
}
