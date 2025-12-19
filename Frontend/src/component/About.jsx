import "../app.css";

function About() {
  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h2 className="fw-bold display-5">About BookScape</h2>
        <p className="text-muted fs-5">
          A MERN stack based Book Management Web Application
        </p>
      </div>
      <div className="row g-4">
        <div className="col-md-4">
          <div className="card h-100 shadow-hover text-center p-4 border-0">
            <div className="card-body">
              <h5 className="card-title fs-4 mb-3">📚 Project Overview</h5>
              <p className="card-text text-muted">
                BookScape helps users explore and manage books through a fast,
                responsive interface powered by MERN stack technologies.
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100 shadow-hover text-center p-4 border-0">
            <div className="card-body">
              <h5 className="card-title fs-4 mb-3">⚙️ Key Features</h5>
              <ul className="list-unstyled card-text text-muted">
                <li>✔️ Browse book collection</li>
                <li>✔️ REST API integration</li>
                <li>✔️ Responsive UI</li>
                <li>✔️ Fast performance</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100 shadow-hover text-center p-4 border-0">
            <div className="card-body">
              <h5 className="card-title fs-4 mb-3">🚀 Tech Stack</h5>
              <p className="card-text text-muted">
                React.js, Node.js, Express.js, MongoDB, Bootstrap
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
