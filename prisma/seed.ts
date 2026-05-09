import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Create Admin User
  const adminPassword = await bcrypt.hash("admin123", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@sudohome.com" },
    update: {},
    create: {
      email: "admin@sudohome.com",
      name: "Admin",
      hashedPassword: adminPassword,
      role: "ADMIN",
    },
  });
  console.log(`Admin user created: ${admin.email}`);

  // Create Customer User
  const customerPassword = await bcrypt.hash("customer123", 12);
  const customer = await prisma.user.upsert({
    where: { email: "customer@example.com" },
    update: {},
    create: {
      email: "customer@example.com",
      name: "Jane Doe",
      hashedPassword: customerPassword,
      role: "CUSTOMER",
    },
  });
  console.log(`Customer user created: ${customer.email}`);

  // Create Categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: "vases" },
      update: {},
      create: {
        name: "Vases",
        nameTh: "แจกัน",
        slug: "vases",
      },
    }),
    prisma.category.upsert({
      where: { slug: "candles" },
      update: {},
      create: {
        name: "Candles",
        nameTh: "เทียน",
        slug: "candles",
      },
    }),
    prisma.category.upsert({
      where: { slug: "textiles" },
      update: {},
      create: {
        name: "Textiles",
        nameTh: "สิ่งทอ",
        slug: "textiles",
      },
    }),
    prisma.category.upsert({
      where: { slug: "ceramics" },
      update: {},
      create: {
        name: "Ceramics",
        nameTh: "เซรามิก",
        slug: "ceramics",
      },
    }),
    prisma.category.upsert({
      where: { slug: "lighting" },
      update: {},
      create: {
        name: "Lighting",
        nameTh: "โคมไฟ",
        slug: "lighting",
      },
    }),
    prisma.category.upsert({
      where: { slug: "wall-art" },
      update: {},
      create: {
        name: "Wall Art",
        nameTh: "ศิลปะติดผนัง",
        slug: "wall-art",
      },
    }),
  ]);
  console.log(`${categories.length} categories created`);

  // Create Products
  const products = [
    {
      name: "Zen Stone Vase",
      nameTh: "แจกันหินเซน",
      description: "A minimalist stone vase inspired by Japanese zen gardens. Hand-carved from natural river stone, each piece is unique with subtle variations in texture and tone.",
      descriptionTh: "แจกันหินมินิมอลที่ได้แรงบันดาลใจจากสวนเซนญี่ปุ่น แกะสลักด้วยมือจากหินแม่น้ำธรรมชาติ แต่ละชิ้นมีเอกลักษณ์เฉพาะด้วยพื้นผิวและโทนสีที่แตกต่างกันอย่างละเอียด",
      price: 2800,
      stock: 15,
      imageUrl: "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?w=800&q=80",
      categoryId: categories[0].id,
      featured: true,
    },
    {
      name: "Lunar Curve Vase",
      nameTh: "แจกันเส้นโค้งจันทรา",
      description: "Organic curves define this handmade ceramic vase. The matte white finish creates a serene presence in any room.",
      descriptionTh: "เส้นโค้งธรรมชาติที่กำหนดแจกันเซรามิกทำมือนี้ ผิวสำเร็จแบบแมตต์สีขาวสร้างบรรยากาศอันสงบในทุกห้อง",
      price: 3200,
      stock: 10,
      imageUrl: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=800&q=80",
      categoryId: categories[0].id,
      featured: true,
    },
    {
      name: "Soy Meditation Candle",
      nameTh: "เทียนสมาธิถั่วเหลือง",
      description: "Hand-poured soy wax candle with notes of sandalwood and cedar. Burns for over 60 hours with a clean, even flame.",
      descriptionTh: "เทียนขี้ผึ้งถั่วเหลืองเทด้วยมือ กลิ่นไม้จันทน์และซีดาร์ เผาไหม้ได้นานกว่า 60 ชั่วโมงด้วยเปลวไฟที่สะอาดและสม่ำเสมอ",
      price: 890,
      stock: 50,
      imageUrl: "https://images.unsplash.com/photo-1602607616776-60d075a2295a?w=800&q=80",
      categoryId: categories[1].id,
      featured: true,
    },
    {
      name: "Noir Pillar Candle Set",
      nameTh: "ชุดเทียนแท่งนัวร์",
      description: "Set of three matte black pillar candles in varying heights. Unscented, designed purely for visual warmth and ambiance.",
      descriptionTh: "เซ็ตเทียนแท่งสีดำแมตต์ 3 ขนาด ไม่มีกลิ่น ออกแบบมาเพื่อความอบอุ่นทางสายตาและบรรยากาศโดยเฉพาะ",
      price: 1450,
      stock: 30,
      imageUrl: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=80",
      categoryId: categories[1].id,
      featured: false,
    },
    {
      name: "Woven Linen Throw",
      nameTh: "ผ้าคลุมลินินทอมือ",
      description: "Handwoven linen throw blanket in natural oatmeal tone. Lightweight yet warm, perfect draped over a sofa or bed.",
      descriptionTh: "ผ้าคลุมลินินทอมือสีข้าวโอ๊ตธรรมชาติ น้ำหนักเบาแต่อบอุ่น เหมาะสำหรับพาดบนโซฟาหรือเตียง",
      price: 3800,
      stock: 12,
      imageUrl: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
      categoryId: categories[2].id,
      featured: true,
    },
    {
      name: "Raw Edge Cushion Cover",
      nameTh: "ปลอกหมอนขอบดิบ",
      description: "Minimalist cushion cover with raw, unfinished edges. Made from organic cotton in a warm grey palette.",
      descriptionTh: "ปลอกหมอนมินิมอลขอบดิบไม่เย็บ ทำจากผ้าฝ้ายอินทรีย์ในโทนสีเทาอบอุ่น",
      price: 750,
      stock: 40,
      imageUrl: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=800&q=80",
      categoryId: categories[2].id,
      featured: false,
    },
    {
      name: "Stoneware Bowl Set",
      nameTh: "ชุดชามหินเซรามิก",
      description: "Set of four nesting bowls in speckled stoneware. Each bowl is wheel-thrown and finished with a matte glaze in earth tones.",
      descriptionTh: "เซ็ตชามซ้อน 4 ใบจากเครื่องหินเผาลายจุด แต่ละใบขึ้นรูปด้วยแป้นหมุนและเคลือบแมตต์โทนสีดิน",
      price: 2200,
      stock: 20,
      imageUrl: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800&q=80",
      categoryId: categories[3].id,
      featured: true,
    },
    {
      name: "Mono Tea Cup",
      nameTh: "ถ้วยชาโมโน",
      description: "Single-origin clay tea cup with a wabi-sabi aesthetic. The irregular rim and textured surface celebrate imperfection.",
      descriptionTh: "ถ้วยชาดินเผาสไตล์วาบิซาบิ ขอบไม่สม่ำเสมอและพื้นผิวเท็กซ์เจอร์ เฉลิมฉลองความไม่สมบูรณ์แบบ",
      price: 580,
      stock: 35,
      imageUrl: "https://images.unsplash.com/photo-1556909114-44e3e70034e2?w=800&q=80",
      categoryId: categories[3].id,
      featured: false,
    },
    {
      name: "Paper Shade Pendant",
      nameTh: "โคมไฟกระดาษแขวน",
      description: "Handmade rice paper pendant light with a soft, diffused glow. Inspired by traditional Thai lanterns with a contemporary twist.",
      descriptionTh: "โคมไฟแขวนกระดาษสาทำมือให้แสงนุ่มกระจาย ได้แรงบันดาลใจจากโคมไฟไทยดั้งเดิมในรูปแบบร่วมสมัย",
      price: 4500,
      stock: 8,
      imageUrl: "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=800&q=80",
      categoryId: categories[4].id,
      featured: true,
    },
    {
      name: "Concrete Table Lamp",
      nameTh: "โคมไฟตั้งโต๊ะคอนกรีต",
      description: "Brutalist-inspired concrete table lamp with a warm LED bulb. The raw, geometric form adds architectural interest to any space.",
      descriptionTh: "โคมไฟตั้งโต๊ะคอนกรีตสไตล์บรูทัลลิสต์พร้อมหลอด LED อุ่น รูปทรงเรขาคณิตดิบเพิ่มความน่าสนใจทางสถาปัตยกรรม",
      price: 5200,
      stock: 6,
      imageUrl: "https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=800&q=80",
      categoryId: categories[4].id,
      featured: true,
    },
    {
      name: "Abstract Line Print",
      nameTh: "ภาพพิมพ์เส้นนามธรรม",
      description: "Giclée print on archival paper. A single continuous line creates an abstract face, framed in natural oak.",
      descriptionTh: "ภาพพิมพ์ Giclée บนกระดาษอาร์ไคฟ์ เส้นเดียวต่อเนื่องสร้างใบหน้านามธรรม ใส่กรอบไม้โอ๊คธรรมชาติ",
      price: 2900,
      stock: 18,
      imageUrl: "https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=800&q=80",
      categoryId: categories[5].id,
      featured: true,
    },
    {
      name: "Woven Wall Hanging",
      nameTh: "สิ่งทอแขวนผนัง",
      description: "Large-scale macramé wall hanging in undyed cotton. Hand-knotted with geometric patterns that cast beautiful shadows.",
      descriptionTh: "มาคราเม่แขวนผนังขนาดใหญ่จากฝ้ายไม่ย้อมสี ถักปมด้วยมือลายเรขาคณิตที่ทอดเงาสวยงาม",
      price: 6800,
      stock: 5,
      imageUrl: "https://images.unsplash.com/photo-1622227056993-6e7f88420855?w=800&q=80",
      categoryId: categories[5].id,
      featured: false,
    },
  ];

  for (const product of products) {
    await prisma.product.create({ data: product });
  }
  console.log(`${products.length} products created`);

  console.log("Seeding complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
