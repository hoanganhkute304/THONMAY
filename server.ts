import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Persistence setup
const DATA_FILE = path.join(__dirname, "data.json");
let appData = {
  menu: [
    // Trà Sữa - Sữa Tươi
    { id: 1, name: "Matcha Latte (Hot)", price: 35000, description: "", category: "Trà Sữa - Sữa Tươi", image: "" },
    { id: 2, name: "Trà sữa truyền thống", price: 35000, description: "", category: "Trà Sữa - Sữa Tươi", image: "" },
    { id: 3, name: "Trà sữa thái xanh", price: 35000, description: "", category: "Trà Sữa - Sữa Tươi", image: "" },
    { id: 4, name: "Trà sữa bánh flan", price: 42000, description: "", category: "Trà Sữa - Sữa Tươi", image: "" },
    { id: 5, name: "Trà sữa thái xanh bánh flan", price: 42000, description: "", category: "Trà Sữa - Sữa Tươi", image: "" },
    { id: 6, name: "Sữa tươi trân châu đen", price: 35000, description: "", category: "Trà Sữa - Sữa Tươi", image: "" },
    { id: 7, name: "Sữa gạo rang Hàn Quốc", price: 29000, description: "", category: "Trà Sữa - Sữa Tươi", image: "" },
    { id: 8, name: "Sữa gạo lứt Hàn Quốc", price: 29000, description: "", category: "Trà Sữa - Sữa Tươi", image: "" },

    // Trà Trái Cây
    { id: 9, name: "Trà măng cụt (Hot)", price: 39000, description: "", category: "Trà Trái Cây", image: "" },
    { id: 10, name: "Trà lựu đỏ thạch dừa (Hot)", price: 39000, description: "", category: "Trà Trái Cây", image: "" },
    { id: 11, name: "Trà me muối ớt (Hot)", price: 39000, description: "", category: "Trà Trái Cây", image: "" },
    { id: 12, name: "Trà đào (Hot)", price: 35000, description: "", category: "Trà Trái Cây", image: "" },
    { id: 13, name: "Trà vải", price: 35000, description: "", category: "Trà Trái Cây", image: "" },
    { id: 14, name: "Trà dâu lười (Hot)", price: 35000, description: "", category: "Trà Trái Cây", image: "" },
    { id: 15, name: "Trà dâu tằm ngọc trai (Hot)", price: 39000, description: "", category: "Trà Trái Cây", image: "" },
    { id: 16, name: "Trà vải khúc bạch (Hot)", price: 39000, description: "", category: "Trà Trái Cây", image: "" },
    { id: 17, name: "Trà măng cầu (Hot)", price: 39000, description: "", category: "Trà Trái Cây", image: "" },
    { id: 18, name: "Trà đác thơm", price: 39000, description: "", category: "Trà Trái Cây", image: "" },
    { id: 19, name: "Trà xoài chanh leo (Hot)", price: 39000, description: "", category: "Trà Trái Cây", image: "" },
    { id: 20, name: "Trà trái cây nhiệt đới (Hot)", price: 39000, description: "", category: "Trà Trái Cây", image: "" },
    { id: 21, name: "Nước sen dừa", price: 35000, description: "", category: "Trà Trái Cây", image: "" },
    { id: 22, name: "Trà tắc xí muội", price: 29000, description: "", category: "Trà Trái Cây", image: "" },
    { id: 23, name: "Trà ô long", price: 35000, description: "", category: "Trà Trái Cây", image: "" },
    { id: 24, name: "Trà ô long sen vàng", price: 35000, description: "", category: "Trà Trái Cây", image: "" },

    // Kem Tươi (Full Topping)
    { id: 25, name: "Kem socola", price: 25000, description: "", category: "Kem Tươi", image: "" },
    { id: 26, name: "Kem dâu", price: 25000, description: "", category: "Kem Tươi", image: "" },
    { id: 27, name: "Kem sữa dừa", price: 25000, description: "", category: "Kem Tươi", image: "" },
    { id: 28, name: "Kem matcha", price: 25000, description: "", category: "Kem Tươi", image: "" },

    // Món Tuổi Thơ
    { id: 29, name: "Sâm dứa sữa", price: 35000, description: "", category: "Món Tuổi Thơ", image: "" },
    { id: 30, name: "Siro đá bào", price: 35000, description: "", category: "Món Tuổi Thơ", image: "" },
    { id: 31, name: "Milo dầm", price: 35000, description: "", category: "Món Tuổi Thơ", image: "" },
    { id: 32, name: "Bánh flan cà phê sữa (2 cái)", price: 25000, description: "", category: "Món Tuổi Thơ", image: "" },

    // Nước Ép
    { id: 33, name: "Ép cam", price: 32000, description: "", category: "Nước Ép", image: "" },
    { id: 34, name: "Ép dưa hấu", price: 32000, description: "", category: "Nước Ép", image: "" },
    { id: 35, name: "Ép cam thơm", price: 35000, description: "", category: "Nước Ép", image: "" },
    { id: 36, name: "Ép cam cà rốt", price: 35000, description: "", category: "Nước Ép", image: "" },
    { id: 37, name: "Ép cà rốt", price: 35000, description: "", category: "Nước Ép", image: "" },
    { id: 38, name: "Ép thơm", price: 35000, description: "", category: "Nước Ép", image: "" },
    { id: 39, name: "Ép thơm cà rốt", price: 35000, description: "", category: "Nước Ép", image: "" },
    { id: 40, name: "Ép táo", price: 39000, description: "", category: "Nước Ép", image: "" },
    { id: 41, name: "Ép ổi", price: 35000, description: "", category: "Nước Ép", image: "" },
    { id: 42, name: "Ép dưa lưới", price: 35000, description: "", category: "Nước Ép", image: "" },
    { id: 43, name: "Ép mix theo yêu cầu", price: 39000, description: "", category: "Nước Ép", image: "" },

    // Soda
    { id: 44, name: "Soda dâu", price: 32000, description: "", category: "Soda", image: "" },
    { id: 45, name: "Soda blue", price: 32000, description: "", category: "Soda", image: "" },
    { id: 46, name: "Soda bạc hà", price: 32000, description: "", category: "Soda", image: "" },
    { id: 47, name: "Soda việt quất", price: 32000, description: "", category: "Soda", image: "" },

    // Sữa Chua
    { id: 48, name: "Sữa chua việt quất", price: 39000, description: "", category: "Sữa Chua", image: "" },
    { id: 49, name: "Sữa chua đác thơm", price: 39000, description: "", category: "Sữa Chua", image: "" },
    { id: 50, name: "Sữa chua trái cây", price: 39000, description: "", category: "Sữa Chua", image: "" },
    { id: 51, name: "Sữa chua dâu", price: 37000, description: "", category: "Sữa Chua", image: "" },
    { id: 52, name: "Sữa chua chanh dây", price: 37000, description: "", category: "Sữa Chua", image: "" },

    // Nước Ngọt
    { id: 53, name: "7Up", price: 20000, description: "", category: "Nước Ngọt", image: "" },
    { id: 54, name: "Sting", price: 20000, description: "", category: "Nước Ngọt", image: "" },
    { id: 55, name: "Pepsi", price: 20000, description: "", category: "Nước Ngọt", image: "" },
    { id: 56, name: "0 độ", price: 20000, description: "", category: "Nước Ngọt", image: "" },
    { id: 57, name: "Olong", price: 20000, description: "", category: "Nước Ngọt", image: "" },
    { id: 58, name: "Number One vàng", price: 20000, description: "", category: "Nước Ngọt", image: "" },
    { id: 59, name: "Bò húc", price: 25000, description: "", category: "Nước Ngọt", image: "" },
    { id: 60, name: "Nước suối", price: 10000, description: "", category: "Nước Ngọt", image: "" },

    // Cà Phê - Bạc Xỉu
    { id: 61, name: "Cà phê đen", price: 20000, description: "", category: "Cà Phê - Bạc Xỉu", image: "" },
    { id: 62, name: "Cà phê sữa", price: 25000, description: "", category: "Cà Phê - Bạc Xỉu", image: "" },
    { id: 63, name: "Cà phê muối", price: 28000, description: "", category: "Cà Phê - Bạc Xỉu", image: "" },
    { id: 64, name: "Bạc xỉu", price: 30000, description: "", category: "Cà Phê - Bạc Xỉu", image: "" },

    // Trà Nóng
    { id: 65, name: "Lipton thảo mộc nóng", price: 32000, description: "", category: "Trà Nóng", image: "" },
    { id: 66, name: "Lipton thảo mộc đá", price: 35000, description: "", category: "Trà Nóng", image: "" },
    { id: 67, name: "Trà gừng nóng", price: 32000, description: "", category: "Trà Nóng", image: "" },

    // Topping
    { id: 68, name: "Đác thơm", price: 8000, description: "", category: "Topping", image: "" },
    { id: 69, name: "Mãng cầu", price: 8000, description: "", category: "Topping", image: "" },
    { id: 70, name: "Trân châu trắng", price: 5000, description: "", category: "Topping", image: "" },
    { id: 71, name: "Trân châu đen", price: 5000, description: "", category: "Topping", image: "" },
    { id: 72, name: "Flan", price: 10000, description: "", category: "Topping", image: "" },
    { id: 73, name: "Khúc bạch", price: 8000, description: "", category: "Topping", image: "" },
    { id: 74, name: "Hạt sen", price: 10000, description: "", category: "Topping", image: "" },
    
    // Xiên & Chiên
    { id: 100, name: "Phô mai que", price: 10000, description: "10K/xiên", category: "Xiên & Chiên", image: "" },
    { id: 101, name: "Xúc xích chiên", price: 10000, description: "10K/xiên", category: "Xiên & Chiên", image: "" },
    { id: 102, name: "Hồ lô chiên", price: 30000, description: "30K/phần", category: "Xiên & Chiên", image: "" },
    { id: 103, name: "Bò viên đại", price: 40000, description: "40K/phần", category: "Xiên & Chiên", image: "" },
    { id: 104, name: "Viên hải sản cam sốt phô mai", price: 30000, description: "30K/phần", category: "Xiên & Chiên", image: "" },
    
    // Khoai & Bánh
    { id: 105, name: "Khoai tây chiên", price: 30000, description: "", category: "Khoai & Bánh", image: "" },
    { id: 106, name: "Hotdog xúc xích phô mai", price: 15000, description: "", category: "Khoai & Bánh", image: "" },
    { id: 107, name: "Bánh sữa tươi chiên giòn", price: 20000, description: "", category: "Khoai & Bánh", image: "" },
    
    // Mì & Trứng
    { id: 108, name: "Mì ly trứng", price: 18000, description: "", category: "Mì & Trứng", image: "" },
    { id: 109, name: "Trứng lòng đào", price: 8000, description: "", category: "Mì & Trứng", image: "" },
    
    // Món Đặc Biệt
    { id: 110, name: "Nem chua rán (30K)", price: 30000, description: "", category: "Món Đặc Biệt", image: "" },
    { id: 111, name: "Nem chua rán (60K)", price: 60000, description: "", category: "Món Đặc Biệt", image: "" },
    { id: 112, name: "Nem chua rán (90K)", price: 90000, description: "", category: "Món Đặc Biệt", image: "" },
    { id: 113, name: "Bánh gà phô mai (30K)", price: 30000, description: "", category: "Món Đặc Biệt", image: "" },
    { id: 114, name: "Bánh gà phô mai (60K)", price: 60000, description: "", category: "Món Đặc Biệt", image: "" },
    { id: 115, name: "Khoai lang kén", price: 35000, description: "", category: "Món Đặc Biệt", image: "" },
    
    // Bánh Tráng
    { id: 116, name: "Bánh tráng trộn full topping", price: 25000, description: "", category: "Bánh Tráng", image: "" },
    { id: 117, name: "Bánh tráng trộn phơi sương", price: 25000, description: "", category: "Bánh Tráng", image: "" },
    { id: 118, name: "Bánh tráng cuộn bơ", price: 25000, description: "", category: "Bánh Tráng", image: "" },
    { id: 119, name: "Bánh tráng cuộn chấm sốt me", price: 25000, description: "", category: "Bánh Tráng", image: "" },
    { id: 120, name: "Bánh tráng chấm cô gánh", price: 25000, description: "", category: "Bánh Tráng", image: "" },
    { id: 121, name: "Bùi nhùi", price: 25000, description: "", category: "Bánh Tráng", image: "" },
    
    // Lai Rai
    { id: 122, name: "Chân gà sốt Thái rút xương", price: 70000, description: "", category: "Lai Rai", image: "" },
    { id: 123, name: "Tré trộn Bình Định (70K)", price: 70000, description: "", category: "Lai Rai", image: "" },
    { id: 124, name: "Tré trộn Bình Định (100K)", price: 100000, description: "", category: "Lai Rai", image: "" },
    { id: 125, name: "Viên chiên thập cẩm (30K)", price: 30000, description: "", category: "Lai Rai", image: "" },
    { id: 126, name: "Viên chiên thập cẩm (50K)", price: 50000, description: "", category: "Lai Rai", image: "" },
    { id: 127, name: "Viên chiên thập cẩm (70K)", price: 70000, description: "", category: "Lai Rai", image: "" },
    { id: 128, name: "Viên chiên thập cẩm (100K)", price: 100000, description: "", category: "Lai Rai", image: "" },
    { id: 129, name: "Viên chiên thập cẩm nước mắm (50K)", price: 50000, description: "", category: "Lai Rai", image: "" },
    { id: 130, name: "Viên chiên thập cẩm nước mắm (70K)", price: 70000, description: "", category: "Lai Rai", image: "" },
    { id: 131, name: "Viên chiên thập cẩm nước mắm (100K)", price: 100000, description: "", category: "Lai Rai", image: "" },
    { id: 132, name: "Tokbokki thập cẩm (50K)", price: 50000, description: "", category: "Lai Rai", image: "" },
    { id: 133, name: "Tokbokki thập cẩm (100K)", price: 100000, description: "", category: "Lai Rai", image: "" },
    { id: 134, name: "Bắp xào", price: 25000, description: "", category: "Lai Rai", image: "" },
    { id: 135, name: "Lạp xưởng tươi nướng đá", price: 15000, description: "", category: "Lai Rai", image: "" },
    { id: 136, name: "Cóc ngâm", price: 15000, description: "", category: "Lai Rai", image: "" },
    { id: 137, name: "Xoài ngâm", price: 15000, description: "", category: "Lai Rai", image: "" },
  ],
  settings: {
    zoneA: { botToken: "8628051291:AAGAfto7YvlKoLn9aqO2OgV9-bZh90lDHF8", chatId: "5011578485" },
    zoneB: { botToken: "8419727691:AAF5DPb_31F6D3eJXK2F6SyxD1ouuHU_HAA", chatId: "5011578485" },
    zoneC: { botToken: "8662424696:AAEBIS6ADu36MmrrkLISStyJKTrp939fuTk", chatId: "5011578485" }
  }
};

if (fs.existsSync(DATA_FILE)) {
  try {
    appData = JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
  } catch (e) {
    console.error("Error loading data file:", e);
  }
}

function saveData() {
  fs.writeFileSync(DATA_FILE, JSON.stringify(appData, null, 2));
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes
  app.get("/api/menu", (req, res) => {
    res.json(appData.menu);
  });

  app.post("/api/menu", (req, res) => {
    appData.menu = req.body;
    saveData();
    res.json({ success: true });
  });

  app.get("/api/settings", (req, res) => {
    res.json(appData.settings);
  });

  app.post("/api/settings", (req, res) => {
    appData.settings = req.body;
    saveData();
    res.json({ success: true });
  });

  app.post("/api/order", async (req, res) => {
    const { tableNumber, items, note } = req.body;
    
    // Dynamic bot token and chat ID selection based on table prefix
    let config = appData.settings.zoneC;
    const prefix = tableNumber.charAt(0).toUpperCase();
    
    if (prefix === 'A') {
      config = appData.settings.zoneA;
    } else if (prefix === 'B') {
      config = appData.settings.zoneB;
    }
    
    const { botToken, chatId } = config;
    const chatIds = chatId.split(",").map((id: string) => id.trim()).filter((id: string) => id !== "");

    const escapeHtml = (unsafe: string) => {
      return unsafe
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
    };

    const orderDetails = items
      .map((item: any) => {
        const itemNote = item.note ? ` (<i>${escapeHtml(item.note)}</i>)` : "";
        return `• <b>${escapeHtml(item.name)}</b>${itemNote} x${item.quantity}`;
      })
      .join("\n");

    const message = `🌿 <b>THÔN MÂY COFFEE - ĐƠN HÀNG MỚI</b> 🌿
━━━━━━━━━━━━━━
📍 <b>Bàn số:</b> ${escapeHtml(tableNumber)}
<b>Chi tiết món:</b>
${orderDetails}

${note ? `📝 <b>Ghi chú chung:</b> ${escapeHtml(note)}` : ""}
━━━━━━━━━━━━━━
<b>Thời gian:</b> ${new Date().toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" })}`.trim();

    try {
      const telegramUrl = `https://api.telegram.org/bot${botToken}/sendMessage`;
      
      // Send to all chat IDs
      const sendPromises = chatIds.map((id: string) => 
        fetch(telegramUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: id,
            text: message,
            parse_mode: "HTML",
          }),
        })
      );

      const responses = await Promise.all(sendPromises);
      const results = await Promise.all(responses.map(r => r.json()));

      const allOk = responses.every(r => r.ok);

      if (allOk) {
        res.json({ success: true });
      } else {
        console.error("Telegram API Error(s):", JSON.stringify(results, null, 2));
        res.status(500).json({ 
          error: "Telegram API Error", 
          details: results.map((r: any) => r.description).filter(Boolean).join(", ") || "Unknown error"
        });
      }
    } catch (error) {
      console.error("Order submission error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
