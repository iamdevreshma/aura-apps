import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser } from '../features/auth/authSlice';
import { toast } from 'react-toastify';

/* FIXED Background (same UI) */
const Bg = () => (
  <div className="fixed inset-0 -z-10 overflow-hidden" style={{ background: '#06040f' }}>
    <div className="absolute w-96 h-96 rounded-full top-[-100px] left-[-80px] opacity-20"
      style={{ background: '#a855f7', filter: 'blur(60px)' }} />
    <div className="absolute w-72 h-72 rounded-full bottom-[-60px] right-[-60px] opacity-20"
      style={{ background: '#22d3ee', filter: 'blur(60px)' }} />
    <div className="absolute w-56 h-56 rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10"
      style={{ background: '#ec4899', filter: 'blur(50px)' }} />
  </div>
);

function Login() {

  const { user, isLoading, isError, isSuccess, message } = useSelector(state => state.auth)

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({ email: "", password: "" })

  const { email, password } = formData

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  // 🔥 SUBMIT
  const handleSubmit = (e) => {
    e.preventDefault()

    // ✅ validation
    if (!email || !password) {
      toast.error("Please fill all fields", { position: "top-center" })
      return
    }

    dispatch(loginUser(formData))
  }

  // 🔥 EFFECT
  useEffect(() => {

    // already logged in
    if (user) {
      navigate("/")
    }

    // login success
    if (isSuccess) {
      navigate("/")
    }

    // error
    if (isError && message) {
      toast.error(message, { position: "top-center" })
    }

    return () => {
      // dispatch(reset()) // 🔥 cleanup
    }

  }, [user, isSuccess, isError, message, navigate, dispatch])

  if (isLoading) {
    return (
      <div className="text-center my-6 text-6xl font-bold text-white">
        Loading...
      </div>
    )
  }

  return (
    <>
      <Bg />

      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md"
          style={{
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.11)',
            borderRadius: 24,
            backdropFilter: 'blur(20px)',
            boxShadow: '0 8px 30px rgba(0,0,0,0.4)'
          }}>

          <div className="px-8 sm:px-10 py-10">

            <div className="mb-8">
              <h1 className="text-3xl font-bold mb-1 text-white">
                Welcome back ✦
              </h1>
              <p className="text-sm text-white/50">
                Sign in to your workspace
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">

              <Field
                label="Email"
                name="email"
                type="email"
                placeholder="alex@example.com"
                value={email}
                onChange={handleChange}
                icon="✉️"
              />

              <Field
                label="Password"
                name="password"
                type="password"
                placeholder="Your password"
                value={password}
                onChange={handleChange}
                icon="🔒"
              />

              <button type="submit"
                className="w-full py-3.5 rounded-xl text-white font-bold text-sm transition-all"
                style={{
                  background: 'linear-gradient(135deg,#a855f7,#ec4899)'
                }}>

                {isLoading
                  ? <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin inline-block" />
                  : 'Login'}
              </button>

            </form>

            <p className="text-center text-sm text-white/40 mt-6">
              New user?{' '}
              <Link to="/register" className="text-purple-400">
                Create account
              </Link>
            </p>

          </div>
        </div>
      </div>
    </>
  );
}

/* Field (same UI) */
function Field({ label, name, type, placeholder, value, onChange, error, icon }) {
  return (
    <div>
      <label className="block text-xs text-white/50 mb-2">{label}</label>

      <div className="relative">
        <span className="absolute left-3 top-3 text-sm">{icon}</span>

        <input
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className="w-full pl-10 pr-4 py-3 rounded-xl text-white bg-white/5 outline-none"
          style={{
            border: error
              ? '1px solid rgba(236,72,153,0.5)'
              : '1px solid rgba(255,255,255,0.1)'
          }}
        />
      </div>

      {error && <p className="text-xs text-pink-400 mt-1">{error}</p>}
    </div>
  );
}

export default Login;