import ProfileCard from "./Common/ProfileCard";

const Profile = () => {
  return (
    <div className="w-[90%] min-w-[301px] lg:w-[70%] gap-2 min-h-screen flex flex-col lg:grid pt-23 lg:grid-cols-[2fr_3fr] p-2 self-start">
      {/* Container for the first ProfileCard */}
      <div className="bg-[#282828] rounded-2xl p-2">
        {/* ProfileCard will determine this div's height */}
        <ProfileCard />
      </div>

      {/* Container for the second ProfileCard */}
      <div className="bg-[#282828] rounded-2xl p-2 flex flex-wrap">
        {/* ProfileCard will determine this div's height */}
        <ProfileCard />
        <ProfileCard />
        <ProfileCard />
        <ProfileCard />
        <ProfileCard />
        <ProfileCard />
        <ProfileCard />
        <ProfileCard />
        <ProfileCard />
        <ProfileCard />
        <ProfileCard />
        <ProfileCard />
        <ProfileCard />
        <ProfileCard />
        <ProfileCard />
        <ProfileCard />
        <ProfileCard /> <ProfileCard /> <ProfileCard /> <ProfileCard />{" "}
        <ProfileCard /> <ProfileCard /> <ProfileCard /> <ProfileCard />{" "}
        <ProfileCard /> <ProfileCard /> <ProfileCard /> <ProfileCard />{" "}
        <ProfileCard /> <ProfileCard /> <ProfileCard /> <ProfileCard />{" "}
        <ProfileCard /> <ProfileCard /> <ProfileCard /> <ProfileCard />{" "}
        <ProfileCard /> <ProfileCard /> <ProfileCard /> <ProfileCard />{" "}
        <ProfileCard /> <ProfileCard /> <ProfileCard /> <ProfileCard />{" "}
        <ProfileCard /> <ProfileCard /> <ProfileCard /> <ProfileCard />{" "}
        <ProfileCard /> <ProfileCard /> <ProfileCard /> <ProfileCard />{" "}
        <ProfileCard /> <ProfileCard /> <ProfileCard /> <ProfileCard />{" "}
        <ProfileCard /> <ProfileCard />
      </div>
    </div>
  );
};

export default Profile;
