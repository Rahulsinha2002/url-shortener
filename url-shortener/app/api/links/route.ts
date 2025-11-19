import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]/route';

const prisma = new PrismaClient();

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const links = await prisma.link.findMany({
    where: { userId: session.user.id },
    include: { _count: { select: { clicks: true } } },
  });

  return NextResponse.json(links.map((link) => ({ ...link, clicks: link._count.clicks })));
}

export async function DELETE(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { id } = await req.json();
  await prisma.link.delete({ where: { id, userId: session.user.id } });
  return NextResponse.json({ success: true });
}