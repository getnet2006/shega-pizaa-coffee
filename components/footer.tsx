import Link from "next/link";
import { Coffee, Facebook, Instagram, Twitter } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-background border-t">
            <div className="container mx-auto px-4 py-12">
                <div className="grid md:grid-cols-4 gap-8">
                    <div className="space-y-4">
                        <div className="flex items-center space-x-2">
                            <Coffee className="h-6 w-6" />
                            <span className="font-bold text-xl">
                                Shega Pizza & Coffee
                            </span>
                        </div>
                        <p className="text-muted-foreground">
                            Serving delicious food and premium coffee with a
                            smile since our establishment.
                        </p>
                        <div className="flex space-x-4">
                            <Facebook className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer" />
                            <Instagram className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer" />
                            <Twitter className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer" />
                        </div>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-muted-foreground">
                            <li>
                                <Link href="/" className="hover:text-primary">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/menu"
                                    className="hover:text-primary"
                                >
                                    Menu
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/about"
                                    className="hover:text-primary"
                                >
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/contact"
                                    className="hover:text-primary"
                                >
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">Services</h3>
                        <ul className="space-y-2 text-muted-foreground">
                            <li>Dine In</li>
                            <li>Takeaway</li>
                            <li>Online Ordering</li>
                            <li>Catering Services</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">Contact Info</h3>
                        <div className="space-y-2 text-muted-foreground">
                            <p>
                                Jemo On the road to Lebu
                                <br />
                                Around Medhanalem Church
                                <br />
                                Addis Ababa, Ethiopia
                            </p>
                            <p>Phone: (251) 91-733-8565</p>
                            <p>Email: info@shegapizzacoffee.com</p>
                        </div>
                    </div>
                </div>

                <div className="border-t mt-8 pt-8 text-center text-muted-foreground">
                    <p>
                        &copy; 2025 Shega Pizza & Coffee. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
