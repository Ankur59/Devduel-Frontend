import React, { useState } from "react";

interface ProfileData {
  firstName: string;
  lastName: string;
  location: string;
  birthday: string;
  bio: string;
  websiteLink: string;
  githubUsername: string;
  linkedinUsername: string;
  twitterUsername: string;
}

const EditProfilePage: React.FC = () => {
  const [formData, setFormData] = useState<ProfileData>({
    firstName: "John",
    lastName: "Doe",
    location: "San Francisco, CA",
    birthday: "1990-01-15",
    bio: "Full-stack developer passionate about building great products",
    websiteLink: "https://johndoe.com",
    githubUsername: "johndoe",
    linkedinUsername: "johndoe",
    twitterUsername: "johndoe",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Add your save logic here
  };

  return (
    <div className="flex w-screen h-screen items-center justify-center overflow-y-scroll mt-23 bg-[#1A1A1A]">
      <div className="max-w-3xl mx-auto">
        <div className="bg-gray-800 rounded-lg shadow-xl p-6 sm:p-8">
          <h1 className="text-3xl font-bold text-white mb-8">Edit Profile</h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="firstName"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  First Name
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  placeholder="Enter first name"
                />
              </div>

              <div>
                <label
                  htmlFor="lastName"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Last Name
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  placeholder="Enter last name"
                />
              </div>
            </div>

            {/* Location */}
            <div>
              <label
                htmlFor="location"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Location
              </label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                placeholder="City, Country"
              />
            </div>

            {/* Birthday */}
            <div>
              <label
                htmlFor="birthday"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Birthday
              </label>
              <input
                type="date"
                id="birthday"
                name="birthday"
                value={formData.birthday}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
            </div>

            {/* Bio */}
            <div>
              <label
                htmlFor="bio"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Bio
              </label>
              <textarea
                id="bio"
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none"
                placeholder="Tell us about yourself"
              />
            </div>

            {/* Website Link */}
            <div>
              <label
                htmlFor="websiteLink"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Website
              </label>
              <input
                type="url"
                id="websiteLink"
                name="websiteLink"
                value={formData.websiteLink}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                placeholder="https://yourwebsite.com"
              />
            </div>

            {/* Social Media Usernames */}
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-white">Social Media</h2>

              <div>
                <label
                  htmlFor="githubUsername"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  GitHub Username
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-400">
                    github.com/
                  </span>
                  <input
                    type="text"
                    id="githubUsername"
                    name="githubUsername"
                    value={formData.githubUsername}
                    onChange={handleChange}
                    className="w-full pl-28 pr-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    placeholder="username"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="linkedinUsername"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  LinkedIn Username
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-400">
                    linkedin.com/in/
                  </span>
                  <input
                    type="text"
                    id="linkedinUsername"
                    name="linkedinUsername"
                    value={formData.linkedinUsername}
                    onChange={handleChange}
                    className="w-full pl-36 pr-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    placeholder="username"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="twitterUsername"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Twitter Username
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-400">
                    @
                  </span>
                  <input
                    type="text"
                    id="twitterUsername"
                    name="twitterUsername"
                    value={formData.twitterUsername}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    placeholder="username"
                  />
                </div>
              </div>
            </div>

            {/* Save Button */}
            <div className="pt-4">
              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditProfilePage;
