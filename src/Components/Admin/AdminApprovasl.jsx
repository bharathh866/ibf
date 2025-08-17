import React, { useEffect, useState } from "react";

function AdminApprovals() {
  const [pending, setPending] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitError, setSubmitError] = useState("");

  const token = localStorage.getItem("accessToken");

  useEffect(() => {
    if (!token) {
      setSubmitError("Not authorized");
      setLoading(false);
      return;
    }

    fetch("http://localhost:5123/api/Admin/pending-bank-employees", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch pending employees");
        return res.json();
      })
      .then((data) => {
        setPending(data);
        setLoading(false);
      })
      .catch((err) => {
        setSubmitError(err.message);
        setLoading(false);
      });
  }, [token]);

  const approveEmployee = (userId) => {
    setSubmitError(""); // Clear previous error
    fetch(`http://localhost:5123/api/Admin/approve-employee/${userId}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to approve employee");
        setPending((prev) => prev.filter((emp) => emp.userId !== userId));
      })
      .catch((err) => setSubmitError(err.message));
  };

  if (loading)
    return (
      <div className="d-flex justify-content-center align-items-center mt-5">
        <div
          className="spinner-border text-primary"
          role="status"
          aria-hidden="true"
        ></div>
        <span className="ms-2">Loading...</span>
      </div>
    );

  return (
    <div className="container mt-4" style={{ maxWidth: 900 }}>
      <h2 className="mb-4 text-center">Admin Dashboard - Approve Bank Employees</h2>

      {submitError && (
        <div
          role="alert"
          aria-live="assertive"
          className="alert alert-danger"
        >
          {submitError}
        </div>
      )}

      {pending.length === 0 ? (
        <p className="text-center fw-semibold">No pending bank employees.</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-bordered">
            <thead className="table-dark">
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Date of Birth</th>
                <th className="text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {pending.map((emp) => (
                <tr key={emp.userId}>
                  <td>{emp.fullName}</td>
                  <td>{emp.email}</td>
                  <td>{emp.phoneNumber}</td>
                  <td>{emp.dateOfBirth?.slice(0, 10)}</td>
                  <td className="text-center">
                    <button
                      className="btn btn-success btn-sm"
                      onClick={() => approveEmployee(emp.userId)}
                    >
                      Approve
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AdminApprovals;
