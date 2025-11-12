import Image from "next/image";
import LeftSidebar from "../components/LeftSidebar";
import RightSidebar from "../components/RightSidebar";
import MobileNav from "../components/MobileNav";
import { Toaster } from "../components/ui/sonner";
import PodcastPlayer from "../components/PodcastPlayer";

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="relative flex flex-col">
            <main className="relative flex bg-black-3">
                {/* className="text-white-1" Lado izquirdo */}
                <LeftSidebar />
                <section className="flex min-h-screen flex-1 flex-col px-4 sm:px-14">
                    <div className="mx-auto flex w-full max-w-5xl flex-col max-sm:px-4">
                        <div className="flex h-16 items-center justify-between md:hidden">
                            <Image src={'/icons/logo.svg'} alt="logo-menú" height={30} width={30} />
                            <MobileNav />
                        </div>
                        <div className="flex flex-col py-8 md:pb-14" >
                            {/* componentes de toaster / shadcn */}
                            <Toaster />
                            {children}
                        </div>
                    </div>
                </section>
                {/*  Lado derecho */}
                <RightSidebar />
            </main>
            <PodcastPlayer />
        </div>

    );
}