import { SignUpForm } from '@widgets/SignUpForm';
import { WithProtection } from '@shared/store/HOCs/WithProtection';

export const SignUpPage = WithProtection(() => {
	return <SignUpForm />;
});
