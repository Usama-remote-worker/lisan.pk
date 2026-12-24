import { Metadata } from "next"

export const metadata: Metadata = {
    title: "Expert Arabic Translation & Embassy Attestation Services",
    description: "Certified Arabic, English, and Urdu document translation with MOFA and HEC preparation guidance across Pakistan.",
}


export default function ServicesLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return <>{children}</>
}
