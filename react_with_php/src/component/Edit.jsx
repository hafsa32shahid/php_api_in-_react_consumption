import { useForm } from 'react-hook-form';
import axios from 'axios';
import { useNavigate , useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';

const Edit = () => {
    const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();
 const param = useParams();

useEffect(() => {
  const fetchUser = async () => {
    try { 
        console.log(param.id);
      const response = await axios.get(`http://localhost/hafsa-folder/php_react/get_specific.php?id=${param.id}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.data.status === "success") {
          let user = response.data.data;
          reset({
            edit_name: user.name,
            edit_email: user.email,
            edit_password: user.password,
          })
      } else {
        console.log(response.data.message);
      }
    } catch (error) {
      console.error("Error fetching specific user:", error);
    }
  };

  fetchUser();
}, [param.id]);

const onSubmit = async (data) => {
  try {
    const res = await axios.post(
      `http://localhost/hafsa-folder/php_react/post_edit.php?id=${param.id}`,
      data,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (res.data.status === "success") {
      alert(res.data.message);
      
    } else {
      alert(res.data.message);
    }
  } catch (error) {
    console.error("Error while submitting form:", error);
  }
};
  return (
    <>
     <div className="h-screen flex items-center justify-center font-mono">
      <div className="w-[400px] min-h-[500px] bg-white border border-dashed border-neutral-700 p-[30px] rounded-3xl">
        <h1 className="text-3xl text-neutral-600 font-semibold mb-6">Create Users</h1>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-5">
            <label className="text-[20px] mb-2 block">Name:</label>
            <input
              className="w-full border border-gray-300 rounded-2xl px-5 h-[50px]"
              {...register("edit_name", {
                required: "The name is required",
                minLength: { value: 4, message: "The name must be at least 4 characters" },
              })}
             
              placeholder="Enter Name"
            />
            {errors.edit_name && <p className="text-red-500 mt-1">{errors.edit_name.message}</p>}
          </div>

          <div className="mb-5">
            <label className="text-[20px] mb-2 block">Email:</label>
            <input
              className="w-full border border-gray-300 rounded-2xl px-5 h-[50px]"
              {...register("edit_email", {
                required: "The email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email address",
                },
              })}
             
              placeholder="Enter Email"
            />
            {errors.edit_email && <p className="text-red-500 mt-1">{errors.edit_email.message}</p>}
          </div>

          <div className="mb-5">
            <label className="text-[20px] mb-2 block">Password:</label>
            <input
              type="password"
              className="w-full border border-gray-300 rounded-2xl px-5 h-[50px]"
              {...register("edit_password", {
                required: "The password is required",
                minLength: { value: 8, message: "Minimum 8 characters" },
                pattern: {
                  value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/,
                  message: "Password must include uppercase, lowercase, number, and special character",
                },
              })}
             
              placeholder="Enter Password"
            />
            {errors.edit_password && <p className="text-red-500 mt-1">{errors.edit_password.message}</p>}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-[50px] bg-amber-400 text-white border-0 rounded-full hover:bg-amber-500 transition"
          >
            {isSubmitting ? "Submitting..." : "Submit"}
          </button>
        </form>
      </div>
    </div>
    </>
  )
}

export default Edit
