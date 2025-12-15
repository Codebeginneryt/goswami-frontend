import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGetBookingsQuery } from '../store/api/apiSlice'

const AdminDashboard = () => {
  const navigate = useNavigate()
  const { data, isLoading, error } = useGetBookingsQuery()

  useEffect(() => {
    const token = localStorage.getItem('adminToken')
    if (!token) {
      navigate('/admin/login')
    }
  }, [navigate])

  const handleLogout = () => {
    localStorage.removeItem('adminToken')
    navigate('/admin/login')
  }

  if (isLoading) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light" style={{paddingTop: '80px'}}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    )
  }

  if (error) {
    if (error?.status === 401) {
      localStorage.removeItem('adminToken')
      navigate('/admin/login')
      return null
    }
  }

  const bookings = data?.bookings || []
  const stats = data?.stats || {
    totalBookings: 0,
    pendingBookings: 0
  }

  return (
    <div className="min-vh-100 bg-light" style={{paddingTop: '80px'}}>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary fixed-top">
        <div className="container-fluid">
          <span className="navbar-brand mb-0 h1">Admin Dashboard</span>
          <button className="btn btn-outline-light" onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <div className="container py-4 py-md-5">
        <h1 className="mb-4">Bookings Dashboard</h1>

        {/* Stats Cards */}
        <div className="row g-3 g-md-4 mb-4">
          <div className="col-12 col-md-4">
            <div className="card bg-primary text-white border-0 shadow">
              <div className="card-body p-4">
                <h5 className="card-title mb-2">Total Bookings</h5>
                <h2 className="mb-0">{stats.totalBookings}</h2>
              </div>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="card bg-warning text-white border-0 shadow">
              <div className="card-body p-4">
                <h5 className="card-title mb-2">Pending Bookings</h5>
                <h2 className="mb-0">{stats.pendingBookings}</h2>
              </div>
            </div>
          </div>
        </div>

        {/* Bookings Table */}
        <div className="card border-0 shadow">
          <div className="card-header bg-white py-3">
            <h5 className="mb-0">All Bookings</h5>
          </div>
          <div className="card-body p-0">
            {bookings.length === 0 ? (
              <div className="text-center py-5">
                <p className="text-muted">No bookings found</p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Booking ID</th>
                      <th>Customer</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Package</th>
                      <th>Travel Date</th>
                      <th>Guests</th>
                      <th>Status</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((booking) => (
                      <tr key={booking._id}>
                        <td><small className="text-muted">{booking._id.slice(-8)}</small></td>
                        <td>{booking.firstName} {booking.lastName}</td>
                        <td><small>{booking.email}</small></td>
                        <td>{booking.phone}</td>
                        <td><small>{booking.packageName}</small></td>
                        <td>{new Date(booking.travelDate).toLocaleDateString()}</td>
                        <td>{booking.numberOfAdults}A {booking.numberOfChildren > 0 && `${booking.numberOfChildren}C`}</td>
                        <td>
                          <span className={`badge ${booking.status === 'confirmed' ? 'bg-success' : booking.status === 'cancelled' ? 'bg-danger' : 'bg-warning'}`}>
                            {booking.status}
                          </span>
                        </td>
                        <td><small>{new Date(booking.createdAt).toLocaleDateString()}</small></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
