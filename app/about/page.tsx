import { Card, CardContent } from '@/components/ui/card'
import { Coffee, Pizza, Heart, Users } from 'lucide-react'

export default function AboutPage() {
  return (
    <main className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">About Shega Pizza and Coffee</h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Welcome to Shega Pizza and Coffee, where passion meets flavor. We've been serving our community 
          with the finest coffee, authentic pizza, and delicious food since our establishment.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div>
          <h2 className="text-2xl font-semibold mb-4">Our Story</h2>
          <p className="text-muted-foreground mb-4">
            Founded with a simple mission: to bring people together over great food and exceptional coffee. 
            At Shega Pizza and Coffee, we believe that every meal should be a memorable experience.
          </p>
          <p className="text-muted-foreground">
            Our skilled chefs use only the freshest ingredients to create authentic flavors that satisfy 
            customers of all ages. From our signature pizzas to our carefully crafted coffee blends, 
            every item on our menu is prepared with love and attention to detail.
          </p>
        </div>
        <div className="relative h-64 md:h-auto">
          <img 
            src="/cozy-restaurant.png" 
            alt="Shega Pizza and Coffee interior" 
            className="w-full h-full object-cover rounded-lg"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-6 mb-12">
        <Card className="text-center">
          <CardContent className="p-6">
            <Coffee className="w-12 h-12 mx-auto mb-4 text-primary" />
            <h3 className="font-semibold mb-2">Premium Coffee</h3>
            <p className="text-sm text-muted-foreground">
              Freshly roasted beans from the finest coffee regions
            </p>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="p-6">
            <Pizza className="w-12 h-12 mx-auto mb-4 text-primary" />
            <h3 className="font-semibold mb-2">Authentic Pizza</h3>
            <p className="text-sm text-muted-foreground">
              Hand-tossed dough with traditional and modern toppings
            </p>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="p-6">
            <Heart className="w-12 h-12 mx-auto mb-4 text-primary" />
            <h3 className="font-semibold mb-2">Made with Love</h3>
            <p className="text-sm text-muted-foreground">
              Every dish prepared with care and attention to detail
            </p>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="p-6">
            <Users className="w-12 h-12 mx-auto mb-4 text-primary" />
            <h3 className="font-semibold mb-2">Community Focus</h3>
            <p className="text-sm text-muted-foreground">
              Serving our local community with pride and dedication
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="bg-muted rounded-lg p-8 text-center">
        <h2 className="text-2xl font-semibold mb-4">Our Commitment</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          We are committed to providing exceptional service, quality food, and a welcoming atmosphere 
          for families, friends, and individuals of all ages. Your satisfaction is our priority, and 
          we continuously strive to exceed your expectations.
        </p>
      </div>
    </main>
  )
}
