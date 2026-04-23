import React, { useState, useEffect } from "react";
import DashboardLayout from "../../component/layout/DashboardLayout";
import { useAuth } from "../../context/AuthContext";
import { Building2, Edit3, Mail } from "lucide-react";
import EditProfileDetails from "./EditProfileDetails";
import uploadImage from "../../utils/uploadImage";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import toast from "react-hot-toast";

const EmployerProfilePage = () => {
  const { user, updateUser } = useAuth();

  const [profileData, setProfileData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    avatar: user?.avatar || "",
    companyName: user?.companyName || "",
    companyDescription: user?.companyDescription || "",
    companyLogo: user?.companyLogo || "",
  });

  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({ ...profileData });
  const [uploading, setUploading] = useState({ avatar: false, logo: false });
  const [saving, setSaving] = useState(false);

  // ✅ FIX: sync state after refresh when user loads
  useEffect(() => {
    if (user) {
      const updatedData = {
        name: user.name || "",
        email: user.email || "",
        avatar: user.avatar || "",
        companyName: user.companyName || "",
        companyDescription: user.companyDescription || "",
        companyLogo: user.companyLogo || "",
      };

      setProfileData(updatedData);
      setFormData(updatedData);
    }
  }, [user]);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleImageUpload = async (file, type) => {
    setUploading((prev) => ({ ...prev, [type]: true }));
    try {
      const imageUploadRes = await uploadImage(file);
      const avatarUrl = imageUploadRes.imageUrl || "";

      // ✅ FIX: typo corrected
      const field = type === "avatar" ? "avatar" : "companyLogo";

      handleInputChange(field, avatarUrl);
    } catch (error) {
      console.error("Image Upload Failed", error);
    } finally {
      setUploading((prev) => ({ ...prev, [type]: false }));
    }
  };

  const handleImageChange = (e, type) => {
    const file = e.target.files[0];
    if (file) {
      const previewUrl = URL.createObjectURL(file);
      const field = type === "avatar" ? "avatar" : "companyLogo";
      handleInputChange(field, previewUrl);
      handleImageUpload(file, type);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const response = await axiosInstance.put(
        API_PATHS.AUTH.UPDATE_PROFILE,
        formData,
      );
      if (response.status === 200) {
        toast.success("Profile Details SuccessFully!!");
        setProfileData({ ...formData });
        updateUser({ ...formData });
        setEditMode(false);
      }
    } catch (error) {
      console.error("Profile Update failed", error);
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setFormData({ ...profileData });
    setEditMode(false);
  };

  if (editMode) {
    return (
      <EditProfileDetails
        formData={formData}
        handleImageChange={handleImageChange}
        handleInputChange={handleInputChange}
        handleSave={handleSave}
        handleCancel={handleCancel}
        saving={saving}
        uploading={uploading}
      />
    );
  }

  return (
    <DashboardLayout activeMenu="company-profile">
      <div className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="bg-linear-to-r from-blue-100 via-indigo-100 to-purple-100 px-8 py-6 flex justify-between items-center">
              <h1 className="text-lg font-medium text-gray-800">
                Employer Profile
              </h1>
              <button
                onClick={() => setEditMode(true)}
                className="bg-white/60 cursor-pointer border border-gray-300 hover:bg-opacity-30 text-gray-900 px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
              >
                <Edit3 className="w-4 h-4" />
                <span className="font-medium text-gray-700">Edit Profile</span>
              </button>
            </div>

            <div className="p-8">
              <div className="grid grid-cols-1 lg:grid-cols-1  gap-8">
                <div className="space-y-6">
                  <h2 className="text-lg  font-semibold text-gray-800 border-b border-gray-300 pb-2 ">
                    Personal Information
                  </h2>

                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 rounded-full border flex items-center justify-center bg-blue-100 text-blue-600 font-semibold text-xl">
                      {profileData.avatar ? (
                        <img
                          src={profileData.avatar}
                          alt="Avatar"
                          className="w-full h-full rounded-full object-cover"
                        />
                      ) : (
                        profileData.name?.charAt(0).toUpperCase()
                      )}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">
                        {profileData.name}
                      </h3>
                      <div className="flex items-center text-gray-700  mt-1 ">
                        <Mail className="h-4 w-4 mr-2" />
                        <span>{profileData.email}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <h2 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2 ">
                    Company Information
                  </h2>

                  <div className="flex items-center space-x-4">
                    <img
                      src={profileData.companyLogo}
                      alt="Companylogo"
                      className="w-2- h-20 rounded-lg object-cover border-4 border-blue-50"
                    />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">
                        {profileData.companyName}
                      </h3>
                      <div className="flex items-center  text-sm  text-gray-600 mt-1">
                        <Building2 className="w-4 h-4 mr-2" />
                        <span>Company</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-0">
                  <h2 className="text-lg font-semibold  text-gray-800 border-b border-gray-300 pb-2 mb-1">
                    About Company
                  </h2>
                  <p className="text-md text-gray-800 leading-relaxed  p-6 rounded-lg ">
                    {profileData.companyDescription || "Description is not yet"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default EmployerProfilePage;