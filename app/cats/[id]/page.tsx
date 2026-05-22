import CatDetail from '@/components/cats/CatDetail';

export default async function CatPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <CatDetail id={id} />;
}
