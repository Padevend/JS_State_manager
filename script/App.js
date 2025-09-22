import { State } from "./core/state.js";
import ytpl from "./package/youtube/index.js";

var playlist_state = new State(null, "playlist");
var engine = new ytpl("AIzaSyCUKM3G2rmxi5KIZZdvt78bhRuwwyAuorI");
async function search(name) {
  let result = await engine.search(name);
  playlist_state.setState(result);
  reload_btn();
}

var s_btn = document.getElementById("search-btn");
s_btn.onclick = () => {
  let text = document.getElementById("search-input").value;
  if (text.trim() !== "") {
    search(text);
  }
};

function reload_btn() {
  var d_btns = document.querySelectorAll("button.download_btn");
  d_btns.forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      let video_id = btn.getAttribute("video-id");

      if (video_id === "NONE") {
        alert("no single detected");
      } else {
        let result = await engine.getLink(video_id);
        let link = document.createElement("a");
        link.href = result.link;
        link.download = result.title;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    });
  });
}
reload_btn()