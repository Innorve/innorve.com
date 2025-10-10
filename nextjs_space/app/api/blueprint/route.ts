
import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

export const dynamic = 'force-dynamic';

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const {
      companyName,
      contactName,
      email,
      phone,
      industry,
      primaryChallenge,
      preferredStart,
      employees,
      annualRevenue,
      currentAI
    } = body;

    // Validate required fields
    if (!companyName || !contactName || !email || !industry || !primaryChallenge) {
      return NextResponse.json(
        { error: 'Missing required fields: company name, contact name, email, industry, and primary challenge are required' },
        { status: 400 }
      );
    }

    const blueprintRequest = await prisma.blueprintRequest.create({
      data: {
        companyName: companyName.trim(),
        contactName: contactName.trim(),
        email: email.trim().toLowerCase(),
        phone: phone?.trim() || null,
        industry: industry.trim(),
        primaryChallenge: primaryChallenge.trim(),
        preferredStart: preferredStart?.trim() || null,
        employees: employees ? parseInt(employees) : null,
        annualRevenue: annualRevenue?.trim() || null,
        currentAI: currentAI?.trim() || null,
        status: 'new'
      }
    });

    return NextResponse.json({ success: true, id: blueprintRequest.id });
  } catch (error) {
    console.error('Error saving blueprint request:', error);
    return NextResponse.json(
      { error: 'Failed to save blueprint request' },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}

export async function GET() {
  return NextResponse.json({ message: 'Blueprint Request API endpoint' });
}
