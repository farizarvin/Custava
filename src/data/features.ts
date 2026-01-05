import { Sliders, CheckCircle, User, Sparkles } from "lucide-react";

export interface Feature {
    id: number;
    icon: typeof Sliders;
    title: string;
    description: string;
}

export const featuresData: Feature[] = [
    {
        id: 1,
        icon: Sliders,
        title: "Slider Budget",
        description: "Set budget Rp5k-Rp50k sesuai kantong. Kita cariin yang terbaik di range lo!"
    },
    {
        id: 2,
        icon: CheckCircle,
        title: "Terima Beres",
        description: "Tinggal approve aja! Kita yang riset, kita yang pilih, lo tinggal keren."
    },
    {
        id: 3,
        icon: User,
        title: "Manual Curated",
        description: "No AI, real humans! Tim stylist beneran yang nge-pick setiap item buat lo."
    },
    {
        id: 4,
        icon: Sparkles,
        title: "W Rizz Guaranteed",
        description: "Auto keren, auto flex di server. Garansi revisi sampai puas!"
    }
];
