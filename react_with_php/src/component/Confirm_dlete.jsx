import { useForm } from 'react-hook-form';
import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
const Confirm_dlete = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();
  const [user, setUser] = useState([]);
  const param = useParams();
  const navigate = useNavigate();
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.get(
          `http://localhost/hafsa-folder/php_react/get_specific.php?id=${param.id}`,
          {
            headers: {
              'Content-Type': 'application/json',
            },
          }
        );

        if (response.data.status === 'success') {
          setUser(response.data.data);
          reset({
            id: param.id,
          })
        } else {
          console.log(response.data.message);
        }
      } catch (error) {
        console.error('Error fetching specific user:', error);
      }
    };

    fetchUser();
  }, [param.id]);
  const onSubmit = async (data) => {
    try {
      const response = await axios.post(
        `http://localhost/hafsa-folder/php_react/dlete-user.php?id=${data.id}`,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.data.status === "success") {
        alert(response.data.message);
        navigate("/")
      } else {
        alert(response.data.message)
      }
    } catch (error) {
      console.error("Submission error:", error);
    }
  };
  return (
    <>
      <div className="h-screen flex items-center justify-center">
        <div className='w-[500px] h-[350px]'>
          <div className='w-full h-full font-mono rounded-2xl border-2 border-amber-200 border-dashed p-5'>
            <h1 className='text-neutral-700 font-semibold text-2xl text-center bg-amber-200 rounded-2xl'>User Detail</h1>
            <p className='text-red-500 font-normal text-[20px]'>Are you sure you want to delete this user</p>
            <ul className='mt-10 self-center'>
              <li className='text-neutral-700 '><span className='text-bold text-2xl text-neutral-800'>Name:</span> {user.name}</li>
              <li className='text-neutral-700'><span className='text-bold text-2xl text-neutral-800'>Email:</span> {user.email}</li>
              <li className='text-neutral-700'><span className='text-bold text-2xl text-neutral-800'>Password:</span> {user.password}</li>
            </ul>
            <div className="flex gap-3 mt-10">
              <Link to={"/"} className='w-[150px] h-[40px] bg-transparent text-neutral-800 text-center pt-1 border-2 rounded-full shadow-md'>Cancel</Link>
              <form onSubmit={handleSubmit(onSubmit)}>
                <input type="hidden" {...register("id")} />
                <button type='submit' className='w-[150px] h-[40px] bg-amber-300 text-white text-center pt-1 border-0 rounded-full shadow-md'>Delete</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Confirm_dlete
