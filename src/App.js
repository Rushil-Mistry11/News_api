import React, { useEffect, useState } from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import {
  Row,
  Col,
  Card,
  Button,
  Container,
  Form,
  Nav,
  Navbar,
  NavDropdown,
  Carousel,
} from 'react-bootstrap';

function App() {
  const [newsData, setNewsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchInput, setSearchInput] = useState('');
  const [category, setCategory] = useState('business'); // default
  const [language, setLanguage] = useState('gu'); // default Gujarati
  const [errorMessage, setErrorMessage] = useState('');

  const apiKey = 'pub_2da243bcb9fc44fcb0b1f8d3101dae1c'; // Replace with your actual key

  const fetchNews = async (cat = category, lang = language) => {
    try {
      setLoading(true);
      setErrorMessage('');
      const response = await fetch(
        `https://newsdata.io/api/1/latest?apikey=${apiKey}&country=in&language=${lang}&category=${cat}&timezone=Asia/Kolkata`
      );

      const data = await response.json();
      console.log('API Response:', data);

      if (response.status === 429) {
        setErrorMessage('⚠️ Too many requests. Please try again later.');
        setNewsData([]);
      } else if (Array.isArray(data.results)) {
        setNewsData(data.results);
      } else {
        setErrorMessage('❌ Invalid response from API.');
        setNewsData([]);
      }
    } catch (error) {
      console.error('Error fetching news:', error);
      setErrorMessage('❌ Failed to fetch news. Please check your connection.');
      setNewsData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, [category, language]); // Fetch news on category/language change

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim() !== '') {
      setCategory(searchInput.trim().toLowerCase());
    }
  };

  const handleLanguageChange = (langCode) => {
    setLanguage(langCode);
  };

  return (
    <div className="container">
      {/* Navbar */}
      <Row>
        <Navbar expand="lg" className="bg-body-tertiary">
          <Container fluid>
            <Navbar.Brand href="#">News App</Navbar.Brand>
            <Navbar.Toggle aria-controls="navbarScroll" />
            <Navbar.Collapse id="navbarScroll">
              <Nav className="me-auto my-2 my-lg-0" navbarScroll>
                <Nav.Link href="#home">Home</Nav.Link>
                <Nav.Link href="#link">Link</Nav.Link>
                <NavDropdown title="Language" id="languageDropdown">
                  <NavDropdown.Item onClick={() => handleLanguageChange('gu')}>Gujarati</NavDropdown.Item>
                  <NavDropdown.Item onClick={() => handleLanguageChange('hi')}>Hindi</NavDropdown.Item>
                  <NavDropdown.Item onClick={() => handleLanguageChange('en')}>English</NavDropdown.Item>
                  <NavDropdown.Item onClick={() => handleLanguageChange('mr')}>Marathi</NavDropdown.Item>
                </NavDropdown>
              </Nav>

              <Form className="d-flex" onSubmit={handleSearch}>
                <Form.Control
                  type="search"
                  placeholder="Enter category (e.g., health)"
                  className="me-2"
                  aria-label="Search"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                />
                <Button variant="outline-success" type="submit">
                  Search
                </Button>
              </Form>
            </Navbar.Collapse>
          </Container>
        </Navbar>
      </Row>

      {/* Carousel */}
      <div className="my-4"></div>
      <Row>
        <Carousel>
          <Carousel.Item>
            <img
              className="d-block w-100"
              src="https://slidebazaar.com/wp-content/uploads/2024/06/Free-Breaking-News-PowerPoint-Slide-Template.jpg"
              height="400px"
              alt="slide"
            />
            <Carousel.Caption>
              <h3>{language.toUpperCase()} News - {category}</h3>
              <p>Live updates from API</p>
            </Carousel.Caption>
          </Carousel.Item>
        </Carousel>
      </Row>

      {/* News Section */}
      <div className="my-4"></div>
      <div>
        <center>
          <h3>
            {language.toUpperCase()} News - {category.charAt(0).toUpperCase() + category.slice(1)}
          </h3>
        </center>
      </div>

      <div className="my-4">
        {loading ? (
          <center>Loading news...</center>
        ) : errorMessage ? (
          <center style={{ color: 'red' }}>{errorMessage}</center>
        ) : newsData.length === 0 ? (
          <center>No news found for "{category}" in "{language}"</center>
        ) : (
          <Row xs={1} md={3} className="g-4">
            {Array.isArray(newsData) &&
              newsData.map((news, idx) => (
                <Col key={idx}>
                  <Card>
                    {news.image_url && <Card.Img variant="top" src={news.image_url} />}
                    <Card.Body>
                      <Card.Title>{news.title}</Card.Title>
                      <Card.Text>
                        {news.description
                          ? news.description.slice(0, 100) + '...'
                          : 'No description available.'}
                      </Card.Text>
                      <Button variant="primary" href={news.link} target="_blank">
                        Read More
                      </Button>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
          </Row>
        )}
      </div>
    </div>
  );
}

export default App;
