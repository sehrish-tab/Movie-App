import logo from './logo.svg';
import './App.css';
import Navbar from './Components/Navbar/Navbar'
import Movielist from './Components/Movielist/Movielist'


const App = () => {
  return (
    <div className="app">
       <Navbar />
       <Movielist type="popular" title="popular" emoji="/Assets/fire.jpeg" />
       <Movielist type="top_rated" title="Top Rated" emoji="/Assets/star.jpeg" />

       <Movielist type="upcoming" title="Upcoming" emoji="/Assets/party.jpeg" />

    </div>
  );
}

export default App;
