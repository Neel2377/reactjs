import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Form.css";

function Form() {
  const [count, setCount] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    setCount(count + 1);
    window.location.href="https://www.nvidia.com/en-in/";
  };
  

  return (
    <>
      <h2 className="text-center mt-1">Login</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="exampleInputEmail1" className="form-label">
            Email address:
          </label>
          <input
            type="email"
            className="form-control"
            id="exampleInputEmail1"
            aria-describedby="emailHelp"
          />
        </div>

        <div className="mb-3">
          <label htmlFor="exampleInputPassword1" className="form-label">
            Password:
          </label>
          <input
            type="password"
            className="form-control"
            id="exampleInputPassword1"
          />
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Submit {count > 0 && `(${count})`}
        </button>
      </form>
    </>
  );
}

export default Form;
