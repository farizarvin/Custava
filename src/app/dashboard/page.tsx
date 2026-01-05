import { Metadata } from "next";
import { Package, Clock, CheckCircle, XCircle, AlertCircle } from "lucide-react";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
    title: "Dashboard - CUSTAVA",
    description: "Lihat status order styling avatar Roblox kamu di CUSTAVA",
};

// Mock data for orders
const mockOrders = [
    {
        id: "ORD-001",
        username: "RizkyGamer123",
        style: "Streetwear Drip",
        budget: "Rp15.000",
        status: "completed",
        date: "2 Jan 2026",
    },
    {
        id: "ORD-002",
        username: "AyuCute456",
        style: "Y2K Aesthetic",
        budget: "Rp20.000",
        status: "in_progress",
        date: "4 Jan 2026",
    },
    {
        id: "ORD-003",
        username: "BudiPro789",
        style: "Hypebeast",
        budget: "Rp25.000",
        status: "pending",
        date: "5 Jan 2026",
    },
];

const statusConfig: Record<string, { label: string; bgColor: string; textColor: string; icon: typeof CheckCircle }> = {
    completed: {
        label: "Completed",
        bgColor: "#dcfce7",
        textColor: "#15803d",
        icon: CheckCircle,
    },
    in_progress: {
        label: "In Progress",
        bgColor: "#dbeafe",
        textColor: "#1d4ed8",
        icon: Clock,
    },
    pending: {
        label: "Pending",
        bgColor: "#fef3c7",
        textColor: "#b45309",
        icon: AlertCircle,
    },
    cancelled: {
        label: "Cancelled",
        bgColor: "#fee2e2",
        textColor: "#dc2626",
        icon: XCircle,
    },
};

export default function DashboardPage() {
    return (
        <>
            {/* Hero */}
            <section style={{
                paddingTop: "8rem",
                paddingBottom: "2rem",
                paddingLeft: "1.5rem",
                paddingRight: "1.5rem",
                background: "linear-gradient(to bottom, #f9fafb, #ffffff)",
            }}>
                <div style={{ maxWidth: "56rem", margin: "0 auto" }}>
                    <h1 style={{ fontSize: "clamp(2rem, 6vw, 3rem)", fontWeight: 900, color: "black", marginBottom: "1rem" }}>
                        Dashboard 📊
                    </h1>
                    <p style={{ fontSize: "1.125rem", color: "#6B7280" }}>
                        Track status order styling avatar kamu
                    </p>
                </div>
            </section>

            {/* Stats */}
            <section style={{ padding: "2rem 1.5rem" }}>
                <div style={{ maxWidth: "56rem", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: "1rem" }}>
                    {[
                        { label: "Total Orders", value: "3" },
                        { label: "Completed", value: "1" },
                        { label: "In Progress", value: "1" },
                        { label: "Pending", value: "1" },
                    ].map((stat) => (
                        <div key={stat.label} style={{
                            padding: "1.5rem",
                            background: "white",
                            borderRadius: "1rem",
                            border: "1px solid rgba(0,0,0,0.1)",
                            boxShadow: "0 10px 40px -10px rgba(0,0,0,0.1)",
                            textAlign: "center",
                        }}>
                            <p style={{ fontSize: "1.875rem", fontWeight: 900, color: "black" }}>{stat.value}</p>
                            <p style={{ fontSize: "0.875rem", color: "#6B7280" }}>{stat.label}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Orders */}
            <section style={{ padding: "2rem 1.5rem 4rem" }}>
                <div style={{ maxWidth: "56rem", margin: "0 auto" }}>
                    <h2 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "1.5rem" }}>Your Orders</h2>

                    {/* Orders Cards */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                        {mockOrders.map((order) => {
                            const status = statusConfig[order.status];
                            const StatusIcon = status.icon;
                            return (
                                <div key={order.id} style={{
                                    padding: "1.5rem",
                                    background: "white",
                                    borderRadius: "1rem",
                                    border: "1px solid rgba(0,0,0,0.1)",
                                    boxShadow: "0 10px 40px -10px rgba(0,0,0,0.1)",
                                }}>
                                    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "1rem" }}>
                                        <div>
                                            <p style={{ fontFamily: "monospace", fontSize: "0.875rem", color: "#9CA3AF" }}>{order.id}</p>
                                            <p style={{ fontWeight: 700, fontSize: "1.125rem" }}>{order.username}</p>
                                        </div>
                                        <span style={{
                                            display: "inline-flex",
                                            alignItems: "center",
                                            gap: "0.375rem",
                                            padding: "0.25rem 0.75rem",
                                            borderRadius: "9999px",
                                            fontSize: "0.75rem",
                                            fontWeight: 500,
                                            background: status.bgColor,
                                            color: status.textColor,
                                        }}>
                                            <StatusIcon style={{ width: "0.875rem", height: "0.875rem" }} />
                                            {status.label}
                                        </span>
                                    </div>
                                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem", fontSize: "0.875rem" }}>
                                        <div>
                                            <p style={{ color: "#9CA3AF" }}>Style</p>
                                            <p style={{ fontWeight: 500 }}>{order.style}</p>
                                        </div>
                                        <div>
                                            <p style={{ color: "#9CA3AF" }}>Budget</p>
                                            <p style={{ fontWeight: 700 }}>{order.budget}</p>
                                        </div>
                                        <div>
                                            <p style={{ color: "#9CA3AF" }}>Date</p>
                                            <p style={{ color: "#374151" }}>{order.date}</p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Note */}
                    <div style={{
                        marginTop: "2rem",
                        padding: "1.5rem",
                        background: "#f9fafb",
                        borderRadius: "1rem",
                        border: "1px solid #e5e7eb",
                    }}>
                        <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem" }}>
                            <Package style={{ width: "1.5rem", height: "1.5rem", color: "#9CA3AF", flexShrink: 0, marginTop: "0.25rem" }} />
                            <div>
                                <h3 style={{ fontWeight: 700, color: "#374151", marginBottom: "0.25rem" }}>📌 Catatan</h3>
                                <p style={{ color: "#6B7280", fontSize: "0.875rem" }}>
                                    Ini adalah halaman mockup dashboard. Untuk tracking order real, cek DM Instagram @custava atau hubungi WhatsApp kami.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
