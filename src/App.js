import { BrowserRouter as Router, Route, Switch } from 'react-router-dom'
import Index from './Pages/AddItem/Index';
import IndexBuyItem from './Pages/BuyItem/IndexBuyItem';
import Error from './Pages/Error';
import IndexLanding from './Pages/LandingPage/IndexLanding';
import IndexProfile from './Pages/ProfilePage/IndexProfile';
import IndexViewItem from './Pages/ViewItem/IndexViewItem';
import { Provider } from 'react-redux';
import store from './redux/store'
import './App.css'

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Switch>
          <Route path="/" exact={true} component={IndexLanding} />
          <Route path="/profile" component={IndexProfile} />
          <Route path="/addItem" component={Index} />
          <Route path="/viewItem" component={IndexViewItem} />
          <Route path="/buyItem" component={IndexBuyItem} />
          <Route component={Error} />
        </Switch>
      </Router>
    </Provider>
  );
}

export default App;
