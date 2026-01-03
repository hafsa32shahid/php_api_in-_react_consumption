import axios from 'axios'
import {Link} from 'react-router-dom'
import { useEffect, useState } from 'react';

const Get = () => {
  const [users,setUsers]= useState([]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost/hafsa-folder/php_react/get_react.php", {
          headers: {
            "Content-Type": "application/json",
          },
        });
        
      if (response.data.status === "success") {
        setUsers(response.data.data); 
      } else {
        console.error("Error in response:", response.data.message);
      }
       
      } catch (error) {
        console.error("Error fetching data:", error);
      }
     
    };

    fetchData(); 
  }, []);
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4 font-mono">
      <Link to={"/add-user"} className='w-[150px] h-[50px] bg-amber-400 border-0 rounded-full py-3 text-center ms-56 my-5 text-white self-start'>Add user</Link>
      <div className="w-full max-w-4xl bg-white shadow-lg rounded-xl overflow-hidden">
        <h2 className="text-2xl font-bold text-center text-amber-500 py-6 border-b border-gray-200">
          Users Table
        </h2>
        <table className="min-w-full table-auto">
          <thead className="bg-amber-300 text-white">
            <tr>
              <th className="py-3 px-4 text-left">ID</th>
              <th className="py-3 px-4 text-left">Name</th>
              <th className="py-3 px-4 text-left">Email</th>
              <th className="py-3 px-4 text-left">Password</th>
              <th className="py-3 px-4 text-left">Action</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 divide-y divide-gray-200">
           {
           users.map((user, idx) => {
                return (
                  <tr key={idx} className="hover:bg-gray-50">
                    <td className="py-3 px-4">{user.id}</td>
                    <td className="py-3 px-4">{user.name}</td>
                    <td className="py-3 px-4">{user.email}</td>
                    <td className="py-3 px-4">{user.password}</td>
                    <td className='py-3 px-4 flex gap-3'>
                      <Link to={`/edit-user/${user.id}`} className='w-[100px] h-[30px] bg-green-600 border-0 rounded-full pt-1 text-center text-white'>Edit</Link>
                       <Link to={`/dlete-confirm-user/${user.id}`} className='w-[100px] h-[30px] bg-red-500 border-0 rounded-full pt-1 text-center text-white'>Delete</Link>
                    </td>
                  </tr>
                );
              })

           }
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Get;
