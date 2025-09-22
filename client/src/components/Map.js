// client/src/components/Map.js
import React, { useEffect } from 'react';

const { kakao } = window;

const Map = () => {
  useEffect(() => {
    const container = document.getElementById('map');
    const options = {
      center: new kakao.maps.LatLng(37.566826, 126.9786567),
      level: 7,
    };
    // 이 'map' 변수가 아래 .then() 블록 안에서 사용됩니다.
    const map = new kakao.maps.Map(container, options);

    // 백엔드에서 추천 장소 데이터를 가져옵니다.
    fetch('http://localhost:5000/api/recommendations/user1') // 'INFP' 성향의 user1
      .then(res => res.json())
      .then(places => {
        // 가져온 장소 데이터 배열을 순회하며 마커를 생성합니다.
        places.forEach(place => {
          const markerPosition = new kakao.maps.LatLng(place.lat, place.lng);

          const marker = new kakao.maps.Marker({
            position: markerPosition,
            title: place.name 
          });

          // 여기서 'map' 변수를 사용하므로 경고가 사라집니다.
          marker.setMap(map); 
        });
      });
  }, []);

  return <div id="map" style={{ width: '100vw', height: '100vh' }}></div>;
};

export default Map;