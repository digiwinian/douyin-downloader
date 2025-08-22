const express = require('express');
const axios = require('axios');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000; // Railway 會自動提供 PORT

// 使用 CORS 中介軟體，允許你的 Netlify 前端域名來訪問
// 部署後，記得把 'https://your-netlify-site.netlify.app' 換成你實際的 Netlify URL！
app.use(cors({
  origin: ['http://localhost:3000', 'https://your-netlify-site.netlify.app'] 
}));

// 一個簡單的測試路由
app.get('/', (req, res) => {
  res.json({ message: 'Douyin Downloader Backend is running!' });
});

// 下載 API 路由 (這是一個概念性範例，抖音的API結構經常變化)
app.get('/download', async (req, res) => {
  try {
    const shareUrl = req.query.url; // 從查詢參數中取得網址

    if (!shareUrl) {
      return res.status(400).json({ error: 'Missing URL parameter' });
    }

    // TODO: 這裡需要你編寫解析抖音分享連結的邏輯
    // 1. 從 shareUrl 中提取出影片ID
    // 2. 使用 axios 向抖音的API發送請求，並帶上合適的請求頭（如User-Agent）
    // 3. 從回傳的JSON數據中解析出影片的直連(play_addr)
    // 4. 將直連回傳給前端

    // 概念性程式碼範例:
    // const videoId = extractVideoId(shareUrl);
    // const apiResponse = await axios.get(`https://www.douyin.com/aweme/v1/web/aweme/detail/?aweme_id=${videoId}`, {headers});
    // const videoUrl = apiResponse.data.aweme_detail.video.play_addr.url_list[0];
    
    // 暫時先回傳一個假訊息
    res.json({ 
      success: true,
      message: 'Received URL',
      receivedUrl: shareUrl,
      // downloadUrl: videoUrl // 真實專案中回傳這個
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(port, () => {
  console.log(`Backend server listening on port ${port}`);
});