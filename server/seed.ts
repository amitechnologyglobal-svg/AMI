import { storage } from "./storage";
import { hashPassword } from "./auth";
import { db } from "./db";
import { products, users, discountCodes } from "@shared/schema";

export async function seedDatabase() {
  const existingProducts = await storage.getProducts();
  if (existingProducts.length > 0) return;

  const adminHash = await hashPassword("admin123");
  try {
    await storage.createUser({
      fullName: "Admin",
      email: "admin@liorza.com",
      passwordHash: adminHash,
      role: "admin",
      phone: null,
    });
  } catch (e) {}

  const perfumes = [
    {
      name: "Noir Absolu",
      slug: "noir-absolu",
      description: "A bold, intoxicating blend of dark oud, smoky vetiver, and warm amber. Noir Absolu is an evening masterpiece that commands attention with its deep, mysterious character. Perfect for those who embrace the night.",
      price: "285.00",
      discountPercentage: 0,
      stockQuantity: 45,
      mainImage: "/images/noir-absolu.jpg",
      category: "Eau de Parfum",
      featured: true,
      active: true,
      seoTitle: "Noir Absolu - Dark Luxury Perfume | LIORZA",
      seoDescription: "Discover Noir Absolu, a bold blend of oud, vetiver, and amber.",
      topNotes: "Black Pepper, Saffron",
      heartNotes: "Oud, Rose Absolute",
      baseNotes: "Vetiver, Amber, Musk",
      volume: "100ml",
      gender: "men",
    },
    {
      name: "Fleur Éternelle",
      slug: "fleur-eternelle",
      description: "An ethereal bouquet of white florals suspended in morning dew. Fleur Éternelle captures the fleeting beauty of a garden at dawn — jasmine, lily of the valley, and peony dancing on a bed of soft musk and sandalwood.",
      price: "220.00",
      discountPercentage: 10,
      stockQuantity: 60,
      mainImage: "/images/fleur-eternelle.jpg",
      category: "Eau de Parfum",
      featured: true,
      active: true,
      seoTitle: "Fleur Éternelle - Floral Luxury Perfume | LIORZA",
      seoDescription: "A timeless floral masterpiece by LIORZA.",
      topNotes: "Bergamot, Pink Pepper",
      heartNotes: "Jasmine, Lily of the Valley, Peony",
      baseNotes: "Sandalwood, White Musk, Cedarwood",
      volume: "75ml",
      gender: "women",
    },
    {
      name: "Bois Sacré",
      slug: "bois-sacre",
      description: "Inspired by ancient forests and sacred rituals, Bois Sacré weaves together precious woods with incense and warm spices. A contemplative fragrance that evokes quiet strength and timeless elegance.",
      price: "340.00",
      discountPercentage: 0,
      stockQuantity: 30,
      mainImage: "/images/bois-sacre.jpg",
      category: "Parfum",
      featured: true,
      active: true,
      seoTitle: "Bois Sacré - Woody Luxury Perfume | LIORZA",
      seoDescription: "Sacred woods and incense in a contemplative fragrance.",
      topNotes: "Cardamom, Frankincense",
      heartNotes: "Sandalwood, Cedarwood, Iris",
      baseNotes: "Benzoin, Tonka Bean, Leather",
      volume: "100ml",
      gender: "men",
    },
    {
      name: "Soleil d'Or",
      slug: "soleil-dor",
      description: "Liquid gold captured in glass. Soleil d'Or is a luminous, warm fragrance that radiates with Mediterranean citrus, golden honey, and sun-warmed amber. Like endless summer distilled into a single breath.",
      price: "195.00",
      discountPercentage: 15,
      stockQuantity: 80,
      mainImage: "/images/soleil-dor.jpg",
      category: "Eau de Toilette",
      featured: false,
      active: true,
      seoTitle: "Soleil d'Or - Citrus Luxury Perfume | LIORZA",
      seoDescription: "A luminous citrus fragrance by LIORZA.",
      topNotes: "Sicilian Lemon, Mandarin, Neroli",
      heartNotes: "Orange Blossom, Honey, Ylang Ylang",
      baseNotes: "Amber, Vanilla, White Cedar",
      volume: "100ml",
      gender: "unisex",
    },
    {
      name: "Velours Rouge",
      slug: "velours-rouge",
      description: "Wrapped in crimson velvet, this fragrance unfolds like a love letter. Rich Bulgarian rose, ripe raspberry, and dark chocolate create an irresistibly sensual composition that lingers on the skin like a whispered promise.",
      price: "310.00",
      discountPercentage: 0,
      stockQuantity: 25,
      mainImage: "/images/velours-rouge.jpg",
      category: "Parfum",
      featured: true,
      active: true,
      seoTitle: "Velours Rouge - Rose Luxury Perfume | LIORZA",
      seoDescription: "A sensual rose fragrance wrapped in velvet.",
      topNotes: "Raspberry, Black Currant",
      heartNotes: "Bulgarian Rose, Peony, Violet",
      baseNotes: "Dark Chocolate, Patchouli, Vanilla",
      volume: "50ml",
      gender: "women",
    },
    {
      name: "Aether",
      slug: "aether",
      description: "Beyond earthly bounds, Aether exists in the space between sky and stars. A minimalist composition of crystalline aldehydes, white tea, and clean musks, it embodies modern luxury in its purest, most refined form.",
      price: "175.00",
      discountPercentage: 0,
      stockQuantity: 100,
      mainImage: "/images/aether.jpg",
      category: "Eau de Toilette",
      featured: false,
      active: true,
      seoTitle: "Aether - Minimalist Luxury Perfume | LIORZA",
      seoDescription: "Pure minimalism in fragrance form.",
      topNotes: "Aldehydes, Grapefruit",
      heartNotes: "White Tea, Lotus, Lily",
      baseNotes: "Clean Musk, Ambrette, Driftwood",
      volume: "100ml",
      gender: "unisex",
    },
  ];

  for (const perfume of perfumes) {
    await storage.createProduct(perfume);
  }

  try {
    await storage.createDiscountCode({
      code: "WELCOME20",
      percentage: 20,
      active: true,
      expiresAt: null,
    });
    await storage.createDiscountCode({
      code: "LUXURY10",
      percentage: 10,
      active: true,
      expiresAt: null,
    });
  } catch (e) {}

  console.log("Database seeded successfully");
}
