import { useParams, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useGetPackageQuery, useCreateBookingMutation } from '../store/api/apiSlice'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const BookingForm = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: packageData, isLoading } = useGetPackageQuery(id)
  const [createBooking, { isLoading: isSubmitting }] = useCreateBookingMutation()
  
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm({
    defaultValues: {
      numberOfAdults: 1,
      numberOfChildren: 0
    }
  })

  const numberOfAdults = watch('numberOfAdults') || 1
  const numberOfChildren = watch('numberOfChildren') || 0

  const onSubmit = async (data) => {
    try {
      const bookingData = {
        packageId: id,
        packageName: packageData.name,
        ...data
      }
      
      const result = await createBooking(bookingData).unwrap()
      
      if (result.success) {
        alert('Booking successful! You will receive a confirmation email shortly.')
        navigate('/')
      }
    } catch (error) {
      console.error('Error submitting booking:', error)
      alert(error?.data?.message || 'Error submitting booking. Please try again.')
    }
  }

  if (isLoading) {
    return (
      <div>
        <Navbar />
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  if (!packageData) {
    return (
      <div>
        <Navbar />
        <div className="container py-5 text-center">
          <h2>Package not found</h2>
          <button onClick={() => navigate('/')} className="btn btn-primary mt-3">Go Back Home</button>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div>
      <Navbar />
      <div className="container py-4 py-md-5">
        <h2 className="mb-4">Book Your Package</h2>
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="card mb-4 border-0 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">{packageData.name}</h5>
                <p className="text-muted mb-2">
                  <i className="fas fa-map-marker-alt text-primary me-2"></i>
                  {packageData.destination}
                  <span className="ms-3">
                    <i className="fas fa-calendar text-primary me-2"></i>
                    {packageData.duration} days
                  </span>
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="card border-0 shadow-sm">
                <div className="card-body p-4">
                  <h4 className="mb-4">Personal Information</h4>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">First Name *</label>
                      <input
                        type="text"
                        className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                        {...register('firstName', { required: 'First name is required' })}
                      />
                      {errors.firstName && (
                        <div className="invalid-feedback">{errors.firstName.message}</div>
                      )}
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Last Name *</label>
                      <input
                        type="text"
                        className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                        {...register('lastName', { required: 'Last name is required' })}
                      />
                      {errors.lastName && (
                        <div className="invalid-feedback">{errors.lastName.message}</div>
                      )}
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Email *</label>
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
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Phone *</label>
                      <input
                        type="tel"
                        className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                        {...register('phone', {
                          required: 'Phone is required',
                          pattern: {
                            value: /^[0-9+\-\s()]{10,}$/,
                            message: 'Please enter a valid phone number'
                          }
                        })}
                      />
                      {errors.phone && (
                        <div className="invalid-feedback">{errors.phone.message}</div>
                      )}
                    </div>
                  </div>

                  <h4 className="mb-3 mt-4">Address Information</h4>
                  <div className="mb-3">
                    <label className="form-label">Address *</label>
                    <input
                      type="text"
                      className={`form-control ${errors.address ? 'is-invalid' : ''}`}
                      {...register('address', { required: 'Address is required' })}
                    />
                    {errors.address && (
                      <div className="invalid-feedback">{errors.address.message}</div>
                    )}
                  </div>

                  <div className="row">
                    <div className="col-md-4 mb-3">
                      <label className="form-label">City *</label>
                      <input
                        type="text"
                        className={`form-control ${errors.city ? 'is-invalid' : ''}`}
                        {...register('city', { required: 'City is required' })}
                      />
                      {errors.city && (
                        <div className="invalid-feedback">{errors.city.message}</div>
                      )}
                    </div>
                    <div className="col-md-4 mb-3">
                      <label className="form-label">State *</label>
                      <input
                        type="text"
                        className={`form-control ${errors.state ? 'is-invalid' : ''}`}
                        {...register('state', { required: 'State is required' })}
                      />
                      {errors.state && (
                        <div className="invalid-feedback">{errors.state.message}</div>
                      )}
                    </div>
                    <div className="col-md-4 mb-3">
                      <label className="form-label">Zip Code *</label>
                      <input
                        type="text"
                        className={`form-control ${errors.zipCode ? 'is-invalid' : ''}`}
                        {...register('zipCode', { required: 'Zip code is required' })}
                      />
                      {errors.zipCode && (
                        <div className="invalid-feedback">{errors.zipCode.message}</div>
                      )}
                    </div>
                  </div>

                  <h4 className="mb-3 mt-4">Travel Details</h4>
                  <div className="row">
                    <div className="col-md-4 mb-3">
                      <label className="form-label">Number of Adults *</label>
                      <input
                        type="number"
                        min="1"
                        className={`form-control ${errors.numberOfAdults ? 'is-invalid' : ''}`}
                        {...register('numberOfAdults', {
                          required: 'At least 1 adult is required',
                          min: { value: 1, message: 'At least 1 adult is required' }
                        })}
                      />
                      {errors.numberOfAdults && (
                        <div className="invalid-feedback">{errors.numberOfAdults.message}</div>
                      )}
                    </div>
                    <div className="col-md-4 mb-3">
                      <label className="form-label">Number of Children</label>
                      <input
                        type="number"
                        min="0"
                        className="form-control"
                        {...register('numberOfChildren', { min: 0 })}
                      />
                    </div>
                    <div className="col-md-4 mb-3">
                      <label className="form-label">Travel Date *</label>
                      <input
                        type="date"
                        min={new Date().toISOString().split('T')[0]}
                        className={`form-control ${errors.travelDate ? 'is-invalid' : ''}`}
                        {...register('travelDate', { required: 'Travel date is required' })}
                      />
                      {errors.travelDate && (
                        <div className="invalid-feedback">{errors.travelDate.message}</div>
                      )}
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Special Requests</label>
                    <textarea
                      className="form-control"
                      rows="3"
                      {...register('specialRequests')}
                      placeholder="Any special requests or requirements..."
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="btn btn-primary btn-lg w-100" 
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Submitting...' : 'Confirm Booking'}
                  </button>
                </div>
              </div>
            </form>
          </div>

          <div className="col-lg-4 z-[0]">
            <div className="card shadow-lg border-0 sticky-top" style={{top: '100px'}}>
              <div className="card-body p-4">
                <h5 className="card-title mb-4">Booking Summary</h5>
                <div className="mb-3">
                  <p className="mb-2"><strong>Package:</strong> {packageData.name}</p>
                  <p className="mb-2"><strong>Destination:</strong> {packageData.destination}</p>
                  <p className="mb-0"><strong>Duration:</strong> {packageData.duration} days</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default BookingForm
