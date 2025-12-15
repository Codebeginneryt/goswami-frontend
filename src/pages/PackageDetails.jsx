import { useParams, Link } from 'react-router-dom'
import { useGetPackageQuery } from '../store/api/apiSlice'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const PackageDetails = () => {
  const { id } = useParams()
  const { data: packageData, isLoading, error } = useGetPackageQuery(id)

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

  if (error || !packageData) {
    return (
      <div>
        <Navbar />
        <div className="container py-5 text-center">
          <h2>Package not found</h2>
          <p className="text-muted mb-4">The package you're looking for doesn't exist.</p>
          <Link to="/" className="btn btn-primary">Go Back Home</Link>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div>
      <Navbar />
      <div className="container py-4 py-md-5">
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="mb-4">
              <img 
                src={packageData.image || '/assets/img/gallery/maldives.png'} 
                alt={packageData.name}
                className="img-fluid rounded w-100"
                style={{height: '400px', objectFit: 'cover'}}
              />
            </div>
            <h1 className="mb-3">{packageData.name}</h1>
            <div className="d-flex align-items-center flex-wrap mb-4 gap-3">
              <span className="d-flex align-items-center">
                <i className="fas fa-map-marker-alt text-primary me-2"></i>
                <strong>{packageData.destination}</strong>
              </span>
              <span className="d-flex align-items-center">
                <i className="fas fa-calendar text-primary me-2"></i>
                <strong>{packageData.duration} days</strong>
              </span>
              {packageData.rating && (
                <span className="d-flex align-items-center">
                  <i className="fas fa-star text-warning me-2"></i>
                  <strong>{packageData.rating}</strong>
                </span>
              )}
            </div>
            <div className="mb-4">
              <h4 className="mb-3">Description</h4>
              <p className="text-muted">
                {packageData.description || 'Experience an amazing holiday with this package. Includes accommodation, meals, and activities.'}
              </p>
            </div>
            {packageData.inclusions && packageData.inclusions.length > 0 && (
              <div className="mb-4">
                <h4 className="mb-3">What's Included</h4>
                <ul className="list-unstyled">
                  {packageData.inclusions.map((item, index) => (
                    <li key={index} className="mb-2">
                      <i className="fas fa-check-circle text-success me-2"></i>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <div className="col-lg-4 z-[10]">
            <div className="card shadow-lg border-0" style={{top: '100px'}}>
              <div className="card-body p-4">
                <h3 className="card-title mb-4">Book This Package</h3>
                <Link 
                  to={`/booking/${id}`} 
                  className="btn btn-primary btn-lg w-100 mb-4"
                >
                  Book Now
                </Link>
                <hr />
                <div className="mt-4">
                  <h5 className="mb-3">Package Details</h5>
                  <div className="mb-2">
                    <strong>Destination:</strong>
                    <span className="ms-2">{packageData.destination}</span>
                  </div>
                  <div className="mb-2">
                    <strong>Duration:</strong>
                    <span className="ms-2">{packageData.duration} days</span>
                  </div>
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

export default PackageDetails
