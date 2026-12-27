import AdminShell from "@/app/components/admin/AdminShell";

export const metadata = {
  title: {
    default: "Quản trị shop",
    template: "%s | Admin",
  },
};

export default function AdminLayout({ children }) {
  return <AdminShell>{children}</AdminShell>;
}