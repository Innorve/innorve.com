
import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

export const dynamic = 'force-dynamic';

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const {
      employees,
      hourlyCost,
      hoursPerWeek,
      errorRate,
      annualSavings,
      paybackMonths,
      threeYearROI,
      email,
      companyName,
      industry
    } = body;

    // Validate required fields
    if (!employees || !hourlyCost || !hoursPerWeek || !errorRate) {
      return NextResponse.json(
        { error: 'Missing required calculation parameters' },
        { status: 400 }
      );
    }

    const calculation = await prisma.rOICalculation.create({
      data: {
        employees: parseInt(employees),
        hourlyCost: parseFloat(hourlyCost),
        hoursPerWeek: parseFloat(hoursPerWeek),
        errorRate: parseFloat(errorRate),
        annualSavings: parseFloat(annualSavings || 0),
        paybackMonths: parseInt(paybackMonths || 0),
        threeYearROI: parseFloat(threeYearROI || 0),
        email: email || null,
        companyName: companyName || null,
        industry: industry || null
      }
    });

    return NextResponse.json({ success: true, id: calculation.id });
  } catch (error) {
    console.error('Error saving ROI calculation:', error);
    return NextResponse.json(
      { error: 'Failed to save calculation' },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}

export async function GET() {
  return NextResponse.json({ message: 'ROI Calculator API endpoint' });
}
