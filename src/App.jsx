import './App.css';
import Login from './Components/auth/Login';
import Register from './Components/auth/Register';
import Logout from './Components/auth/Logout';
import { Home } from './Pages/Home';
import About from './Pages/About';
import Leagues from './Components/leagues/Leagues';
import AjouterLeague from './Components/leagues/AjouterLeague';
import ModifierLeague from './Components/leagues/ModifierLeague';
import LeagueDetails from './Components/leagues/LeagueDetails';
import Clubs from './Components/clubs/Clubs';
import AjouterClub from './Components/clubs/AjouterClub';
import ModifierClub from './Components/clubs/ModifierClub';
import ClubDetails from './Components/clubs/ClubDetails';
import Matchs from './Components/matches/Matchs';
import AjouterMatch from './Components/matches/AjouterMatch';
import ModifierMatch from './Components/matches/ModifierMatch';
import MatchDetails from './Components/matches/MatchDetails';
import Players from './Components/players/Players';
import AjouterPlayer from './Components/players/AjouterPlayer';
import ModifierPlayer from './Components/players/ModifierPlayer';
import PlayerDetails from './Components/players/PlayerDetails';
import { NavBar } from './Components/common/NavBar';
import Footer from './Components/common/Footer';
import NotFound from './Pages/NotFound';
import { useSelector } from 'react-redux';
import { Navigate, Routes, Route, useLocation } from 'react-router-dom';

function App() {
  const { pathname } = useLocation();
  const currentUser = useSelector((state) => state.user.currentUser);
  const normalizedPath = pathname.toLowerCase();
  const isAuthPage =
    normalizedPath === "/login" ||
    normalizedPath === "/register" ||
    normalizedPath === "/logout";
  const protectedRoute = (element) => currentUser ? element : <Navigate to="/login" replace />;
  const publicRoute = (element) => currentUser ? <Navigate to="/" replace /> : element;

  return (
    <div className="App-shell">
      {!isAuthPage && currentUser && <NavBar />}

      <Routes>
        <Route path="/" element={protectedRoute(<Home />)} />
        <Route path="/about" element={protectedRoute(<About />)} />
        <Route path="/leagues" element={protectedRoute(<Leagues />)} />
        <Route path="/leagues/ajouter" element={protectedRoute(<AjouterLeague />)} />
        <Route path="/leagues/:id/modifier" element={protectedRoute(<ModifierLeague />)} />
        <Route path="/leagues/:id" element={protectedRoute(<LeagueDetails />)} />
        <Route path="/clubs" element={protectedRoute(<Clubs />)} />
        <Route path="/clubs/ajouter" element={protectedRoute(<AjouterClub />)} />
        <Route path="/clubs/:id/modifier" element={protectedRoute(<ModifierClub />)} />
        <Route path="/clubs/:id" element={protectedRoute(<ClubDetails />)} />
        <Route path="/matchs" element={protectedRoute(<Matchs />)} />
        <Route path="/matchs/ajouter" element={protectedRoute(<AjouterMatch />)} />
        <Route path="/matchs/:id/modifier" element={protectedRoute(<ModifierMatch />)} />
        <Route path="/matchs/:id" element={protectedRoute(<MatchDetails />)} />
        <Route path="/players" element={protectedRoute(<Players />)} />
        <Route path="/players/ajouter" element={protectedRoute(<AjouterPlayer />)} />
        <Route path="/players/:id/modifier" element={protectedRoute(<ModifierPlayer />)} />
        <Route path="/players/:id" element={protectedRoute(<PlayerDetails />)} />
        <Route path="/login" element={publicRoute(<Login />)} />
        <Route path="/register" element={publicRoute(<Register />)} />
        <Route path="/logout" element={<Logout />} />
        <Route path="*" element={protectedRoute(<NotFound />)} />
      </Routes>

      {!isAuthPage && currentUser && <Footer />}
    </div>
  );
}

export default App;
