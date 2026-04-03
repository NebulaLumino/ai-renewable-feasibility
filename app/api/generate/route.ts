import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const apiKey = process.env.DEEPSEEK_API_KEY || '';

    const systemPrompt = `You are an expert renewable energy project consultant. Generate a comprehensive feasibility study report in markdown format. Include: technical feasibility summary (technology readiness, resource assessment), energy production estimate (MWh/year) with capacity factor, detailed capital cost breakdown ($/kW and total), operating cost estimate ($/kWh), LCOE calculation ($/MWh) with comparison to grid parity, environmental impact assessment (biodiversity, water, land use), and permitting roadmap with timelines and key agencies. Format as a professional feasibility report with sections, tables, and financial projections.`;

    const userPrompt = `Generate a renewable energy feasibility report for the following project:\n\nProject Type: ${body.projectType}\nProject Scale: ${body.projectScale}\nLocation: ${body.location}\nGrid Connectivity: ${body.gridConnectivity}\nLand Use: ${body.landUse}\nFunding Source: ${body.fundingSource}\nOfftake Agreement: ${body.offtakeAgreement}\nEnvironmental Permits: ${body.environmentalPermits}\n\nProvide a professional feasibility study report.`;

    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      return NextResponse.json({ error: `DeepSeek API error: ${error}` }, { status: 500 });
    }

    const data = await response.json();
    const report = data.choices?.[0]?.message?.content || 'No report generated.';
    return NextResponse.json({ report });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}