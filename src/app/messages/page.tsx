import MessagesTopBar from '@/components/messages/MessagesTopBar';
import BottomNavBar from '@/components/layout/BottomNavBar';
import MessagesList from '@/components/messages/MessagesList';

export default function MessagesPage() {
  return (
    <>
      <MessagesTopBar />
      <MessagesList />
      <BottomNavBar />
    </>
  );
}
