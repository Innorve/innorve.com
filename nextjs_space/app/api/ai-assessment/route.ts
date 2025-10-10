
import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

export const dynamic = 'force-dynamic';

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const {
      email,
      companyName,
      industry,
      score,
      answers,
      recommendations,
      maturityLevel
    } = body;

    // Validate required fields
    if (!score || !answers || !recommendations || !maturityLevel) {
      return NextResponse.json(
        { error: 'Missing required assessment data' },
        { status: 400 }
      );
    }

    const assessment = await prisma.aIAssessment.create({
      data: {
        email: email || null,
        companyName: companyName || null,
        industry: industry || null,
        score: parseInt(score),
        answers: answers,
        recommendations: recommendations,
        maturityLevel: maturityLevel
      }
    });

    return NextResponse.json({ success: true, id: assessment.id });
  } catch (error) {
    console.error('Error saving AI assessment:', error);
    return NextResponse.json(
      { error: 'Failed to save assessment' },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}

export async function GET() {
  return NextResponse.json({ message: 'AI Assessment API endpoint' });
}
