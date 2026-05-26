import { mockDb } from '@/lib/mockDb';
import { userSchema } from '@/lib/validations/userSchema';

export async function GET() {
  const users = mockDb.getUsers();
  return Response.json(users);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Validate with Zod
    const validation = userSchema.safeParse(body);
    if (!validation.success) {
      return Response.json(
        { error: 'Validation failed', details: validation.error.flatten() },
        { status: 400 }
      );
    }
    
    const newUser = mockDb.createUser(validation.data);
    return Response.json(newUser, { status: 201 });
  } catch (error) {
    console.error('Failed to create user:', error);
    return Response.json(
      { error: 'Invalid request body' },
      { status: 400 }
    );
  }
}
