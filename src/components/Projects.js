import { Container, Row, Col, Tab, Nav } from "react-bootstrap";
import { ProjectCard } from "./ProjectCard";
import projImg1 from "../assets/img/website.png";
import projImg2 from "../assets/img/GRANDEURE ARETE EVENTS LOGO.jpeg";
import projImg3 from "../assets/img/SocialMedia.jpg";
import colorSharp2 from "../assets/img/color-sharp2.png";
import 'animate.css';
import TrackVisibility from 'react-on-screen';

export const Projects = () => {

  const projects = [
    {
      title: "Business website",
      description: "Design & Development",
      imgUrl: projImg1,
    },
    {
      title: "Business Logo",
      description: "Design & Development",
      imgUrl: projImg2,
    },
    {
      title: "Social media management",
      description: "Design & Development",
      imgUrl: projImg3,
    },
    {
      title: "Business website",
      description: "Design & Development",
      imgUrl: projImg1,
    },
    {
      title: "Business Logo",
      description: "Design & Development",
      imgUrl: projImg2,
    },
    {
      title: "Social media management",
      description: "Design & Development",
      imgUrl: projImg3,
    },
  ];

  return (
    <section className="project" id="projects">
      <Container>
        <Row>
          <Col size={12}>
            <TrackVisibility>
              {({ isVisible }) =>
              <div className={isVisible ? "animate__animated animate__fadeIn": ""}>
                <h2>Projects</h2>
                <p>My mission is to help businesses grow by producing high-quality digital products at affordable rates. Whether you need a stunning website or a brand makeover, I deliver</p>
                <Tab.Container id="projects-tabs" defaultActiveKey="first">
                  <Nav variant="pills" className="nav-pills mb-5 justify-content-center align-items-center" id="pills-tab">
                    <Nav.Item>
                      <Nav.Link eventKey="first">Tab 1</Nav.Link>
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
                      <Row>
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
                    <Tab.Pane eventKey="section">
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