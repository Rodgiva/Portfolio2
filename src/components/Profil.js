import me from "../assets/images/me.jpg";
import {
  Parallax,
  useParallax,
  useParallaxController,
} from "react-scroll-parallax";

const Profil = (props) => {
  return (
    <>
      <div className="presentation">
        <Parallax speed={20} easing={"easeIn"}>
          <img src={me} className="img" />
        </Parallax>
        <div className="name">
          <h1>Avigdor Partouche</h1>
          <h3>
            {/* Full Stack Developer -{" "}
            <span className="highlight">React Nodejs</span> */}
            <span className="highlight">Full Stack - Generative AI</span> Developer
          </h3>
        </div>
        <div className="aboutme">
          <p>
            {/* Hi, I am a Fullstack web developer, having developed several
            projects in Javascript, PHP and Microsoft Technologies. Having
            recently completed full stack training at Developers Institute, I am
            now ready on{" "}
            <span className="highlight">React/Redux and nodejs Express</span>. */}
            Hi, I'm a full-stack developer who builds for the web with{" "}
            <span className="highlight">React, Node.js and PHP</span> and more
            recently with{" "}
            <span className="highlight">LLMs and RAG pipelines</span>. After a
            full-stack bootcamp and time shipping CRMs and internal tools in
            production, I completed a generative AI program, where my final
            project was a sign language translator.
          </p>
        </div>
      </div>
    </>
  );
};

export default Profil;
