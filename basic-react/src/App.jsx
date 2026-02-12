import Card from "./components/Card";

function App() {
  const cardData = [
  {
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    title: "Web Design",
    description: "Modern responsive website design",
    price: 199,
    rating: 5,
  },
  {
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6",
    title: "Web Development",
    description: "Full stack web application",
    price: 299,
    rating: 4,
  },
  {
    image: "https://images.unsplash.com/photo-1581090700227-1e37b190418e",
    title: "UI/UX Design",
    description: "User friendly interface design",
    price: 149,
    rating: 5,
  },
  {
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0",
    title: "SEO Optimization",
    description: "Rank your site on Google",
    price: 99,
    rating: 4,
  },
];

  return (
    <div style={styles.container}>
      {cardData.map((item, index) => (
        <Card
          key={index}
          image={item.image}
          title={item.title}
          description={item.description}
          price={item.price}
          rating={item.rating}
        />
      ))}
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
    justifyContent: "center",
    padding: "40px",
  },
};

export default App;
