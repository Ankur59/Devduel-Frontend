import profilepic from "../../../assets/istockphoto-1223671392-612x612.jpg";
import { useNavigate } from "react-router-dom";
import { MdOutlineAddToPhotos } from "react-icons/md";
import React, { useRef, useState } from "react";
import { toast } from "react-toastify";
import useAxiosPrivate from "@/hooks/useAxiosPrivate";
import LoadingScreen from "@/components/Loading";
import { AxiosError } from "axios";
import useLogout from "@/hooks/useLogout";

interface ProfileCardProps {
  firstName: string;
  lastName: string;
  userName: string;
  rating: string;
  avatar: string;
  bio: string;
}

const ProfileCard = ({
  bio,
  firstName,
  lastName,
  userName,
  rating,
  avatar,
}: ProfileCardProps) => {
  const navigate = useNavigate();
  const axiosPrivate = useAxiosPrivate();
  const logout = useLogout();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [selectedImage, setSelectedImage] = useState<File | null>(null);

  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const [profileChanging, setProfileChanging] = useState(false);

  const handleSelectClick = () => {
    fileInputRef.current?.click();
  };

  const sendToBackend = async (formData: FormData) => {
    try {
      console.log("thissss", formData);
      setProfileChanging(true);
      const response = await axiosPrivate.post(
        "/profile/UploadProfilePic",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      if (response.status === 200) {
        toast.success(response.data?.message?.message || "Success");
        setSelectedImage(null);
        setPreviewImage(null);
      }
    } catch (error) {
      if (error instanceof AxiosError) {
        console.log(error);
        toast.error(error.response?.data.message);
      }
    } finally {
      setProfileChanging(false);
    }
  };
  const handleUploadImage = async () => {
    if (selectedImage) {
      const formdata = new FormData();
      formdata.append("profileImage", selectedImage);
      await sendToBackend(formdata);
      console.log("jajaja", formdata);
    } else {
      toast.error("No Image selected");
    }
  };
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  return (
    <div className="min-h-fit min-w-[279px] rounded-2xl flex flex-col p-2 gap-2">
      <div className="  flex gap-2 px-1.5 justify-start">
        <div className="min-w-fit p-1 overflow-hidden flex items-center justify-center relative group">
          <LoadingScreen loading={profileChanging} />
          {previewImage ? (
            <img
              src={previewImage}
              alt="Preview"
              className="w-[90px] h-[90px] object-cover rounded-2xl"
            />
          ) : (
            <img
              src={avatar ? avatar : profilepic}
              alt="User profile"
              className="w-[90px] h-[90px] object-cover rounded-2xl"
            />
          )}
          <div
            className="absolute hidden 
          cursor-pointer
          group-hover:flex hover:bg-[#00000077] w-[93%] h-[93%] rounded-2xl items-center justify-center"
            onClick={() => handleSelectClick()}
          >
            <input
              type="file"
              ref={fileInputRef}
              style={{ display: "none" }}
              onChange={handleFileChange}
            />

            <MdOutlineAddToPhotos size={30} color="background" />
          </div>
        </div>

        <div className="w-[60%] h-[98%]  p-1 relative overflow-hidden flex items-center justify-center  flex-col gap-2 ">
          <div className="h-[47%] w-[100%]  flex flex-col text-foreground p-[2px] justify-center">
            <div>
              {firstName} {lastName}
            </div>
            <div className="text-sm text-foreground">{userName}</div>
          </div>
          <div className="h-[47%] w-[100%] flex flex-col p-[2px] justify-end">
            <div className="truncate max-w-[10rem] font-bold text-foreground">
              Rating: {rating}
            </div>
          </div>
        </div>
      </div>
      {selectedImage && (
        <div className="py-2 gap-2 flex">
          <button
            className="px-2 rounded-xl py-1 text-foreground bg-[var(--green)] cursor-pointer"
            onClick={() => handleUploadImage()}
          >
            Save
          </button>
          <button
            className="px-2 rounded-xl py-1 cursor-pointer bg-[var(--red)]"
            onClick={() => {
              setPreviewImage(null);
              setSelectedImage(null);
            }}
          >
            Clear
          </button>
        </div>
      )}
      <div className="h-[47%] w-[100%] flex flex-col p-[2px] justify-end">
        <div>{bio}</div>
      </div>
      <button
        className=" p-2 rounded-xl hover:cursor-pointer bg-[var(--fade-green)] text-[var(--green)] font-bold"
        onClick={() => navigate("/EditProfile")}
      >
        Edit Profile
      </button>
      <button
        className=" p-2 rounded-xl hover:cursor-pointer bg-[var(--fade-red)] text-[var(--red)] font-bold"
        onClick={logout}
      >
        Logout
      </button>
    </div>
  );
};

export default ProfileCard;
