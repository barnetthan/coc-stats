export async function fetchPlayer(playerTag: string) {
  try {
    const res = await fetch(
      `${process.env.ROYALEAPI_COC_API_PROXY_URL!}/players/%23${playerTag}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.COC_API_KEY!}`,
        },
      }
    );
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Failed to fetch player from CoC API: ", error);
    throw new Error(`Failed to fetch data for player ${playerTag}.`);
  }
}
