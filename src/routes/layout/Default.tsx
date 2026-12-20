import { Outlet } from "react-router";

export default function Default() {
  return (
    <div className="min-h-screen flex flex-col relative">
      <Outlet />
    </div>
  );
}
