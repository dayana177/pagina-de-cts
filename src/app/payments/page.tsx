import TopAppBar from '@/components/layout/TopAppBar';
import BottomNavBar from '@/components/layout/BottomNavBar';
import PaymentsList from '@/components/payments/PaymentsList';

export default function PaymentsPage() {
  return (
    <>
      <TopAppBar />
      <PaymentsList />
      <BottomNavBar />
    </>
  );
}
