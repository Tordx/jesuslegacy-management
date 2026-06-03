'use client'
import Button from '@/components/molecules/buttons'
import TextInput from '@/components/molecules/auth-input'
import { useAdminAuth } from '@/context/admin-auth-context'
import { AxiosError } from 'axios'
import { useState } from 'react'

export default function LoginPage() {
  const { signIn, loading } = useAdminAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const response = await signIn(email, password)
      const data = response.data as { status: boolean, message: string }
      if (!data.status) {
        setError(data.message);
        return;
      } else {
        window.location.href = `/admin/jesus-legacy/dashboard`;
      }
    } catch (err) {
      const errorResponse = err as AxiosError<{ message?: string }>
      const errorMessage = errorResponse?.response?.data?.message || 'An error occurred';
      setError(errorMessage);
    }

  }
  return (
    <div className="flex min-h-screen w-full">
      <div className="w-full flex flex-col items-center justify-center p-10 bg-[#171717] font-montserrat">
        <form onSubmit={handleLogin} className="flex flex-col gap-4 w-full max-w-sm">
          <h2 className="text-2xl font-semibold mb-4 text-white">Admin Login</h2>
          <TextInput
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email Address"
            required
          />
          <TextInput
            label='Password'
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            required
          />
          <Button
            type="submit"
            disabled={loading}
          >
            {loading ? 'Loading...' : 'Sign In'}
          </Button>
          <div className='h-3'>
            {error && <p className="text-red-500 text-sm">{error}</p>}
          </div>
        </form>
      </div>
    </div>
  )
}
