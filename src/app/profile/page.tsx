import TopAppBar from '@/components/layout/TopAppBar';
import BottomNavBar from '@/components/layout/BottomNavBar';
import ProfileView from '@/components/profile/ProfileView';

export default function ProfilePage() {
  return (
    <>
      <TopAppBar />
      <ProfileView />
      <BottomNavBar />
    </>
  );
}
