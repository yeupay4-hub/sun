const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

// Bật CORS để gọi từ web/front-end
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  next();
});

// Healthcheck
app.get("/", (req, res) => res.send("OK"));

// State giả lập
let gameData = {
  id: "ctevclwar",
  Phien: null,
  Xuc_xac_1: null,
  Xuc_xac_2: null,
  Xuc_xac_3: null,
  Tong: null,
  Ket_qua: "Đang chờ...",
  Pattern: "",
  Du_doan: "Đang chờ...",
  Do_tin_cay: "0%"
};

// Endpoint
app.get("/api/taixiu/Lottery", (req, res) => {
  res.json(gameData);
});

// Cập nhật dự đoán fake mỗi 5 giây
setInterval(() => {
  const phien = gameData.Phien ? gameData.Phien + 1 : 2757800;
  const x1 = Math.floor(Math.random() * 6) + 1;
  const x2 = Math.floor(Math.random() * 6) + 1;
  const x3 = Math.floor(Math.random() * 6) + 1;
  const tong = x1 + x2 + x3;
  const ketqua = tong >= 11 ? "TÀI" : "XỈU";
  const doitin = Math.floor(Math.random() * 21) + 75; // 75–95%

  gameData = {
    id: "ctevclwar",
    Phien: phien,
    Xuc_xac_1: x1,
    Xuc_xac_2: x2,
    Xuc_xac_3: x3,
    Tong: tong,
    Ket_qua: ketqua,
    Pattern: "",
    Du_doan: Math.random() > 0.5 ? "TÀI" : "XỈU",
    Do_tin_cay: doitin + "%"
  };
}, 5000);

app.listen(PORT, () => console.log(`API chạy tại port ${PORT}`));


