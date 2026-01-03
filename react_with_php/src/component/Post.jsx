import { useForm } from 'react-hook-form';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Post = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();
 let navigate = useNavigate()
  const onSubmit = async (data) => {
    try {
      const response = await axios.post(
        "http://localhost/hafsa-folder/php_react/post_react.php",
        data,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const resData = response.data;

      if (resData.status === "success") {
        alert(resData.message);
        reset();
        navigate("/");
      } else {
        alert(resData.message);
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("Something went wrong.");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center font-mono">
      <div className="w-[400px] min-h-[500px] bg-white border border-dashed border-neutral-700 p-[30px] rounded-3xl">
        <h1 className="text-3xl text-neutral-600 font-semibold mb-6">Create Users</h1>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-5">
            <label className="text-[20px] mb-2 block">Name:</label>
            <input
              className="w-full border border-gray-300 rounded-2xl px-5 h-[50px]"
              {...register("name", {
                required: "The name is required",
                minLength: { value: 4, message: "The name must be at least 4 characters" },
              })}
              placeholder="Enter Name"
            />
            {errors.name && <p className="text-red-500 mt-1">{errors.name.message}</p>}
          </div>

          <div className="mb-5">
            <label className="text-[20px] mb-2 block">Email:</label>
            <input
              className="w-full border border-gray-300 rounded-2xl px-5 h-[50px]"
              {...register("email", {
                required: "The email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email address",
                },
              })}
              placeholder="Enter Email"
            />
            {errors.email && <p className="text-red-500 mt-1">{errors.email.message}</p>}
          </div>

          <div className="mb-5">
            <label className="text-[20px] mb-2 block">Password:</label>
            <input
              type="password"
              className="w-full border border-gray-300 rounded-2xl px-5 h-[50px]"
              {...register("password", {
                required: "The password is required",
                minLength: { value: 8, message: "Minimum 8 characters" },
                pattern: {
                  value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/,
                  message: "Password must include uppercase, lowercase, number, and special character",
                },
              })}
              placeholder="Enter Password"
            />
            {errors.password && <p className="text-red-500 mt-1">{errors.password.message}</p>}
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
  );
};

export default Post;
