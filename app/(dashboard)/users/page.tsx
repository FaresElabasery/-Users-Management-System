import { redirect } from 'next/navigation';

/**
 * /users is no longer used as a standalone page.
 * After creating a user the SuccessModal "View Users" button
 * navigates here — we redirect back to the form.
 */
export default function UsersPage() {
  redirect('/');
}
