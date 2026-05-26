import TopAppBar from '@/components/layout/TopAppBar';
import BottomNavBar from '@/components/layout/BottomNavBar';
import DiscoveryCanvas from '@/components/discovery/DiscoveryCanvas';

export default function Home() {
  return (
    <>
      <TopAppBar />
      <DiscoveryCanvas />
      <BottomNavBar />
    </>
  );
}
