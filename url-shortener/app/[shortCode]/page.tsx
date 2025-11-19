import { redirect } from 'next/navigation';
import { PrismaClient } from '@prisma/client';
import { headers } from 'next/headers';

const prisma = new PrismaClient();

export default async function RedirectPage({ params }: { params: { shortCode: string } }) {
  const link = await prisma.link.findUnique({ where: { shortCode: params.shortCode } });
  if (!link) {
    return <div className="text-center mt-10">Link not found.</div>;
  }

  const headersList = headers();
  await prisma.click.create({
    data: {
      linkId: link.id,
      ip: headersList.get('x-forwarded-for') || '',
      referrer: headersList.get('referer') || '',
      userAgent: headersList.get('user-agent') || '',
    },
  });

  redirect(link.originalUrl);
}