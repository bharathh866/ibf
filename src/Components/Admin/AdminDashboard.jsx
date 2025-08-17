import React, { useEffect, useState } from "react";
import axios from "axios";
import { Table, Button, Modal, Form } from "react-bootstrap";

export default function AdminUserManagement() {
  const [users, setUsers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    roles: ["Customer"],
    phoneNumber: "",
    address: "",
    gender: "",
    dateOfBirth: "",
    isApproved: false
  });

 
  const API_BASE = "http://localhost:5123";


  const axiosAuth = axios.create({
    baseURL: API_BASE,
  });


  axiosAuth.interceptors.request.use((config) => {
    const token = localStorage.getItem("accessToken"); 
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });


  const fetchUsers = async () => {
    try {
      const res = await axiosAuth.get("/api/Admin/users");
      setUsers(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Error fetching users", err);
      setUsers([]);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const openModal = (user = null) => {
    if (user) {
      setEditingUser(user);
      setFormData({ ...user, password: "" });
    } else {
      setEditingUser(null);
      setFormData({
        fullName: "",
        email: "",
        password: "",
        roles: ["Customer"],
        phoneNumber: "",
        address: "",
        gender: "",
        dateOfBirth: "",
        isApproved: false
      });
    }
    setShowModal(true);
  };

  const handleSave = async () => {
    try {
      if (editingUser) {
        const updateDto = {
          userId: editingUser.userId,
          fullName: formData.fullName,
          email: formData.email,
          roles: formData.roles,
          phoneNumber: formData.phoneNumber,
          address: formData.address,
          gender: formData.gender,
          dateOfBirth: formData.dateOfBirth,
          isApproved: formData.isApproved
        };
        await axiosAuth.put(`/api/Admin/users/${editingUser.userId}`, updateDto);
      } else {
        const createDto = {
          fullName: formData.fullName,
          email: formData.email,
          password: formData.password,
          roles: formData.roles,
          phoneNumber: formData.phoneNumber,
          address: formData.address,
          gender: formData.gender,
          dateOfBirth: formData.dateOfBirth,
          isApproved: formData.isApproved
        };
        await axiosAuth.post("/api/Admin/users", createDto);
      }
      setShowModal(false);
      fetchUsers();
    } catch (err) {
      if (err.response) {
        console.error("Error saving user:", err.response.status, err.response.data);
      } else {
        console.error("Error saving user:", err.message);
      }
    }
  };

  const handleDeactivate = async (id) => {
    if (window.confirm("Are you sure to deactivate this user?")) {
      try {
        await axiosAuth.delete(`/api/Admin/users/${id}`);
        fetchUsers();
      } catch (err) {
        console.error("Error deactivating user", err);
      }
    }
  };

  return (
    <div className="container mt-4">
      <h2>Admin - User Management</h2>
      <Button className="mb-3" onClick={() => openModal()}>
        + Create User
      </Button>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>ID</th>
            <th>FullName</th>
            <th>Email</th>
            <th>Roles</th>
            <th>Phone</th>
            <th>Approved</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {(Array.isArray(users) ? users : []).map((u) => (
            <tr key={u.userId}>
              <td>{u.userId}</td>
              <td>{u.fullName}</td>
              <td>{u.email}</td>
              <td>{u.roles?.join(", ")}</td>
              <td>{u.phoneNumber}</td>
              <td>{u.isApproved ? "Yes" : "No"}</td>
              <td>{u.isDeleted ? "Inactive" : "Active"}</td>
              <td>
                <Button size="sm" variant="warning" onClick={() => openModal(u)}>
                  Edit
                </Button>{" "}
                <Button size="sm" variant="danger" onClick={() => handleDeactivate(u.userId)}>
                  Deactivate
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{editingUser ? "Edit User" : "Create User"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group>
              <Form.Label>Full Name</Form.Label>
              <Form.Control
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              />
            </Form.Group>
            <Form.Group>
              <Form.Label>Email</Form.Label>
              <Form.Control
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </Form.Group>
            {!editingUser && (
              <Form.Group>
                <Form.Label>Password</Form.Label>
                <Form.Control
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />
              </Form.Group>
            )}
            <Form.Group>
              <Form.Label>Roles (comma separated)</Form.Label>
              <Form.Control
                value={formData.roles.join(", ")}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    roles: e.target.value.split(",").map((r) => r.trim())
                  })
                }
              />
            </Form.Group>
            <Form.Group>
              <Form.Label>Phone</Form.Label>
              <Form.Control
                value={formData.phoneNumber}
                onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
              />
            </Form.Group>
            <Form.Group>
              <Form.Label>Address</Form.Label>
              <Form.Control
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              />
            </Form.Group>
            <Form.Group>
              <Form.Label>Gender</Form.Label>
              <Form.Control
                value={formData.gender}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
              />
            </Form.Group>
            <Form.Group>
              <Form.Label>Date of Birth</Form.Label>
              <Form.Control
                type="date"
                value={formData.dateOfBirth ? formData.dateOfBirth.substring(0, 10) : ""}
                onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
              />
            </Form.Group>
            <Form.Group className="mt-2">
              <Form.Check
                type="checkbox"
                label="Approved"
                checked={formData.isApproved}
                onChange={(e) => setFormData({ ...formData, isApproved: e.target.checked })}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
          <Button variant="primary" onClick={handleSave}>Save</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}
