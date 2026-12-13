import { useState } from 'react';
import {Routes, Route} from 'react-router-dom';
import LoginCallback from './components/LoginCallback';
import EhrApp from './components/EhrApp';
import Login from './components/Login';

import {useOktaAuth} from '@okta/okta-react';

import './App.css';


function App(){
  const {oktaAuth, authState} = useOktaAuth();
  const [demoUser, setDemoUser] = useState(null);
  
  async function login(){
    await oktaAuth.signInWithRedirect();
  }

  function demoLogin() {
    setDemoUser({
      name: 'Alexia Rodriguez',
      email: 'alexia.rodriguez@ontariohealth.ca'
    });
  }

  function demoLogout() {
    setDemoUser(null);
  }

  const isAuthenticated = authState?.isAuthenticated || Boolean(demoUser);


  //main
  return(
    <Routes>
      <Route
        path = "/login/callback"
        element = {<LoginCallback />}
      />

      <Route
        path = "*"
        element = {
          !isAuthenticated ? (
            <Login
              login = {login}
              demoLogin = {demoLogin}
            />
          ):(
            <EhrApp 
              oktaAuth = {oktaAuth}
              demoUser = {demoUser}
              demoLogout = {demoLogout}
            />
          )
        }
      />
    </Routes> 
  );
}

export default App;