import { LoginLayout } from '@/components/LoginLayout';
import { LoginScreen } from '@/features/auth/LoginScreen';

export default function LoginPage() {
  return (
    <LoginLayout>
      <LoginScreen />
    </LoginLayout>
  );
}
