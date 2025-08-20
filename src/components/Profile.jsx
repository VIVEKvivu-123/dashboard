import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { user } = useAuth();

  return (
    <div className="p-6 bg-white rounded-xl shadow-md max-w-md">
      <h2 className="text-xl font-bold mb-4 text-blue-700">👤 My Profile</h2>
      <p className="mb-2">
        <strong>Username:</strong> {user?.username}
      </p>
      <p>
        <strong>Role:</strong> {user?.role}
      </p>
    </div>
  );
};

export default Profile;
