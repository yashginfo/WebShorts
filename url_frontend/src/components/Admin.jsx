import { useEffect, useRef, useState } from "react";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);

  const titleRef = useRef(null);
  const tableRef = useRef(null);

  useEffect(() => {
    if (titleRef.current) {
      titleRef.current.style.opacity = "0";
      titleRef.current.style.transform = "translateY(-30px)";

      setTimeout(() => {
        titleRef.current.style.transition = "all 1s ease-out";
        titleRef.current.style.opacity = "1";
        titleRef.current.style.transform = "translateY(0)";
      }, 100);
    }

    if (tableRef.current) {
      tableRef.current.style.opacity = "0";

      setTimeout(() => {
        tableRef.current.style.transition = "all 1s ease-out 0.3s";
        tableRef.current.style.opacity = "1";
      }, 100);
    }
  }, []);

  // Dummy data – Replace with your backend API
  useEffect(() => {
    setUsers([
      {
        id: 1,
        name: "Yash",
        email: "yash@example.com",
        urls: [
          { short: "abc123", long: "https://google.com", clicks: 22 },
          { short: "hello88", long: "https://facebook.com", clicks: 10 },
        ],
      },
      {
        id: 2,
        name: "Priya",
        email: "priya@example.com",
        urls: [
          { short: "cat999", long: "https://instagram.com", clicks: 14 },
        ],
      },
    ]);
  }, []);

  return (
    <div className="min-h-screen relative flex flex-col">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat brightness-75"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1535223289827-42f1e9919769?q=80&w=2070&auto=format&fit=crop')",
        }}
      ></div>

      {/* Content */}
      <div className="relative z-10 px-6 md:px-10 py-10">
        {/* Page Title */}
        <div ref={titleRef} className="text-center mb-10">
          <h1 className="text-5xl font-bold text-white tracking-wide drop-shadow-lg">
            Admin Dashboard
          </h1>
          <p className="text-gray-200 mt-2 text-lg">
            Manage Users & Their Shortened URLs
          </p>
        </div>

        {/* Users Table */}
        <div
          ref={tableRef}
          className="bg-white/15 backdrop-blur-md rounded-2xl shadow-2xl p-6 border border-white/20"
        >
          <h2 className="text-2xl text-white font-semibold mb-6">
            All Registered Users
          </h2>

          {users.length === 0 ? (
            <p className="text-gray-200 text-center py-10 text-xl">
              No users found.
            </p>
          ) : (
            <div className="space-y-6">
              {users.map((user) => (
                <div
                  key={user.id}
                  className="p-6 bg-white/10 hover:bg-white/20 transition rounded-xl border border-white/20"
                >
                  {/* User Top Section */}
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div>
                      <p className="text-white text-xl font-bold">
                        👤 {user.name}
                      </p>
                      <p className="text-gray-300">{user.email}</p>
                    </div>
                  </div>

                  {/* URLs by this user */}
                  <div className="mt-4">
                    <p className="text-gray-200 mb-2 font-semibold">
                      Created URLs:
                    </p>

                    {user.urls.length === 0 ? (
                      <p className="text-gray-400 text-sm">
                        No URLs created yet.
                      </p>
                    ) : (
                      <div className="space-y-3">
                        {user.urls.map((u, i) => (
                          <div
                            key={i}
                            className="bg-white/10 p-4 rounded-lg border border-white/10 hover:bg-white/20 transition"
                          >
                            <div className="flex justify-between items-center">
                              <div>
                                <p className="text-white font-mono">
                                  /{u.short}
                                </p>
                                <p className="text-gray-300 text-sm truncate">
                                  {u.long}
                                </p>
                              </div>

                              <div className="text-right">
                                <p className="text-purple-300 text-sm font-semibold">
                                  {u.clicks} clicks
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
