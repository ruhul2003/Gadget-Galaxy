import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import { User, Category, Product, Order, Review, Wishlist, Cart, Notification } from "@/lib/models";
import { auth } from "@/lib/auth";
import mongoose from "mongoose";

export async function GET() {
  try {
    await dbConnect();
    console.log("✅ API Seed: Database Connected.");

    // Clear all test data
    const dbConnection = mongoose.connection.db;
    if (dbConnection) {
      await dbConnection.collection("accounts").deleteMany({});
      await dbConnection.collection("sessions").deleteMany({});
    }

    await User.deleteMany({});
    await Category.deleteMany({});
    await Product.deleteMany({});
    await Order.deleteMany({});
    await Review.deleteMany({});
    await Wishlist.deleteMany({});
    await Cart.deleteMany({});
    await Notification.deleteMany({});
    console.log("🧹 DB Cleanup complete.");

    // 1. Create Test Accounts
    const adminSignUp = await auth.api.signUpEmail({
      body: {
        name: "Abir Hossain (Admin)",
        email: "test_gadget_admin@example.com",
        password: "password123",
      }
    });
    const adminUser = await User.findByIdAndUpdate(
      adminSignUp.user.id,
      {
        role: "admin",
        isVerified: true,
        phoneNumber: "01711111111",
        addresses: [
          { street: "Sector 4", city: "Uttara", district: "Dhaka", zipCode: "1230", isDefault: true }
        ],
        isBanned: false,
      },
      { new: true }
    );

    const sellerSignUp = await auth.api.signUpEmail({
      body: {
        name: "Galaxy Seller (Seller)",
        email: "test_gadget_seller@example.com",
        password: "password123",
      }
    });
    const sellerUser = await User.findByIdAndUpdate(
      sellerSignUp.user.id,
      {
        role: "seller",
        isVerified: true,
        phoneNumber: "01722222222",
        addresses: [
          { street: "Galaxy Road", city: "Dhaka", district: "Dhaka", zipCode: "1212", isDefault: true }
        ],
        isBanned: false,
      },
      { new: true }
    );

    const customerSignUp = await auth.api.signUpEmail({
      body: {
        name: "Rahim Ali (Customer)",
        email: "test_gadget_customer@example.com",
        password: "password123",
      }
    });
    const customerUser = await User.findByIdAndUpdate(
      customerSignUp.user.id,
      {
        role: "customer",
        isVerified: true,
        phoneNumber: "01733333333",
        addresses: [
          { street: "Mirpur 10", city: "Dhaka", district: "Dhaka", zipCode: "1216", isDefault: true }
        ],
        isBanned: false,
      },
      { new: true }
    );

    // Seed Categories
    const categoriesData = [
      { name: "Smartphones", slug: "smartphones", icon: "📱" },
      { name: "Laptops", slug: "laptops", icon: "💻" },
      { name: "Wearables", slug: "wearables", icon: "⌚" },
      { name: "Audio Devices", slug: "audio", icon: "🎧" },
      { name: "Accessories", slug: "accessories", icon: "🔌" },
      { name: "Smart Home", slug: "smart-home", icon: "🏠" },
    ];

    const seededCategories = await Category.insertMany(categoriesData);

    const phoneCat = seededCategories.find((c) => c.slug === "smartphones")!;
    const laptopCat = seededCategories.find((c) => c.slug === "laptops")!;
    const wearableCat = seededCategories.find((c) => c.slug === "wearables")!;
    const audioCat = seededCategories.find((c) => c.slug === "audio")!;
    const accessCat = seededCategories.find((c) => c.slug === "accessories")!;
    const homeCat = seededCategories.find((c) => c.slug === "smart-home")!;

    // Seed Products
    const productsData = [
      {
        name: "iPhone 15 Pro Max",
        description: "Experience the ultimate iPhone. Powered by the A17 Pro chip, titanium design, and state-of-the-art camera system.",
        price: 155000,
        images: ["https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=600"],
        category: phoneCat._id,
        stock: 50,
        seller: sellerUser?._id,
        district: "Dhaka",
        isApproved: true,
      },
      {
        name: "Samsung Galaxy S24 Ultra",
        description: "Meet the new Galaxy S24 Ultra with Galaxy AI. Pro-grade 200MP camera and embedded S Pen.",
        price: 135000,
        images: ["https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?q=80&w=600"],
        category: phoneCat._id,
        stock: 15,
        seller: sellerUser?._id,
        district: "Dhaka",
        isApproved: true,
      },
      {
        name: "Google Pixel 8 Pro",
        description: "The all-pro phone engineered by Google. It has the best of Google AI, the most advanced Pixel Camera ever.",
        price: 95000,
        images: ["https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=600"],
        category: phoneCat._id,
        stock: 25,
        seller: sellerUser?._id,
        district: "Dhaka",
        isApproved: true,
      },
      {
        name: "OnePlus 12",
        description: "Redefined flagship smartphone featuring Snapdragon 8 Gen 3, 4th Gen Hasselblad Camera for Mobile.",
        price: 85000,
        images: ["https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=600"],
        category: phoneCat._id,
        stock: 30,
        seller: sellerUser?._id,
        district: "Dhaka",
        isApproved: true,
      },
      {
        name: "Xiaomi 14 Ultra",
        description: "Co-engineered with Leica. Reimagined mobile photography with Quad Leica camera system.",
        price: 120000,
        images: ["https://images.unsplash.com/photo-1565849906660-c9a9244fa31b?q=80&w=600"],
        category: phoneCat._id,
        stock: 10,
        seller: sellerUser?._id,
        district: "Dhaka",
        isApproved: true,
      },
      {
        name: "MacBook Air 13 M3",
        description: "Supercharged by the M3 chip. Thin, light, and incredibly fast with up to 18 hours of battery life.",
        price: 125000,
        images: ["https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=600"],
        category: laptopCat._id,
        stock: 20,
        seller: sellerUser?._id,
        district: "Dhaka",
        isApproved: true,
      },
      {
        name: "Asus ROG Zephyrus G14",
        description: "Premium AMD Ryzen-powered 14-inch gaming laptop. Ultra-thin design with NVIDIA RTX graphics.",
        price: 185000,
        images: ["https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=600"],
        category: laptopCat._id,
        stock: 10,
        seller: sellerUser?._id,
        district: "Chittagong",
        isApproved: true,
      },
      {
        name: "Dell XPS 15",
        description: "The ultimate 15-inch creator laptop. Stunning OLED display, 13th Gen Intel Core processors, and premium build.",
        price: 210000,
        images: ["https://images.unsplash.com/photo-1593642632823-8f785ba67e45?q=80&w=600"],
        category: laptopCat._id,
        stock: 8,
        seller: sellerUser?._id,
        district: "Dhaka",
        isApproved: true,
      },
      {
        name: "Lenovo ThinkPad X1 Carbon Gen 11",
        description: "The pinnacle of professional business laptops. Ultra-light carbon fiber chassis, legendary keyboard, and top-tier security.",
        price: 235000,
        images: ["https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=600"],
        category: laptopCat._id,
        stock: 12,
        seller: sellerUser?._id,
        district: "Dhaka",
        isApproved: true,
      },
      {
        name: "HP Spectre x360 14",
        description: "Premium 2-in-1 convertible laptop. Gorgeous OLED touchscreen, Intel Evo platform, and sleek gem-cut design.",
        price: 175000,
        images: ["https://images.unsplash.com/photo-1541807084-5c52b6b3adef?q=80&w=600"],
        category: laptopCat._id,
        stock: 15,
        seller: sellerUser?._id,
        district: "Dhaka",
        isApproved: true,
      },
      {
        name: "Apple Watch Series 9",
        description: "Smarter, brighter, mightier. Introducing the double tap gesture, a new way to interact with your watch.",
        price: 45000,
        images: ["https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?q=80&w=600"],
        category: wearableCat._id,
        stock: 80,
        seller: sellerUser?._id,
        district: "Dhaka",
        isApproved: true,
      },
      {
        name: "Samsung Galaxy Watch 6",
        description: "Track your fitness, sleep, and heart health. Sleek bezel design with advanced wellness monitoring.",
        price: 32000,
        images: ["https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?q=80&w=600"],
        category: wearableCat._id,
        stock: 40,
        seller: sellerUser?._id,
        district: "Dhaka",
        isApproved: true,
      },
      {
        name: "Garmin Venu 3",
        description: "Advanced GPS smartwatch with bright AMOLED display, phone calls from wrist, and personalized health insights.",
        price: 48000,
        images: ["https://images.unsplash.com/photo-1579586337278-3befd40fd17a?q=80&w=600"],
        category: wearableCat._id,
        stock: 15,
        seller: sellerUser?._id,
        district: "Dhaka",
        isApproved: true,
      },
      {
        name: "Sony WH-1000XM5 Headphones",
        description: "Industry-leading noise cancelling wireless headphones. Exceptional sound quality and comfortable design.",
        price: 38000,
        images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600"],
        category: audioCat._id,
        stock: 30,
        seller: sellerUser?._id,
        district: "Dhaka",
        isApproved: true,
      },
      {
        name: "Apple AirPods Pro 2",
        description: "Rebuilt from the sound up. Feature active noise cancellation, adaptive transparency, and spatial audio.",
        price: 26000,
        images: ["https://images.unsplash.com/photo-1588449668365-d15e397f6787?q=80&w=600"],
        category: audioCat._id,
        stock: 100,
        seller: sellerUser?._id,
        district: "Dhaka",
        isApproved: true,
      },
      {
        name: "Bose QuietComfort Ultra",
        description: "World-class noise cancellation headphones. Breakthrough spatialized audio for more immersive listening.",
        price: 42000,
        images: ["https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=600"],
        category: audioCat._id,
        stock: 20,
        seller: sellerUser?._id,
        district: "Dhaka",
        isApproved: true,
      },
      {
        name: "Anker 737 Power Bank",
        description: "Ultra-high capacity 24,000mAh power bank with 140W smart digital display. Perfect for laptops and phones.",
        price: 14000,
        images: ["https://images.unsplash.com/photo-1609592424109-dd6e8642738a?q=80&w=600"],
        category: accessCat._id,
        stock: 25,
        seller: sellerUser?._id,
        district: "Sylhet",
        isApproved: true,
      },
      {
        name: "Satechi USB4 Multiport Adapter",
        description: "Boost your productivity with 8K HDMI, 2.5G Ethernet, USB-C PD, and micro/SD card readers over USB4.",
        price: 12000,
        images: ["https://images.unsplash.com/photo-1468495244123-6c6c332eeece?q=80&w=600"],
        category: accessCat._id,
        stock: 50,
        seller: sellerUser?._id,
        district: "Dhaka",
        isApproved: true,
      },
      {
        name: "Philips Hue Smart Starter Kit",
        description: "Transform your home lighting with millions of colors and smart controls. Works with Google Assistant and Alexa.",
        price: 18000,
        images: ["https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=600"],
        category: homeCat._id,
        stock: 5,
        seller: sellerUser?._id,
        district: "Dhaka",
        isApproved: true,
      },
      {
        name: "Google Nest Hub Max",
        description: "Smart display with Google Assistant built-in. Make video calls, watch movies, and control smart home devices.",
        price: 24000,
        images: ["https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?q=80&w=600"],
        category: homeCat._id,
        stock: 12,
        seller: sellerUser?._id,
        district: "Dhaka",
        isApproved: true,
      }
    ];

    const seededProducts = await Product.insertMany(productsData);
    const phoneProduct = seededProducts.find((p) => p.name.includes("iPhone"))!;

    // Cart & Wishlist
    await Cart.create({
      user: customerUser?._id,
      items: [{ product: phoneProduct._id, quantity: 1 }]
    });
    await Wishlist.create({
      user: customerUser?._id,
      products: [phoneProduct._id]
    });

    // Orders
    await Order.create({
      customer: customerUser?._id,
      items: [{ product: phoneProduct._id, quantity: 1, price: phoneProduct.price }],
      totalAmount: phoneProduct.price,
      shippingAddress: {
        street: "Sector 4, Road 12",
        city: "Dhaka",
        district: "Dhaka",
        zipCode: "1230",
        phoneNumber: "01733333333"
      },
      paymentMethod: "cod",
      paymentStatus: "paid",
      orderStatus: "delivered"
    });

    // Reviews
    await Review.create({
      product: phoneProduct._id,
      customer: customerUser?._id,
      rating: 5,
      comment: "Absolutely amazing phone! Fast, premium, and stunning camera. Highly recommended!",
      images: []
    });

    // Update ratings count/average on Mango Product
    phoneProduct.ratings = { average: 5.0, count: 1 };
    await phoneProduct.save();

    return NextResponse.json({
      success: true,
      message: "Gadget Galaxy Database Seeding Successful!",
      accounts: {
        admin: "test_gadget_admin@example.com",
        seller: "test_gadget_seller@example.com",
        customer: "test_gadget_customer@example.com"
      }
    });
  } catch (error: any) {
    console.error("API Seed Error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
