import Footer from "@/components/footer";
import Header from "@/components/header";
import AvisoRetrospectivaDialog from "@/components/retrospectiva/aviso-retrospectiva-dialog";
import { Toaster } from "@/components/ui/sonner";
import { Outlet } from "react-router-dom";

export default function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <Outlet />
        <Toaster />
        <AvisoRetrospectivaDialog />
      </main>

      <Footer />
    </div>
  );
}
