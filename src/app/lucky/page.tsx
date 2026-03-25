/* eslint-disable import/extensions */

import { prisma } from '@/lib/prisma';
import ProfileCard from '@/components/ProfileCard';

export default async function LuckyPage() {
  const items = await prisma.profile.findMany();

  // pick ONE random profile
  const item = items[Math.floor(Math.random() * items.length)];

  return (
    <main>
      <h1>I`m Feeling Lucky!</h1>

      {item ? (
        <ProfileCard profile={item} />
      ) : (
        <p>No profiles found.</p>
      )}
    </main>
  );
}
