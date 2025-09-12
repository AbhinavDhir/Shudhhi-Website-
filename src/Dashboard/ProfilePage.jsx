import React, { useState } from 'react';

function ProfilePage() {
  // User data state
  const [user, setUser] = useState({
    name: 'Akhil Gupta',
    email: 'guptakhil05@gmail.com',
    CompanyName: 'Shudhhi Pvt Ltd',
    address: 'Majithia Enclave, Patiala',
    role: 'Senior Developer',
    joined: 'Sept 2025',
  });

  // Edit mode state
  const [isEditing, setIsEditing] = useState(false);

  // Temporary form data
  const [formData, setFormData] = useState({ ...user });

  // Handle input changes
  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Save changes
  const handleSave = () => {
    setUser(formData); // update main user state
    setIsEditing(false); // exit edit mode
  };

  return (
    <div className="flex flex-col items-center text-center space-y-8 p-6">
      {/* Avatar */}
      <div className="relative w-28 h-28 rounded-full bg-gradient-to-tr from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center text-white text-4xl font-bold shadow-lg ring-4 ring-white/40">
        {user.name.charAt(0)}
        {/* <span className="absolute -bottom-2 right-0 bg-green-500 w-5 h-5 rounded-full border-2 border-white"></span> */}
      </div>

      {/* Name & Email */}
      <div>
        {isEditing ? (
          <input
            type="text"
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            className="text-3xl font-extrabold text-center text-gray-800 border-b border-gray-300 focus:outline-none focus:border-purple-500 bg-transparent"
          />
        ) : (
          <h2 className="text-3xl font-extrabold text-gray-800">{user.name}</h2>
        )}
        <p className="text-gray-500">{user.email}</p>
      </div>

      {/* Details Card */}
      <div className="bg-white/80 backdrop-blur-md w-full max-w-md rounded-2xl shadow-xl p-8 text-left space-y-4 border border-gray-100">
        {/* Email */}
        <div className="flex justify-between items-center text-gray-600 hover:text-gray-800 transition">
          <span className="font-semibold">Email</span>
          {isEditing ? (
            <input
              type="email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              className="text-gray-800 border-b border-gray-300 focus:outline-none focus:border-purple-500 bg-transparent"
            />
          ) : (
            <span className="text-gray-800">{user.email}</span>
          )}
        </div>

        {/* Company Name */}
        <div className="flex justify-between items-center text-gray-600 hover:text-gray-800 transition">
          <span className="font-semibold">Company Name</span>
          {isEditing ? (
            <input
              type="text"
              value={formData.CompanyName}
              onChange={(e) => handleChange('CompanyName', e.target.value)} // fixed here
              className="text-gray-800 border-b border-gray-300 focus:outline-none focus:border-purple-500 bg-transparent"
            />
          ) : (
            <span className="text-gray-800">{user.CompanyName}</span>
          )}
        </div>

        {/* Address */}
        <div className="flex justify-between items-center text-gray-600 hover:text-gray-800 transition">
          <span className="font-semibold">Address</span>
          {isEditing ? (
            <input
              type="text"
              value={formData.address} // fixed case here
              onChange={(e) => handleChange('address', e.target.value)} // fixed field here
              className="text-gray-800 border-b border-gray-300 focus:outline-none focus:border-purple-500 bg-transparent"
            />
          ) : (
            <span className="text-gray-800">{user.address}</span>
          )}
        </div>

        {/* Role */}
        <div className="flex justify-between items-center text-gray-600 hover:text-gray-800 transition">
          <span className="font-semibold">Role</span>
          {isEditing ? (
            <input
              type="text"
              value={formData.role}
              onChange={(e) => handleChange('role', e.target.value)}
              className="text-gray-800 border-b border-gray-300 focus:outline-none focus:border-purple-500 bg-transparent"
            />
          ) : (
            <span className="text-gray-800">{user.role}</span>
          )}
        </div>

        {/* Joined (read-only) */}
        <div className="flex justify-between items-center text-gray-600 hover:text-gray-800 transition">
          <span className="font-semibold">Joined</span>
          <span className="text-gray-800">{user.joined}</span>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-4">
        {isEditing ? (
          <>
            <button
              onClick={handleSave}
              className="px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-emerald-600 hover:to-green-500 text-white rounded-lg shadow-md hover:shadow-lg transition-all"
            >
              Save
            </button>
            <button
              onClick={() => {
                setIsEditing(false);
                setFormData(user); // reset to original if canceled
              }}
              className="px-6 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg shadow-md hover:shadow-lg transition-all"
            >
              Cancel
            </button>
          </>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-purple-600 hover:to-blue-500 text-white rounded-lg shadow-md hover:shadow-lg transition-all"
          >
            Edit Profile
          </button>
        )}
      </div>
    </div>
  );
}

export default ProfilePage;
