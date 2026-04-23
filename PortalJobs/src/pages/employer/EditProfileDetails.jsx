import React from "react";
import DashboardLayout from "../../component/layout/DashboardLayout";

const EditProfileDetails = ({
  formData,
  handleImageChange,
  handleInputChange,
  handleSave,
  handleCancel,
  saving,
  uploading,
}) => {
  return (
    <DashboardLayout activeMenu="company-profile">
      {formData && (
        <div className="min-h-screen bg-gray-50 py-8 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="bg-linear-to-br from-blue-700 to-blue-800 px-8 py-6">
                <h1 className="text-lg md:text-xl font-medium text-white">
                  Edit Profile
                </h1>
              </div>

              <div className="  p-8">
                <div className="grid grid-cols-1 lg:grid-cols-1 gap-8">
                  <div className="space-y-6">
                    <h2 className="text-lg font-medium text-gray-800 border-b pb-2">
                      Personal Information
                    </h2>

                    <div className="flex items-center space-x-4">
                      <div className="relative">
                        {formData?.avatar ? (
                          <img
                            src={formData.avatar}
                            alt="Avatar"
                            className=" w-20 h-20 rounded-full object-cover border-4 border-gray-200"
                          />
                        ) : (
                          <div>{formData?.name?.charAt(0)?.toUpperCase()}</div>
                        )}

                        {uploading?.avatar && (
                          <div className="absolute inset-0 bg-black bg-opacity-50 rounded-full flex items-center justify-center">
                            <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          </div>
                        )}
                      </div>

                      <div className="">
                        <label className="block">
                          <span className="sr-only">Choose avatar</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleImageChange(e, "avatar")}
                            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 transition-colors"
                          />
                        </label>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-800 mb-1">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) =>
                          handleInputChange("name", e.target.value)
                        }
                        placeholder="Enter your full name"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-100 
  hover:border-gray-400 placeholder:text-gray-400 shadow-sm   outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        disabled
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 outline-none "
                      />
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h2 className="text-lg font-medium text-gray-800 border-b pb-2">
                      Company Information{" "}
                    </h2>
                    <div className="flex items-center space-x-4">
                      <div className="relative">
                        {formData?.companyLogo && (
                          <img
                            src={formData.companyLogo}
                            alt="companyLogo"
                            className="w-20 h-20 rounded-lg  object-cover border-4 border-gray-300"
                          />
                        )}

                        {uploading?.logo && (
                          <div className="absolute inset-0 bg-black bg-opacity-50 rounded-lg flex items-center justify-center">
                            <div className="w-6 h-6  border-2 border-white border-t-transparent rounded-full  animate-spin"></div>
                          </div>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block">
                        <span className="sr-only">Choose Company Logo</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleImageChange(e, "logo")}
                          className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 transition-colors"
                        />
                      </label>
                    </div>
                  </div>

                  <div className="">
                    <label className="block text-sm font-medium text-gray-800 mb-1 ">
                      Company Name
                    </label>
                    <input
                      className="w-full  border border-gray-300 px-4 py-3 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-100 
  hover:border-gray-400 placeholder:text-gray-400 shadow-sm outline-none"
                      type="text"
                      value={formData.companyName}
                      onChange={(e) =>
                        handleInputChange("companyName", e.target.value)
                      }
                      placeholder="Enter Company name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Company Description
                    </label>
                    <textarea
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 text-sm outline-none 
  transition-all duration-200 resize-none
  focus:border-blue-500 focus:ring-2 focus:ring-blue-100 +
  hover:border-gray-400 placeholder:text-gray-400 shadow-sm"
                      value={formData.companyDescription}
                      onChange={(e) =>
                        handleInputChange("companyDescription", e.target.value)
                      }
                      rows={4}
                      placeholder="Enter Company Des..."
                    ></textarea>
                  </div>

                  <div className="text-center w-full  flex items-center justify-center space-x-4">
                    <button
                      onClick={handleCancel}
                      className="bg-blue-50 px-4 py-2 border border-gray-300 rounded-lg cursor-pointer text-gray-900 font-medium hover:bg-blue-100"
                    >
                      Cancel
                    </button>
                    <button
                      className="bg-linear-to-r from-blue-500 to-blue-600 text-white px-6 py-2 border border-gray-300 rounded-lg cursor-pointer font-medium hover:from-blue-600 hover:to-blue-700 transition-all duration-300"
                      onClick={handleSave}
                      disabled={saving}
                    >
                      {saving ? "Saving..." : "Save"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default EditProfileDetails;
