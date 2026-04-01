import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { registerUser } from '../features/auth/authSlice';

const Bg = () => (
  <div className="fixed inset-0 -z-10 overflow-hidden" style={{ background: '#06040f' }}>
    <div className="animate-orb absolute w-96 h-96 rounded-full top-[-80px] right-[-80px] opacity-25"
      style={{ background: '#22d3ee', filter: 'blur(90px)' }} />
    <div className="animate-orb absolute w-80 h-80 rounded-full bottom-[-60px] left-[-60px] opacity-25"
      style={{ background: '#a855f7', filter: 'blur(80px)', animationDelay: '-5s' }} />
    <div className="animate-orb absolute w-56 h-56 rounded-full top-1/3 left-1/2 opacity-20"
      style={{ background: '#ec4899', filter: 'blur(70px)', animationDelay: '-10s' }} />
  </div>
);

function Register() {

  const { user, isLoading, isError, message } = useSelector(state => state.auth)

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  })

  const { name, email, password, confirmPassword } = formData

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
  e.preventDefault()

  // 🔥 NEW VALIDATION
  if (!name || !email || !password || !confirmPassword) {
    toast.error("Please fill all details", { position: "top-center" })
    return
  }

  if (password !== confirmPassword) {
    toast.error("Passwords Not Match!", { position: "top-center" })
  } else {
    dispatch(registerUser({ name, email, password }))
  }
}
 useEffect(() => {
  if (isLoading && !isError) {
    navigate("/login")   // ✅ redirect to login
  }

  if (isError && message) {
    toast.error(message, { position: "top-center" })
  }
}, [isLoading, isError, message, navigate])
  if (isLoading) {
    return (
      <div className="text-center my-6 text-6xl font-bold">Loading...</div>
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
            backdropFilter: 'blur(28px)',
            boxShadow: '0 8px 40px rgba(0,0,0,0.5)'
          }}>

          <div className="px-8 sm:px-10 py-10">

            <div className="mb-8">
              <h1 className="text-3xl font-extrabold mb-1 text-white">
                Join Aura ✦
              </h1>
              <p className="text-sm text-white/40">
                Create your workspace
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">

              <Field label="Full Name" name="name" type="text"
                placeholder="Alex Johnson"
                value={name}
                onChange={handleChange}
                icon="👤"
              />

              <Field label="Email" name="email" type="email"
                placeholder="alex@example.com"
                value={email}
                onChange={handleChange}
                icon="✉️"
              />

              <Field label="Password" name="password" type="password"
                placeholder="Create password"
                value={password}
                onChange={handleChange}
                icon="🔒"
              />

              <Field label="Confirm Password" name="confirmPassword" type="password"
                placeholder="Repeat password"
                value={confirmPassword}
                onChange={handleChange}
                icon="🛡️"
              />

              <button type="submit"
                className="w-full py-3.5 rounded-xl text-white font-bold text-sm"
                style={{ background: 'linear-gradient(135deg,#22d3ee,#a855f7)' }}>
                Create Account →
              </button>

            </form>

            <p className="text-center text-sm text-white/40 mt-6">
              Already have an account?{' '}
              <Link to="/login" className="text-cyan-400">
                Sign in
              </Link>
            </p>

          </div>
        </div>
      </div>
    </>
  );
}

/* Field */
function Field({ label, name, type, placeholder, value, onChange, icon }) {
  return (
    <div>
      <label className="block text-xs text-white/40 mb-2">{label}</label>

      <div className="relative">
        <span className="absolute left-3 top-3">{icon}</span>

        <input
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className="w-full pl-10 pr-4 py-3 rounded-xl text-white bg-white/5 outline-none"
          style={{ border: '1px solid rgba(255,255,255,0.1)' }}
        />
      </div>
    </div>
  );
}

export default Register;