const Footer = () => {
  return (
    <section className="py-5 overflow-hidden bg-light">
      <div className="container">
        <div className="row g-4">
          <div className="col-12 col-md-6 col-lg-6">
            <div className="py-3 py-md-4">
              <img className="d-inline-block mb-3" src="/assets/img/logo1.png" width="120" alt="logo" />
              <ul className="list-unstyled">
                <li className="mb-2"><a className="text-800 fw-bold text-decoration-none" href="#!">News</a></li>
                <li className="mb-2"><a className="text-800 fw-bold text-decoration-none" href="#!">Terms & Conditions</a></li>
                <li className="mb-2"><a className="text-800 fw-bold text-decoration-none" href="#!">Privacy</a></li>
                <li className="mb-2"><a className="text-800 fw-bold text-decoration-none" href="#!">About Us</a></li>
                <li className="mb-2"><a className="text-800 fw-bold text-decoration-none" href="#!">FAQs</a></li>
              </ul>
            </div>
          </div>
          <div className="col-12 col-md-6 col-lg-6 bg-primary-gradient rounded">
            <div className="p-4 p-md-5 text-light">
              <p className="mb-2">
                <i className="fas fa-phone-alt me-3"></i>
                <span>8447643221</span>
              </p>
              <p className="mb-2">
                <i className="fas fa-envelope me-3"></i>
                <span>care.goswamiholidayshub@gmail.com</span>
              </p>
              <p className="mb-4">
                <i className="fas fa-map-marker-alt me-3"></i>
                <span className="lh-lg">Noida Sec-63 Block A Pincode 201301</span>
              </p>
              <div className="mb-3">
                <a href="#!" className="me-3">
                  <img src="/assets/img/icons/facebook.svg" alt="Facebook" width="30" />
                </a>
                <a href="#!" className="me-3">
                  <img src="/assets/img/icons/twitter.svg" alt="Twitter" width="30" />
                </a>
                <a href="#!">
                  <img src="/assets/img/icons/instagram.svg" alt="Instagram" width="30" />
                </a>
              </div>
              <p className="mt-3 text-light text-center text-md-start small mb-0">
                Made with <i className="fas fa-heart text-danger"></i> by Goswami Holidays Hub
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Footer
