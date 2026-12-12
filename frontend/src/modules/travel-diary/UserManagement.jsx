const UserManagement = ({ users = [] }) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
      <h2 className="text-lg font-extrabold text-slate-900">Registered Travelers</h2>
      <div className="mt-4 divide-y divide-slate-100">
        {users.map((u) => (
          <div key={u._id} className="flex items-center justify-between py-3 text-sm">
            <div>
              <p className="font-bold text-slate-900">{u.name}</p>
              <p className="text-xs text-slate-500">{u.email}</p>
            </div>
            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold uppercase text-slate-700">
              {u.role}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserManagement;
