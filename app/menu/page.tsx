import { MenuDisplay } from '@/components/menu-display'

export default function MenuPage() {
  return (
    <main className="container mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4">Our Menu</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Discover our delicious selection of coffee, pizza, and fresh food items made with quality ingredients.
        </p>
      </div>
      <MenuDisplay />
    </main>
  )
}
