export default class ytpl {
  /**
   * @param {string} apiKey
   */
  constructor(apiKey) {
    this.apiKey = apiKey;
  }

  async search(name) {
    let query = new URLSearchParams({
      part: "snippet",
      q: name,
      type: "video",
      key: this.apiKey,
    });

    let response = await fetch(
      `https://www.googleapis.com/youtube/v3/search?${query.toString()}`
    );
    if (!response.ok) {
      return null;
    }

    let data = await response.json();
    return data;
  }

  async getLink(videoId) {
    const apiKey = "c5af684116mshefbb5589176de83p1e5822jsnbcd9f8ba8601";

    try {
      const response = await fetch(
        `https://youtube-mp36.p.rapidapi.com/dl?id=${videoId}`,
        {
          method: "GET",
          headers: {
            "X-RapidAPI-Key": apiKey,
          },
        }
      );

      const data = await response.json();
      return data
    } catch (error) {
      throw new Error(`YT-DLP API: ${error.message}`);
    }
  }
}
