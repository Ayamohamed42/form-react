import React, { useEffect, useState } from "react";

function ImageUploader() {
  const Data = JSON.parse(localStorage.getItem("user"));
  const [image, setImage] = useState(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const saveImage = localStorage.getItem("profileImage");
    if (saveImage) setImage(saveImage);
  }, []);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      localStorage.setItem("profileImage", reader.result);
      setImage(reader.result);
    };

    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setImage(null);
    localStorage.removeItem("profileImage");
    setOpen(false);
  };

  return (
    <>
      {Data && (
        <section className="bg-gradient-to-r from-green-700 to-emerald-800 text-white flex justify-between items-center px-6 py-5 shadow-lg rounded-xl">

          <h1 className="text-xl font-semibold capitalize tracking-wide">
            {Data.name}
          </h1>


          <div className="relative">
            <button
              onClick={() => setOpen(!open)}
              className="w-14 h-14 rounded-full border-[3px] border-gray-300 overflow-hidden shadow-xl hover:scale-105 transition-transform duration-300 focus:outline-none"

            >
              {image ? (
                <img
                  src={image}
                  alt="User"
                  className="w-full h-full object-cover"
                  title="تغيير الصورة"
                />
              ) : (
                <div
                  className="w-full h-full bg-gray-300 flex items-center justify-center text-2xl text-gray-700"
                  title="إضافة صورة"
                >
                  👤
                </div>
              )}
            </button>


            {open && (
<div className="absolute right-0 mt-4 w-60 bg-white rounded-xl shadow-2xl border border-gray-300 z-50">

                <div className="flex flex-col py-2">
                  <input
                    type="file"
                    accept="image/*"
                    id="fileInput"
                    hidden
                    onChange={handleFileChange}
                  />

                  {!image && (
                    <label
                      htmlFor="fileInput"
                      className="cursor-pointer px-5 py-3 text-sm text-gray-800 hover:bg-gray-100 transition font-medium"
                    >
                      📤 رفع صورة جديدة
                    </label>
                  )}

                  {image && (
                    <>
                      <label
                        htmlFor="fileInput"
                        className="cursor-pointer px-5 py-3 text-sm text-blue-600 hover:bg-blue-50 transition font-medium"
                      >
                        🖼️ تغيير الصورة
                      </label>

                      <button
                        onClick={removeImage}
                        className="px-5 py-3 text-sm text-red-600 hover:bg-red-50 transition text-left font-medium"
                      >
                        ❌ حذف الصورة
                      </button>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>
      )}
    </>
  );
}

export default ImageUploader;
