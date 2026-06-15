import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import axios from 'axios';

const Body = () => {
  const navigate = useNavigate();

  const [data, setData] = useState([]);

  const logoutfun = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  useEffect(() => {
    Notebooks();
  }, []);


  

  const Notebooks = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/notes/all",
        {
          headers: {
            Authorization: localStorage.getItem("token"),
          },
        }
      );

      setData(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const editapi = async (id) => {
    try {
      const heading = prompt("Enter updated heading");
      const author = prompt("Enter updated author");
      const content = prompt("Enter updated content");

      const editresponse = await axios.put(
        `http://localhost:5000/notes/${id}`,
        {
          heading,
          author,
          content,
        },
        {
          headers: {
            Authorization: localStorage.getItem("token"),
          },
        }
      );

      console.log(editresponse.data);

      
      Notebooks();
    } catch (error) {
      console.log(error);
    }
  };


  const deleteapi=async (id) => {
    const reponse=await axios.delete(`http://localhost:5000/notes/delete/${id}`,
      {
        headers:{
          Authorization:localStorage.getItem("token")
        }
      }
    )
    Notebooks() 
  }



   const createapi = async (id) => {
    try {
      const heading = prompt("Enter  heading");
      const author = prompt("Enter  author");
      const content = prompt("Enter  content");

      const createresponse = await axios.post(
         "http://localhost:5000/notes/create",
        {
          heading,
          author,
          content,
        },
        {
          headers: {
            Authorization: localStorage.getItem("token"),
          },
        }
      );

      console.log(createresponse)

      
      Notebooks();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h1>Welcome to my Notes</h1>

      <div style={{textAlign:"right", marginRight:"20px"}}>


      <button   style={{backgroundColor:"green",  marginRight:"20px", padding:"10px", borderRadius:"10px"}}  onClick={createapi}>Create Notebook +</button>

              <button   style={{backgroundColor:"red", padding:"10px", borderRadius:"10px"}} onClick={logoutfun}>Logout</button>  

      </div>

      {data.map((element) => {
        return (
          <div
            key={element._id}
            style={{
              backgroundColor: "lightblue",
              padding: "10px",
              borderRadius: "10px",
              border: "2px solid black",
              width: "40%",
              textAlign: "center",
              margin: "10px",
            }}
          >
            <h1>{element.heading}</h1>
            <p>{element.author}</p>
            <p>{element.content}</p>

            <div>
              <button
                onClick={() => editapi(element._id)}
                style={{
                  margin: "10px",
                  backgroundColor: "green",
                  padding: "10px 30px",
                  border: "none",
                  fontSize: "30px",
                  borderRadius: "20px",
                }}
              >
                Edit
              </button>

              <button

              onClick={() => deleteapi(element._id)}
                style={{
                  margin: "10px",
                  backgroundColor: "red",
                  padding: "10px 30px",
                  border: "none",
                  fontSize: "30px",
                  borderRadius: "20px",
                }}
              >
                Delete
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Body;