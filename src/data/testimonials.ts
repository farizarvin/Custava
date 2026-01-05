export interface Testimonial {
    id: number;
    name: string;
    username: string;
    quote: string;
    rating: number;
    style: string;
}

export const testimonialData: Testimonial[] = [
    {
        id: 1,
        name: "Rizky",
        username: "@rizky_gaming",
        quote: "Sheesh! W Rizz auto! Temen-temen pada nanya avatar gue beli dimana 🔥",
        rating: 5,
        style: "Streetwear Drip"
    },
    {
        id: 2,
        name: "Ayu",
        username: "@ayu_cute",
        quote: "Glow up parah! Avatar gue jadi aesthetic banget, worth it Rp10k doang!",
        rating: 5,
        style: "Y2K Aesthetic"
    },
    {
        id: 3,
        name: "Budi",
        username: "@budi_pro",
        quote: "Mantap! Prosesnya cepet, hasilnya keren. Langsung gas order lagi buat akun kedua",
        rating: 5,
        style: "Hypebeast"
    },
    {
        id: 4,
        name: "Siti",
        username: "@siti_rblx",
        quote: "Awalnya ragu, tapi hasilnya beyond expectation! No cap the best styling service",
        rating: 5,
        style: "Cottagecore"
    },
    {
        id: 5,
        name: "Dimas",
        username: "@dimas_slayer",
        quote: "Auto flex di server. Admin pilihan itemnya spot on, sesuai budget juga!",
        rating: 5,
        style: "E-Boy"
    },
    {
        id: 6,
        name: "Luna",
        username: "@luna_moon",
        quote: "Finally my avatar ga norak lagi! Makasih CUSTAVA, pelayanannya ramah ✨",
        rating: 5,
        style: "Soft Girl"
    }
];
