// server/index.js
const express = require('express');
const cors = require('cors');
const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

// --- 임시 데이터베이스 ---
// 실제 앱에서는 이 데이터가 MongoDB나 MySQL 같은 데이터베이스에 저장됩니다.

// 장소 데이터 (이름, 좌표, 그리고 장소의 특징을 나타내는 '태그'들)
const places = [
  { id: 1, name: '고요서사 (해방촌)', lat: 37.5453, lng: 126.988, tags: ['조용한', '책', '골목길', '아늑한'] },
  { id: 2, name: '프릳츠 커피 (마포)', lat: 37.5511, lng: 126.9453, tags: ['활기찬', '사람많은', '베이커리', '핫플레이스'] },
  { id: 3, name: '서울숲', lat: 37.5445, lng: 127.0417, tags: ['자연', '산책', '한적한', '데이트'] },
  { id: 4, name: '성수 미술관 (성수점)', lat: 37.5428, lng: 127.0566, tags: ['이색적인', '데이트', '실내', '예약가능'] },
  { id: 5, name: '더클라임 (강남점)', lat: 37.5036, lng: 127.0251, tags: ['액티비티', '실내', '활기찬', '새로운'] },
  { id: 6, name: '국립현대미술관', lat: 37.5789, lng: 126.9772, tags: ['조용한', '실내', '데이트', '예술'] },
];

// 사용자 데이터 (아이디와 성향 타입)
const users = [
  { userId: 'user1', type: 'INFP' },
  { userId: 'user2', type: 'ESTJ' },
];

// --- 추천 로직 ---

// 각 성향 타입이 선호하는 태그 목록
const personalityTags = {
  I: ['조용한', '한적한', '아늑한', '실내', '골목길', '예술'],
  E: ['활기찬', '사람많은', '핫플레이스', '액티비티', '새로운'],
  N: ['이색적인', '새로운', '자연', '책', '예술'],
  S: ['익숙한', '베이커리', '산책', '핫플레이스'],
  F: ['아늑한', '데이트', '골목길', '예술'],
  T: ['실내', '예약가능', '깔끔한', '액티비티'],
  P: ['새로운', '골목길', '자유로운', '이색적인'],
  J: ['예약가능', '계획적인', '산책', '깔끔한'],
};

// 추천 장소 목록을 반환하는 API 엔드포인트
app.get('/api/recommendations/:userId', (req, res) => {
  const { userId } = req.params;
  const user = users.find(u => u.userId === userId);

  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  // 1. 사용자의 MBTI를 분해해서 선호하는 모든 태그를 하나의 배열로 만듭니다.
  const userPreferredTags = [...new Set(
    user.type.split('').flatMap(trait => personalityTags[trait] || [])
  )];

  // 2. 모든 장소를 순회하며 점수를 계산합니다.
  //    (장소의 태그와 사용자의 선호 태그가 일치할 때마다 +1점)
  const scoredPlaces = places.map(place => {
    let score = 0;
    place.tags.forEach(tag => {
      if (userPreferredTags.includes(tag)) {
        score++;
      }
    });
    return { ...place, score };
  });

  // 3. 점수가 0보다 큰 장소들만 필터링한 후, 높은 점수 순으로 정렬합니다.
  const recommendedPlaces = scoredPlaces
    .filter(place => place.score > 0)
    .sort((a, b) => b.score - a.score);
  
  res.json(recommendedPlaces);
});

// 서버 실행
app.listen(port, () => {
  console.log(`🚀 백엔드 서버가 http://localhost:${port} 에서 실행 중입니다.`);
});