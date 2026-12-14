"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { subscribeAdminAuthState } from "@/lib/admin-auth";
import AdminLoginForm from "@/components/admin/AdminLoginForm";

export default function AdminLoginPage() {
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = subscribeAdminAuthState((user) => {
      if (user) {
        router.replace("/admin");
      }
    });
    return () => unsubscribe();
  }, [router]);

  return <AdminLoginForm onSuccess={() => router.replace("/admin")} />;
}
