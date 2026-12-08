import { Container, Row, Col, Tab, Nav } from "react-bootstrap";
import { ProjectCard } from "./ProjectCard";
import colorSharp2 from "../assets/img/color-sharp2.png";
import 'animate.css';
import TrackVisibility from 'react-on-screen';

export const Projects = () => {

  const projects = [
    {
      title: "Juron Models Academy",
      description: "Full-Stack Web Platform & M-Pesa Voting",
      imgUrl: "https://s0.wp.com/mshots/v1/https%3A%2F%2Fwww.juronmodels.co.ke%2F?w=600",
      url: "https://www.juronmodels.co.ke/",
    },
    {
      title: "MTA Awards",
      description: "Awards Platform, Nominee Voting & Web Infrastructure",
      imgUrl: "https://s0.wp.com/mshots/v1/https%3A%2F%2Fwww.mtaawards.co.ke%2F?w=600",
      url: "https://www.mtaawards.co.ke/",
    },
    {
      title: "Venture Kenya",
      description: "Next.js Platform & M-Pesa Integration",
      imgUrl: "https://s0.wp.com/mshots/v1/https%3A%2F%2Fventurekenya.co.ke%2F?w=600",
      url: "https://venturekenya.co.ke/",
    },
    {
      title: "Jebri Safaris",
      description: "Safari Booking & Tour Showcase Website",
      imgUrl: "https://s0.wp.com/mshots/v1/https%3A%2F%2Fwww.jebrisafari.com%2F?w=600",
      url: "https://www.jebrisafari.com/",
    },
    {
      title: "Buva Nation Africa",
      description: "Web Design & Full-Stack Development",
      imgUrl: "https://s0.wp.com/mshots/v1/https%3A%2F%2Fwww.buvanationafrica.co.ke%2F?w=600",
      url: "https://www.buvanationafrica.co.ke/",
    },
    {
      title: "David's 25th Milestone",
      description: "Custom Interactive Event & Tribute Site",
      imgUrl: "https://s0.wp.com/mshots/v1/https%3A%2F%2Fdavid-s-25th.vercel.app%2F?w=600",
      url: "https://david-s-25th.vercel.app/",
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