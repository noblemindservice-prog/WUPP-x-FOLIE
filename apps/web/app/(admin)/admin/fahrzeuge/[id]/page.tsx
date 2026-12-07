import { FahrzeugDetail } from '@/components/admin/FahrzeugDetail';

export default async function FahrzeugPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <FahrzeugDetail id={id} />;
}
