"use client";

import { authClient } from "@/lib/auth-client";
import { ArrowUpFromLine, EyeClosed } from "@gravity-ui/icons";
import { toast } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

const SignUpPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [imageUrl, setImageUrl] = useState();

  const router = useRouter();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const handleUploadImage = async (e) => {
    const image = e.target.files[0];

    // console.log(image, "from image upload");
    if (!image) return;

    const formData = new FormData();
    formData.append("image", image);

    const res = await fetch(
      `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMAGEBB_API}`,
      {
        method: "POST",
        body: formData,
      },
    );

    const data = await res.json();

    const hostUrl = data?.data?.url;

    setImageUrl(hostUrl);
  };

  const onSubmit = async (data) => {
    // auth better
    const { data: authData, error } = await authClient.signUp.email({
      email: data.email,
      password: data.password,
      name: data.name,
      image: imageUrl,
      role: data.role,
    });

    if (authData) {
      toast.success("Signup successful!");
      router.push("/");
    }

    console.log(data.image);

    reset();
  };

  return (
    <div>
      <div className="min-h-screen flex items-center justify-center bg-linear-to-b py-16 from-purple-100/40 to-pink-100/40 px-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-sm p-4 md:p-8">
          <h2 className="text-3xl font-bold text-center mb-2">
            Sign In up{" "}
            <span className="bg-linear-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
              Ticketo
            </span>
          </h2>

          <p className="text-center text-gray-500 mb-6">
            Welcome back! Please enter your details.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Name */}
            <div>
              <label className="block mb-2 font-medium">Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                {...register("name", {
                  required: "Name is required",
                })}
                className="w-full border rounded-lg px-4 py-3 outline-none focus:border-purple-500"
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block mb-2 font-medium">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                {...register("email", {
                  required: "Email is required",
                })}
                className="w-full border rounded-lg px-4 py-3 outline-none focus:border-purple-500"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Image URL */}
            {/* <div>
              <label className="block mb-2 font-medium">Image URL</label>
              <input
                type="text"
                placeholder="Enter your Image URL"
                {...register("Image")}
                className="w-full border rounded-lg px-4 py-3 outline-none focus:border-purple-500"
              />
            </div> */}

            {/* image upload */}
            <div className="flex items-center gap-4">
              <label
                htmlFor="profile"
                className="w-13 h-13 border rounded-md flex items-center justify-center"
              >
                {imageUrl ? (
                  <Image
                    src={imageUrl}
                    alt="Profile Image"
                    width={50}
                    height={50}
                    className="w-full h-full rounded-md object-cover"
                  ></Image>
                ) : (
                  <ArrowUpFromLine className="w-6 h-6"></ArrowUpFromLine>
                )}

                <input
                  type="file"
                  onChange={handleUploadImage}
                  id="profile"
                  accept="image/*"
                  className="hidden"
                />
              </label>

              <div>
                <p>Upload Profile Picture</p>
                <p className="text-sm text-gray-400/90">JPEG,PNG up to 2MB</p>
              </div>
            </div>

            <div>
              <label className="block mb-2 font-medium">Select Role</label>

              <div className="flex gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    defaultChecked
                    value="attendee"
                    {...register("role", {
                      required: "Role is required",
                    })}
                  />
                  Attendee
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    value="organizer"
                    {...register("role", {
                      required: "Role is required",
                    })}
                  />
                  Organizer
                </label>
              </div>

              {errors.role && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.role.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block mb-2 font-medium">Password</label>

              <div className="relative">
                <input
                  type={`${showPassword ? "text" : "password"}`}
                  placeholder="Enter password"
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message:
                        "Password must contain one uppercase and one lowercase letter.",
                    },
                    pattern: {
                      value: /^(?=.*[a-z])(?=.*[A-Z]).+$/,
                      message:
                        "Password must contain one uppercase and one lowercase letter.",
                    },
                  })}
                  className="w-full border rounded-lg px-4 py-3 outline-none focus:border-purple-500"
                />
                {errors.password && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.password.message}
                  </p>
                )}

                <div
                  onClick={() => {
                    setShowPassword(!showPassword);
                  }}
                  className="absolute top-[50%] right-2 translate-y-[-50%]"
                >
                  {showPassword ? (
                    <EyeClosed></EyeClosed>
                  ) : (
                    <EyeClosed></EyeClosed>
                  )}
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-lg text-white font-semibold bg-linear-to-r from-purple-600 to-pink-500"
            >
              Sign In
            </button>
          </form>

          <div className="mt-5">
            <p className="text-center">
              If you have already Account |{" "}
              <Link href={"/signin"} className="font-bold text-purple-600">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
