export const products = [
  {
    id: 1,
    name: "Classic Sunglasses",
    category: "accessory",
    image: "https://via.placeholder.com/300x200?text=Budget+Sunglasses",
    reviews: [
      { id: 1, author: "John", rating: 4, text: "Good budget option", date: "2026-05-01" },
      { id: 2, author: "Sarah", rating: 3, text: "Okay quality", date: "2026-04-28" },
      { id: 3, author: "Mike", rating: 5, text: "Better than expected", date: "2026-04-25" }
    ],
    tiers: [
      {
        id: "1-budget",
        tier: "Budget",
        price: 100,
        stock: 50,
        description: "Basic plastic frame with standard lenses. Lightweight but less durable.",
        image: "https://via.placeholder.com/300x200?text=Budget",
        colors: ["Black", "Brown"],
        sizes: ["One Size"]
      },
      {
        id: "1-normal",
        tier: "Normal",
        price: 500,
        stock: 30,
        description: "Durable acetate frame with UV protection lenses. Good everyday wear.",
        image: "https://via.placeholder.com/300x200?text=Normal",
        colors: ["Black", "Brown", "Tortoise"],
        sizes: ["One Size"]
      },
      {
        id: "1-premium",
        tier: "Premium",
        price: 1200,
        stock: 15,
        description: "Luxury titanium frame with polarized lenses. Premium comfort and style.",
        image: "https://via.placeholder.com/300x200?text=Premium",
        colors: ["Black", "Gold", "Silver"],
        sizes: ["One Size"]
      }
    ]
  },
  {
    id: 2,
    name: "T-Shirt",
    category: "fashion",
    image: "https://via.placeholder.com/300x200?text=Budget+Shirt",
    reviews: [
      { id: 1, author: "Emma", rating: 5, text: "Perfect fit!", date: "2026-05-02" },
      { id: 2, author: "Tom", rating: 4, text: "Nice quality", date: "2026-04-30" }
    ],
    tiers: [
      {
        id: "2-budget",
        tier: "Budget",
        price: 100,
        stock: 100,
        description: "Cotton blend t-shirt. Simple design, comfortable for casual wear.",
        image: "https://via.placeholder.com/300x200?text=Budget+Shirt",
        colors: ["White", "Black", "Blue"],
        sizes: ["S", "M", "L", "XL"]
      },
      {
        id: "2-normal",
        tier: "Normal",
        price: 500,
        stock: 60,
        description: "100% organic cotton t-shirt. Soft and durable with modern design.",
        image: "https://via.placeholder.com/300x200?text=Normal+Shirt",
        colors: ["White", "Black", "Navy", "Gray"],
        sizes: ["S", "M", "L", "XL", "XXL"]
      },
      {
        id: "2-premium",
        tier: "Premium",
        price: 1500,
        stock: 20,
        description: "Premium silk blend t-shirt. Luxurious feel with designer fit.",
        image: "https://via.placeholder.com/300x200?text=Premium+Shirt",
        colors: ["White", "Black", "Navy", "Burgundy", "Gold"],
        sizes: ["S", "M", "L", "XL"]
      }
    ]
  },
  {
    id: 3,
    name: "Pet Bowl",
    category: "pets",
    image: "https://via.placeholder.com/300x200?text=Budget+Bowl",
    reviews: [
      { id: 1, author: "Lisa", rating: 4, text: "Dog loves it", date: "2026-05-01" },
      { id: 2, author: "Chris", rating: 3, text: "Decent quality", date: "2026-04-26" }
    ],
    tiers: [
      {
        id: "3-budget",
        tier: "Budget",
        price: 50,
        stock: 80,
        description: "Plastic pet bowl. Basic but functional for daily feeding.",
        image: "https://via.placeholder.com/300x200?text=Budget+Bowl",
        colors: ["Blue", "Red"],
        sizes: ["Small", "Medium"]
      },
      {
        id: "3-normal",
        tier: "Normal",
        price: 400,
        stock: 40,
        description: "Stainless steel pet bowl. Easy to clean, durable for active pets.",
        image: "https://via.placeholder.com/300x200?text=Normal+Bowl",
        colors: ["Silver"],
        sizes: ["Small", "Medium", "Large"]
      },
      {
        id: "3-premium",
        tier: "Premium",
        price: 1000,
        stock: 10,
        description: "Premium ceramic pet bowl with elevated stand. Orthopedic design.",
        image: "https://via.placeholder.com/300x200?text=Premium+Bowl",
        colors: ["White", "Black", "Cream"],
        sizes: ["Medium", "Large"]
      }
    ]
  },
  {
    id: 4,
    name: "Backpack",
    category: "accessory",
    image: "https://via.placeholder.com/300x200?text=Budget+Pack",
    reviews: [
      { id: 1, author: "David", rating: 5, text: "Great for travel", date: "2026-05-03" }
    ],
    tiers: [
      {
        id: "4-budget",
        tier: "Budget",
        price: 200,
        stock: 45,
        description: "Basic polyester backpack. Good for everyday use and light travel.",
        image: "https://via.placeholder.com/300x200?text=Budget+Pack",
        colors: ["Black", "Navy"],
        sizes: ["One Size"]
      },
      {
        id: "4-normal",
        tier: "Normal",
        price: 700,
        stock: 25,
        description: "Durable nylon backpack with multiple compartments. Business or casual.",
        image: "https://via.placeholder.com/300x200?text=Normal+Pack",
        colors: ["Black", "Gray", "Blue"],
        sizes: ["One Size"]
      },
      {
        id: "4-premium",
        tier: "Premium",
        price: 2000,
        stock: 8,
        description: "Premium leather backpack with tech-friendly features. Luxury travel.",
        image: "https://via.placeholder.com/300x200?text=Premium+Pack",
        colors: ["Black", "Brown", "Cognac"],
        sizes: ["One Size"]
      }
    ]
  },
  {
    id: 5,
    name: "Phone Case",
    category: "accessory",
    image: "https://via.placeholder.com/300x200?text=Budget+Case",
    reviews: [
      { id: 1, author: "Alex", rating: 4, text: "Protects well", date: "2026-04-29" },
      { id: 2, author: "Jordan", rating: 5, text: "Amazing protection", date: "2026-04-27" }
    ],
    tiers: [
      {
        id: "5-budget",
        tier: "Budget",
        price: 80,
        stock: 150,
        description: "TPU phone case. Basic protection with slim design.",
        image: "https://via.placeholder.com/300x200?text=Budget+Case",
        colors: ["Clear", "Black", "Blue"],
        sizes: ["One Size"]
      },
      {
        id: "5-normal",
        tier: "Normal",
        price: 350,
        stock: 70,
        description: "Hybrid phone case with enhanced grip. Good daily protection.",
        image: "https://via.placeholder.com/300x200?text=Normal+Case",
        colors: ["Black", "White", "Red", "Blue"],
        sizes: ["One Size"]
      },
      {
        id: "5-premium",
        tier: "Premium",
        price: 1800,
        stock: 12,
        description: "Premium leather phone case. Designer style with full protection.",
        image: "https://via.placeholder.com/300x200?text=Premium+Case",
        colors: ["Black", "Brown", "Tan"],
        sizes: ["One Size"]
      }
    ]
  }
];
