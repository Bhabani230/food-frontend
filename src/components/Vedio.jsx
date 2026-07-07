import "./vedio.css";
import FoodVideo from "../assets/13476222_3840_2160_25fps.mp4";

const Vedio = () => {
  return (
    <div className="Video-main">
      <video controls autoPlay loop className="vdo" src={FoodVideo}></video>
    </div>
  );
};

export default Vedio;
