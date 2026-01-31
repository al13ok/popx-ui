import { useEffect, useState } from "react";

function Account() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("popxUser");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  if (!user) {
    return (
      <div className="p-6">
        <p className="text-gray-500">No user data found</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h3 className="font-semibold mb-4">Account Settings</h3>

      <div className="flex items-center gap-3 mb-4">
        <img
          src="/avatar.png"
          className="w-14 h-14 rounded-full"
          alt="profile"
        />
        <div>
          <p className="font-medium">{user.name}</p>
          <p className="text-sm text-gray-500">{user.email}</p>
        </div>
      </div>

      <p className="text-gray-600 text-sm">
        Welcome to PopX. Your account has been successfully created.
      </p>
    </div>
  );
}

export default Account;
