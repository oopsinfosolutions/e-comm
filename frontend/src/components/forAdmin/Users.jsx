

// import React from "react";
// import {useDeleteUserMutation,useGetUserQuery,useUpdateUserRoleMutation,} from "../../redux/features/auth/authApi";

// const AllUsersPage = () => {
//   const { data: users, error, isLoading, refetch } = useGetUserQuery();
//   const [deleteUser] = useDeleteUserMutation();
//   const [updateUserRole] = useUpdateUserRoleMutation();

//   const handleDelete = async (userId) => {
//     if (window.confirm("Are you sure you want to delete this user?")) {
//       try {
//         await deleteUser(userId).unwrap();
//         refetch();
//       } catch (err) {
//         console.error("Delete failed:", err);
//       }
//     }
//   };

//   const handleRoleChange = async (userId, newRole) => {
//     try {
//       await updateUserRole({ userId, role: newRole }).unwrap();
//       refetch();
//     } catch (err) {
//       console.error("Role update failed:", err);
//     }
//   };

//   if (isLoading) return <div className="text-center text-gray-500 mt-10">Loading users...</div>;
//   if (error) return <div className="text-center text-red-500 mt-10">Error loading users.</div>;

//   return (
//     <div className="max-w-6xl mx-auto px-4 py-8">
//       <h2 className="text-2xl font-semibold text-center mb-6">All Users</h2>

//       <div className="overflow-x-auto shadow-md rounded-lg">
//         <table className="min-w-full bg-white border border-gray-200 text-sm text-left">
//           <thead className="bg-gray-100 text-gray-700 uppercase tracking-wider text-xs">
//             <tr>
//               <th className="px-6 py-3 border-b">ID</th>
//               <th className="px-6 py-3 border-b">Email</th>
//               <th className="px-6 py-3 border-b">Role</th>
//               <th className="px-6 py-3 border-b">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {users?.length > 0 ? (
//               users.map((user) => (
//                 <tr key={user._id} className="hover:bg-gray-50">
//                   <td className="px-6 py-4 border-b">{user._id}</td>
//                   <td className="px-6 py-4 border-b">{user.email}</td>
//                   <td className="px-6 py-4 border-b">
//                     <select
//                       value={user.role}
//                       onChange={(e) => handleRoleChange(user._id, e.target.value)}
//                       className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500"
//                     >
//                       <option value="user">User</option>
//                       <option value="admin">Admin</option>
//                     </select>
//                   </td>
//                   <td className="px-6 py-4 border-b">
//                     <button
//                       onClick={() => handleDelete(user._id)}
//                       className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded transition duration-200 text-sm"
//                     >
//                       Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="4" className="text-center py-6 text-gray-500">
//                   No users found.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default AllUsersPage;



import React from "react";
import {
  useDeleteUserMutation,
  useGetUserQuery,
  useUpdateUserRoleMutation,
} from "../../redux/features/auth/authApi";

const AllUsersPage = () => {
  const { data: users, error, isLoading, refetch } = useGetUserQuery();
  const [deleteUser] = useDeleteUserMutation();
  const [updateUserRole] = useUpdateUserRoleMutation();

  const currentUser = JSON.parse(localStorage.getItem("user"));

  const handleDelete = async (userId) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await deleteUser(userId).unwrap();
        refetch();
      } catch (err) {
        console.error("Delete failed:", err);
      }
    }
  };

  const handleRoleChange = async (userId, newRole) => {
    try {
      await updateUserRole({ userId, role: newRole }).unwrap();
      refetch();
    } catch (err) {
      console.error("Role update failed:", err);
    }
  };

  if (isLoading)
    return <div className="text-center text-gray-500 mt-10">Loading users...</div>;
  if (error)
    return <div className="text-center text-red-500 mt-10">Error loading users.</div>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* 👇 Logged-in user info */}
      {currentUser && (
        <div className="mb-4 text-right text-sm text-gray-600">
          Logged in as: <span className="font-medium">{currentUser.email}</span> (
          {currentUser.role})
        </div>
      )}

      <h2 className="text-2xl font-semibold text-center mb-6">All Users</h2>

      <div className="overflow-x-auto shadow-md rounded-lg">
        <table className="min-w-full bg-white border border-gray-200 text-sm text-left">
          <thead className="bg-gray-100 text-gray-700 uppercase tracking-wider text-xs">
            <tr>
              <th className="px-6 py-3 border-b">ID</th>
              <th className="px-6 py-3 border-b">Email</th>
              <th className="px-6 py-3 border-b">Role</th>
              <th className="px-6 py-3 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users?.length > 0 ? (
              users.map((user) => (
                <tr key={user._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 border-b">{user._id}</td>
                  <td className="px-6 py-4 border-b">{user.email}</td>
                  <td className="px-6 py-4 border-b">
                    <select
                      value={user.role}
                      onChange={(e) => handleRoleChange(user._id, e.target.value)}
                      className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                      <option value="user">User</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                  <td className="px-6 py-4 border-b">
                    <button
                      onClick={() => handleDelete(user._id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded transition duration-200 text-sm"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center py-6 text-gray-500">
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllUsersPage;
