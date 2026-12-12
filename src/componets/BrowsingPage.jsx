
import img from './img/animewault.png'
import { Search, Heart } from "lucide-react";
import SideBar from './sidebar';
import { useNavigate, Link } from "react-router-dom";
import Fuse from 'fuse.js'
import { useMemo, useState } from 'react';
import { useContext } from 'react';
import { favouriteContext } from './FavouriteContext';
import { Plus } from "lucide-react";

function Browse(props) {
    const {favourite, setFavourite} = useContext(favouriteContext)
    const [query, setQuery] = useState('')
    const wallpaper = props.wallpapers
    const navigate = useNavigate();

    const fuse = useMemo(() => {
    return new Fuse(wallpaper, {
      keys: ['anime'], // fields to search
      threshold: 0.4,            // 0 = exact, 1 = match anything
    })
  }, [wallpaper])

    const results = query ? fuse.search(query) : []

    const displayItems = query
    ? results.map(({ item }) => item)
    : wallpaper

    return (
        <div className="min-h-screen w-full overflow-x-hidden pb-[64px] md:pb-0">
            <div className="fixed top-0 left-0 w-full h-[70px] flex justify-between items-center gap-3 px-3 md:px-0 z-50 bg-[#080808]">
                <div className="w-[110px] sm:w-[160px] md:w-[300px] h-[70px] flex justify-center items-center shrink-0">
                    <img
                        className="w-[110px] h-[55px] sm:w-[160px] sm:h-[80px] md:w-[300px] md:h-[150px]"
                        src={img}
                    />
                </div>
                <div className="flex-1 md:w-[700px] md:flex-none h-[70px] flex items-center">
                    <div className="w-full h-[44px] md:h-[52px] flex items-center bg-[#111111] border border-[#2A2A2A] rounded-xl px-3 md:px-4 transition-all duration-300 hover:border-[#8B5CF6] hover:shadow-[0_0_18px_rgba(139,92,246,0.35)] focus-within:border-[#8B5CF6] focus-within:shadow-[0_0_18px_rgba(139,92,246,0.35)]">
                        <Search size={21} className="text-gray-500 mr-3 shrink-0" />
                        <input
                            type="text"
                            placeholder="Search wallpaper by anime name..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            className="flex-1 min-w-0 bg-transparent outline-none text-white placeholder:text-gray-500"
                        />
                    </div>
                </div>
                <div className="relative hidden md:flex w-[300px] h-[70px] items-center justify-center">

                        <button className="peer flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#8B5CF6] border border-[#A855F7] text-white font-semibold transition-all duration-300 hover:bg-[#111111] hover:shadow-[0_0_18px_rgba(139,92,246,0.35)] cursor-pointer">
                            <Plus size={18} />
                            Contribute
                        </button>

                        <div className="absolute top-[62px] right-100px w-[230px] p-3 rounded-xl bg-[#111111] border border-[#2A2A2A] text-center opacity-0 invisible peer-hover:opacity-100 peer-hover:visible transition-all duration-300">
                            <p className="text-white text-sm font-semibold">
                                Coming Soon!
                            </p>

                            <p className="text-gray-400 text-xs mt-1">
                                This feature will let you upload your wallpapers to Anime Vault.
                            </p>
                        </div>

                </div>
            </div>
            <div className="pt-[70px]">

                <div className="w-full ml-0 md:ml-[220px] grid grid-cols-1 md:grid-cols-[300px_300px_300px] gap-x-[10px] md:gap-x-[20px] gap-y-[20px] p-[10px] md:p-[20px] pl-[10px] md:pl-[70px]">

                    {
                        displayItems.map(function(element,index){
                            return (
                                <div className="bg-[#111111] w-[300px] h-[210px] rounded-2xl overflow-hidden border border-[#25202F] transition-all duration-300 hover:border-[#8B5CF6] hover:shadow-[0_0_20px_rgba(139,92,246,0.18)] hover:-translate-y-1">

                                    <div
                                        onClick={function(){
                                            navigate(`/preview/${element.id}`)
                                        }}
                                        className="w-full h-full relative cursor-pointer"
                                    >

                                        {/* Wallpaper */}
                                        <img
                                            src={element.image}
                                            alt="Anime Wallpaper"
                                            className="w-full h-full object-cover"
                                            loading={index === 0 ? "eager" : "lazy"}
                                            fetchPriority={index=== 0 ? "high" : "auto"}
                                        />

                                        {/* Dark gradient */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent"></div>

                                        {/* Favourite button */}
                                        <button
                                            onClick={function(e){
                                                e.stopPropagation();

                                                if (!favourite.includes(element.id)) {
                                                    setFavourite([...favourite, element.id]);
                                                }
                                            }}
                                            className="absolute top-3 right-3 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-black/50 backdrop-blur-sm text-white hover:text-[#A855F7] hover:bg-black/70 transition-all duration-300"
                                        >
                                            <Heart
                                                size={20}
                                                className={`transition-all duration-300 ${
                                                    favourite.includes(element.id)
                                                        ? "text-[#A855F7] fill-[#A855F7]"
                                                        : "text-white"
                                                }`}
                                            />
                                        </button>

                                        {/* Bottom section */}
                                        <div className="absolute bottom-0 left-0 right-0 p-4">

                                            <div className="flex items-end justify-between gap-3">

                                                {/* Wallpaper info */}
                                                <div>
                                                    <h2 className="text-white text-lg font-semibold">
                                                        Anime Wallpaper
                                                    </h2>

                                                    <p className="text-gray-400 text-sm mt-1">
                                                        {element.anime}
                                                    </p>
                                                </div>

                                                {/* Download button */}
                                                <a
                                                    href={element.image}
                                                    download
                                                    onClick={(e) => e.stopPropagation()}
                                                    className="shrink-0 bg-[#8B5CF6] text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 hover:bg-[#A855F7] hover:shadow-[0_0_15px_rgba(139,92,246,0.4)]"
                                                >
                                                    Download
                                                </a>

                                            </div>

                                        </div>

                                    </div>

                                </div>
                            )
                        })
                    }

                </div>

            </div>

            {/* Anime Vault Footer */}
            <footer className="mt-12 w-full md:ml-[220px] md:w-[calc(100%_-_220px)] border-t border-[#25202F] bg-[#080808] px-6 py-8">

                <div className="mx-auto max-w-6xl flex flex-col gap-6">

                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6">

                        {/* Brand */}
                        <div>
                            <h2 className="text-white text-xl font-bold">
                                Anime Vault
                            </h2>

                            <p className="text-gray-500 text-sm mt-2">
                                Your destination for desktop wallpapers.
                            </p>
                        </div>

                        {/* Legal and Support Links */}
                        <nav
                            aria-label="Legal and support links"
                            className="flex flex-wrap gap-x-6 gap-y-3 text-sm"
                        >
                            <Link
                                to="/terms"
                                className="text-gray-400 hover:text-[#A855F7] transition-colors"
                            >
                                Terms & Conditions
                            </Link>

                            <Link
                                to="/privacy"
                                className="text-gray-400 hover:text-[#A855F7] transition-colors"
                            >
                                Privacy Policy
                            </Link>

                            <Link
                                to="/refund-policy"
                                className="text-gray-400 hover:text-[#A855F7] transition-colors"
                            >
                                Refund Policy
                            </Link>

                            <Link
                                to="/contact"
                                className="text-gray-400 hover:text-[#A855F7] transition-colors"
                            >
                                Contact Us
                            </Link>
                        </nav>

                    </div>

                    {/* Copyright */}
                    <div className="border-t border-[#25202F] pt-5">
                        <p className="text-gray-600 text-xs text-center">
                            © {new Date().getFullYear()} Anime Vault. All rights reserved.
                        </p>
                    </div>

                </div>

            </footer>

            <SideBar />
        </div>
    );
}
export default Browse
