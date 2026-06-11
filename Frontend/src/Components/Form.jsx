import React, { useEffect, useState } from "react";
import axios from "axios";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";

const UserForm = ({ onUserAdded, editUser, setEditUser }) => {

  const [UserName, setUserName] = useState("");
  const [Email, setEmail] = useState("");

  // POST API
  // const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   if (!UserName || !Email) {
  //     alert("Please fill all fields");
  //     return;
  //   }

  //   try {
  //     await axios.post("http://localhost:5000/api/users/Insert", {
  //       UserName,
  //       Email
  //     });

  //     setUserName("");
  //     setEmail("");

  //     // table refresh
  //     if (onUserAdded) {
  //       onUserAdded();
  //     }

  //   } catch (error) {
  //     console.log("Error:", error.message);
  //   }
  // };


  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      if (editUser) {

        await axios.put(
          `http://localhost:5000/api/users/Edit/${editUser._id}`,
          {
            UserName,
            Email
          }
        );

        alert("User Updated Successfully");

        setEditUser(null);

      } else {

        await axios.post(
          "http://localhost:5000/api/users/Insert",
          {
            UserName,
            Email
          }
        );

        alert("User Added Successfully");
      }

      setUserName("");
      setEmail("");

      window.location.reload();

    } catch (error) {

      console.log(error);

    }
  };


  useEffect(() => {

    if (editUser) {
      setUserName(editUser.UserName);
      setEmail(editUser.Email);
    }

  }, [editUser]);



  return (
    <div className="container mt-4">

      <h3 className="text-center mb-3">Add User</h3>

      <Form onSubmit={handleSubmit}>

        <Form.Group className="mb-3">
          <Form.Label>User Name</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter name"
            value={UserName}
            onChange={(e) => setUserName(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="email"
            placeholder="Enter email"
            value={Email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Form.Group>

        {/* <Button variant="primary" type="submit">
          Add User
        </Button> */}

        <Button variant="primary" type="submit">

          {editUser ? "Update User" : "Add User"}

        </Button>

      </Form>

    </div>
  );
};

export default UserForm;