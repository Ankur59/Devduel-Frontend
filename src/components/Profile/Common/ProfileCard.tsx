import profilepic from "../../../assets/istockphoto-1223671392-612x612.jpg";
import { useNavigate } from "react-router-dom";
import { MdOutlineAddToPhotos } from "react-icons/md";
import React, { useRef, useState } from "react";
import { IoMdCloseCircle } from "react-icons/io";

interface ProfileCardProps {
  firstName: string;
  lastName: string;
  userName: string;

  bio: string;
}

const ProfileCard = ({
  bio,
  firstName,
  lastName,
  userName,
}: ProfileCardProps) => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [selectedImage, setSelectedImage] = useState<File | null>(null);

  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const handleSelectClick = () => {
    fileInputRef.current?.click();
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
          {previewImage ? (
            <img
              src={previewImage}
              alt="Preview"
              className="w-[90px] h-[90px] object-cover rounded-2xl"
            />
          ) : (
            <img
              src={profilepic}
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

            <MdOutlineAddToPhotos size={30} />
          </div>
        </div>

        <div className="w-[60%] h-[98%]  p-1 relative overflow-hidden flex items-center justify-center  flex-col gap-2 ">
          <div className="h-[47%] w-[100%]  flex flex-col p-[2px] justify-center">
            <div>
              {firstName} {lastName}
            </div>
            <div className="text-sm text-[#959595]">{userName}</div>
          </div>
          <div className="h-[47%] w-[100%] flex flex-col p-[2px] justify-end">
            <div>Rank:</div>
          </div>
        </div>
      </div>
      {selectedImage && (
        <div className="py-2 gap-2 flex">
          <button className="px-2 rounded-xl py-1 bg-[#36901d] cursor-pointer">
            Save
          </button>
          <button
            className="px-2 rounded-xl py-1 cursor-pointer bg-[red]"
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
        className=" p-2 rounded-xl hover:cursor-pointer bg-[#283A2E] text-[#2BB85C]"
        onClick={() => navigate("/EditProfile")}
      >
        Edit Profile
      </button>
    </div>
  );
};

export default ProfileCard;
