export default function handler(request, response) {
  // Get the UID from the URL (e.g., /api/player?uid=12345)
  const url = new URL(request.url, `http://${request.headers.host}`);
  const uid = url.searchParams.get('uid');
  const region = url.searchParams.get('region') || 'IND';

  if (!uid) {
    return response.status(400).json({ 
      error: "Please provide a Free Fire UID. Example: /api/player?uid=1633864660" 
    });
  }

  // Simulated Free Fire Player Data Response
  const playerData = {
    success: true,
    region: region.toUpperCase(),
    accountInfo: {
      uid: uid,
      nickname: "ProPlayer_FF",
      level: 70,
      likes: 18500,
      region: region.toUpperCase(),
      createTime: "2021-03-15",
    },
    rankInfo: {
      brRank: "Heroic",
      brPoints: 3500,
      csRank: "Grandmaster",
      csPoints: 8250
    }
  };

  return response.status(200).json(playerData);
}
