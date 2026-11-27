import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { ALL_MODULES, getModuleById } from '@/data';
import { StudyRoomClient } from '@/components/study/StudyRoomClient';

interface PageProps {
  params: Promise<{ moduleId: string }>;
}

export function generateStaticParams() {
  return ALL_MODULES.map((m) => ({
    moduleId: m.id,
  }));
}

async function StudyModuleContent({ params }: PageProps) {
  const { moduleId } = await params;
  const studyModule = getModuleById(moduleId);

  if (!studyModule) {
    notFound();
  }

  return <StudyRoomClient module={studyModule} />;
}

export default function StudyModulePage({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <div className="max-w-5xl mx-auto px-4 py-12 text-center text-sm text-slate-500">
          Memuat ruang belajar modul...
        </div>
      }
    >
      <StudyModuleContent params={params} />
    </Suspense>
  );
}
