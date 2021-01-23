import { BrowserRouter as Router, Route, Switch } from 'react-router-dom'

import Index from './Pages/AddItem/Index';

import Error from './Pages/Error';
import IndexLanding from './Pages/LandingPage/IndexLanding';
import IndexProfile from './Pages/ProfilePage/IndexProfile';
function App() {
  return (
    <Router>
      <Switch>
        <Route path="/" exact={true} component={IndexLanding} />
        <Route path="/profile" component={IndexProfile} />
        <Route path="/addItem" component={Index} />
        <Route component={Error} />
      </Switch>
    </Router>
  );
}

export default App;
