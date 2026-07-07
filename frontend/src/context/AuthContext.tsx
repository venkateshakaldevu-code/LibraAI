import React, { createContext, useContext, useEffect, useReducer, useCallback } from 'react'
import { AuthState, User, LoginPayload, RegisterPayload } from '../types'
import { authApi } from '../utils/api'
import toast from 'react-hot-toast'

// ─── State & Actions ─────────────────────────────────────────────────────────────
type AuthAction =
  | { type: 'LOGIN_START' }
  | { type: 'LOGIN_SUCCESS'; payload: { user: User; token: string; refreshToken: string } }
  | { type: 'LOGIN_FAIL' }
  | { type: 'LOGOUT' }
  | { type: 'UPDATE_USER'; payload: User }
  | { type: 'SET_LOADING'; payload: boolean }

const initialState: AuthState = {
  user: null,
  token: localStorage.getItem('libra_token'),
  refreshToken: localStorage.getItem('libra_refresh'),
  isAuthenticated: false,
  isLoading: true,
}

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'LOGIN_START':  return { ...state, isLoading: true }
    case 'LOGIN_SUCCESS':
      localStorage.setItem('libra_token', action.payload.token)
      localStorage.setItem('libra_refresh', action.payload.refreshToken)
      return { ...state, ...action.payload, isAuthenticated: true, isLoading: false }
    case 'LOGIN_FAIL':   return { ...state, isLoading: false }
    case 'LOGOUT':
      localStorage.removeItem('libra_token')
      localStorage.removeItem('libra_refresh')
      return { ...initialState, isLoading: false, token: null, refreshToken: null }
    case 'UPDATE_USER':  return { ...state, user: action.payload }
    case 'SET_LOADING':  return { ...state, isLoading: action.payload }
    default:             return state
  }
}

// ─── Context ──────────────────────────────────────────────────────────────────────
interface AuthContextValue extends AuthState {
  login: (payload: LoginPayload) => Promise<boolean>
  register: (payload: RegisterPayload) => Promise<boolean>
  logout: () => void
  updateUser: (user: User) => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, initialState)

  // Load user on mount if token exists
  useEffect(() => {
    const token = localStorage.getItem('libra_token')
    if (!token) { dispatch({ type: 'SET_LOADING', payload: false }); return }
    authApi.getMe().then(user => {
      dispatch({ type: 'LOGIN_SUCCESS', payload: {
        user,
        token: localStorage.getItem('libra_token')!,
        refreshToken: localStorage.getItem('libra_refresh')!,
      }})
    }).catch(() => {
      dispatch({ type: 'LOGOUT' })
    })
  }, [])

const login = useCallback(async (payload: LoginPayload): Promise<boolean> => {
  dispatch({ type: 'LOGIN_START' })
  try {
    const res = await authApi.login(payload)
    localStorage.setItem('libra_user', JSON.stringify(res.user))
    dispatch({ type: 'LOGIN_SUCCESS', payload: { user: res.user, token: res.token, refreshToken: res.refreshToken } })
    toast.success(`Welcome back, ${res.user.name}! 👋`)
    return true
  } catch (err: unknown) {
    dispatch({ type: 'LOGIN_FAIL' })
    const msg = err instanceof Error ? err.message : 'Invalid credentials'
    toast.error(msg)
    return false
  }
}, [])

  const register = useCallback(async (payload: RegisterPayload): Promise<boolean> => {
    dispatch({ type: 'LOGIN_START' })
    try {
      const res = await authApi.register(payload)
      dispatch({ type: 'LOGIN_SUCCESS', payload: { user: res.user, token: res.token, refreshToken: res.refreshToken } })
      toast.success('Account created successfully!')
      return true
    } catch (err: unknown) {
      dispatch({ type: 'LOGIN_FAIL' })
      const msg = err instanceof Error ? err.message : 'Registration failed'
      toast.error(msg)
      return false
    }
  }, [])

  const logout = useCallback(() => {
    dispatch({ type: 'LOGOUT' })
    toast.success('Logged out successfully')
  }, [])

  const updateUser = useCallback((user: User) => {
    dispatch({ type: 'UPDATE_USER', payload: user })
  }, [])

  return (
    <AuthContext.Provider value={{ ...state, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
