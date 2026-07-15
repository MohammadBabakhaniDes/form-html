import "./App.css";

function App() {
  return (
    <>
      <div className="div">
        <h1>
          Form<span style={{color: "#d29511"}}>Get</span>
        </h1>
        <form action="">
          <div>
            <label for="firstname">Full Name:</label>
            <input
              className="in1"
              type="text"
              name="firstname"
              id="firstname"
              required
              placeholder="First Name"
            />
          </div>

          <div>
            <label for="password">Password:</label>
            <input
              className="in2"
              id="password"
              type="password"
              name="password"
              placeholder="Password"
            />
          </div>

          <div>
            <label>City:</label>
            <select className="in3" name="city" id="city">
              <option value="">(Select City)</option>
              <option value="Bidgol">Bidgol</option>
              <option value="Tehran">Tehran</option>
              <option value="Shiraz">Shiraz</option>
              <option value="Isfahan">Isfahan</option>
            </select>
          </div>

          <div>
            <label for="email">Email:</label>
            <input
              className="in4"
              type="email"
              name="email"
              id="email"
              placeholder="Email"
            />
          </div>

          <div>
            <label for="bio">Bio:</label>
            <textarea
              className="in5"
              placeholder="your biographi is ....."
              name="bio"
              id="bio"
              cols="50"
              rows="15"
            ></textarea>
          </div>

          <div>
            <label for="search">Search:</label>
            <input
              className="in6"
              type="search"
              id="search"
              placeholder="Search"
              name="search"
            />
          </div>

          <div id="button">
            <button>
              <span>Submit</span>
            </button>
            <input className="reset" type="reset" value="Reset Form" />
          </div>
        </form>
      </div>

      <div
        style={{
          width: "60%",
          margin: "0 auto",
          textAlign: "center",
          background: "white",
          padding: "30px 0",
          borderRadius: "8px",
          marginBottom: "40px",
        }}
      >
        <h2>Pagination with Rounded Borders</h2>
        <div className="pagination">
          <a href="#">&laquo;</a>
          <a href="#">1</a>
          <a className="active" href="#">
            2
          </a>
          <a href="#">3</a>
          <a href="#">4</a>
          <a href="#">5</a>
          <a href="#">6</a>
          <a href="#">&raquo;</a>
        </div>
      </div>
    </>
  );
}

export default App;
