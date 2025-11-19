import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { getServerSession } from 'next-auth';
import { authOptions } from '../../auth/[...nextauth]/route';

const prisma = new PrismaClient();

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const link = await prisma.link.findFirst({
    where: { id: params.id, userId: session.user.id },
    include: { clicks: true },
  });
  if (!link) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  return NextResponse.json({ link, clicks: link.clicks.length, details: link.clicks });
}