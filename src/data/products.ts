export type Product = {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  accent: string;
};

export const products: Product[] = [
  {
    id: "red-lantern",
    name: "Red Lantern Pair",
    price: 34,
    description: "A luminous pair of handcrafted lanterns for warm evenings and elegant interiors.",
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80",
    category: "Lanterns",
    accent: "#c8102e",
  },
  {
    id: "jade-fan",
    name: "Silk Jade Fan",
    price: 28,
    description: "A graceful folding fan with a rich silk finish and timeless floral detailing.",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80",
    category: "Fans",
    accent: "#b68d40",
  },
  {
    id: "tea-set",
    name: "Ceramic Tea Set",
    price: 49,
    description: "A sculpted porcelain tea set that brings calm ceremony to every afternoon.",
    image:
      "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=900&q=80",
    category: "Tea",
    accent: "#8b5a2b",
  },
  {
    id: "calligraphy-scroll",
    name: "Calligraphy Scroll",
    price: 42,
    description: "An inked scroll inspired by classical brushwork and modern minimal interiors.",
    image:
      "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=900&q=80",
    category: "Art",
    accent: "#7a1d1d",
  },
  {
    id: "porcelain-figurine",
    name: "Porcelain Figurine",
    price: 37,
    description: "An heirloom-inspired figurine rendered in soft cream and gold tones.",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80",
    category: "Decor",
    accent: "#caa865",
  },
  {
    id: "silk-scarf",
    name: "Silk Scarf",
    price: 31,
    description: "A flowing scarf in a rich crimson palette with a subtle traditional motif.",
    image:
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80",
    category: "Textiles",
    accent: "#a12c2c",
  },
  {
    id: "chopstick-set",
    name: "Chopstick Gift Set",
    price: 19,
    description: "A polished chopstick set wrapped in a refined presentation box.",
    image:
      "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=80",
    category: "Tableware",
    accent: "#4f3b2a",
  },
  {
    id: "panda-plush",
    name: "Panda Plushie",
    price: 26,
    description: "A plush companion dressed in a soft, collectible finish for gifting.",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=900&q=80",
    category: "Toys",
    accent: "#2d2d2d",
  },
  {
    id: "ink-brush",
    name: "Ink Brush Set",
    price: 24,
    description: "A refined brush set for calligraphy practice and elegant desk styling.",
    image:
      "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=900&q=80",
    category: "Stationery",
    accent: "#6b3a1d",
  },
  {
    id: "jade-bowl",
    name: "Jade Serving Bowl",
    price: 45,
    description: "A minimalist serving bowl shaped with striking jade-inspired texture.",
    image:
      "https://images.unsplash.com/photo-1517705008128-361805f42e86?auto=format&fit=crop&w=900&q=80",
    category: "Decor",
    accent: "#2e6b4e",
  },
];

export const categories = ["All", ...Array.from(new Set(products.map((product) => product.category)))];
