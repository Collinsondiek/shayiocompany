import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronDown, ChevronUp } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Products = () => {
  const [openCategory, setOpenCategory] = useState<number | null>(null);

  const categories = [
    {
      title: "Menstrual Essentials",
      items: [
        "Sanitary Pads (Always, Kotex, Ladycare, Stayfree, local brands)",
        "Tampons (Kotex, Playtex)",
        "Menstrual Cups",
        "Reusable Cloth Pads",
        "Period Panties",
        "Support Products (pain relievers, hot water bottles, heating patches, wipes)"
      ]
    },
    {
      title: "Stationery (For Schools, Offices, and Homes)",
      items: [
        "Writing: Pens, pencils, erasers, sharpeners, markers",
        "Books & Paper: Exercise books, graph, ruled, printing paper",
        "Equipment: Geometry sets, calculators, staplers, paper clips, scissors",
        "Art Supplies: Crayons, paints, brushes, drawing paper",
        "Organization: Files, envelopes, box files"
      ]
    },
    {
      title: "Food Staples & Snacks",
      items: [
        "Dry Staples: Maize flour, wheat flour, rice, sugar, beans, oil",
        "Canned Goods: Baked beans, tuna, corned beef",
        "Sauces & Condiments: Tomato paste, spices, soy sauce",
        "Breakfast: Tea, coffee, cereals, milk powder",
        "Snacks & Biscuits: Crisps, peanuts, biscuits, chocolates, sweets",
        "Beverages: Juices, sodas, water, energy drinks"
      ]
    },
    {
      title: "Self-Care Essentials",
      items: [
        "Oral Care: Toothpaste, toothbrush, mouthwash",
        "Bathing: Soaps, shower gels, loofahs",
        "Skincare: Lotions, creams, sunscreen",
        "Deodorants & Shaving Products",
        "Feminine Care & First Aid"
      ]
    },
    {
      title: "Hair & Cosmetics",
      items: [
        "Hair Care: Relaxers, shampoos, conditioners, oils, gels, accessories",
        "Cosmetics: Foundation, powder, lipstick, mascara, eyeshadow",
        "Tools: Brushes, wipes, cotton pads",
        "Nail Care: Nail polish, remover, clippers"
      ]
    },
    {
      title: "Baby & Childcare Essentials",
      items: [
        "Baby Food: NAN, Lactogen, Cerelac, fortified porridge",
        "Diapering: Pampers, Huggies, wipes, rash cream",
        "Baby Toiletries: Soap, lotion, powder",
        "Feeding: Bottles, teats, bibs",
        "Other Essentials: Pacifiers, brushes"
      ]
    },
    {
      title: "Household Cleaning & Supplies",
      items: [
        "Laundry: Detergents, bleach, softeners",
        "Dishwashing: Liquids, bar soaps, scrubbing pads",
        "Cleaning: Harpic, Dettol, disinfectants, floor cleaners",
        "Tools: Brooms, mops, buckets, gloves",
        "Air Fresheners"
      ]
    },
    {
      title: "Beverages (Beyond the Basics)",
      items: [
        "Hot Beverages: Premium teas, coffees, cocoa",
        "Soft Drinks: Soda (cans, PET, glass bottles)",
        "Water: 20L dispensers, 500ml/1L bottles",
        "Energy & Health Drinks"
      ]
    },
    {
      title: "Hardware & Household Items",
      items: [
        "Light Bulbs",
        "Basic Tools",
        "Kitchenware",
        "Pest Control: Doom, Raid, mosquito coils"
      ]
    },
    {
      title: "Seasonal & Occasional Products",
      items: [
        "Back-to-School: Stationery, uniforms, bags",
        "Easter & Christmas: Food, drinks, decorations",
        "Ramadhan: Dates, juices, iftar goods",
        "Rainy Season: Umbrellas, raincoats, gumboots"
      ]
    }
  ];

  const toggleCategory = (index: number) => {
    setOpenCategory(openCategory === index ? null : index);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">Our Products</h1>
          <p className="text-xl text-center opacity-90">
            Comprehensive range of quality goods for your business
          </p>
        </div>
      </section>

      {/* Products Categories */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto space-y-4">
            {categories.map((category, index) => (
              <Card
                key={index}
                className="border-2 hover:shadow-lg transition-all cursor-pointer"
                onClick={() => toggleCategory(index)}
              >
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-xl md:text-2xl text-primary">
                    {category.title}
                  </CardTitle>
                  {openCategory === index ? (
                    <ChevronUp className="h-6 w-6 text-accent" />
                  ) : (
                    <ChevronDown className="h-6 w-6 text-accent" />
                  )}
                </CardHeader>
                {openCategory === index && (
                  <CardContent>
                    <ul className="space-y-2">
                      {category.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start">
                          <span className="text-accent mr-2">•</span>
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-lg text-muted-foreground mb-4">
              Can't find what you're looking for?
            </p>
            <p className="text-xl font-semibold text-primary">
              Contact us for custom orders and special requests
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Products;
