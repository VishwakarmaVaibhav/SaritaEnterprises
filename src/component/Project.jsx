import React from "react";
import styled from "styled-components";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import Goyal from "../pages/Goyal";

const PROJECTS = [
  {
    id: 1,
    title: "Goyal Residency",
    content: "Oshiwara, Goregaon",
    month: "JUNE",
    date: "2021",
    img: "https://www.urbanwood.in/image/catalog/blogs/1260h-teak-wood-living-room-furniture-1051780.jpg",
    link: "/Goyal",
  },
  {
    id: 2,
    title: "Sundar Banwar",
    content: "Andheri, Mumbai",
    month: "MARCH",
    date: "2020",
    img: "https://www.urbanwood.in/image/catalog/blogs/1260h-teak-wood-living-room-furniture-1051780.jpg",
    link: "/Sundar",
  },
  {
    id: 3,
    title: "Green Valley",
    content: "Malad, Mumbai",
    month: "JANUARY",
    date: "2019",
    img: "https://www.urbanwood.in/image/catalog/blogs/1260h-teak-wood-living-room-furniture-1051780.jpg",
    link: "/GreenValley",
  },
];

const Card = () => {
  const navigate = useNavigate();

  // Function to handle navigation
  const handleDonateClick = (link) => {
    navigate(link);
  };

  return (
    <StyledWrapper>
      <div className="projects-container">
        {PROJECTS.map((project) => (
          <div key={project.id} className="card">
            <div
              className="card-image"
              style={{ backgroundImage: `url(${project.img})` }}
            ></div>
            <div className="content-box">
              <span className="card-title">{project.title}</span>
              <p className="card-content">{project.content}</p>
              <span className="see-more">
                <button onClick={() => handleDonateClick(project.link)}>
                  SEE MORE
                </button>
              </span>
            </div>
            <div className="date-box">
              <span className="date">{project.date}</span>
            </div>
          </div>
        ))}
      </div>
    </StyledWrapper>
  );
};




const StyledWrapper = styled.div`
  .projects-container {
    display: flex;
    justify-content: center;
    gap: 40px;
    padding: 20px;
    flex-wrap: wrap;
  }

  .card {
    position: relative;
    width: 300px;
    padding-top: 50px;
    border: 3px solid #000;
    background: linear-gradient(
        135deg,
        transparent 18.75%,
        #f3f3f3 0 31.25%,
        transparent 0
      ),
      repeating-linear-gradient(
        45deg,
        #f3f3f3 -6.25% 6.25%,
        #fff 0 18.75%
      );
    background-size: 60px 60px;
    background-color: #000;
    box-shadow: rgba(142, 142, 142, 0.3) 0px 30px 30px -10px;
    transition: transform 0.5s ease-in-out;
  }

  .card:hover {
    transform: rotate3d(0.5, 1, 0, 30deg);
  }

  .card-image {
    height: 200px;
    background-size: cover;
    background-position: center;
    border-bottom: 3px solid rgba(0, 0, 0, 0.3);
  }

  .content-box {
    background: rgba(4, 193, 250, 0.732);
    padding: 60px 25px 25px 25px;
  }

  .content-box .card-title {
    color: black;
    font-size: 25px;
    font-weight: bold;
  }

  .content-box .card-content {
    margin-top: 10px;
    font-size: 12px;
    font-weight: bold;
    color: #f2f2f2;
  }

  .content-box .see-more {
    margin-top: 1rem;
    display: inline-block;
    font-weight: bold;
    font-size: 12px;
    color: #07b9ff;
    background: black;
    padding: 0.5rem 0.7rem;
    border: none;
    cursor: pointer;
  }

  .date-box {
    position: absolute;
    top: 10px;
    right: 10px;
    height: 60px;
    width: 60px;
    background: white;
    border: 1px solid #07b9ff;
    display: flex;
    justify-content: center;
    align-items: center;
    box-shadow: rgba(100, 100, 111, 0.2) 0px 17px 10px -10px;
  }

  .date-box .date {
    font-size: 20px;
    font-weight: bold;
    color: #04c1fa;
    text-align: center;
  }
`;

export default Card;
