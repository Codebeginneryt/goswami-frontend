import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { useAdminLoginMutation } from '../store/api/apiSlice'

const AdminLogin = () => {
  const navigate = useNavigate()
  const [adminLogin, { isLoading, error }] = useAdminLoginMutation()
  
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm()

  const onSubmit = async (data) => {
    try {
      const result = await adminLogin(data).unwrap()
      if (result.success) {
        localStorage.setItem('adminToken', result.token)
        navigate('/admin/dashboard')
      }
    } catch (err) {
      console.error('Login error:', err)
    }
  }

  return (
    <div className="min-vh-100 d-flex align-items-center bg-light" style={{paddingTop: '80px'}}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-4">
            <div className="card shadow-lg border-0">
              <div className="card-body p-4 p-md-5">
                <h2 className="text-center mb-4">Admin Login</h2>
                {error && (
                  <div className="alert alert-danger" role="alert">
                    {error?.data?.message || 'Invalid credentials'}
                  </div>
                )}
                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                      {...register('email', {
                        required: 'Email is required',
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: 'Invalid email format'
                        }
                      })}
                    />
                    {errors.email && (
                      <div className="invalid-feedback">{errors.email.message}</div>
                    )}
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input
                      type="password"
                      className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                      {...register('password', { required: 'Password is required' })}
                    />
                    {errors.password && (
                      <div className="invalid-feedback">{errors.password.message}</div>
                    )}
                  </div>
                  <button type="submit" className="btn btn-primary w-100" disabled={isLoading}>
                    {isLoading ? 'Logging in...' : 'Login'}
                  </button>
                </form>
                <div className="text-center mt-3">
                  <a href="/" className="text-decoration-none">Back to Home</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminLogin
