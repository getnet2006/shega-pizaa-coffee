"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus } from "lucide-react";
import { menuData } from "@/lib/menu-data";
import { useCart } from "@/hooks/use-cart";

export function MenuDisplay() {
    const { addItem } = useCart();

    const handleAddToCart = (item: any) => {
        addItem({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: 1,
        });
    };

    return (
        <div className="w-full">
            <Tabs defaultValue="coffee" className="w-full">
                <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6 mb-8">
                    <TabsTrigger value="coffee">Coffee</TabsTrigger>
                    <TabsTrigger value="pizza">Pizza</TabsTrigger>
                    <TabsTrigger value="sandwich">Sandwich</TabsTrigger>
                    <TabsTrigger value="burger">Burger</TabsTrigger>
                    <TabsTrigger value="shawerma">Shawerma</TabsTrigger>
                    <TabsTrigger value="specials">Specials</TabsTrigger>
                </TabsList>

                {Object.entries(menuData).map(([category, items]) => (
                    <TabsContent
                        key={category}
                        value={category}
                        className="space-y-6"
                    >
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {items.map((item) => (
                                <Card
                                    key={item.id}
                                    className="overflow-hidden hover:shadow-lg transition-shadow"
                                >
                                    <div className="relative">
                                        <img
                                            src={
                                                item.image || "/placeholder.svg"
                                            }
                                            alt={item.name}
                                            className="w-full h-48 object-cover"
                                        />
                                        {item.popular && (
                                            <Badge className="absolute top-2 right-2 bg-orange-500">
                                                Popular
                                            </Badge>
                                        )}
                                        {item.spicy && (
                                            <Badge
                                                variant="destructive"
                                                className="absolute top-2 left-2"
                                            >
                                                🌶️ Spicy
                                            </Badge>
                                        )}
                                    </div>
                                    <CardHeader>
                                        <div className="flex justify-between items-start">
                                            <CardTitle className="text-lg">
                                                {item.name}
                                            </CardTitle>
                                            <span className="text-lg font-bold text-primary">
                                                ${item.price}
                                            </span>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-muted-foreground text-sm">
                                            {item.description}
                                        </p>
                                        {item.ingredients && (
                                            <p className="text-xs text-muted-foreground mt-2">
                                                <strong>Ingredients:</strong>{" "}
                                                {item.ingredients}
                                            </p>
                                        )}
                                    </CardContent>
                                    <CardFooter>
                                        <Button
                                            className="w-full"
                                            onClick={() =>
                                                handleAddToCart(item)
                                            }
                                        >
                                            <Plus className="w-4 h-4 mr-2" />
                                            Add to Cart
                                        </Button>
                                    </CardFooter>
                                </Card>
                            ))}
                        </div>
                    </TabsContent>
                ))}
            </Tabs>
        </div>
    );
}
