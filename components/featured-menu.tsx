import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const featuredItems = [
    {
        id: 1,
        name: "Signature Coffee Blend",
        description: "Our house special blend with rich, smooth flavor",
        price: 4.99,
        image: "/signatured-coffee.jpg",
        category: "Coffee",
        popular: true,
    },
    {
        id: 2,
        name: "Margherita Pizza",
        description: "Classic pizza with fresh mozzarella, tomatoes, and basil",
        price: 14.99,
        image: "/margherita-pizza-basil.png",
        category: "Pizza",
        popular: true,
    },
    {
        id: 3,
        name: "Gourmet Burger",
        description: "Juicy beef patty with fresh vegetables and special sauce",
        price: 12.99,
        image: "/gourmet-burger-fries.png",
        category: "Main",
        popular: false,
    },
];

export function FeaturedMenu() {
    return (
        <section className="py-16 bg-background">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold mb-4">Featured Items</h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Discover our most popular dishes and beverages, crafted
                        with the finest ingredients and served with love.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 mb-12">
                    {featuredItems.map((item) => (
                        <Card
                            key={item.id}
                            className="overflow-hidden hover:shadow-lg transition-shadow"
                        >
                            <div className="relative">
                                <img
                                    src={item.image || "/placeholder.svg"}
                                    alt={item.name}
                                    className="w-full h-48 object-cover"
                                />
                                {item.popular && (
                                    <Badge className="absolute top-2 right-2 bg-orange-500">
                                        Popular
                                    </Badge>
                                )}
                            </div>
                            <CardHeader>
                                <div className="flex justify-between items-start">
                                    <CardTitle className="text-xl">
                                        {item.name}
                                    </CardTitle>
                                    <span className="text-lg font-bold text-primary">
                                        ${item.price}
                                    </span>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">
                                    {item.description}
                                </p>
                            </CardContent>
                            <CardFooter>
                                <Button className="w-full">Add to Cart</Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>

                <div className="text-center">
                    <Button asChild size="lg" variant="outline">
                        <Link href="/menu">View Full Menu</Link>
                    </Button>
                </div>
            </div>
        </section>
    );
}
