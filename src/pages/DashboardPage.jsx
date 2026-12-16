import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import { Auth } from '../auth/AuthContext';
import Shell from '../components/Shell';

function Dashboard() {
  const { user } = useContext(Auth);
  return (
    <Shell>
      <main className="content">
        <div className="welcome">
          <div>
            <span className="section-kicker">YOUR READING SPACE</span>
            <h1>
              Welcome in, {user.name.split(' ')[0]}
              <span>.</span>
            </h1>
            <p>We're glad you're here. Your next chapter starts with FolioSense.</p>
            <Link className="btn btn-dark" to="/my-profile">
              Visit your profile <ArrowRight size={16} />
            </Link>
          </div>
          <div className="welcome-graphic">
            <BookOpen size={80} strokeWidth={1} />
            <span>
              MAKE SPACE
              <br />
              FOR STORIES.
            </span>
          </div>
        </div>
        <div className="dashboard-bottom">
          <span>✳</span>
          <div>
            <h3>A little room to grow.</h3>
            <p>More ways to connect with your library are on the way.</p>
          </div>
        </div>
      </main>
    </Shell>
  );
}

export default Dashboard;
