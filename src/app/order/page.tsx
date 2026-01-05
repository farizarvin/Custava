import { Metadata } from "next";
import OrderForm from "@/components/OrderForm";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
    title: "Order Sekarang - CUSTAVA Jasa Styling Avatar Roblox",
    description: "Order jasa styling avatar Roblox sekarang. Mulai dari Rp10k, glow up avatar lo dalam 24 jam!",
};

export default function OrderPage() {
    return (
        <>
            {/* Hero */}
            <section style={{
                paddingTop: "8rem",
                paddingBottom: "4rem",
                paddingLeft: "1.5rem",
                paddingRight: "1.5rem",
                background: "linear-gradient(to bottom, #f9fafb, #ffffff)",
            }}>
                <div style={{ maxWidth: "56rem", margin: "0 auto", textAlign: "center" }}>
                    <h1 style={{ fontSize: "clamp(2rem, 6vw, 3.5rem)", fontWeight: 900, color: "black", marginBottom: "1rem" }}>
                        Order <span style={{ background: "linear-gradient(135deg, #000000 0%, #4B5563 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Sekarang</span>! 🛒
                    </h1>
                    <p style={{ fontSize: "1.125rem", color: "#6B7280", maxWidth: "42rem", margin: "0 auto" }}>
                        Isi form di bawah, tim stylist kita langsung gas! Selesai dalam 24 jam.
                    </p>
                </div>
            </section>

            {/* Order Form */}
            <section style={{ padding: "4rem 1.5rem" }}>
                <div className="container-form">
                    <OrderForm />
                </div>
            </section>

            {/* How It Works */}
            <section style={{ padding: "4rem 1.5rem", background: "#f9fafb" }}>
                <div style={{ maxWidth: "56rem", margin: "0 auto" }}>
                    <h2 style={{ fontSize: "1.875rem", fontWeight: 700, textAlign: "center", marginBottom: "3rem" }}>Cara Order 📋</h2>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1.5rem" }}>
                        {[
                            { step: "1", title: "Isi Form", desc: "Masukkan username & pilih style" },
                            { step: "2", title: "Konfirmasi", desc: "Kita DM untuk konfirmasi detail" },
                            { step: "3", title: "Preview", desc: "Terima preview sebelum bayar" },
                            { step: "4", title: "Done!", desc: "Approve & avatar langsung keren" },
                        ].map((item) => (
                            <div key={item.step} style={{ textAlign: "center" }}>
                                <div style={{
                                    width: "3rem",
                                    height: "3rem",
                                    margin: "0 auto 1rem",
                                    background: "black",
                                    color: "white",
                                    borderRadius: "50%",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontWeight: 700,
                                    fontSize: "1.25rem",
                                }}>
                                    {item.step}
                                </div>
                                <h3 style={{ fontWeight: 700, color: "black", marginBottom: "0.5rem" }}>{item.title}</h3>
                                <p style={{ fontSize: "0.875rem", color: "#6B7280" }}>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section style={{ padding: "4rem 1.5rem" }}>
                <div style={{ maxWidth: "48rem", margin: "0 auto" }}>
                    <h2 style={{ fontSize: "1.875rem", fontWeight: 700, textAlign: "center", marginBottom: "3rem" }}>FAQ ❓</h2>
                    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                        {[
                            { q: "Aman gak? Bukan scam kan?", a: "100% aman! Kita cuma styling, bukan minta password. Bukti: 500+ order sukses." },
                            { q: "Gimana cara bayarnya?", a: "Transfer/QRIS setelah kamu approve preview. Gak cocok? Cancel aja, gratis." },
                            { q: "Berapa lama prosesnya?", a: "Normal 24 jam. Express +Rp5k selesai 6 jam." },
                            { q: "Bisa revisi gak?", a: "Bisa! 1x revisi gratis sampai kamu puas." },
                        ].map((item, index) => (
                            <div key={index} style={{
                                padding: "1.5rem",
                                background: "white",
                                borderRadius: "1rem",
                                border: "1px solid rgba(0,0,0,0.1)",
                                boxShadow: "0 10px 40px -10px rgba(0,0,0,0.1)",
                            }}>
                                <h3 style={{ fontWeight: 700, color: "black", marginBottom: "0.5rem" }}>{item.q}</h3>
                                <p style={{ color: "#6B7280" }}>{item.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
