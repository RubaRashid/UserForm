import React, { useEffect, useState } from "react";
import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";
import axios from "axios";

const UserTable = ({ setEditUser }) => {
    const [users, setUsers] = useState([]);

    // GET API
    const getUsers = async () => {
        try {
            const response = await axios.get("http://localhost:5000/api/users/View");
            setUsers(response.data);
        } catch (error) {
            console.log("Error fetching users:", error.message);
        }
    };

 const deleteUser = async (id) => {

    const confirmDelete = window.confirm(
        "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) return;

    try {
        await axios.delete(`http://localhost:5000/api/users/Delete/${id}`);
        getUsers(); // refresh table
    } catch (error) {
        console.log("Delete Error:", error.response?.data || error.message);
    }
};


    const updateUser = async (id) => {
        const newName = prompt("Enter new name:");
        const newEmail = prompt("Enter new email:");

        if (!newName || !newEmail) return;

        try {
            await axios.put(`http://localhost:5000/api/users/Edit/${id}`, {
                UserName: newName,
                Email: newEmail
            });

            getUsers(); // refresh table
        } catch (error) {
            console.log(error.message);
        }
    };

    useEffect(() => {
        getUsers();
    }, []);


    return (
        <div className="container mt-4">

            <h3 className="text-center mb-3">Users Table</h3>

            <Table striped bordered hover responsive>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>User Name</th>
                        <th>Email</th>
                        <th>Created Date</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {users.length > 0 ? (
                        users.map((user, index) => (
                            <tr key={user._id}>
                                <td>{index + 1}</td>
                                <td>{user.UserName}</td>
                                <td>{user.Email}</td>
                                <td>
                                    {new Date(user.CreatedDate).toLocaleDateString()}
                                </td>

                                <td>
                                    <Button
                                        variant="warning"
                                        size="sm"
                                        className="me-2"
                                        onClick={() => setEditUser(user)}
                                    >
                                        Edit
                                    </Button>

                                    <Button
                                        variant="danger"
                                        size="sm"
                                        onClick={() => deleteUser(user._id)}
                                    >
                                        Delete
                                    </Button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="5" className="text-center">
                                No Users Found
                            </td>
                        </tr>
                    )}
                </tbody>
            </Table>

        </div>
    );
};

export default UserTable;