import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import Dashboard from "@/pages/Dashboard";
import Rewards from "@/pages/Rewards";
import Transactions from "@/pages/Transactions";
import Fulfillment from "@/pages/Fulfillment";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout><Dashboard /></AppLayout>} />
        <Route path="/rewards" element={<AppLayout><Rewards /></AppLayout>} />
        <Route path="/transactions" element={<AppLayout><Transactions /></AppLayout>} />
        <Route path="/fulfillment" element={<AppLayout><Fulfillment /></AppLayout>} />
      </Routes>
    </BrowserRouter>
  );
}
