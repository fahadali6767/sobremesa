import { BrowserRouter as Router, Route, Switch } from 'react-router-dom'

import Error from './Pages/Error';
import IndexLanding from './Pages/LandingPage/IndexLanding';
function App() {
  return (
    <Router>
      <Switch>
        <Route path="/" exact={true} component={IndexLanding} />
        <Route component={Error} />
      </Switch>
    </Router>
  );
}

export default App;
