import profilepic from "../../../assets/istockphoto-1223671392-612x612.jpg";
const ProfileCard = () => {
  return (
    <div className="min-h-fit min-w-[279px] rounded-2xl flex flex-col p-2 gap-2">
      <div className="  flex gap-2 px-1.5 justify-start">
        <div className="min-w-fit p-1 relative overflow-hidden flex items-center justify-center ">
          <img
            src={profilepic}
            alt="User profile"
            className="w-[90px] h-[90px] object-cover rounded-2xl"
          />
        </div>
        <div className="w-[60%] h-[98%]  p-1 relative overflow-hidden flex items-center justify-center  flex-col gap-2 ">
          <div className="h-[47%] w-[100%]  flex flex-col p-[2px] justify-center">
            <div>Username</div>
            <div>Some name</div>
          </div>
          <div className="h-[47%] w-[100%] flex flex-col p-[2px] justify-end">
            <div>Rank</div>
          </div>
        </div>
      </div>
      <button className=" p-2 rounded-xl hover:cursor-pointer bg-[#283A2E] text-[#2BB85C]">
        Edit Profile
      </button>
    </div>
  );
};

export default ProfileCard;
