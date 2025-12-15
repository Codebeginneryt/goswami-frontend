import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useGetPackagesQuery } from '../store/api/apiSlice'

const Home = () => {
  const { data: packages = [], isLoading, error } = useGetPackagesQuery()

  return (
    <div className="main" id="top">
      <Navbar />
      
      {/* Hero Section */}
      <section className="py-5 py-md-7">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 py-5 py-xl-5 py-xxl-7">
              <h1 className="display-3 text-1000 fw-normal text-center text-lg-start">Goswami Holidays</h1>
              <h1 className="display-3 text-primary fw-bold text-center text-lg-start">Hub</h1>
              <div className="pt-5">
                <div className="text-center text-lg-start">
                  <p className="lead mb-4">Discover amazing holiday packages</p>
                  <a href="#packages" className="btn btn-secondary btn-lg">Explore Packages</a>
                </div>
              </div>
            </div>
            <div className="col-lg-6 d-none d-lg-block">
              <img src="/assets/img/gallery/hero-section-1.png" alt="Hero" className="img-fluid rounded" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-5 overflow-hidden">
        <div className="container-fluid">
          <div className="row g-0">
            <div className="col-lg-6 px-0">
              <img className="img-fluid w-100 h-100" src="/assets/img/gallery/hero-section-2.png" alt="Features" style={{objectFit: 'cover', minHeight: '400px'}} />
            </div>
            <div className="col-lg-6 px-0 bg-primary-gradient">
              <div className="p-4 p-md-6 p-xl-8">
                <div className="d-flex align-items-center mb-5">
                  <img className="img-fluid me-3 me-md-4" src="/assets/img/icons/locations.png" alt="..." width="60" />
                  <div>
                    <h5 className="fw-bold text-light mb-0">Visit the greatest places</h5>
                  </div>
                </div>
                <div className="d-flex align-items-center mb-5">
                  <img className="img-fluid me-3 me-md-4" src="/assets/img/icons/schedule.png" alt="..." width="60" />
                  <div>
                    <h5 className="fw-bold text-light mb-0">Make your own plans.</h5>
                  </div>
                </div>
                <div className="d-flex align-items-center mb-5">
                  <img className="img-fluid me-3 me-md-4" src="/assets/img/icons/save.png" alt="..." width="60" />
                  <div>
                    <h5 className="fw-bold text-light mb-0">Save 50% on your next trip</h5>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section id="packages" className="py-5 py-md-7">
        <div className="container">
          <div className="row">
            <div className="col-lg-7 mx-auto text-center mb-5">
              <h2 className="fw-bold fs-2 fs-md-3 fs-lg-4 mb-3">Holiday Packages</h2>
              <p className="text-muted">Choose from our amazing collection of holiday packages</p>
            </div>
          </div>
          {isLoading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : error ? (
            <div className="text-center py-5">
              <p className="text-danger">Error loading packages. Please try again later.</p>
            </div>
          ) : packages.length === 0 ? (
            <div className="text-center py-5">
              <p className="text-muted">No packages available at the moment.</p>
            </div>
          ) : (
            <div className="row g-4">
              {packages.map((pkg) => (
                <div key={pkg._id} className="col-12 col-sm-6 col-lg-4">
                  <div className="card h-100 shadow-sm border-0 overflow-hidden">
                    <div className="position-relative" style={{height: '250px', overflow: 'hidden'}}>
                      <img 
                        className="img-fluid w-100 h-100" 
                        src={pkg.image || '/assets/img/gallery/maldives.png'} 
                        alt={pkg.name}
                        style={{objectFit: 'cover'}}
                      />
                      <div className="position-absolute top-0 start-0 w-100 h-100 bg-voyage-gradient"></div>
                    </div>
                    <div className="card-body">
                      <h5 className="card-title fw-bold mb-3">{pkg.name}</h5>
                      <div className="d-flex align-items-center mb-3 flex-wrap">
                        <span className="text-muted me-3 mb-2">
                          <i className="fas fa-map-marker-alt text-primary me-1"></i>
                          {pkg.destination}
                        </span>
                        <span className="text-muted mb-2">
                          <i className="fas fa-calendar text-primary me-1"></i>
                          {pkg.duration} days
                        </span>
                      </div>
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        {pkg.rating && (
                          <div>
                            <i className="fas fa-star text-warning"></i>
                            <span className="ms-1">{pkg.rating}</span>
                          </div>
                        )}
                      </div>
                      <Link to={`/package/${pkg._id}`} className="btn btn-primary w-100">
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Popular Places */}
      <section className="py-5 py-md-7" id="destinations">
        <div className="container">
          <div className="row g-3">
            <div className="col-12 col-lg-4">
              <div className="bg-primary-gradient h-100 rounded p-4 p-md-6 text-light">
                <img className="mb-4" src="/assets/img/icons/icon-location.svg" alt="..." width="50" />
                <h2 className="mb-3 text-light">Popular places</h2>
                <p className="mb-0">Enjoy the benefits of our packages to the sites where our visitors have more fun. Properly arranged with low costing.</p>
              </div>
            </div>
            <div className="col-6 col-lg-4">
              <div className="card h-100 border-0 overflow-hidden">
                <div className="position-relative" style={{height: '300px', overflow: 'hidden'}}>
                  <img className="img-fluid w-100 h-100" src="/assets/img/gallery/agra.png" alt="Agra" style={{objectFit: 'cover'}} />
                  <div className="position-absolute bottom-0 start-0 w-100 p-3 bg-voyage-gradient">
                    <h4 className="text-white mb-1">Agra</h4>
                    <span className="text-light small">
                      <i className="fas fa-gift me-1"></i>10 Packages
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-6 col-lg-4">
              <div className="card h-100 border-0 overflow-hidden">
                <div className="position-relative" style={{height: '300px', overflow: 'hidden'}}>
                  <img className="img-fluid w-100 h-100" src="/assets/img/gallery/kualalumpur.png" alt="Kuala Lumpur" style={{objectFit: 'cover'}} />
                  <div className="position-absolute bottom-0 start-0 w-100 p-3 bg-voyage-gradient">
                    <h4 className="text-white mb-1">Kuala Lumpur</h4>
                    <span className="text-light small">
                      <i className="fas fa-gift me-1"></i>10 Packages
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Home
