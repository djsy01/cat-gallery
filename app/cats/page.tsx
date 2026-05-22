import CatGallery from '@/components/cats/CatGallery';
import ViewModeToggle from '@/components/cats/ViewModeToggle';

export default function CatsPage() {
  return (
    <>
      <ViewModeToggle />
      <CatGallery />
    </>
  );
}
