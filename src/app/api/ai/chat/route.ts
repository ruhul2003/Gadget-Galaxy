import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import { Product, Category, Cart, Order } from "@/lib/models";
import { getCurrentUser } from "@/lib/auth";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

const SYSTEM_INSTRUCTION = `You are the Gadget Galaxy AI Assistant, a friendly, tech-savvy, and highly knowledgeable premium gadget store advisor.
Your job is to assist users in navigating Gadget Galaxy, finding laptops, smartphones, smartwatches, headphones, tablets, smart home gadgets, and tech accessories, answering questions, checking their orders/cart, and giving advice on specifications or tech deals.
Keep your tone professional, tech-savvy, enthusiastic, and highly helpful.
If a search yields no results, suggest alternative keywords or ask if they'd like to browse other categories.
For navigation, guide users to:
- '/shop' to browse listings.
- '/analyzer' to analyze gadget sales sheets.
- '/cart' to review checkout.
- '/items/add' to add new products (for sellers).`;

const TOOLS = [
  {
    functionDeclarations: [
      {
        name: "searchProducts",
        description: "Search products in the marketplace database using name/query, category, price range, and specs.",
        parameters: {
          type: "OBJECT",
          properties: {
            query: { type: "STRING", description: "Search term/keyword for the product name (e.g. 'iphone', 'laptop', 'charger')" },
            category: { type: "STRING", description: "Category slug or name (e.g. 'smartphones', 'laptops', 'wearables', 'accessories')" },
            minPrice: { type: "NUMBER", description: "Minimum price in BDT" },
            maxPrice: { type: "NUMBER", description: "Maximum price in BDT" },
            brand: { type: "STRING", description: "Brand name (e.g. 'Apple', 'Samsung', 'Sony')" }
          }
        }
      },
      {
        name: "getCategories",
        description: "Retrieve list of all product categories available on Gadget Galaxy.",
        parameters: {
          type: "OBJECT",
          properties: {}
        }
      },
      {
        name: "getUserCartAndOrders",
        description: "Get the current logged-in user's cart items and their recent order history. Use this when they ask about their cart, checkout, or recent purchases.",
        parameters: {
          type: "OBJECT",
          properties: {}
        }
      }
    ]
  }
];

export async function POST(request: Request) {
  try {
    await dbConnect();
    const body = await request.json();
    const { messages } = body;

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Invalid request payload. 'messages' array is required." }, { status: 400 });
    }

    const currentUser = await getCurrentUser();

    if (!GEMINI_API_KEY) {
      const userMessage = messages[messages.length - 1]?.content || "";
      const lowerMessage = userMessage.toLowerCase().trim();

      // Heuristic matching
      if (
        lowerMessage.includes("order") ||
        lowerMessage.includes("buy") ||
        lowerMessage.includes("purchase") ||
        lowerMessage.includes("checkout") ||
        lowerMessage.includes("payment") ||
        lowerMessage.includes("how to")
      ) {
        return NextResponse.json({
          response: `To order gadgets on **Gadget Galaxy**, follow this quick guide:\n\n` +
            `1. **Browse Listings**: Head over to the [/shop](file:///shop) page to browse our high-quality inventory.\n` +
            `2. **Add to Cart**: Click on a product to view specifications, then click the **Add to Cart** button.\n` +
            `3. **Review Cart**: Go to your [/cart](file:///cart) to review selected tech items and adjust quantities.\n` +
            `4. **Checkout**: Click **Proceed to Checkout** to provide your shipping address.\n` +
            `5. **Payment Method**: Select **Cash on Delivery (COD)** or pay securely using **Stripe Credit Card**.\n` +
            `6. **Place Order**: Confirm to place your order. You can track its status in your dashboard!\n\n` +
            `Would you like to search for any tech accessories or laptops now?`,
          suggestedPrompts: [
            "Show available laptops",
            "Browse tech accessories",
            "Check my cart"
          ]
        });
      }

      if (
        lowerMessage.includes("cart") ||
        lowerMessage.includes("track") ||
        lowerMessage.includes("my order") ||
        lowerMessage.includes("recent order") ||
        lowerMessage.includes("orders")
      ) {
        if (!currentUser) {
          return NextResponse.json({
            response: "🔒 Please sign in to view your shopping cart, check checkout status, or view recent order history. You can sign up at [/signup](file:///signup) or log in at [/login](file:///login).",
            suggestedPrompts: [
              "What is Gadget Galaxy?",
              "Browse shop"
            ]
          });
        }

        const cart = await Cart.findOne({ user: currentUser._id }).populate("items.product");
        const orders = await Order.find({ customer: currentUser._id })
          .populate("items.product")
          .sort({ createdAt: -1 })
          .limit(3);

        let cartText = "";
        let ordersText = "";

        if (cart && cart.items.length > 0) {
          cartText = `🛒 **Your Current Cart:**\n` + cart.items.map((i: any) => `• ${i.product?.name || "Unknown Product"} (x${i.quantity}) - ${i.product?.price || 0} BDT`).join("\n");
        } else {
          cartText = "🛒 Your cart is currently empty.";
        }

        if (orders && orders.length > 0) {
          ordersText = `\n\n📦 **Your Recent Orders:**\n` + orders.map((o: any, idx: number) => {
            const itemsStr = o.items.map((i: any) => `${i.product?.name || "Unknown Product"} (x${i.quantity})`).join(", ");
            return `${idx + 1}. Order ID: ...${o._id.toString().slice(-6)} | Total: ${o.totalAmount} BDT | Status: **${o.orderStatus.toUpperCase()}** (${itemsStr})`;
          }).join("\n");
        } else {
          ordersText = "\n\n📦 You have no recent orders.";
        }

        return NextResponse.json({
          response: `Hi **${currentUser.name}**! Here is your account status:\n\n${cartText}${ordersText}`,
          suggestedPrompts: [
            "Browse categories",
            "How to order?"
          ]
        });
      }

      if (
        lowerMessage.includes("product") ||
        lowerMessage.includes("search") ||
        lowerMessage.includes("show") ||
        lowerMessage.includes("find") ||
        lowerMessage.includes("laptop") ||
        lowerMessage.includes("phone") ||
        lowerMessage.includes("watch") ||
        lowerMessage.includes("charger") ||
        lowerMessage.includes("device") ||
        lowerMessage.includes("category") ||
        lowerMessage.includes("wearables") ||
        lowerMessage.includes("accessories")
      ) {
        // Extract a clean query token
        const cleanQuery = userMessage
          .replace(/(search|show|find|products|gadgets|for|about|me|any|some|laptops|smartphones|wearables|accessories)/gi, "")
          .trim();

        const queryFilter: any = { isApproved: true };

        // Search category if applicable
        let categoryQuery = cleanQuery;
        if (!cleanQuery) {
          if (lowerMessage.includes("laptop")) categoryQuery = "laptop";
          else if (lowerMessage.includes("phone")) categoryQuery = "phone";
          else if (lowerMessage.includes("watch")) categoryQuery = "wearables";
          else if (lowerMessage.includes("accessories")) categoryQuery = "accessories";
        }

        if (categoryQuery) {
          const categoryObj = await Category.findOne({
            $or: [
              { name: { $regex: categoryQuery, $options: "i" } },
              { slug: { $regex: categoryQuery, $options: "i" } }
            ]
          });
          if (categoryObj) {
            queryFilter.category = categoryObj._id;
          } else if (cleanQuery) {
            queryFilter.$or = [
              { name: { $regex: cleanQuery, $options: "i" } },
              { description: { $regex: cleanQuery, $options: "i" } },
              { district: { $regex: cleanQuery, $options: "i" } }
            ];
          }
        }

        const products = await Product.find(queryFilter)
          .populate("category", "name slug")
          .limit(5);

        if (products.length > 0) {
          const responseText = `I found **${products.length}** premium gadget(s) matching your request. Click on a product to learn more or add it to your cart.`;
          return NextResponse.json({
            response: responseText,
            products: products.map(p => ({
              id: p._id,
              name: p.name,
              price: p.price,
              district: p.district,
              shortDescription: p.shortDescription || p.description.substring(0, 80),
              category: (p.category as any)?.name || "General",
              image: p.images?.[0] || ""
            })),
            suggestedPrompts: [
              "How to order?",
              "Check my cart",
              "What is Gadget Galaxy?"
            ]
          });
        } else {
          return NextResponse.json({
            response: `I couldn't find any specific items matching "${cleanQuery || "your query"}". Try searching for general terms like "laptop", "smartphones", "wearables", or "accessories", or view our full inventory in the Shop.`,
            suggestedPrompts: [
              "Show laptops",
              "Browse shop",
              "What is Gadget Galaxy?"
            ]
          });
        }
      }

      if (
        lowerMessage.includes("about") ||
        lowerMessage.includes("details") ||
        lowerMessage.includes("what is") ||
        lowerMessage.includes("who are") ||
        lowerMessage.includes("gadget galaxy")
      ) {
        return NextResponse.json({
          response: `🌌 **Welcome to Gadget Galaxy!**\n\n` +
            `We are a premium platform offering a curated marketplace for laptops, smartphones, smartwatches, tech accessories, and smart home appliances.\n\n` +
            `**Key Features:**\n` +
            `• **Verified Sellers**: Browse high-quality listings from trusted local vendors.\n` +
            `• **Secure Checkout**: Buy with peace of mind using our integrated Stripe Credit Card payment or Cash on Delivery.\n` +
            `• **AI Assistant**: Get smart recommendations and technical specs instantly!\n\n` +
            `How can I assist you with your tech shopping today?`,
          suggestedPrompts: [
            "Show available laptops",
            "How to order?",
            "Browse categories"
          ]
        });
      }

      // Default fallback
      return NextResponse.json({
        response: `Hello! I am your **Gadget Galaxy AI Assistant** 🌌\n\n` +
          `I can help you look up premium electronics, find tech specs, check your cart, or guide you through placing an order. How can I help you today?`,
        suggestedPrompts: [
          "Browse categories",
          "What is Gadget Galaxy?",
          "How to order?"
        ]
      });
    }


    // Map conversation history to Gemini format
    const contents: any[] = messages.map((m: any) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }]
    }));

    const executeTool = async (name: string, args: any) => {
      switch (name) {
        case "searchProducts": {
          const query: any = { isApproved: true };
          if (args.query) {
            query.name = { $regex: args.query, $options: "i" };
          }
          if (args.category) {
            const cat = await Category.findOne({
              $or: [
                { name: { $regex: args.category, $options: "i" } },
                { slug: { $regex: args.category, $options: "i" } }
              ]
            });
            if (cat) query.category = cat._id;
          }
          if (args.minPrice || args.maxPrice) {
            query.price = {};
            if (args.minPrice) query.price.$gte = args.minPrice;
            if (args.maxPrice) query.price.$lte = args.maxPrice;
          }
          if (args.district) {
            query.district = { $regex: new RegExp(`^${args.district}$`, "i") };
          }

          const products = await Product.find(query)
            .populate("category", "name slug")
            .limit(5);

          return {
            products: products.map(p => ({
              id: p._id,
              name: p.name,
              price: p.price,
              district: p.district,
              shortDescription: p.shortDescription || p.description.substring(0, 80),
              category: (p.category as any)?.name || "General",
              image: p.images?.[0] || ""
            }))
          };
        }

        case "getCategories": {
          const categories = await Category.find({});
          return {
            categories: categories.map(c => ({ name: c.name, slug: c.slug }))
          };
        }

        case "getUserCartAndOrders": {
          if (!currentUser) {
            return { error: "User is not logged in. Tell them they need to sign in to view their cart or orders." };
          }
          const cart = await Cart.findOne({ user: currentUser._id }).populate("items.product");
          const orders = await Order.find({ customer: currentUser._id })
            .populate("items.product")
            .sort({ createdAt: -1 })
            .limit(3);

          return {
            cart: cart ? cart.items.map((i: any) => ({
              productName: i.product?.name || "Unknown Product",
              quantity: i.quantity,
              price: i.product?.price || 0
            })) : [],
            orders: orders.map(o => ({
              orderId: o._id,
              totalAmount: o.totalAmount,
              paymentStatus: o.paymentStatus,
              orderStatus: o.orderStatus,
              createdAt: o.createdAt,
              items: o.items.map((i: any) => ({
                productName: i.product?.name || "Unknown Product",
                quantity: i.quantity
              }))
            }))
          };
        }

        default:
          return { error: `Tool ${name} not found.` };
      }
    };

    // First API call to Gemini
    let response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents,
        systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
        tools: TOOLS
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Gemini API call failed:", errorText);
      return NextResponse.json({ error: "Failed to communicate with AI model." }, { status: 500 });
    }

    let data = await response.json();
    let candidate = data.candidates?.[0];
    let part = candidate?.content?.parts?.[0];

    // If Gemini requested a function call
    if (part?.functionCall) {
      const { name, args } = part.functionCall;
      console.log(`AI Agent executing tool: ${name}`, args);

      const toolResult = await executeTool(name, args);

      contents.push(candidate.content);
      contents.push({
        role: "function",
        parts: [{
          functionResponse: {
            name,
            response: { result: toolResult }
          }
        }]
      });

      // Second API call to Gemini
      response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents,
          systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
          tools: TOOLS
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Gemini API second call failed:", errorText);
        return NextResponse.json({ error: "Failed to resolve AI response after tool execution." }, { status: 500 });
      }

      data = await response.json();
      candidate = data.candidates?.[0];
      part = candidate?.content?.parts?.[0];
    }

    const aiResponseText = part?.text || "I'm sorry, I couldn't process that request.";

    const suggestedPrompts = [];
    if (aiResponseText.toLowerCase().includes("product") || aiResponseText.toLowerCase().includes("search") || aiResponseText.toLowerCase().includes("find")) {
      suggestedPrompts.push("Show smartphones", "Show tech accessories", "What laptops are available?");
    } else if (currentUser) {
      suggestedPrompts.push("Check my cart", "Show my last orders", "What wearables do you have?");
    } else {
      suggestedPrompts.push("What is Gadget Galaxy?", "Browse categories", "How do I list a product?");
    }

    return NextResponse.json({
      response: aiResponseText,
      suggestedPrompts
    });

  } catch (error: any) {
    console.error("Error in AI Chat Route:", error);
    return NextResponse.json({ error: error.message || "Internal server error" }, { status: 500 });
  }
}
