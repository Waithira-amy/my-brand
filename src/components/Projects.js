import { Container, Row, Col, Tab, Nav } from "react-bootstrap";
import { ProjectCard } from "./ProjectCard";
import juronImg from "../assets/img/juron.png";
import mtaImg from "../assets/img/mta.png";
import ventureImg from "../assets/img/venture.png";
import jebriImg from "../assets/img/jebri.png";
import buvaImg from "../assets/img/buva.png";
import davidImg from "../assets/img/david.png";
import msSkinImg from "../assets/img/ms-skin.png";
import tatianaImg from "../assets/img/tatiana.png";
import colorSharp2 from "../assets/img/color-sharp2.png";
import 'animate.css';
import TrackVisibility from 'react-on-screen';

export const Projects = () => {

  const projects = [
    {
      title: "Juron Models Academy",
      description: "Full-Stack Web Platform & M-Pesa Voting",
      imgUrl: juronImg,
      url: "https://juron-models-academy.vercel.app/",
    },
    {
      title: "MTA Awards",
      description: "Awards Platform, Nominee Voting & Web Infrastructure",
      imgUrl: mtaImg,
      url: "https://mta-awards.vercel.app/",
    },
    {
      title: "Venture Kenya",
      description: "Next.js Platform & M-Pesa Integration",
      imgUrl: ventureImg,
      url: "https://venture-kenya-ft1a.vercel.app/",
    },
    {
      title: "Jebri Safaris",
      description: "Safari Booking & Tour Showcase Website",
      imgUrl: jebriImg,
      url: "https://jebri-safari.vercel.app/",
    },
    {
      title: "Buva Nation Africa",
      description: "Web Design & Full-Stack Development",
      imgUrl: buvaImg,
      url: "https://buva-nation.vercel.app/",
    },
    {
      title: "David's 25th Milestone",
      description: "Custom Interactive Event & Tribute Site",
      imgUrl: davidImg,
      url: "https://david-s-25th.vercel.app/",
    },
    {
      title: "M's Skin (...jipende)",
      description: "Next.js Skincare Brand Showcase & WhatsApp Storefront",
      imgUrl: msSkinImg,
      url: "https://m-s-skin.vercel.app/",
    },
    {
      title: "Tatiana's Graduation",
      description: "Interactive Class of 2026 Celebration Website",
      imgUrl: tatianaImg,
      url: "https://tatiana-graduation.vercel.app/",
    },
  ];

  return (
    <section className="project" id="projects">
      <Container>
        <Row>
          <Col size={12}>
            <TrackVisibility>
              {({ isVisible }) =>
              <div className={isVisible ? "animate__animated animate__fadeIn" : ""}>
                <h2>Projects</h2>
                <p>My mission is to help businesses grow by producing high-quality digital products at affordable rates. Click any project below to explore the live website.</p>
                <Tab.Container id="projects-tabs" defaultActiveKey="first">
                  <Nav variant="pills" className="nav-pills mb-5 justify-content-center align-items-center" id="pills-tab">
                    <Nav.Item>
                      <Nav.Link eventKey="first">Websites</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                      <Nav.Link eventKey="second">Tab 2</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                      <Nav.Link eventKey="third">Tab 3</Nav.Link>
                    </Nav.Item>
                  </Nav>
                  <Tab.Content id="slideInUp" className={isVisible ? "animate__animated animate__slideInUp" : ""}>
                    <Tab.Pane eventKey="first">
                      <Row className="justify-content-center">
                        {
                          projects.map((project, index) => {
                            return (
                              <ProjectCard
                                key={index}
                                {...project}
                              />
                            )
                          })
                        }
                      </Row>
                    </Tab.Pane>
                    <Tab.Pane eventKey="second">
                      <p>Focused on performance, accessibility, and clean code</p>
                    </Tab.Pane>
                    <Tab.Pane eventKey="third">
                      <p>Focused on performance, accessibility, and clean code</p>
                    </Tab.Pane>
                  </Tab.Content>
                </Tab.Container>
              </div>}
            </TrackVisibility>
          </Col>
        </Row>
      </Container>
      <img className="background-image-right" src={colorSharp2} alt="" />
    </section>
  )
}