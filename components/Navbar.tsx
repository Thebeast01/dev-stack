'use client'
import { useRouter } from "next/navigation"
import { Button } from "./ui/button"
import { ThemeToggleButton } from "./Theme-Button"
import Link from "next/link"

export const Navbar = () => {
    const router = useRouter()
    return (
        <header className="w-full fixed top-0 z-50  bg-transparent">
            <div className="max-w-6xl mx-auto px-4 border-b border-neutral-600/40">
                <nav className="flex items-center h-20 justify-between">
                    <Link href={'/'} className="font-sans md:text-3xl font-bold">DevStack</Link>
                    <div className="flex items-center gap-4">
                        <ThemeToggleButton />
                        <Button variant={"outline"} onClick={() => router.push('/signup')}>
                            Sign up
                        </Button>
                    </div>
                </nav>
            </div>
        </header>
    )
}
