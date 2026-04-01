import axios from "axios"

const register = async (formData) => {
  const response = await axios.post("/api/auth/register", formData)


  const userData = {
    ...response.data.user
  }

  localStorage.setItem("user", JSON.stringify(userData))
  return userData
}

const login = async (formData) => {
  const response = await axios.post("/api/auth/login", formData)


  const userData = {
    ...response.data.user,
    token: response.data.token
  }

  localStorage.setItem("user", JSON.stringify(userData))
  return userData
}

const authService = { register, login }
export default authService