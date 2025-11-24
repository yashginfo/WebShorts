import axios from "axios";
import { useState, useEffect, useRef } from "react";
import toast from "react-hot-toast";

export default function AnimatedDashboard() {
  const [urls, setUrls] = useState([]);
  const [targetUrl, setTargetUrl] = useState("");
  const [shortCode, setShortCode] = useState("");
  const [generatedUrl, setGeneratedUrl] = useState("");
  const [updatedUrl, setUpdatedUrl] = useState("");
  const [selectedUrl, setSelectedUrl] = useState(null);

  const welcomeRef = useRef(null);
  const formRef = useRef(null);
  const urlSectionRef = useRef(null);
  const UrlColourRef = useRef(null);

  useEffect(() => {
    if (welcomeRef.current) {
      welcomeRef.current.style.opacity = "0";
      welcomeRef.current.style.transform = "translateY(-30px)";
      setTimeout(() => {
        welcomeRef.current.style.transition = "all 1s ease-out";
        welcomeRef.current.style.opacity = "1";
        welcomeRef.current.style.transform = "translateY(0)";
      }, 100);
    }

    if (formRef.current) {
      formRef.current.style.opacity = "0";
      formRef.current.style.transform = "translateY(20px)";
      setTimeout(() => {
        formRef.current.style.transition = "all 0.8s ease-out 0.3s";
        formRef.current.style.opacity = "1";
        formRef.current.style.transform = "translateY(0)";
      }, 100);
    }

    if (urlSectionRef.current) {
      urlSectionRef.current.style.opacity = "0";
      setTimeout(() => {
        urlSectionRef.current.style.transition = "all 0.8s ease-out 0.6s";
        urlSectionRef.current.style.opacity = "1";
      }, 100);
    }
  }, []);

  const handleShorten = async () => {
    if (!targetUrl) {
      toast.error("Please Enter A Valid Url");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:5000/api/shorten",
        {
          Url: targetUrl,
          Code: shortCode,
        },
        {
          withCredentials: true,
        }
      );

      setGeneratedUrl(`http://localhost:5000/${response.data.data.shortcode}`);
      toast.success('Your Url is Generated')
      setTargetUrl("");
      setShortCode("");
      Get_All_Codes();
    } catch (error) {
      console.error(
        "Failed To Short Your Code",
        error.response?.data || error.message
      );
      const Error = "Failed To Short Your Code";
      toast.error(Error);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    UrlColourRef.current?.select();
    toast.success("Url Copied To Clipboard", {
      style: {
        border: "1px solid #713200",
        padding: "16px",
        color: "#713200",
      },
      iconTheme: {
        primary: "#713200",
        secondary: "#FFFAEE",
      },
    });
  };

  const Get_All_Codes = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/allcodes", {
        withCredentials: true,
      });

      console.log("Fetched URLs:", response.data.Recieved);
      setUrls(response.data.Recieved || []);
    } catch (error) {
      toast.error(
        "Failed To Fetch All Urls",
        error.response?.data || error.message
      );
      console.log(
        "Failed To Fetch All Urls",
        error.response?.data || error.message
      );
      setUrls([]);
    }
  };

  const Link_Deletion = async () => {
    try {
      await axios.delete(`http://localhost:5000/api/${selectedUrl.id}`, {
        withCredentials: true,
      });
      setSelectedUrl(null);
      Get_All_Codes();
      toast.success("Url deleted successfully");
    } catch (error) {
      toast.error(
        "Failed To Delete Url",
        error.response?.data || error.message
      );
      console.log(
        "Failed To Delete Url",
        error.response?.data || error.message
      );
    }
  };

  const Link_Updation = async () => {
    try {
      const updation = await axios.patch(
        `http://localhost:5000/api/${selectedUrl.id}`,
        { Url: updatedUrl },
        {
          withCredentials: true,
        }
      );
      setSelectedUrl(null);
      Get_All_Codes();
      toast.success("Url updated successfully");
    } catch (error) {
      toast.error(
        "Failed To Update Url",
        error.response?.data || error.message
      );
      console.log(
        "Failed To Update Url",
        error.response?.data || error.message
      );
    }
  };

  useEffect(() => {
    Get_All_Codes();
  }, []);

  return (
    <div className="min-h-screen relative flex flex-col">
      {/* Background Image */}
      <div className="absolute inset-0 bg-black bg-center bg-no-repeat">
        <div className="absolute inset-0  bg-opacity-50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 px-4 sm:px-6 lg:px-8 py-8">
        {/* Animated Welcome Text */}
        <div ref={welcomeRef} className="text-center mb-8 sm:mb-12">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-4 animate-pulse">
            Welcome Back!
          </h1>
          <div className="h-1 w-32 bg-linear-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* URL Shortening Form */}
          <div ref={formRef} className="mb-8">
            <div className=" bg-opacity-10 backdrop-blur-sm rounded-2xl shadow-2xl p-6 sm:p-8 border border-white border-opacity-20">
              <h2 className="text-2xl sm:text-3xl font-semibold text-white mb-6">
                Shorten Your URL
              </h2>

              <div className="space-y-4">
                {/* Target URL Input */}
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">
                    Enter Long URL
                  </label>
                  <input
                    type="text"
                    value={targetUrl}
                    onChange={(e) => setTargetUrl(e.target.value)}
                    placeholder="Paste your long URL here"
                    className="w-full px-4 py-3  bg-opacity-20 border border-white border-opacity-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-white placeholder-gray-300"
                  />
                </div>

                {/* Short Code Input */}
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">
                    Custom Short Code (Optional)
                  </label>
                  <input
                    type="text"
                    value={shortCode}
                    onChange={(e) => setShortCode(e.target.value)}
                    placeholder="Enter custom code or leave blank"
                    className="w-full px-4 py-3  bg-opacity-20 border border-white border-opacity-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-white placeholder-gray-300"
                  />
                </div>

                {/* Shorten Button */}
                <button
                  onClick={handleShorten}
                  className="w-full bg-linear-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-3 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Generate Short URL
                </button>
              </div>
            </div>
          </div>

          {/* Generated URL Display */}
          {generatedUrl && (
            <div className="mb-8 animate-fadeIn">
              <div className=" bg-opacity-20 backdrop-blur-sm rounded-2xl shadow-2xl p-6 sm:p-8 border border-green-400 border-opacity-30">
                <h3 className="text-xl sm:text-2xl font-semibold text-white mb-4">
                  ✨ Here is your Generated URL
                </h3>
                <div className="flex flex-col sm:flex-row gap-3 items-center">
                  <input
                    type="text"
                    ref={UrlColourRef}
                    value={generatedUrl}
                    readOnly
                    className="flex-1 w-full px-4 py-3  bg-opacity-20 border-2 border-red-600 border-opacity-50 rounded-lg text-white font-mono"
                  />
                  <button
                    onClick={() => copyToClipboard(generatedUrl)}
                    className="w-full sm:w-auto px-6 py-3  text-purple-600 font-bold rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
                  >
                    Copy URL
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* URLs List */}
          <div ref={urlSectionRef}>
            <div className=" bg-opacity-10 backdrop-blur-sm rounded-2xl shadow-2xl p-6 sm:p-8 border border-white border-opacity-20">
              <h2 className="text-2xl sm:text-3xl font-semibold text-white mb-6">
                Your Shortened URLs
              </h2>

              {urls.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">📭</div>
                  <p className="text-xl text-white font-medium">
                    No URL is created yet
                  </p>
                  <p className="text-gray-300 mt-2">
                    Start by shortening your first URL above!
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {urls.map((url) => (
                    <div
                      key={url.id}
                      className="bg-opacity-10 backdrop-blur-md p-5 rounded-xl border border-white border-opacity-20 hover:bg-opacity-20 transition-all duration-300"
                    >
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        {/* Left Section */}
                        <div className="flex-1 w-full space-y-2">
                          {/* Target URL on first line */}
                          <p className="font-stretch-50% text-white font-bold text-lg break-all">
                            Target_Url : {url.Target_Url}
                          </p>

                          {/* Shortcode on second line */}
                          <div className="flex items-center gap-3">
                            <span className="font-serif text-purple-300 text-md font-semibold">
                              Short_Code: http://localhost:5000/{url.shortcode}
                            </span>

                            <button
                              onClick={() =>
                                copyToClipboard(
                                  `http://localhost:8000/${url.shortcode}`
                                )
                              }
                              className="text-xs text-purple-300 hover:text-white transition px-3 py-1 bg-purple-600 bg-opacity-30 rounded-full"
                            >
                              Copy
                            </button>
                          </div>
                        </div>

                        <button
                          onClick={() => {
                            setSelectedUrl(url);
                            setUpdatedUrl(url.Target_Url);
                          }}
                          className="w-full sm:w-auto px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all duration-300 transform hover:scale-105 font-medium"
                        >
                          Manage Url
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {selectedUrl && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                  <div className="bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl w-full max-w-lg p-8">
                    <h2 className="text-2xl font-bold text-white mb-6">
                      Manage link
                    </h2>

                    <div className="mb-6">
                      <label className="block text-sm font-semibold text-zinc-200 mb-2">
                        Destination URL
                      </label>
                      <input
                        type="text"
                        value={updatedUrl}
                        onChange={(e) => setUpdatedUrl(e.target.value)}
                        className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                      />
                    </div>

                    <div className="flex justify-end gap-3">
                      <button
                        onClick={() => setSelectedUrl(null)}
                        className="px-5 py-2.5 border border-zinc-700 hover:bg-zinc-800 text-white rounded-lg transition font-medium"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => Link_Deletion()}
                        className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg transition font-medium"
                      >
                        Delete
                      </button>
                      <button
                        onClick={Link_Updation}
                        className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition font-medium"
                      >
                        Update
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
