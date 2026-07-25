import BackendAccessPanel from '@/components/app/BackendAccessPanel';

export const metadata = {
  title: 'GASLYGO Backend Access',
  description: 'Set up and access the GASLYGO PostgreSQL and REST API backend.',
};

export default function BackendPage() {
  return <BackendAccessPanel />;
}
