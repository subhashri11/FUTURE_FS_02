import { Link } from 'react-router-dom';
import { LuCalendarX2 } from 'react-icons/lu';
import '../styles/NotFound.css';

const NotFound = () => {
  return (
    <div className="notfound-page">
      <LuCalendarX2 size={48} />
      <h1>404</h1>
      <p>The page you're looking for doesn't exist or may have been moved.</p>
      <Link to="/dashboard" className="btn btn-accent">Back to Dashboard</Link>
    </div>
  );
};

export default NotFound;
